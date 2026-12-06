# KREYOLA Haitian Creole ASR evaluation set

This directory defines a repeatable evaluation workflow. No human recordings
have been imported yet: the repository's existing onboarding speech is
synthetic and is not a valid human-speech test set.

## Privacy and curation

- Keep recordings in the ignored local folder `recordings/`; do not commit raw
  voices, names, phone numbers, or consent documents to this repository.
- Obtain each speaker's documented permission for recording, transcription,
  ASR evaluation, storage, and the intended sharing scope. Use pseudonymous
  `speaker_id` values such as `spk_001` in the CSV.
- For public datasets, record the exact dataset version, source ID, and license
  shown by the publisher. Do not assume that a public download allows model
  training or redistribution.
- Have a fluent Haitian Creole reviewer validate each `reference_text` against
  the audio. Keep uncertain clips out of the scored test split.
- Split by speaker, never by clip: a speaker must appear in exactly one of
  `train`, `dev`, or `test`. The evaluation script rejects leakage.
- Keep the test split untouched during training, prompt tuning, lexicon/LM
  construction, and model selection. Use `dev` for those choices.
- Preserve the original audio. Do not denoise, resample, or normalize it in
  place. If a transformed variant is evaluated, save it separately and record
  the transformation in the study notes.

## Manifest

Copy `manifest_template.csv` to `manifest.csv`. `audio_path` is resolved
relative to the manifest directory unless it is absolute. Required fields:

| Field | Meaning |
| --- | --- |
| `clip_id` | Unique pseudonymous clip identifier. |
| `audio_path` | WAV/audio path, preferably under ignored `recordings/`. |
| `reference_text` | Human-verified transcription, in the intended Kreyòl orthography. |
| `speaker_id` | Pseudonymous speaker ID; no real names. |
| `split` | `train`, `dev`, or `test`; one split per speaker. |
| `source_id` | KREYOLA recording round or exact public dataset/release. |
| `license_id` | Exact license or consent basis identifier. |
| `rights_status` | `consent_documented` or `license_verified`. |
| `validation_status` | `human_verified` or `community_validated`; these are distinct evidence levels. |
| `audio_quality` | `clean`, `noisy`, `clipped`, or `unknown`; use the same rubric for all clips. |

The evaluation manifest remains empty: there are no sample audio rows that
could be mistaken for real recordings or measured labels. Candidate phrases
are kept separately in `recording_prompts.csv` below.

## Pilot recording prompts

`recording_prompts.csv` contains 30 candidate prompts drawn from the first five
lessons in `assets/data/lessons.json` (10 words, 10 example sentences, and 10
dialogue lines). These are prompts for a controlled read-speech pilot, not
recordings or verified ASR references. A fluent speaker should review the
Kreyòl wording first. Participants should record each approved line once in a
quiet room using the same device and microphone settings where practical; keep
each utterance as a separate WAV. Do not include the prompt audio or another
speaker in the recorded clip.

Ask participants for explicit permission before recording. Assign pseudonymous
IDs, and assign each speaker to one split only. If only one speaker is
available, record all approved prompts and assign all that speaker's clips to
`test` for a one-time exploratory pilot. Do not tune prompts or normalization
against those results. This can reveal obvious recognition problems for that
voice and these prompts, but cannot measure performance on new speakers,
accents, or spontaneous conversation. Add a separate speaker later for a more
representative held-out evaluation. If several speakers are available, reserve
different speakers for `dev` and `test`.

## Import Mozilla Common Voice Haitian

Mozilla currently publishes Common Voice Scripted Speech 27.0 Haitian (`ht`)
through Mozilla Data Collective. Download that release, accept its displayed
terms, and extract it locally. Point the importer at the extracted directory
containing `test.tsv` and `clips/`. Keep the source archive out of Git. The
importer uses only the official speaker-disjoint `test.tsv`, converts selected
MP3s to 16 kHz mono WAV, hashes source speaker IDs, and omits demographic
metadata.

From `kreyola-backend` with the project virtual environment active:

```powershell
python scripts/import_common_voice.py `
  --source-dir ..\dataset\audio\asr_eval\common_voice_27_ht_source `
  --split test `
  --output ..\dataset\audio\asr_eval\common_voice_27_ht_test.csv
```

The importer requires PyAV, already installed with the backend's
`faster-whisper` requirements. It refuses to overwrite an existing manifest;
use `--overwrite` only when intentionally rebuilding the same import. The
manifest labels references `community_validated` because Common Voice uses
community votes; that is not equivalent to an independent KREYOLA expert
transcription. Review the imported rows and any low-confidence references
before interpreting WER/CER. Only Common Voice's validated test split is
imported, and its stated license is CC0-1.0; record the release and source URL
in any report.

To compare both local providers after importing and installing the optional
Oswald dependencies:

```powershell
python scripts/evaluate_asr.py `
  --manifest ..\dataset\audio\asr_eval\common_voice_27_ht_test.csv `
  --split test `
  --provider whisper_small=current `
  --provider oswald=services.asr.oswald:build_provider `
  --output ..\dataset\audio\asr_eval\results\common_voice_27_ht_comparison.json
```

Common Voice is scripted read speech, not spontaneous KREYOLA chat. Before
claiming the candidate is better, also check whether its training data overlap
the chosen Common Voice release; a public test set is not independent if the
model has already trained on it.

## Run a benchmark

From `kreyola-backend` with its virtual environment active:

```powershell
python scripts/evaluate_asr.py `
  --manifest ..\dataset\audio\asr_eval\manifest.csv `
  --split test `
  --provider whisper_small=current `
  --output ..\dataset\audio\asr_eval\results\whisper_small.json
```

To compare more than one implementation in one run, repeat `--provider`:

```powershell
python scripts/evaluate_asr.py `
  --manifest ..\dataset\audio\asr_eval\manifest.csv `
  --split test `
  --provider whisper_small=current `
  --provider oswald=services.asr.oswald:build_provider `
  --output ..\dataset\audio\asr_eval\results\comparison.json
```

A provider factory must return an object with `transcribe(Path)`, yielding text
or an object with a `text` field. This keeps model packages optional and avoids
changing the production provider just to benchmark a candidate. Set a model's
configuration before running its benchmark; do not change it midway through.
To prepare the Oswald candidate, install the optional dependencies from the
backend virtual environment. This downloads large PyTorch dependencies:

```powershell
python -m pip install -r requirements-asr-oswald.txt
```

The model weights are downloaded the first time it runs. Keep the first
candidate run separate from latency measurements because model loading and
downloads are not part of per-clip inference time.

## Metrics and interpretation

The output stores the reference, raw ASR text, normalized text, validation
status, elapsed time,
per-clip errors, aggregate metrics, and metrics grouped by pseudonymous speaker
and the `audio_quality` label. Raw WER/CER preserve case and
punctuation. The default normalized comparison folds case and punctuation,
collapses spacing, and preserves accents and internal apostrophes/hyphens; it
does not replace French-looking words with Kreyòl words. A custom
`--normalizer module:function` can be evaluated separately after the baseline.
WER/CER are micro-averaged across clips; model failures count as deletions
rather than disappearing from the denominator. These are transcription
metrics, not pronunciation scores.

Only report a model improvement after running candidates on the same
human-verified test clips and publishing both raw and normalized metrics,
latency, and failure counts. Community-validated Common Voice references must
be labelled as such and treated as preliminary unless independently reviewed.
Third-party WERs on different corpora are not a KREYOLA model comparison.

## Review the preliminary Common Voice run

`reports/cv27_transcript_review.csv` places each Common Voice reference beside
the Whisper and Oswald outputs. Listen to the local WAV at `audio_path` before
marking `reference_ok` or editing `corrected_reference`. Agreement between
models does not prove that a transcript is correct. The per-clip result JSONs
remain in the ignored local `results/` directory.

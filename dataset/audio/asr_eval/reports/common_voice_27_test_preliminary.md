# KREYOLA ASR comparison — Common Voice Haitian 27.0

Date: 2026-12-06  
Status: preliminary exploratory benchmark

## Dataset used

- Source: Mozilla Common Voice Scripted Speech 27.0, Haitian (`ht`), official
  `test.tsv` split.
- License shown by Mozilla: CC0-1.0.
- Test split: 5 clips, 1 pseudonymous speaker, 38 reference words, 173 reference
  characters.
- Dev split: 8 clips, 1 different pseudonymous speaker, 82 reference words,
  379 reference characters.
- Combined exploratory view: 13 clips, 2 speakers, 120 reference words. The
  official `dev` and `test` partitions remain separate in their manifests and
  result files; Mozilla assigns speakers to only one split.
- References are marked `community_validated`; they were not independently
  re-transcribed by KREYOLA for this run.
- MP3 clips were converted to mono 16 kHz PCM WAV. Original files and converted
  audio are excluded from Git; the local evaluation JSON is also ignored.

## Results

Both models ran successfully on all 13 clips across the separate dev and test
splits. Scores below use the default
normalization (case and punctuation ignored; accents retained).

| Model | WER | CER | Total inference time | Failed clips |
| --- | ---: | ---: | ---: | ---: |
| Oswald-ASR-0.6-V2, test, `num_beams=1` | 44.7% | 15.0% | 53.7 s | 0/5 |
| Faster-Whisper `base`, test | 102.6% | 56.6% | 7.2 s | 0/5 |
| Faster-Whisper `small`, test | 81.6% | 28.9% | 17.7 s | 0/5 |
| Oswald-ASR-0.6-V2, test | 39.5% | 12.1% | 171.6 s | 0/5 |
| Faster-Whisper `base`, dev | 97.6% | 44.1% | 21.4 s | 0/8 |
| Faster-Whisper `small`, dev | 82.9% | 26.4% | 49.8 s | 0/8 |
| Oswald-ASR-0.6-V2, dev | 37.8% | 7.4% | 392.1 s | 0/8 |
| Faster-Whisper `base`, dev + test | 99.2% | 48.0% | 28.6 s | 0/13 |
| Faster-Whisper `small`, dev + test | 82.5% | 27.2% | 67.5 s | 0/13 |
| Oswald-ASR-0.6-V2, dev + test | 38.3% | 8.9% | 563.7 s | 0/13 |

On the combined sample, Oswald's WER is 44.2 percentage points lower than
Faster-Whisper's. This remains an observation over only 13 clips and two
speakers, not a reliable estimate of general performance or a production
acceptance result. Oswald took 563.7 seconds of total clip inference time on
this CPU run (43.4 s per clip on average).

An additional five-clip test-only run with Oswald `num_beams=1` completed in
53.7 seconds (10.7 seconds per clip), compared with 171.6 seconds using four
beams. WER increased from 39.5% to 44.7%, and CER from 12.1% to 15.0% on this
tiny sample. This is a measurable speed/accuracy trade-off, not enough evidence
to change the default automatically; the setting is configurable through
`KREYOLA_OSWALD_NUM_BEAMS` (default 4).

The cached Faster-Whisper `base` model was also evaluated locally. It completed
all 13 clips in 28.6 seconds, but its combined WER was 99.2% and CER was 48.0%.
This small-model option is therefore not a suitable accuracy improvement for
the current demo, despite its lower latency.

## Limits and next evaluation

Thirteen clips from two speakers are still far too few to establish a general
ranking. The results are sensitive to the community-provided references and
cover scripted speech only. Keep Faster-Whisper as the application default for
now. Before considering an ASR switch, obtain a larger, independently reviewed
test set with more speakers, accents, longer utterances, and spontaneous speech;
then rerun both models on the same frozen test set. Verify whether the candidate
model's training data overlap the Common Voice release before treating this as
an independent benchmark.

Machine-readable per-clip outputs are at the ignored local paths
`dataset/audio/asr_eval/results/cv27_comparison.json` (test) and
`dataset/audio/asr_eval/results/cv27_dev_comparison.json` (dev).

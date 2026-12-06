# KREYOLA speech recognition (ASR)

## Current backend

The repository's active backend is **FastAPI** (`main.py`, started with
`fastapi dev main.py`). It does not currently contain Django or `manage.py`.
The ASR route is implemented in that existing backend to keep the app's current
architecture intact.

## Current capture format

Flutter's `VoiceRecordingService` records WAV at 24 kHz, mono. Android, iOS,
Windows, and other native targets save a temporary `.wav` file; Flutter Web
receives a browser Blob URL. The Flutter recorder now reads bytes from either
kind of recording and uploads those bytes. It continues to keep the local
playback action.

## Model and provider boundary

- Provider: Faster-Whisper 1.2.x, running locally in the backend process.
- Model: `small` by default (the local smoke test sounded less garbled than
  `base`); change with `KREYOLA_ASR_MODEL`.
- Language is explicitly `ht` (Haitian Creole); task is transcription, not
  translation. Whisper lists Haitian Creole as `ht`, but accuracy varies by
  language and must be validated with native speakers.
- CPU defaults: `KREYOLA_ASR_DEVICE=cpu` and
  `KREYOLA_ASR_COMPUTE_TYPE=int8`.
- `ASRProvider` and `get_asr_provider()` isolate model selection so a
  specialized model can replace Faster-Whisper without changing the HTTP route
  or Flutter client.
- An optional Oswald-ASR-0.6-V2 adapter is available for local comparisons.
  Select it for the backend process with `KREYOLA_ASR_PROVIDER=oswald`; restart
  the backend after changing this setting. Whisper remains the default when the
  variable is absent or set to `whisper`. Oswald's PyTorch/Transformers
  dependencies are kept in `requirements-asr-oswald.txt`, separate from the
  lightweight default stack. The current small CPU benchmark was substantially
  slower with Oswald, so selecting it does not imply that it is ready for a
  live demo; test it with the actual machine and recording first.
- Oswald decoding uses four beams by default. `KREYOLA_OSWALD_NUM_BEAMS=1`
  reduces decoding time at a small measured accuracy cost on the current tiny
  Common Voice test (53.7 s vs. 171.6 s for five clips; WER 44.7% vs. 39.5%).
  Treat this as a demo-time trade-off and verify it with the actual voice.
- No API key or per-request cloud speech service is used. The model weights
  are downloaded once from Hugging Face when cached/prepared; local inference
  then needs no external ASR service. Whisper model code and weights use MIT
  licensing; review any future fine-tuned model and its training data
  separately.

## Endpoint and validation

`POST /api/v1/audio/transcribe` accepts a multipart field named `file` with a
WAV recording. Current server limits are 10 MiB and 90 seconds. Empty, invalid,
silent/unrecognized, unsupported, oversized, unavailable-model, and request
timeout cases return explicit errors; no transcript is synthesized on failure.
Uploaded bytes are written to a temporary file and removed after processing.

Successful response:

```json
{"text":"Bonjou, kòman ou ye?","language":"ht","model":"base"}
```

## Install, prepare, run

From `kreyola-backend` with its virtual environment active:

```powershell
python -m pip install -r requirements.txt
python scripts/download_asr_model.py
fastapi dev main.py
```

To compare the optional Haitian Creole candidate without changing Flutter,
stop the backend, set the provider in that PowerShell session, and restart it:

```powershell
$env:KREYOLA_ASR_PROVIDER = "oswald"
fastapi dev main.py
```

Restart with `$env:KREYOLA_ASR_PROVIDER = "whisper"` (or remove the variable
with `Remove-Item Env:KREYOLA_ASR_PROVIDER`) to return to Faster-Whisper. The
first Oswald request may take longer while the model loads. Do not use the
13-clip Common Voice result as a production accuracy guarantee.

Model download requires Internet the first time. Thereafter, the local backend
can transcribe without reaching Gemini or another speech API. Flutter still
needs a network connection to upload the WAV to that backend. Running ASR
completely offline on a phone is a separate optimization and is not claimed by
this prototype.

To transcribe an existing local WAV:

```powershell
python scripts/transcribe_sample.py ..\assets\audio\onboarding_age_ht.wav
```

## Current smoke-test result (Whisper `small`)

The actual API was sent `assets/audio/onboarding_age_ht.wav` and returned HTTP
200. This bundled onboarding clip is generated speech; its known source text is:

> Ki laj ou genyen? Sa ap ede m chwazi egzanp ak leson ki pi bon pou ou.

The model returned:

> ki la jougien yen. Sa apedem choisi ekzemplak le son ki pi bon pou.

This confirms the end-to-end upload and inference path, not acceptable Haitian
Creole accuracy: word boundaries and spelling are poor, and the tail was
omitted. The transcript is shown as raw model output with a reminder to compare
it against the reference. It must not be used as a pronunciation grade. A
native-speaker recording set is needed before making an accuracy claim.

To test the API manually:

```powershell
curl.exe -X POST http://127.0.0.1:8000/api/v1/audio/transcribe `
  -F "file=@..\assets\audio\onboarding_age_ht.wav;type=audio/wav"
```

Run the mocked endpoint validation tests with:

```powershell
python -m unittest tests.test_asr_endpoint -v
```

## Validation limits

`assets/audio/onboarding_age_ht.wav` and the other current speech assets are
generated onboarding prompts, not learner recordings from native speakers.
They provide a repeatable pipeline smoke test only. A meaningful Kreyòl ASR
quality evaluation requires consented native-speaker recordings paired with
human-verified transcripts, including regional/accent variation and quiet/noisy
recording conditions. No pronunciation score is calculated from the transcript.

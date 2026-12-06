"""Run the configured ASR model against a local WAV sample."""

import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_DIR))

from services.asr.provider import get_asr_provider


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python scripts/transcribe_sample.py PATH_TO_WAV")
    audio_path = Path(sys.argv[1]).resolve()
    if not audio_path.is_file():
        raise SystemExit(f"Audio file not found: {audio_path}")
    result = get_asr_provider().transcribe(audio_path)
    print(f"Model: {result.model} | Language: {result.language}")
    print(result.text)


if __name__ == "__main__":
    main()

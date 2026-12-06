"""Exercise the real ASR HTTP endpoint with a bundled Haitian Creole WAV."""

import asyncio
import io
import json
import sys
from pathlib import Path

from starlette.datastructures import UploadFile

BACKEND_DIR = Path(__file__).resolve().parents[1]
PROJECT_DIR = BACKEND_DIR.parent
SAMPLE_WAV = PROJECT_DIR / "assets" / "audio" / "onboarding_age_ht.wav"
sys.path.insert(0, str(BACKEND_DIR))

import main  # noqa: E402


def main_smoke_test() -> None:
    audio = UploadFile(
        filename=SAMPLE_WAV.name,
        file=io.BytesIO(SAMPLE_WAV.read_bytes()),
    )
    result = asyncio.run(main.transcribe_audio(audio))
    print(json.dumps(result.model_dump(), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main_smoke_test()

"""Download/cache the configured ASR model before launching the API."""

import os

from faster_whisper import WhisperModel


def main() -> None:
    model_name = os.getenv("KREYOLA_ASR_MODEL", "small")
    device = os.getenv("KREYOLA_ASR_DEVICE", "cpu")
    compute_type = os.getenv("KREYOLA_ASR_COMPUTE_TYPE", "int8")
    WhisperModel(model_name, device=device, compute_type=compute_type)
    print(f"ASR model '{model_name}' is ready ({device}/{compute_type}).")


if __name__ == "__main__":
    main()

"""Optional Oswald Haitian Creole ASR adapter (Qwen3-ASR fine-tune).

The heavy Transformers/PyTorch dependencies are imported only when inference is
requested. This adapter is intended for benchmark runs first; it does not
replace the production Faster-Whisper provider automatically.
"""

from __future__ import annotations

import math
import os
import wave
from pathlib import Path
from threading import Lock

from services.asr.provider import (
    ASRUnavailableError,
    NoSpeechDetectedError,
    Transcription,
)


class OswaldQwenASR:
    """Lazy local adapter for jsbeaudry/Oswald-ASR-0.6-V2."""

    DEFAULT_MODEL = "jsbeaudry/Oswald-ASR-0.6-V2"

    def __init__(
        self,
        model_name: str | None = None,
        device_map: str | None = None,
        num_beams: int | None = None,
    ) -> None:
        self.model_name = model_name or os.getenv(
            "KREYOLA_OSWALD_ASR_MODEL", self.DEFAULT_MODEL
        )
        self.device_map = device_map or os.getenv(
            "KREYOLA_OSWALD_DEVICE_MAP", "auto"
        )
        self.num_beams = (
            num_beams
            if num_beams is not None
            else int(os.getenv("KREYOLA_OSWALD_NUM_BEAMS", "4"))
        )
        if not 1 <= self.num_beams <= 8:
            raise ValueError("KREYOLA_OSWALD_NUM_BEAMS must be between 1 and 8.")
        self._processor = None
        self._model = None
        self._lock = Lock()

    @staticmethod
    def max_new_tokens(duration_seconds: float) -> int:
        """Bound output to clip duration to reduce repeated hallucinated text."""
        return max(24, min(256, math.ceil(max(0.0, duration_seconds) * 6) + 12))

    def _load_model(self):
        if self._processor is not None and self._model is not None:
            return self._processor, self._model
        try:
            from transformers import AutoProcessor, Qwen3ASRForConditionalGeneration

            self._processor = AutoProcessor.from_pretrained(self.model_name)
            self._model = Qwen3ASRForConditionalGeneration.from_pretrained(
                self.model_name,
                device_map=self.device_map,
            )
            return self._processor, self._model
        except Exception as error:
            self._processor = None
            self._model = None
            raise ASRUnavailableError(
                "Oswald ASR could not be loaded. Install the optional PyTorch and "
                "Transformers dependencies, then download the model while online."
            ) from error

    @staticmethod
    def _duration_seconds(audio_path: Path) -> float:
        try:
            with wave.open(str(audio_path), "rb") as wav_file:
                frame_rate = wav_file.getframerate()
                return wav_file.getnframes() / frame_rate if frame_rate > 0 else 0.0
        except (wave.Error, OSError, EOFError):
            return 0.0

    def transcribe(self, audio_path: Path) -> Transcription:
        try:
            import torch

            with self._lock:
                processor, model = self._load_model()
                conversation = [[
                    {
                        "role": "user",
                        "content": [{"type": "audio", "path": str(audio_path)}],
                    },
                    {
                        "role": "assistant",
                        "content": [
                            {"type": "text", "text": "language Haitian Creole<asr_text>"}
                        ],
                    },
                ]]
                inputs = processor.apply_chat_template(
                    conversation,
                    tokenize=True,
                    return_dict=True,
                    continue_final_message=True,
                ).to(model.device, model.dtype)
                with torch.inference_mode():
                    generated = model.generate(
                        **inputs,
                        max_new_tokens=self.max_new_tokens(
                            self._duration_seconds(audio_path)
                        ),
                        num_beams=self.num_beams,
                    )
                prompt_length = inputs["input_ids"].shape[1]
                text = processor.decode(
                    generated[:, prompt_length:],
                    return_format="transcription_only",
                )[0].strip()
        except (ASRUnavailableError, NoSpeechDetectedError):
            raise
        except Exception as error:
            raise ASRUnavailableError(
                f"Oswald ASR failed to transcribe the audio: {error}"
            ) from error

        if not text:
            raise NoSpeechDetectedError("No speech was detected in this recording.")
        return Transcription(text=text, language="ht", model=self.model_name)


def build_provider() -> OswaldQwenASR:
    """Factory used by the benchmark CLI's provider plug-in option."""
    return OswaldQwenASR()

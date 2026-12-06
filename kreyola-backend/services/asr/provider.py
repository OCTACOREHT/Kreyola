"""Replaceable ASR provider interface and the local Whisper implementation."""

from __future__ import annotations

import os
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
from threading import Lock
from typing import Protocol


class ASRProvider(Protocol):
    def transcribe(self, audio_path: Path) -> "Transcription": ...


@dataclass(frozen=True)
class Transcription:
    text: str
    language: str
    model: str


class ASRUnavailableError(RuntimeError):
    """The selected model could not be loaded or executed."""


class NoSpeechDetectedError(RuntimeError):
    """The model did not detect any speech in the submitted recording."""


class FasterWhisperASR:
    """Local ASR adapter; model/provider can be swapped behind ASRProvider."""

    def __init__(
        self,
        model_name: str | None = None,
        device: str | None = None,
        compute_type: str | None = None,
    ) -> None:
        self.model_name = model_name or os.getenv("KREYOLA_ASR_MODEL", "small")
        self.device = device or os.getenv("KREYOLA_ASR_DEVICE", "cpu")
        self.compute_type = compute_type or os.getenv(
            "KREYOLA_ASR_COMPUTE_TYPE", "int8"
        )
        self._lock = Lock()

    @lru_cache(maxsize=1)
    def _load_model(self):
        try:
            from faster_whisper import WhisperModel

            return WhisperModel(
                self.model_name,
                device=self.device,
                compute_type=self.compute_type,
            )
        except Exception as error:
            raise ASRUnavailableError(
                "Whisper could not be loaded. Install the ASR requirements and "
                "download the configured model once while Internet is available."
            ) from error

    def transcribe(self, audio_path: Path) -> Transcription:
        try:
            with self._lock:
                model = self._load_model()
                segments, _info = model.transcribe(
                    str(audio_path),
                    language="ht",
                    task="transcribe",
                    beam_size=5,
                    vad_filter=True,
                    condition_on_previous_text=False,
                )
                text = " ".join(segment.text.strip() for segment in segments).strip()
        except ASRUnavailableError:
            raise
        except Exception as error:
            raise ASRUnavailableError("Whisper failed to transcribe the audio.") from error

        if not text:
            raise NoSpeechDetectedError("No speech was detected in this recording.")
        return Transcription(text=text, language="ht", model=self.model_name)


@lru_cache(maxsize=1)
def get_asr_provider() -> ASRProvider:
    """Return the ASR provider selected for this backend process.

    Restart the backend after changing KREYOLA_ASR_PROVIDER. Whisper remains
    the default; Oswald is an opt-in candidate for local comparison.
    """
    provider_name = os.getenv("KREYOLA_ASR_PROVIDER", "whisper").strip().lower()
    if provider_name in {"whisper", "faster-whisper", "faster_whisper"}:
        return FasterWhisperASR()
    if provider_name == "oswald":
        from services.asr.oswald import OswaldQwenASR

        return OswaldQwenASR()
    raise ASRUnavailableError(
        "Unsupported KREYOLA_ASR_PROVIDER. Choose 'whisper' or 'oswald'."
    )

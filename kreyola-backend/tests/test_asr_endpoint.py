import io
import os
import wave
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from fastapi.testclient import TestClient

import main
from services.asr.provider import (
    ASRUnavailableError,
    FasterWhisperASR,
    NoSpeechDetectedError,
    get_asr_provider,
)


def wav_bytes(seconds: int = 1) -> bytes:
    buffer = io.BytesIO()
    with wave.open(buffer, "wb") as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(24_000)
        output.writeframes(b"\x00\x00" * 24_000 * seconds)
    return buffer.getvalue()


class SpeechTranscriptionEndpointTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(main.app)

    def test_transcribes_valid_wav_using_replaceable_provider(self):
        provider = SimpleNamespace(
            transcribe=lambda audio_path: SimpleNamespace(
                text="Bonjou, kòman ou ye?", language="ht", model="base"
            )
        )
        with patch("main.get_asr_provider", return_value=provider):
            response = self.client.post(
                "/api/v1/audio/transcribe",
                files={"file": ("learner.wav", wav_bytes(), "audio/wav")},
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json(),
            {"text": "Bonjou, kòman ou ye?", "language": "ht", "model": "base"},
        )

    def test_rejects_unsupported_audio_type(self):
        response = self.client.post(
            "/api/v1/audio/transcribe",
            files={"file": ("learner.mp3", b"audio", "audio/mpeg")},
        )
        self.assertEqual(response.status_code, 415)

    def test_rejects_empty_recording(self):
        response = self.client.post(
            "/api/v1/audio/transcribe",
            files={"file": ("empty.wav", b"", "audio/wav")},
        )
        self.assertEqual(response.status_code, 400)

    def test_rejects_invalid_wav(self):
        response = self.client.post(
            "/api/v1/audio/transcribe",
            files={"file": ("broken.wav", b"not a wav", "audio/wav")},
        )
        self.assertEqual(response.status_code, 422)

    def test_rejects_oversized_recording(self):
        with patch.object(main, "ASR_MAX_UPLOAD_BYTES", 32):
            response = self.client.post(
                "/api/v1/audio/transcribe",
                files={"file": ("large.wav", wav_bytes(), "audio/wav")},
            )
        self.assertEqual(response.status_code, 413)

    def test_rejects_recording_over_duration_limit(self):
        with patch.object(main, "ASR_MAX_DURATION_SECONDS", 1):
            response = self.client.post(
                "/api/v1/audio/transcribe",
                files={"file": ("long.wav", wav_bytes(seconds=2), "audio/wav")},
            )
        self.assertEqual(response.status_code, 413)

    def test_reports_no_speech_without_fabricating_a_transcript(self):
        provider = SimpleNamespace(
            transcribe=lambda _audio_path: (_ for _ in ()).throw(
                NoSpeechDetectedError()
            )
        )
        with patch("main.get_asr_provider", return_value=provider):
            response = self.client.post(
                "/api/v1/audio/transcribe",
                files={"file": ("silence.wav", wav_bytes(), "audio/wav")},
            )

        self.assertEqual(response.status_code, 422)
        self.assertNotIn("text", response.json())

    def test_whisper_is_forced_to_transcribe_haitian_creole(self):
        segments = [SimpleNamespace(text=" Bonjou "), SimpleNamespace(text=" KREYOLA!")]
        model = SimpleNamespace(
            transcribe=lambda *args, **kwargs: (segments, SimpleNamespace())
        )
        adapter = FasterWhisperASR(model_name="small")
        with patch.object(adapter, "_load_model", return_value=model):
            result = adapter.transcribe(Path("sample.wav"))

        self.assertEqual(result.text, "Bonjou KREYOLA!")
        self.assertEqual(result.language, "ht")
        self.assertEqual(result.model, "small")


class ASRProviderSelectionTests(unittest.TestCase):
    def setUp(self):
        get_asr_provider.cache_clear()

    def tearDown(self):
        get_asr_provider.cache_clear()

    def test_whisper_remains_the_default_provider(self):
        with patch.dict(os.environ, {}, clear=True):
            provider = get_asr_provider()

        self.assertIsInstance(provider, FasterWhisperASR)

    def test_oswald_can_be_selected_without_loading_weights(self):
        with patch.dict(os.environ, {"KREYOLA_ASR_PROVIDER": "oswald"}):
            provider = get_asr_provider()

        self.assertEqual(type(provider).__name__, "OswaldQwenASR")

    def test_unknown_provider_fails_clearly(self):
        with patch.dict(os.environ, {"KREYOLA_ASR_PROVIDER": "unknown"}):
            with self.assertRaises(ASRUnavailableError):
                get_asr_provider()


if __name__ == "__main__":
    unittest.main()

import base64
import os
import unittest
from types import SimpleNamespace
from unittest.mock import patch

from fastapi.testclient import TestClient

import main
from schemas.chat import ChatReply, WelcomeRequest
from services import assistant


class WelcomePromptTests(unittest.TestCase):
    def test_prompt_personalizes_without_adding_a_fixed_display_text(self):
        prompt = assistant.build_welcome_prompt(
            WelcomeRequest(name="Ana", level="Debitan")
        )

        self.assertIn("Non elèv la: Ana.", prompt)
        self.assertIn("2 oswa 3 fraz sèlman", prompt)
        self.assertIn("pa mete tit", prompt)

    def test_generation_uses_gemini_output_as_transcript(self):
        response_data = {
            "text_ht": "Bonjou Ana! Ann aprann kreyòl ansanm.",
            "translation_fr": None,
            "emotion": "encouraging",
            "gesture": "wave",
            "exercise_ht": None,
        }
        fake_client = SimpleNamespace(
            interactions=SimpleNamespace(
                create=unittest.mock.Mock(
                    return_value=SimpleNamespace(output_text=response_data["text_ht"])
                )
            )
        )

        with (
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}),
            patch.object(assistant.genai, "Client", return_value=fake_client) as client,
        ):
            reply = assistant.generate_welcome(WelcomeRequest(name="Ana"))

        self.assertEqual(reply.text_ht, response_data["text_ht"])
        client.assert_called_once_with(
            api_key="test-key", http_options={"api_version": "v1beta"}
        )
        call = fake_client.interactions.create.call_args.kwargs
        self.assertEqual(call["model"], "gemini-3.8-flash")
        self.assertEqual(
            call["input"], assistant.build_welcome_prompt(WelcomeRequest(name="Ana"))
        )

    def test_generation_requires_gemini_api_key(self):
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(assistant.AssistantConfigurationError):
                assistant.generate_welcome(WelcomeRequest())

    def test_generation_uses_the_plain_interaction_output_text(self):
        greeting = "Bonjou Ana! Ann aprann ansanm."
        fake_client = SimpleNamespace(
            interactions=SimpleNamespace(
                create=unittest.mock.Mock(
                    return_value=SimpleNamespace(
                        output_text=greeting
                    )
                )
            )
        )

        with (
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}),
            patch.object(assistant.genai, "Client", return_value=fake_client),
        ):
            reply = assistant.generate_welcome(WelcomeRequest(name="Ana"))

        self.assertEqual(reply.text_ht, greeting)

    def test_speech_synthesizes_the_exact_text_as_wav(self):
        exact_text = "Bonjou Ana! Ann aprann kreyÃ²l ansanm."
        wav_data = b"RIFF\x00\x00\x00\x00WAVEaudio-data"
        fake_client = SimpleNamespace(
            interactions=SimpleNamespace(
                create=unittest.mock.Mock(
                    return_value=SimpleNamespace(
                        output_audio=SimpleNamespace(
                            data=base64.b64encode(wav_data).decode("ascii")
                        )
                    )
                )
            )
        )

        with (
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}),
            patch.object(
                assistant.genai, "Client", return_value=fake_client
            ) as client,
        ):
            audio = assistant.generate_speech(exact_text)

        self.assertEqual(audio, wav_data)
        client.assert_called_once_with(
            api_key="test-key", http_options={"api_version": "v1beta"}
        )
        call = fake_client.interactions.create.call_args.kwargs
        self.assertEqual(call["model"], "gemini-3.8-flash-lite-tts")
        self.assertEqual(call["input"], exact_text)
        self.assertEqual(call["generation_config"]["speech_config"][0]["voice"], "Kore")

    def test_speech_requires_gemini_api_key(self):
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(assistant.AssistantConfigurationError):
                assistant.generate_speech("Bonjou!")

    def test_speech_adds_requested_conversational_style(self):
        wav_data = b"RIFF\x00\x00\x00\x00WAVEaudio-data"
        fake_client = SimpleNamespace(
            interactions=SimpleNamespace(
                create=unittest.mock.Mock(
                    return_value=SimpleNamespace(
                        output_audio=SimpleNamespace(data=wav_data)
                    )
                )
            )
        )

        with (
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}),
            patch.object(assistant.genai, "Client", return_value=fake_client),
        ):
            assistant.generate_speech("Bonjou!", style="warm conversational tutor")

        call = fake_client.interactions.create.call_args.kwargs
        self.assertEqual(call["input"][0]["content"][0]["text"], "Bonjou!")
        self.assertEqual(
            call["input"][0]["content"][0]["annotations"],
            [{"type": "speech_metadata", "style": "warm conversational tutor"}],
        )


class WelcomeEndpointTests(unittest.TestCase):
    def test_endpoint_returns_the_generated_transcript_unchanged(self):
        reply = ChatReply(
            text_ht="Bonjou Ana! Ann aprann kreyòl ansanm.",
            emotion="encouraging",
            gesture="wave",
        )
        client = TestClient(main.app)

        with patch("main.generate_welcome", return_value=reply):
            response = client.post(
                "/api/v1/assistant/welcome",
                json={"name": "Ana", "level": "Debitan"},
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["text_ht"], reply.text_ht)

    def test_endpoint_rejects_an_empty_name(self):
        response = TestClient(main.app).post(
            "/api/v1/assistant/welcome", json={"name": ""}
        )

        self.assertEqual(response.status_code, 422)

    def test_audio_endpoint_returns_wav_for_the_exact_transcript(self):
        exact_text = "Bonjou Ana! Ann aprann ansanm."
        audio = b"RIFF\x00\x00\x00\x00WAVEaudio-data"

        with patch("main.generate_speech", return_value=audio) as synthesize:
            response = TestClient(main.app).post(
                "/api/v1/assistant/welcome/audio",
                json={"text_ht": exact_text},
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["content-type"], "audio/wav")
        self.assertEqual(response.content, audio)
        synthesize.assert_called_once_with(exact_text)

    def test_audio_endpoint_rejects_empty_transcript(self):
        response = TestClient(main.app).post(
            "/api/v1/assistant/welcome/audio", json={"text_ht": ""}
        )

        self.assertEqual(response.status_code, 422)


class LessonEndpointTests(unittest.TestCase):
    def test_api_serves_all_lessons_from_the_flutter_catalog(self):
        response = TestClient(main.app).get("/api/v1/lessons")

        self.assertEqual(response.status_code, 200)
        lessons = response.json()
        self.assertEqual(len(lessons), 10)
        self.assertEqual(lessons[0]["id"], "lesson_01_salitasyon")
        self.assertEqual(lessons[-1]["id"], "lesson_10_revizyon")

    def test_api_returns_a_lesson_by_its_shared_id(self):
        response = TestClient(main.app).get("/api/v1/lessons/lesson_04_fanmi")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["title_ht"], "Fanmi")

    def test_api_returns_404_for_an_unknown_lesson_id(self):
        response = TestClient(main.app).get("/api/v1/lessons/does_not_exist")

        self.assertEqual(response.status_code, 404)


if __name__ == "__main__":
    unittest.main()

import os
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from fastapi.testclient import TestClient

import main
from services import assistant, rag


class RagServiceTests(unittest.TestCase):
    def test_sanitize_fts_query_handles_punctuation(self):
        self.assertEqual(rag.sanitize_fts_query("Bonjou! Kòman ou ye?"), '"Bonjou" OR "Kòman" OR "ou" OR "ye"')
        self.assertEqual(rag.sanitize_fts_query("???"), "")

    def test_search_corpus_filters_by_level_and_verified(self):
        hits_a1 = rag.search_corpus("bonjou", level="A1", limit=5)
        self.assertGreaterEqual(len(hits_a1), 1)
        self.assertTrue(all(h["pedagogical_level"] == "A1" for h in hits_a1))

        hits_verified = rag.search_corpus("bonjou", verified_only=True, limit=5)
        self.assertTrue(all(h["is_verified_corpus_fact"] for h in hits_verified))


class RagAndOfflineEndpointTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(main.app)
        self._learned_tempdir = tempfile.TemporaryDirectory()
        isolated_db = Path(self._learned_tempdir.name) / "learned.sqlite"
        self._learned_db_patcher = patch.object(rag, "DEFAULT_LEARNED_DB_PATH", isolated_db)
        self._learned_db_patcher.start()
        self.addCleanup(self._learned_db_patcher.stop)
        self.addCleanup(self._learned_tempdir.cleanup)

    def test_rag_search_endpoint_returns_results(self):
        resp = self.client.get("/api/v1/rag/search", params={"q": "bonjou", "level": "A1"})
        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertEqual(body["level"], "A1")
        self.assertGreaterEqual(len(body["results"]), 1)
        self.assertIn("sources", body["results"][0])

    def test_assistant_chat_injects_rag_context_and_returns_citations(self):
        fake_response = SimpleNamespace(
            raise_for_status=lambda: None,
            json=lambda: {
                "candidates": [
                    {
                        "content": {
                            "parts": [
                                {"text": "Bonjou Wanguy! Nou di bonjou le maten."}
                            ]
                        }
                    }
                ]
            },
        )
        with (
            patch.dict(
                os.environ,
                {"GEMINI_API_KEY": "test-key", "KREYOLA_OFFLINE_ONLY": "false"},
                clear=True,
            ),
            patch.object(assistant.httpx, "post", return_value=fake_response) as post_mock,
        ):
            resp = self.client.post(
                "/api/v1/assistant/chat",
                json={
                    "message_ht": "Kijan m di bonjou?",
                    "name": "Wanguy",
                    "age": 17,
                    "level": "Debitan",
                    "goal": "lekòl",
                    "current_lesson_id": "lesson_01_salitasyon",
                    "recent_errors": ["bonjou vs bonswa"],
                },
            )

        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertEqual(body["mode"], "gemini")
        self.assertEqual(body["text_ht"], "Bonjou Wanguy! Nou di bonjou le maten.")
        self.assertGreaterEqual(len(body["citations"]), 1)

        sent_payload = post_mock.call_args.kwargs["json"]
        sent_prompt = sent_payload["contents"][0]["parts"][0]["text"]
        self.assertIn("Non: Wanguy", sent_prompt)
        self.assertIn("bonjou vs bonswa", sent_prompt)
        self.assertIn("Referans kòpis KREYOLA (RAG):", sent_prompt)

    def test_assistant_chat_works_purely_offline_via_rag(self):
        with patch.dict(os.environ, {"KREYOLA_OFFLINE_ONLY": "true"}, clear=True):
            resp = self.client.post(
                "/api/v1/assistant/chat",
                json={
                    "message_ht": "bonjou",
                    "name": "Wanguy",
                    "level": "Debitan",
                },
            )
        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertEqual(body["mode"], "rag_offline")
        self.assertIn("Bonjou Wanguy!", body["text_ht"])
        self.assertGreaterEqual(len(body["citations"]), 1)

    def test_assistant_chat_falls_back_to_rag_offline_when_gemini_fails(self):
        with (
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}, clear=True),
            patch.object(assistant.httpx, "post", side_effect=RuntimeError("no internet")),
        ):
            resp = self.client.post(
                "/api/v1/assistant/chat",
                json={
                    "message_ht": "Je ne comprends pas",
                    "name": "Rod",
                    "level": "Debitan",
                },
            )
        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertEqual(body["mode"], "rag_offline")
        self.assertIn("Mwen pa konprann", body["text_ht"])

    def test_translation_question_does_not_get_a_random_rag_match(self):
        with (
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}, clear=True),
            patch.object(assistant.httpx, "post", side_effect=RuntimeError("no internet")),
        ):
            resp = self.client.post(
                "/api/v1/assistant/chat",
                json={
                    "message_ht": "Koman mwen kapab di Allumer en kreyol ?",
                    "name": "Rodjensky",
                    "level": "Debitan",
                },
            )

        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertEqual(body["mode"], "rag_offline")
        self.assertIn("limen", body["text_ht"].casefold())
        self.assertNotIn("kapab", body["text_ht"].casefold())

    def test_unknown_translation_fails_closed_instead_of_using_rag(self):
        with patch.dict(os.environ, {"KREYOLA_OFFLINE_ONLY": "true"}, clear=True):
            resp = self.client.post(
                "/api/v1/assistant/chat",
                json={
                    "message_ht": "Kijan mwen di flibbertigibbet an kreyol?",
                    "level": "Debitan",
                },
            )

        self.assertEqual(resp.status_code, 200)
        self.assertIn("Mwen poko jwenn", resp.json()["text_ht"])

    def test_assistant_chat_uses_local_llama_server_when_configured(self):
        fake_response = SimpleNamespace(
            raise_for_status=lambda: None,
            json=lambda: {
                "choices": [{"message": {"content": "Bonjou! Sèvi ak bonjou le maten."}}]
            },
        )
        with (
            patch.dict(
                os.environ,
                {"KREYOLA_LOCAL_LLM_URL": "http://127.0.0.1:8080/v1/chat/completions"},
                clear=True,
            ),
            patch.object(assistant.httpx, "post", return_value=fake_response) as post_mock,
        ):
            resp = self.client.post(
                "/api/v1/assistant/chat",
                json={"message_ht": "bonjou", "level": "Debitan"},
            )
        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertEqual(body["mode"], "local_llm")
        self.assertEqual(body["text_ht"], "Bonjou! Sèvi ak bonjou le maten.")
        post_mock.assert_called_once()

    def test_offline_manifest_and_pack_endpoints(self):
        manifest_resp = self.client.get("/api/v1/offline/manifest")
        self.assertEqual(manifest_resp.status_code, 200)
        manifest = manifest_resp.json()
        self.assertEqual(manifest["sqlite_database"]["table_counts"]["lexicon"], 2039)

        pack_resp = self.client.get("/api/v1/offline/packs/lessons_a1")
        self.assertEqual(pack_resp.status_code, 200)
        self.assertEqual(pack_resp.json()["pedagogical_level"], "A1")

        missing_resp = self.client.get("/api/v1/offline/packs/does_not_exist")
        self.assertEqual(missing_resp.status_code, 404)

    def test_health_reports_real_internet_and_active_source(self):
        with (
            patch.object(main, "_has_internet", return_value=True),
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}, clear=True),
        ):
            online_resp = self.client.get("/api/v1/health")
        self.assertEqual(online_resp.status_code, 200)
        self.assertTrue(online_resp.json()["internet"])
        self.assertEqual(online_resp.json()["active_source"], "gemini_api")

        with (
            patch.object(main, "_has_internet", return_value=False),
            patch.dict(os.environ, {"GEMINI_API_KEY": "test-key"}, clear=True),
        ):
            offline_resp = self.client.get("/api/v1/health")
        self.assertEqual(offline_resp.status_code, 200)
        self.assertFalse(offline_resp.json()["internet"])
        self.assertEqual(offline_resp.json()["active_source"], "local_rag_sqlite")

    def test_offline_learns_from_online_gemini_replies(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            learned_db = Path(tmpdir) / "learned.sqlite"
            fake_response = SimpleNamespace(
                raise_for_status=lambda: None,
                json=lambda: {
                    "candidates": [
                        {
                            "content": {
                                "parts": [
                                    {
                                        "text": "Padkwa Rod! Mwen toujou la pou m ede w pale kreyòl."
                                    }
                                ]
                            }
                        }
                    ]
                },
            )
            with (
                patch.object(rag, "DEFAULT_LEARNED_DB_PATH", learned_db),
                patch.dict(
                    os.environ,
                    {"GEMINI_API_KEY": "test-key", "KREYOLA_OFFLINE_ONLY": "false"},
                    clear=True,
                ),
                patch.object(assistant.httpx, "post", return_value=fake_response),
            ):
                online_resp = self.client.post(
                    "/api/v1/assistant/chat",
                    json={"message_ht": "Mèsi pou èd ou", "name": "Rod", "level": "Debitan"},
                )
            self.assertEqual(online_resp.status_code, 200)
            self.assertEqual(online_resp.json()["mode"], "gemini")

            with (
                patch.object(rag, "DEFAULT_LEARNED_DB_PATH", learned_db),
                patch.dict(os.environ, {"KREYOLA_OFFLINE_ONLY": "true"}, clear=True),
            ):
                offline_resp = self.client.post(
                    "/api/v1/assistant/chat",
                    json={"message_ht": "Mèsi pou èd ou", "name": "Rod", "level": "Debitan"},
                )
            self.assertEqual(offline_resp.status_code, 200)
            self.assertEqual(offline_resp.json()["mode"], "rag_offline")
            self.assertEqual(
                offline_resp.json()["text_ht"],
                "Padkwa Rod! Mwen toujou la pou m ede w pale kreyòl.",
            )


if __name__ == "__main__":
    unittest.main()

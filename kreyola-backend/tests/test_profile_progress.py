import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

import main
from services import progress


class ProfileProgressEndpointTests(unittest.TestCase):
    def setUp(self):
        self.tmpdir = tempfile.TemporaryDirectory()
        self.db_path = Path(self.tmpdir.name) / "test_progress.sqlite"
        self.client = TestClient(main.app)

    def tearDown(self):
        self.tmpdir.cleanup()

    def test_profile_lifecycle_and_lesson_unlocking(self):
        with patch.object(progress, "DEFAULT_PROGRESS_DB_PATH", self.db_path):
            # 1. Create profile
            create_resp = self.client.post(
                "/api/v1/profile",
                json={
                    "user_id": "wanguy_01",
                    "name": "Wanguy",
                    "age": 17,
                    "goal": "lekòl ak etid",
                    "level": "Debitan",
                },
            )
            self.assertEqual(create_resp.status_code, 200)
            body = create_resp.json()
            self.assertEqual(body["xp"], 0)
            self.assertEqual(body["unlocked_lesson_ids"], ["lesson_01_salitasyon"])
            self.assertEqual(body["next_lesson_id"], "lesson_01_salitasyon")
            self.assertEqual(body["progress_percent"], 0.0)

            # 2. Failed attempt records mistakes without unlocking next lesson
            fail_resp = self.client.post(
                "/api/v1/profile/wanguy_01/lessons/complete",
                json={
                    "lesson_id": "lesson_01_salitasyon",
                    "score_percent": 40,
                    "mistakes": ["bonjou vs bonswa"],
                },
            )
            self.assertEqual(fail_resp.status_code, 200)
            fail_body = fail_resp.json()
            self.assertEqual(fail_body["completed_lesson_ids"], [])
            self.assertEqual(fail_body["recent_errors"], ["bonjou vs bonswa"])
            self.assertEqual(fail_body["unlocked_lesson_ids"], ["lesson_01_salitasyon"])

            # 3. Passing attempt awards XP, unlocks lesson 02, and grants badge
            pass_resp = self.client.post(
                "/api/v1/profile/wanguy_01/lessons/complete",
                json={
                    "lesson_id": "lesson_01_salitasyon",
                    "score_percent": 90,
                    "mistakes": [],
                },
            )
            self.assertEqual(pass_resp.status_code, 200)
            pass_body = pass_resp.json()
            self.assertEqual(pass_body["completed_lesson_ids"], ["lesson_01_salitasyon"])
            self.assertIn("lesson_02_prezantasyon", pass_body["unlocked_lesson_ids"])
            self.assertIn("Premye Pa", pass_body["badges"])
            self.assertGreater(pass_body["xp"], 0)
            self.assertEqual(pass_body["progress_percent"], 10.0)
            self.assertEqual(pass_body["next_lesson_id"], "lesson_02_prezantasyon")

            # 4. Unknown profile returns 404
            missing_resp = self.client.get("/api/v1/profile/unknown_user")
            self.assertEqual(missing_resp.status_code, 404)


if __name__ == "__main__":
    unittest.main()

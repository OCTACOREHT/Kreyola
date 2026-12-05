"""Isolated CLI tests; synthetic reviewer decisions exist only in temp files."""

from __future__ import annotations

import csv
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "dataset" / "scripts" / "apply_review_batch.py"
DRAFT = ROOT / "dataset" / "data" / "processed" / "corpus_draft.json"
BATCH = ROOT / "dataset" / "data" / "processed" / "review_batches" / "kaikki_review_batch_001.csv"


class ApplyReviewBatchTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.temp = Path(self.temp_dir.name)
        self.draft_path = self.temp / "draft.json"
        self.batch_path = self.temp / "batch.csv"
        self.output_path = self.temp / "result.json"
        self.draft = json.loads(DRAFT.read_text(encoding="utf-8"))
        self.draft_path.write_text(json.dumps(self.draft, ensure_ascii=False), encoding="utf-8")
        with BATCH.open("r", encoding="utf-8-sig", newline="") as stream:
            rows = list(csv.DictReader(stream))
        by_id = {item["id"]: item for item in self.draft["lexicon"]}
        self.row = next(
            row for row in rows
            if by_id[row["candidate_id"]]["examples"]
            and by_id[row["candidate_id"]]["pronunciation"]["ipa"]
        )
        self.record = by_id[self.row["candidate_id"]]

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def write_batch(self, row: dict[str, str]) -> None:
        with self.batch_path.open("w", encoding="utf-8-sig", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=list(row))
            writer.writeheader()
            writer.writerow(row)

    def run_import(self) -> subprocess.CompletedProcess[str]:
        return subprocess.run(
            [
                sys.executable, str(SCRIPT), "--draft", str(self.draft_path),
                "--batch", str(self.batch_path), "--output", str(self.output_path),
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            check=False,
        )

    def test_complete_synthetic_review_creates_copy_only(self) -> None:
        self.row.update({
            "orthography_review": "pass",
            "meaning_review": "pass",
            "part_of_speech_review": "pass",
            "examples_review": "pass",
            "pronunciation_review": "pass",
            "decision": "VALIDATED",
            "reviewer_id": "test-only-reviewer",
            "review_date": "2026-12-05",
            "review_notes": "Synthetic test fixture; not a real linguistic review.",
        })
        self.write_batch(self.row)

        result = self.run_import()

        self.assertEqual(result.returncode, 0, result.stderr)
        updated = json.loads(self.output_path.read_text(encoding="utf-8"))
        updated_record = next(item for item in updated["lexicon"] if item["id"] == self.record["id"])
        untouched_draft = json.loads(self.draft_path.read_text(encoding="utf-8"))
        original_record = next(item for item in untouched_draft["lexicon"] if item["id"] == self.record["id"])
        self.assertEqual(updated_record["validation"]["status"], "VALIDATED")
        self.assertEqual(original_record["validation"]["status"], "REVIEW_REQUIRED")

    def test_incomplete_validation_does_not_write_output(self) -> None:
        self.row.update({
            "orthography_review": "pass",
            "meaning_review": "pass",
            "part_of_speech_review": "not_checked",
            "examples_review": "pass",
            "pronunciation_review": "pass",
            "decision": "VALIDATED",
            "reviewer_id": "test-only-reviewer",
            "review_date": "2026-12-05",
        })
        self.write_batch(self.row)

        result = self.run_import()

        self.assertNotEqual(result.returncode, 0)
        self.assertIn("requires pass", result.stderr)
        self.assertFalse(self.output_path.exists())


if __name__ == "__main__":
    unittest.main()

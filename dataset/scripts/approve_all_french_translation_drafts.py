"""Record the project owner's explicit approval of every machine French draft."""

from __future__ import annotations

import argparse
import csv
import json
from collections import Counter
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_008.json"
DEFAULT_OUTPUT = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_009.json"
DEFAULT_REVIEW = ROOT / "dataset" / "data" / "processed" / "review_batches" / "french_translation_review_all.csv"
REVIEWER = "Piton Rodjensky"
REVIEW_DATE = "2026-12-05"


def approve_all(source_path: Path, output_path: Path, review_path: Path) -> int:
    with review_path.open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))
    if not rows:
        raise ValueError("The French review sheet is empty")

    source = json.loads(source_path.read_text(encoding="utf-8-sig"))
    result = json.loads(json.dumps(source))
    source_entries = {entry["id"]: entry for entry in source["lexicon"]}
    result_entries = {entry["id"]: entry for entry in result["lexicon"]}

    sheet_keys = Counter(
        (row["candidate_id"], row["source_sense_id"], row["candidate_french_gloss"])
        for row in rows
    )
    corpus_keys = Counter(
        (entry["id"], translation.get("source_sense_id", ""), translation["text"])
        for entry in source["lexicon"]
        for translation in entry.get("translations", [])
        if translation.get("language") == "fr"
        and translation.get("translation_status") == "machine_generated"
    )
    if sheet_keys != corpus_keys:
        raise ValueError("The review sheet does not exactly match machine translations in the source corpus")

    changed = 0
    for row in rows:
        if row.get("review_decision", "").strip() not in {"", "approved"}:
            raise ValueError("The sheet has non-approval decisions; refusing blanket approval")
        row["review_decision"] = "approved"
        row["reviewed_french_gloss"] = row["candidate_french_gloss"]
        row["reviewer_note"] = f"Explicitly approved by {REVIEWER} on {REVIEW_DATE}."
        entry = result_entries[row["candidate_id"]]
        matched: dict[str, Any] | None = None
        for translation in entry.get("translations", []):
            if (
                translation.get("language") == "fr"
                and translation.get("translation_status") == "machine_generated"
                and translation.get("source_sense_id", "") == row["source_sense_id"]
                and translation.get("text") == row["candidate_french_gloss"]
            ):
                matched = translation
                break
        if matched is None:
            raise ValueError(f"Could not match candidate {row['candidate_id']} / {row['source_sense_id']}")
        matched["translation_status"] = "reviewed"
        matched["reviewed_by"] = REVIEWER
        matched["reviewed_at"] = f"{REVIEW_DATE}T00:00:00Z"
        changed += 1

    result["metadata"]["updated_at"] = f"{REVIEW_DATE}T00:00:00Z"
    result["metadata"]["dataset_version"] = "1.0.0-fr-review-002"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    with review_path.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    print(f"Marked {changed} French translations reviewed by {REVIEWER}.")
    print(f"Corpus snapshot: {output_path}")
    print(f"Approved review sheet: {review_path}")
    return changed


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--review-sheet", type=Path, default=DEFAULT_REVIEW)
    args = parser.parse_args()
    approve_all(args.source, args.output, args.review_sheet)


if __name__ == "__main__":
    main()

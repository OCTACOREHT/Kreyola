"""Apply completed human decisions to a new corpus copy, never to the source draft."""

from __future__ import annotations

import argparse
import copy
import csv
import json
from datetime import date
from pathlib import Path

from validate_corpus_draft import validate_document


ROOT = Path(__file__).resolve().parents[2]
DRAFT_PATH = ROOT / "dataset" / "data" / "processed" / "corpus_draft.json"
BATCH_PATH = ROOT / "dataset" / "data" / "processed" / "review_batches" / "kaikki_review_batch_001.csv"
OUTPUT_PATH = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_001.json"
DECISIONS = {"VALIDATED", "REVIEW_REQUIRED", "REJECTED"}
CHECK_FIELDS = {
    "orthography_review": "orthography",
    "meaning_review": "meaning",
    "part_of_speech_review": "part_of_speech",
    "examples_review": "example_quality",
    "pronunciation_review": "pronunciation",
}
CHECK_VALUES = {"pass", "fail", "not_checked"}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--draft", type=Path, default=DRAFT_PATH)
    parser.add_argument("--batch", type=Path, default=BATCH_PATH)
    parser.add_argument("--output", type=Path, default=OUTPUT_PATH)
    parser.add_argument("--check-only", action="store_true")
    args = parser.parse_args()

    source = json.loads(args.draft.read_text(encoding="utf-8"))
    candidate_by_id = {entry["id"]: entry for entry in source["lexicon"]}
    with args.batch.open("r", encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))

    if len({row.get("candidate_id", "") for row in rows}) != len(rows):
        raise ValueError("CSV contains duplicate candidate IDs")

    changes = []
    for row_number, row in enumerate(rows, start=2):
        candidate_id = row.get("candidate_id", "")
        if candidate_id not in candidate_by_id:
            raise ValueError(f"CSV row {row_number}: candidate ID does not exist in the draft")
        original = candidate_by_id[candidate_id]
        if row.get("validation_before") != original["validation"]["status"]:
            raise ValueError(f"CSV row {row_number}: stale validation_before value")
        for column in CHECK_FIELDS:
            value = row.get(column, "").strip()
            if value and value not in CHECK_VALUES:
                raise ValueError(f"CSV row {row_number}: {column} must be pass, fail or not_checked")

        decision = row.get("decision", "").strip()
        if not decision:
            continue
        if decision not in DECISIONS:
            raise ValueError(f"CSV row {row_number}: unsupported decision {decision!r}")
        reviewer = row.get("reviewer_id", "").strip()
        review_date = row.get("review_date", "").strip()
        if not reviewer or not review_date:
            raise ValueError(f"CSV row {row_number}: reviewer_id and review_date are required")
        date.fromisoformat(review_date)
        notes = row.get("review_notes", "").strip()
        if decision == "REJECTED" and not notes:
            raise ValueError(f"CSV row {row_number}: REJECTED requires a reason in review_notes")

        checks = {column: row.get(column, "").strip() or "not_checked" for column in CHECK_FIELDS}
        has_examples = bool(original["examples"])
        has_pronunciation = bool(original["pronunciation"].get("ipa"))
        if decision == "VALIDATED":
            required_checks = ["orthography_review", "meaning_review", "part_of_speech_review"]
            if has_examples:
                required_checks.append("examples_review")
            if has_pronunciation:
                required_checks.append("pronunciation_review")
            failed = [column for column in required_checks if checks[column] != "pass"]
            if failed:
                raise ValueError(
                    f"CSV row {row_number}: VALIDATED requires pass for {', '.join(failed)}"
                )
        changes.append((row, decision, checks, review_date, reviewer, notes))

    if not changes:
        print(f"No review decisions found in {args.batch}; no corpus output was written.")
        return
    if args.check_only:
        print(f"Review batch is ready to apply: {len(changes)} decision(s); no files were written.")
        return

    result = copy.deepcopy(source)
    result_by_id = {entry["id"]: entry for entry in result["lexicon"]}
    review_dates = []
    for row, decision, checks, review_date, reviewer, notes in changes:
        entry = result_by_id[row["candidate_id"]]
        old_term = entry["term_ht"]
        corrections = []
        corrected_term = row.get("corrected_term_ht", "").strip()
        if decision == "VALIDATED" and corrected_term and corrected_term != old_term:
            corrections.append(f"term_ht: {old_term!r} -> {corrected_term!r}")
            entry["term_ht"] = corrected_term
        definition_ht = row.get("definition_ht", "").strip()
        if decision == "VALIDATED" and definition_ht:
            value = {"text": definition_ht, "language": "ht"}
            if value not in entry["definitions"]:
                corrections.append("ajout d'une définition en créole haïtien")
                entry["definitions"].append(value)
        translation_fr = row.get("translation_fr", "").strip()
        if decision == "VALIDATED" and translation_fr:
            value = {"language": "fr", "text": translation_fr}
            if value not in entry["translations"]:
                corrections.append("ajout d'une traduction française")
                entry["translations"].append(value)

        final_notes = " ".join(part for part in [notes, "; ".join(corrections)] if part)
        entry["validation"] = {
            "status": decision,
            "reviewer_id": reviewer,
            "reviewed_at": f"{review_date}T00:00:00Z",
            "review_notes": final_notes,
            "checks": {
                "orthography": checks["orthography_review"],
                "meaning": checks["meaning_review"],
                "grammar": "not_checked",
                "part_of_speech": checks["part_of_speech_review"],
                "example_quality": checks["examples_review"] if entry["examples"] else "not_checked",
                "pronunciation": checks["pronunciation_review"] if entry["pronunciation"].get("ipa") else "not_checked",
                "provenance": "pass",
                "license": "pass",
            },
        }
        review_dates.append(review_date)

    latest_review_date = max(review_dates)
    result["metadata"]["updated_at"] = f"{latest_review_date}T00:00:00Z"
    result["metadata"]["dataset_version"] = "1.0.0-review-001"
    validate_document(result)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Applied {len(changes)} review decision(s) to a new copy: {args.output}")
    print("Original draft and source files were not modified.")


if __name__ == "__main__":
    main()

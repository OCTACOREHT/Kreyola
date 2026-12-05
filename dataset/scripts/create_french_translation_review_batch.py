"""Create a small, editable review batch from French translation candidates."""

from __future__ import annotations

import argparse
import csv
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "dataset" / "data" / "processed" / "french_translation_candidates_001.csv"
OUTPUT_DIR = ROOT / "dataset" / "data" / "processed" / "review_batches"
BATCH_SIZE = 50


def create_batch(batch_number: int, batch_size: int = BATCH_SIZE) -> Path:
    if batch_number < 1 or batch_size < 1:
        raise ValueError("Batch number and size must be positive")

    with SOURCE.open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))
    rows.sort(
        key=lambda row: (
            row["term_ht"].casefold(),
            row["source_english_gloss"].casefold(),
            row["source_sense_id"],
        )
    )
    start = (batch_number - 1) * batch_size
    selected = rows[start : start + batch_size]
    if not selected:
        raise ValueError(f"No candidates found for batch {batch_number}")

    for row in selected:
        row["review_decision"] = ""
        row["reviewed_french_gloss"] = ""
        row["reviewer_note"] = ""

    output = OUTPUT_DIR / f"french_translation_review_batch_{batch_number:03}.csv"
    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(selected[0]))
        writer.writeheader()
        writer.writerows(selected)
    print(f"Created {len(selected)} review rows: {output}")
    return output


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--batch-number", type=int, default=1)
    parser.add_argument("--batch-size", type=int, default=BATCH_SIZE)
    args = parser.parse_args()
    create_batch(args.batch_number, args.batch_size)


if __name__ == "__main__":
    main()

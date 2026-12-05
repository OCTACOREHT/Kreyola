"""Create one editable review sheet for every machine-generated French sense."""

from __future__ import annotations

import argparse
import csv
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "dataset" / "data" / "processed" / "french_translation_candidates_001.csv"
OUTPUT = ROOT / "dataset" / "data" / "processed" / "review_batches" / "french_translation_review_all.csv"


def create_review_file(source: Path = SOURCE, output: Path = OUTPUT) -> int:
    with source.open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))
    rows.sort(
        key=lambda row: (
            row["term_ht"].casefold(),
            row["source_english_gloss"].casefold(),
            row["source_sense_id"],
        )
    )
    for row in rows:
        row["review_decision"] = ""
        row["reviewed_french_gloss"] = ""
        row["reviewer_note"] = ""

    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    print(f"Created {len(rows)} review rows: {output}")
    return len(rows)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=SOURCE)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    args = parser.parse_args()
    create_review_file(args.source, args.output)


if __name__ == "__main__":
    main()

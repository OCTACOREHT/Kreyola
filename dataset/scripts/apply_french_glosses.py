"""Add reviewer-approved French glosses in a new corpus snapshot."""

from __future__ import annotations

import argparse
import copy
import json
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_006.json"
DEFAULT_OUTPUT = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_007.json"
REVIEWER = "Piton Rodjensky"
REVIEW_DATE = "2026-12-05"

# These glosses were proposed in the review conversation and explicitly
# approved by the project owner. The English source definitions stay intact.
APPROVED_GLOSSES: dict[str, list[str]] = {
    "lex-da479cd8e25770c1": ["gaucher / gauchère"],
    "lex-7e4c8e5fee5a4c6b": ["facile"],
    "lex-49915e0d7d4b402e": ["allons… / faisons… selon le contexte"],
    "lex-18f6533505b10fe7": ["combien"],
    "lex-9513229d43597826": ["ne… pas", "pas / étape"],
    "lex-59c1048558a4572e": ["seulement"],
    "lex-094a367b026246fb": ["le / la / les", "lent / lente"],
    "lex-52d9175ffa81e924": ["un / une (article indéfini)"],
}


def apply(source_path: Path, output_path: Path) -> int:
    source = json.loads(source_path.read_text(encoding="utf-8-sig"))
    result = copy.deepcopy(source)
    entries = {entry["id"]: entry for entry in result["lexicon"]}
    if not set(APPROVED_GLOSSES).issubset(entries):
        raise ValueError("One or more approved glossary IDs are missing from the source corpus")

    for entry_id, french_glosses in APPROVED_GLOSSES.items():
        entry: dict[str, Any] = entries[entry_id]
        if entry.get("validation", {}).get("status") != "VALIDATED":
            raise ValueError(f"Entry {entry_id} is not VALIDATED")
        if any(item.get("language") == "fr" for item in entry.get("translations", [])):
            raise ValueError(f"Entry {entry_id} already contains a French translation")
        definitions = entry.get("definitions", [])
        if len(definitions) != len(french_glosses):
            raise ValueError(
                f"Entry {entry_id} has {len(definitions)} definitions but "
                f"{len(french_glosses)} approved French glosses"
            )
        entry.setdefault("translations", []).extend(
            {
                "language": "fr",
                "text": text,
                "translation_status": "reviewed",
                "translator": REVIEWER,
            }
            for text in french_glosses
        )
        validation = entry["validation"]
        validation["reviewer_id"] = REVIEWER
        validation["reviewed_at"] = f"{REVIEW_DATE}T00:00:00Z"
        note = (
            f"French glosses explicitly approved by {REVIEWER} on {REVIEW_DATE}. "
            "Original English source definitions retained."
        )
        previous = validation.get("review_notes", "").strip()
        validation["review_notes"] = " ".join(part for part in (previous, note) if part)

    result["metadata"]["updated_at"] = f"{REVIEW_DATE}T00:00:00Z"
    result["metadata"]["dataset_version"] = "1.0.0-fr-review-001"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return len(APPROVED_GLOSSES)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    count = apply(args.source, args.output)
    print(f"Added approved French glosses to {count} entries: {args.output}")


if __name__ == "__main__":
    main()

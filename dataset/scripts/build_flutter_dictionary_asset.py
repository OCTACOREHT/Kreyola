"""Build the offline Flutter dictionary projection from the approved corpus."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_009.json"
DEFAULT_OUTPUT = ROOT / "assets" / "data" / "kreyola_validated_words.json"
EXPECTED_STATUS = "VALIDATED"


def project_entry(entry: dict[str, Any]) -> dict[str, Any]:
    sources = entry.get("sources", [])
    source_refs = []
    for source in sources:
        citation = source.get("citation") or source.get("source_id") or ""
        license_name = source.get("license")
        display_source = citation
        if license_name:
            display_source = f"{citation} ({license_name})"
        source_refs.append(
            {
                "source": display_source,
                "source_url": source.get("url", ""),
            }
        )

    definitions = []
    entry_definitions = entry.get("definitions", [])
    french_glosses = [
        item.get("text", "")
        for item in entry.get("translations", [])
        if item.get("language") == "fr" and item.get("text")
    ]
    # Use French as the learner-facing definition only when every source sense
    # has an approved French counterpart. Keep English as a secondary reference.
    french_is_complete = bool(entry_definitions) and len(french_glosses) == len(
        entry_definitions
    )
    french_records = [
        item for item in entry.get("translations", []) if item.get("language") == "fr"
    ]
    french_statuses = {item.get("translation_status") for item in french_records}
    french_status = (
        "machine_generated"
        if "machine_generated" in french_statuses
        else "reviewed"
        if french_records and french_statuses == {"reviewed"}
        else None
    )
    examples = [example.get("text_ht", "") for example in entry.get("examples", [])]
    examples = [example for example in examples if example]
    for index, definition in enumerate(entry_definitions):
        text = definition.get("text", "")
        definition_source = source_refs[0] if source_refs else {}
        projected = {
            "glosses": (
                [french_glosses[index]]
                if french_is_complete
                else ([text] if text else [])
            ),
            "part_of_speech": entry.get("part_of_speech", []),
            "source": definition_source.get("source", ""),
            "source_url": definition_source.get("source_url", ""),
        }
        if french_is_complete and definition.get("language") == "en" and text:
            projected["english"] = text
        elif not french_is_complete and index < len(french_glosses):
            projected["french"] = french_glosses[index]
        # Examples are entry-level in this source and are not linked to an
        # individual sense. Attach them once so the UI does not imply a link.
        if index == 0 and examples:
            projected["examples"] = examples
        definitions.append(projected)

    if not definitions:
        definition_source = source_refs[0] if source_refs else {}
        definitions.append(
            {
                "glosses": [],
                "part_of_speech": entry.get("part_of_speech", []),
                "examples": examples,
                "source": definition_source.get("source", ""),
                "source_url": definition_source.get("source_url", ""),
            }
        )

    return {
        "term": entry["term_ht"],
        "definitions": definitions,
        "source": source_refs[0].get("source", "") if source_refs else "",
        "source_url": source_refs[0].get("source_url", "") if source_refs else "",
        "source_urls": [ref["source_url"] for ref in source_refs if ref.get("source_url")],
        "french_definition_status": french_status if french_is_complete else None,
    }


def build(source_path: Path, output_path: Path) -> int:
    document = json.loads(source_path.read_text(encoding="utf-8-sig"))
    entries = document.get("lexicon", [])
    approved = [
        entry
        for entry in entries
        if entry.get("validation", {}).get("status") == EXPECTED_STATUS
    ]
    if len(approved) != 2039:
        raise ValueError(f"Expected 2039 validated entries, found {len(approved)}")

    words = [project_entry(entry) for entry in approved]
    output = {
        "metadata": {
            "source_corpus": source_path.name,
            "projection": "validated Haitian Creole lexicon for offline Flutter dictionary",
            "included_validation_status": EXPECTED_STATUS,
            "excluded_nonvalidated_entries": len(entries) - len(approved),
        },
        "words": words,
    }
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return len(words)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    count = build(args.source, args.output)
    print(f"Built {count} approved dictionary words: {args.output}")


if __name__ == "__main__":
    main()

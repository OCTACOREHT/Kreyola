"""Convert the downloaded Kaikki Haitian Creole JSONL to review candidates.

The output is deliberately kept outside the app's bundled dictionary until
Kreyola reviewers validate linguistic quality and scope.
"""

from __future__ import annotations

import hashlib
import json
from pathlib import Path
from urllib.parse import quote


ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "dataset" / "data" / "raw" / "kaikki_haitian_creole.jsonl"
OUTPUT = ROOT / "dataset" / "data" / "processed" / "kaikki_ht_candidates.json"
SOURCE_PAGE = "https://kaikki.org/dictionary/Haitian%20Creole/index.html"
WIKTIONARY_PAGE = "https://en.wiktionary.org/wiki/"


def main() -> None:
    grouped: dict[str, dict] = {}
    source_lines = 0
    skipped_no_gloss = 0

    with SOURCE.open("r", encoding="utf-8") as stream:
        for line_number, line in enumerate(stream, start=1):
            if not line.strip():
                continue
            source_lines += 1
            record = json.loads(line)
            if record.get("lang_code") != "ht":
                continue
            term = record.get("word")
            if not isinstance(term, str) or not term.strip():
                continue

            definitions = []
            for sense in record.get("senses", []):
                glosses = [g.strip() for g in sense.get("glosses", []) if isinstance(g, str) and g.strip()]
                if not glosses:
                    continue
                examples = []
                for example in sense.get("examples", []):
                    text = example.get("text") if isinstance(example, dict) else example
                    if isinstance(text, str) and text.strip():
                        examples.append(text.strip())
                definitions.append({
                    "source_sense_id": sense.get("id"),
                    "glosses": glosses,
                    "part_of_speech": record.get("pos"),
                    "tags": sense.get("tags", []),
                    "examples": examples,
                })

            if not definitions:
                skipped_no_gloss += 1
                continue

            key = term.casefold().strip()
            candidate = grouped.setdefault(key, {
                "term": term.strip(),
                "definitions": [],
                "source": "Kaikki / Wiktionary",
                "source_url": f"{WIKTIONARY_PAGE}{quote(term.strip().replace(' ', '_'), safe='')}#Haitian_Creole",
                "source_dataset_url": SOURCE_PAGE,
                "source_lines": [],
                "license": ["CC BY-SA", "GFDL"],
                "review_status": "needs_human_validation",
            })
            candidate["definitions"].extend(definitions)
            candidate["source_lines"].append(line_number)

    candidates = list(grouped.values())

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    source_sha256 = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    document = {
        "metadata": {
            "dataset": "Kaikki Haitian Creole machine-readable dictionary",
            "language": "ht",
            "source_url": SOURCE_PAGE,
            "source_file_sha256": source_sha256,
            "source_snapshot": "English Wiktionary dump dated 2026-10-01; extraction dated 2026-10-30",
            "license": ["CC BY-SA", "GFDL"],
            "source_records_read": source_lines,
            "candidate_entries": len(candidates),
            "source_records_with_glosses": source_lines - skipped_no_gloss,
            "duplicate_headword_records_merged": source_lines - skipped_no_gloss - len(candidates),
            "records_skipped_without_gloss": skipped_no_gloss,
            "review_status": "candidates_only_not_approved_for_app_or_model_training",
        },
        "items": candidates,
    }
    OUTPUT.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(document["metadata"], ensure_ascii=False, indent=2))
    print(f"Candidate file: {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

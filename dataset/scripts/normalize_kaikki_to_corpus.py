"""Normalize only the clearly licensed Kaikki source into a review draft.

Original data and the app's bundled datasets remain untouched. Generated
records stay REVIEW_REQUIRED and are not suitable for release or training.
"""

from __future__ import annotations

import hashlib
import json
import unicodedata
from collections import OrderedDict
from pathlib import Path
from urllib.parse import quote


ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "dataset" / "data" / "raw" / "kaikki_haitian_creole.jsonl"
OUTPUT = ROOT / "dataset" / "data" / "processed" / "corpus_draft.json"
SOURCE_ID = "kaikki_wiktionary_ht"
SOURCE_PAGE = "https://kaikki.org/dictionary/Haitian%20Creole/index.html"
WIKTIONARY_PAGE = "https://en.wiktionary.org/wiki/"
CONSULTED_AT = "2026-12-05"


def stable_key(term: str) -> str:
    return unicodedata.normalize("NFC", term).strip().casefold()


def clean_strings(values: object) -> list[str]:
    if not isinstance(values, list):
        return []
    return list(dict.fromkeys(
        unicodedata.normalize("NFC", value.strip())
        for value in values
        if isinstance(value, str) and value.strip()
    ))


def main() -> None:
    entries: OrderedDict[str, dict] = OrderedDict()
    input_rows = 0
    rows_without_gloss = 0

    with SOURCE.open("r", encoding="utf-8") as stream:
        for line_number, line in enumerate(stream, start=1):
            if not line.strip():
                continue
            input_rows += 1
            record = json.loads(line)
            if record.get("lang_code") != "ht":
                continue
            raw_term = record.get("word")
            if not isinstance(raw_term, str) or not raw_term.strip():
                continue
            term = unicodedata.normalize("NFC", raw_term.strip())

            definitions = []
            for sense in record.get("senses", []):
                if not isinstance(sense, dict):
                    continue
                glosses = clean_strings(sense.get("glosses"))
                if not glosses:
                    continue
                tags = clean_strings(sense.get("tags"))
                for gloss in glosses:
                    normalized_definition = {
                        "text": gloss,
                        "language": "en",
                        "tags": tags,
                    }
                    if sense.get("id"):
                        normalized_definition["source_sense_id"] = str(sense["id"])
                    definitions.append(normalized_definition)

            if not definitions:
                rows_without_gloss += 1
                continue

            key = stable_key(term)
            entry = entries.setdefault(key, {
                "term_ht": term,
                "translations": [],
                "definitions": [],
                "part_of_speech": [],
                "themes": [],
                "examples": [],
                "pedagogical_level": "unassigned",
                "sources": [],
                "pronunciation": {"ipa": [], "status": "unrecorded"},
                "_source_lines": [],
                "_sense_ids": [],
            })
            entry["definitions"].extend(definitions)
            pos = record.get("pos")
            if isinstance(pos, str) and pos.strip() and pos.strip() not in entry["part_of_speech"]:
                entry["part_of_speech"].append(pos.strip())
            entry["_source_lines"].append(line_number)
            entry["_sense_ids"].extend(
                definition["source_sense_id"]
                for definition in definitions
                if definition["source_sense_id"]
            )

            for sense in record.get("senses", []):
                if not isinstance(sense, dict):
                    continue
                for example in sense.get("examples", []):
                    text = example.get("text") if isinstance(example, dict) else example
                    if not isinstance(text, str) or not text.strip():
                        continue
                    example_entry = {
                        "text_ht": unicodedata.normalize("NFC", text.strip()),
                        "translations": [],
                    }
                    if example_entry not in entry["examples"]:
                        entry["examples"].append(example_entry)

            sounds = record.get("sounds", [])
            if isinstance(sounds, list):
                for sound in sounds:
                    ipa = sound.get("ipa") if isinstance(sound, dict) else None
                    if isinstance(ipa, str) and ipa.strip() and ipa.strip() not in entry["pronunciation"]["ipa"]:
                        entry["pronunciation"]["ipa"].append(ipa.strip())

    lexicon = []
    for key, entry in entries.items():
        term = entry.pop("term_ht")
        source_lines = entry.pop("_source_lines")
        sense_ids = list(dict.fromkeys(entry.pop("_sense_ids")))
        entry_id = "lex-" + hashlib.sha256(key.encode("utf-8")).hexdigest()[:16]
        term_url = f"{WIKTIONARY_PAGE}{quote(term.replace(' ', '_'), safe='')}#Haitian_Creole"
        entry["id"] = entry_id
        entry["term_ht"] = term
        entry["sources"] = [{
            "source_id": SOURCE_ID,
            "citation": f"Kaikki Haitian Creole dictionary; Wiktionary entry: {term}",
            "url": term_url,
            "locator": (
                f"Kaikki JSONL lines {','.join(map(str, source_lines))}; "
                f"sense IDs {','.join(sense_ids)}"
            ),
            "license": "CC BY-SA and GFDL (upstream; version not specified on source page)",
            "reuse_status": "allowed_with_share_alike",
            "consulted_at": CONSULTED_AT,
        }]
        entry["validation"] = {
            "status": "REVIEW_REQUIRED",
            "checks": {
                "orthography": "not_checked",
                "meaning": "not_checked",
                "grammar": "not_checked",
                "example_quality": "not_checked",
                "provenance": "pass",
                "license": "pass",
            },
        }
        lexicon.append(entry)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = {
        "schema_version": "1.0.0",
        "language": "ht",
        "metadata": {
            "title": "Kaikki Haitian Creole — normalized review draft",
            "description": "Offline JSON draft. All linguistic records require human review; not bundled into KREYOLA or approved for training.",
            "created_at": "2026-12-05T00:00:00Z",
            "updated_at": "2026-12-05T00:00:00Z",
            "dataset_version": "1.0.0-review-draft",
        },
        "lexicon": lexicon,
        "grammar": [],
        "expressions": [],
        "conversations": [],
        "audio_records": [],
    }
    OUTPUT.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    definition_count = sum(len(item["definitions"]) for item in lexicon)
    example_count = sum(len(item["examples"]) for item in lexicon)
    print(json.dumps({
        "source_rows_read": input_rows,
        "lexicon_candidates": len(lexicon),
        "definitions": definition_count,
        "examples": example_count,
        "rows_without_gloss": rows_without_gloss,
        "all_status_review_required": all(item["validation"]["status"] == "REVIEW_REQUIRED" for item in lexicon),
        "source_url": SOURCE_PAGE,
        "output": str(OUTPUT.relative_to(ROOT)),
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

"""Create a reproducible, human-review CSV without changing corpus records."""

from __future__ import annotations

import csv
import hashlib
import json
from collections import Counter, defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
DRAFT = ROOT / "dataset" / "data" / "processed" / "corpus_draft.json"
OUTPUT = ROOT / "dataset" / "data" / "processed" / "review_batches" / "kaikki_review_batch_001.csv"
SEED = "kreyola-review-pilot-001"
PER_PART_OF_SPEECH = 2
EXAMPLE_SUPPLEMENT = 10

FIELDS = [
    "candidate_id", "term_ht", "part_of_speech", "definitions_en_json",
    "examples_ht_json", "ipa_json", "source", "source_url", "license",
    "reuse_status", "validation_before", "orthography_review",
    "meaning_review", "part_of_speech_review", "examples_review",
    "pronunciation_review", "corrected_term_ht", "definition_ht",
    "translation_fr", "decision", "reviewer_id", "review_date", "review_notes",
]


def score(record: dict) -> str:
    return hashlib.sha256(f"{SEED}:{record['id']}".encode("utf-8")).hexdigest()


def main() -> None:
    document = json.loads(DRAFT.read_text(encoding="utf-8"))
    records = document["lexicon"]
    groups: dict[str, list[dict]] = defaultdict(list)
    for record in records:
        primary_pos = record["part_of_speech"][0] if record["part_of_speech"] else "unassigned"
        groups[primary_pos].append(record)

    selected: dict[str, dict] = {}
    for primary_pos in sorted(groups):
        for record in sorted(groups[primary_pos], key=score)[:PER_PART_OF_SPEECH]:
            selected[record["id"]] = record

    example_candidates = [record for record in records if record["examples"] and record["id"] not in selected]
    for record in sorted(example_candidates, key=score)[:EXAMPLE_SUPPLEMENT]:
        selected[record["id"]] = record

    registry = json.loads((ROOT / "dataset" / "sources" / "source_registry.json").read_text(encoding="utf-8"))
    sources = {item["id"]: item for item in registry["sources"]}
    review_rows = []
    for record in sorted(selected.values(), key=lambda item: (item["part_of_speech"][0] if item["part_of_speech"] else "unassigned", score(item))):
        source_ref = record["sources"][0]
        source_policy = sources[source_ref["source_id"]]
        review_rows.append({
            "candidate_id": record["id"],
            "term_ht": record["term_ht"],
            "part_of_speech": json.dumps(record["part_of_speech"], ensure_ascii=False),
            "definitions_en_json": json.dumps(record["definitions"], ensure_ascii=False),
            "examples_ht_json": json.dumps(record["examples"], ensure_ascii=False),
            "ipa_json": json.dumps(record["pronunciation"]["ipa"], ensure_ascii=False),
            "source": source_policy["name"],
            "source_url": source_ref["url"],
            "license": source_ref["license"],
            "reuse_status": source_ref["reuse_status"],
            "validation_before": record["validation"]["status"],
            "orthography_review": "", "meaning_review": "",
            "part_of_speech_review": "", "examples_review": "",
            "pronunciation_review": "", "corrected_term_ht": "",
            "definition_ht": "", "translation_fr": "", "decision": "",
            "reviewer_id": "", "review_date": "", "review_notes": "",
        })

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(review_rows)

    pos_counts = Counter(
        (json.loads(row["part_of_speech"])[0] if json.loads(row["part_of_speech"]) else "unassigned")
        for row in review_rows
    )
    example_rows = sum(bool(json.loads(row["examples_ht_json"])) for row in review_rows)
    if len(selected) != len(review_rows) or any(row["decision"] for row in review_rows):
        raise ValueError("Review batch has duplicate entries or prefilled decisions")
    print(json.dumps({
        "selected_entries": len(review_rows),
        "part_of_speech_groups": len(groups),
        "selected_pos_counts": dict(pos_counts),
        "entries_with_examples": example_rows,
        "all_decisions_blank": True,
        "output": str(OUTPUT.relative_to(ROOT)),
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

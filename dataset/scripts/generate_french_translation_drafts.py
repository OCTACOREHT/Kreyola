"""Generate offline French translation drafts for English corpus definitions."""

from __future__ import annotations

import argparse
import copy
import csv
import json
from collections import OrderedDict
from pathlib import Path
from typing import Any

import torch
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer


ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_007.json"
DEFAULT_OUTPUT = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_008.json"
DEFAULT_CANDIDATES = ROOT / "dataset" / "data" / "processed" / "french_translation_candidates_001.csv"
MODEL_ID = "Helsinki-NLP/opus-mt-en-fr"
MODEL_REVISION = "dd7f6540a7a48a7f4db59e5c0b9c42c8eea67f18"
REVIEWED_TRANSLATION_STATUS = "reviewed"
MACHINE_TRANSLATION_STATUS = "machine_generated"


def translate_unique(texts: list[str], batch_size: int) -> dict[str, str]:
    torch.set_num_threads(min(4, torch.get_num_threads()))
    tokenizer = AutoTokenizer.from_pretrained(
        MODEL_ID, revision=MODEL_REVISION, local_files_only=True
    )
    model = AutoModelForSeq2SeqLM.from_pretrained(
        MODEL_ID, revision=MODEL_REVISION, local_files_only=True
    )
    model.eval()
    results: dict[str, str] = {}
    total = len(texts)
    for start in range(0, total, batch_size):
        batch = texts[start : start + batch_size]
        encoded = tokenizer(
            batch,
            return_tensors="pt",
            padding=True,
            truncation=True,
            max_length=256,
        )
        with torch.inference_mode():
            generated = model.generate(
                **encoded,
                max_new_tokens=128,
                num_beams=4,
                early_stopping=True,
            )
        decoded = tokenizer.batch_decode(generated, skip_special_tokens=True)
        for original, translation in zip(batch, decoded, strict=True):
            results[original] = translation.strip()
        done = min(start + len(batch), total)
        if done == total or done % (batch_size * 10) == 0:
            print(f"Translated {done}/{total} unique glosses", flush=True)
    return results


def translate_corpus(source_path: Path, output_path: Path, candidates_path: Path, batch_size: int) -> tuple[int, int]:
    source = json.loads(source_path.read_text(encoding="utf-8-sig"))
    result = copy.deepcopy(source)
    source_entries = {entry["id"]: entry for entry in source["lexicon"]}
    result_entries = {entry["id"]: entry for entry in result["lexicon"]}

    unique_texts: OrderedDict[str, None] = OrderedDict()
    candidate_slots: list[tuple[str, int, str]] = []
    for entry in source["lexicon"]:
        if entry.get("validation", {}).get("status") != "VALIDATED":
            continue
        if any(
            item.get("language") == "fr"
            and item.get("translation_status") == REVIEWED_TRANSLATION_STATUS
            for item in entry.get("translations", [])
        ):
            continue
        for index, definition in enumerate(entry.get("definitions", [])):
            if definition.get("language") != "en" or not definition.get("text", "").strip():
                continue
            text = definition["text"].strip()
            unique_texts.setdefault(text, None)
            candidate_slots.append((entry["id"], index, text))

    translations = translate_unique(list(unique_texts), batch_size)
    candidates = []
    count_by_entry: dict[str, list[dict[str, Any]]] = {}
    for entry_id, definition_index, english_text in candidate_slots:
        entry = source_entries[entry_id]
        definition = entry["definitions"][definition_index]
        source_ref = (entry.get("sources") or [{}])[0]
        french_text = translations[english_text]
        translation_record = {
            "language": "fr",
            "text": french_text,
            "translation_status": MACHINE_TRANSLATION_STATUS,
            "translator": MODEL_ID,
            "model_revision": MODEL_REVISION,
            "source_sense_id": definition.get("source_sense_id", ""),
        }
        count_by_entry.setdefault(entry_id, []).append(translation_record)
        candidates.append(
            {
                "candidate_id": entry_id,
                "term_ht": entry["term_ht"],
                "part_of_speech_json": json.dumps(entry.get("part_of_speech", []), ensure_ascii=False),
                "source_english_gloss": english_text,
                "candidate_french_gloss": french_text,
                "translation_status": MACHINE_TRANSLATION_STATUS,
                "translator": MODEL_ID,
                "model_revision": MODEL_REVISION,
                "source_sense_id": definition.get("source_sense_id", ""),
                "source_url": source_ref.get("url", ""),
                "license": source_ref.get("license", ""),
            }
        )

    for entry_id, generated_records in count_by_entry.items():
        entry = result_entries[entry_id]
        entry.setdefault("translations", []).extend(generated_records)
        entry["validation"].setdefault("review_notes", "")
        entry["validation"]["review_notes"] += (
            f" French definition drafts generated by {MODEL_ID} revision {MODEL_REVISION}; "
            "machine translation, not linguistically reviewed."
        )

    result["metadata"]["updated_at"] = "2026-12-05T00:00:00Z"
    result["metadata"]["dataset_version"] = "1.0.0-fr-machine-001"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    candidates_path.parent.mkdir(parents=True, exist_ok=True)
    if candidates:
        with candidates_path.open("w", encoding="utf-8-sig", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=list(candidates[0]))
            writer.writeheader()
            writer.writerows(candidates)
    print(f"Generated {len(candidates)} French definition drafts for {len(count_by_entry)} entries.")
    print(f"Unique English glosses translated: {len(translations)}.")
    print(f"Corpus output: {output_path}")
    print(f"Candidate review CSV: {candidates_path}")
    return len(candidates), len(count_by_entry)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--candidates", type=Path, default=DEFAULT_CANDIDATES)
    parser.add_argument("--batch-size", type=int, default=16)
    args = parser.parse_args()
    translate_corpus(args.source, args.output, args.candidates, args.batch_size)


if __name__ == "__main__":
    main()

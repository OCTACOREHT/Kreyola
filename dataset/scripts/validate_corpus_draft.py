"""Validate the generated draft against the keywords used by corpus_schema."""

from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from datetime import date, datetime
from pathlib import Path
from typing import Any
from urllib.parse import urlparse


ROOT = Path(__file__).resolve().parents[2]
SCHEMA_PATH = ROOT / "dataset" / "schemas" / "corpus_schema.json"
DRAFT_PATH = ROOT / "dataset" / "data" / "processed" / "corpus_draft.json"


def resolve_ref(schema: dict[str, Any], ref: str) -> Any:
    current: Any = schema
    for token in ref.removeprefix("#/").split("/"):
        token = token.replace("~1", "/").replace("~0", "~")
        current = current[token]
    return current


def check(value: Any, rule: dict[str, Any], schema: dict[str, Any], path: str) -> None:
    if "$ref" in rule:
        check(value, resolve_ref(schema, rule["$ref"]), schema, path)
        return
    if "const" in rule and value != rule["const"]:
        raise ValueError(f"{path}: expected constant {rule['const']!r}")
    if "enum" in rule and value not in rule["enum"]:
        raise ValueError(f"{path}: value {value!r} is outside the allowed values")

    expected_type = rule.get("type")
    types = {
        "object": lambda x: isinstance(x, dict),
        "array": lambda x: isinstance(x, list),
        "string": lambda x: isinstance(x, str),
        "number": lambda x: isinstance(x, (int, float)) and not isinstance(x, bool),
    }
    if expected_type in types and not types[expected_type](value):
        raise ValueError(f"{path}: expected {expected_type}")

    if isinstance(value, dict):
        missing = set(rule.get("required", [])) - value.keys()
        if missing:
            raise ValueError(f"{path}: missing required keys {sorted(missing)}")
        properties = rule.get("properties", {})
        if rule.get("additionalProperties") is False:
            extra = value.keys() - properties.keys()
            if extra:
                raise ValueError(f"{path}: unexpected keys {sorted(extra)}")
        for key, child in properties.items():
            if key in value:
                check(value[key], child, schema, f"{path}.{key}")
    elif isinstance(value, list):
        if len(value) < rule.get("minItems", 0):
            raise ValueError(f"{path}: fewer than minItems")
        if "items" in rule:
            for index, item in enumerate(value):
                check(item, rule["items"], schema, f"{path}[{index}]")
    elif isinstance(value, str):
        if len(value) < rule.get("minLength", 0):
            raise ValueError(f"{path}: shorter than minLength")
        if "pattern" in rule and not re.search(rule["pattern"], value):
            raise ValueError(f"{path}: does not match required pattern")
        if rule.get("format") == "uri":
            parsed = urlparse(value)
            if not parsed.scheme or not parsed.netloc:
                raise ValueError(f"{path}: invalid URI")
        elif rule.get("format") == "date":
            date.fromisoformat(value)
        elif rule.get("format") == "date-time":
            datetime.fromisoformat(value.replace("Z", "+00:00"))
    elif isinstance(value, (int, float)) and "exclusiveMinimum" in rule:
        if value <= rule["exclusiveMinimum"]:
            raise ValueError(f"{path}: must be greater than exclusiveMinimum")


def validate_document(draft: dict[str, Any], require_unreviewed: bool = False) -> Counter:
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    check(draft, schema, schema, "$")

    ids = [record["id"] for collection in (
        "lexicon", "grammar", "expressions", "conversations", "audio_records"
    ) for record in draft[collection]]
    if len(ids) != len(set(ids)):
        raise ValueError("Record IDs must be unique across the corpus")

    registry = json.loads((ROOT / "dataset" / "sources" / "source_registry.json").read_text(encoding="utf-8"))
    known_sources = {source["id"] for source in registry["sources"]}
    status_counts: Counter = Counter()
    for collection in ("lexicon", "grammar", "expressions", "conversations", "audio_records"):
        for index, record in enumerate(draft[collection]):
            status = record["validation"]["status"]
            status_counts[status] += 1
            if require_unreviewed and status != "REVIEW_REQUIRED":
                raise ValueError(f"{collection}[{index}]: expected REVIEW_REQUIRED")
            for source in record["sources"]:
                if source["source_id"] not in known_sources:
                    raise ValueError(f"{collection}[{index}]: source ID is missing from registry")
    return status_counts


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--draft", type=Path, default=DRAFT_PATH)
    parser.add_argument("--require-unreviewed", action="store_true")
    args = parser.parse_args()
    draft = json.loads(args.draft.read_text(encoding="utf-8"))
    status_counts = validate_document(draft, require_unreviewed=args.require_unreviewed)

    print(
        "Corpus validation OK: "
        f"{len(draft['lexicon'])} lexicon entries; unique IDs; registry references resolve; "
        f"status counts {dict(status_counts)}."
    )
    print("Validator covers the keywords currently used by this schema; it is not a general JSON Schema implementation.")


if __name__ == "__main__":
    main()

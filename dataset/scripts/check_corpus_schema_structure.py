"""Check corpus_schema.json structure and resolve every local JSON Pointer.

This standard-library check is not a substitute for a full Draft 2020-12
validator; it catches broken local refs and inconsistent required fields.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
SCHEMA_PATH = ROOT / "dataset" / "schemas" / "corpus_schema.json"
EXPECTED_COLLECTIONS = {
    "lexicon",
    "grammar",
    "expressions",
    "conversations",
    "audio_records",
}


def resolve_pointer(document: dict[str, Any], pointer: str) -> Any:
    if not pointer.startswith("#/"):
        raise ValueError(f"Only local JSON Pointers are supported: {pointer}")
    current: Any = document
    for raw_part in pointer[2:].split("/"):
        part = raw_part.replace("~1", "/").replace("~0", "~")
        current = current[int(part)] if isinstance(current, list) else current[part]
    return current


def inspect_schema(node: Any, root: dict[str, Any], refs: set[str]) -> None:
    if isinstance(node, dict):
        reference = node.get("$ref")
        if reference is not None:
            resolve_pointer(root, reference)
            refs.add(reference)
        required = node.get("required", [])
        properties = node.get("properties", {})
        if not set(required).issubset(properties):
            missing = sorted(set(required) - set(properties))
            raise ValueError(f"Required keys absent from properties: {missing}")
        for value in node.values():
            inspect_schema(value, root, refs)
    elif isinstance(node, list):
        for value in node:
            inspect_schema(value, root, refs)


def main() -> None:
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    if schema.get("$schema") != "https://json-schema.org/draft/2020-12/schema":
        raise ValueError("Unexpected JSON Schema draft")
    properties = schema.get("properties", {})
    required = set(schema.get("required", []))
    if not EXPECTED_COLLECTIONS.issubset(properties) or not EXPECTED_COLLECTIONS.issubset(required):
        raise ValueError("A required corpus collection is missing")

    references: set[str] = set()
    inspect_schema(schema, schema, references)
    registry = json.loads(
        (ROOT / "dataset" / "sources" / "source_registry.json").read_text(encoding="utf-8")
    )
    reuse_values = set(schema["$defs"]["sourceReference"]["properties"]["reuse_status"]["enum"])
    invalid_reuse = {
        source["id"]: source["reuse_status"]
        for source in registry["sources"]
        if source["reuse_status"] not in reuse_values
    }
    if invalid_reuse:
        raise ValueError(f"Registry reuse statuses absent from corpus schema: {invalid_reuse}")
    print(
        "Corpus schema structure OK: "
        f"{len(EXPECTED_COLLECTIONS)} collections, {len(references)} local references, "
        f"{len(registry['sources'])} registry sources aligned."
    )
    print("Note: install/use a Draft 2020-12 validator for full instance validation.")


if __name__ == "__main__":
    main()

"""Small, source-cited exact translations for reliable offline chat fallbacks."""

from __future__ import annotations

import json
import re
import unicodedata
from functools import lru_cache
from pathlib import Path
from typing import Any


TRANSLATIONS_PATH = (
    Path(__file__).resolve().parents[2]
    / "assets"
    / "data"
    / "french_to_kreyol_overrides.json"
)

_TRANSLATION_INTENT_PATTERNS = (
    re.compile(
        r"\b(?:kijan|koman)\s+(?:mwen\s+)?(?:kapab\s+)?di\s+"
        r"(?P<term>.+?)\s+(?:an|nan|en)\s+kreyol\b"
    ),
    re.compile(
        r"\bcomment\s+(?:(?:puis\s+je|je\s+peux|peut\s+on)\s+)?dire\s+"
        r"(?P<term>.+?)\s+en\s+creole\b"
    ),
    re.compile(
        r"\bhow\s+(?:do\s+i|can\s+i)\s+say\s+"
        r"(?P<term>.+?)\s+in\s+(?:haitian\s+)?creole\b"
    ),
)


def normalize_term(value: str) -> str:
    folded = unicodedata.normalize("NFKD", value.casefold())
    ascii_text = "".join(char for char in folded if not unicodedata.combining(char))
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]+", " ", ascii_text)).strip()


def extract_translation_term(message: str) -> str | None:
    """Extract a single target word/phrase from a clear translation question."""
    normalized = normalize_term(message)
    for pattern in _TRANSLATION_INTENT_PATTERNS:
        match = pattern.search(normalized)
        if match:
            term = match.group("term").strip()
            return term or None
    return None


@lru_cache(maxsize=1)
def _translation_index() -> dict[str, dict[str, Any]]:
    with TRANSLATIONS_PATH.open("r", encoding="utf-8") as source_file:
        payload = json.load(source_file)

    index: dict[str, dict[str, Any]] = {}
    for entry in payload.get("translations", []):
        for alias in entry.get("aliases", []):
            normalized_alias = normalize_term(str(alias))
            if normalized_alias:
                index[normalized_alias] = entry
    return index


def lookup_translation(term: str) -> dict[str, Any] | None:
    """Return an exact, source-cited local translation, if one is curated."""
    return _translation_index().get(normalize_term(term))


def format_translation_reply(
    entry: dict[str, Any], *, name: str | None = None
) -> str:
    learner = f" {name}" if name else ""
    term = entry["meaning_fr"]
    creole = entry["term_ht"]
    example = entry["example_ht"]
    return (
        f"An krey\u00f2l{learner}, \u00ab {term} \u00bb se \u00ab {creole} \u00bb. "
        f"Egzanp: \u00ab {example} \u00bb"
    )

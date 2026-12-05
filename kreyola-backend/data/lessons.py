"""Load the lesson catalog also bundled by the Flutter application."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any


PROJECT_DIR = Path(__file__).resolve().parents[2]
LESSONS_PATH = PROJECT_DIR / "assets" / "data" / "lessons.json"

with LESSONS_PATH.open(encoding="utf-8-sig") as stream:
    _lesson_document = json.load(stream)

LESSONS: list[dict[str, Any]] = _lesson_document["lessons"]

if not LESSONS:
    raise ValueError(f"No lessons found in {LESSONS_PATH}")

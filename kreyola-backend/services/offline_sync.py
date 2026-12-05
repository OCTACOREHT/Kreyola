"""Offline pack manifest and modular pack serving for mobile synchronization."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any


PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_MANIFEST_PATH = PROJECT_ROOT / "dataset" / "exports" / "offline" / "packs_manifest.json"


class OfflineExportUnavailableError(FileNotFoundError):
    """Raised when the offline packs manifest is missing."""


def get_packs_manifest(manifest_path: Path = DEFAULT_MANIFEST_PATH) -> dict[str, Any]:
    if not manifest_path.exists():
        raise OfflineExportUnavailableError(f"Offline manifest not found at {manifest_path}")
    return json.loads(manifest_path.read_text(encoding="utf-8"))


def get_pack_payload(
    pack_id: str,
    *,
    manifest_path: Path = DEFAULT_MANIFEST_PATH,
    project_root: Path = PROJECT_ROOT,
) -> dict[str, Any] | None:
    manifest = get_packs_manifest(manifest_path)
    for pack in manifest.get("packs", []):
        if pack.get("pack_id") == pack_id:
            pack_file = project_root / pack["file_path"]
            if not pack_file.exists():
                raise OfflineExportUnavailableError(f"Pack file missing: {pack_file}")
            return json.loads(pack_file.read_text(encoding="utf-8"))
    return None

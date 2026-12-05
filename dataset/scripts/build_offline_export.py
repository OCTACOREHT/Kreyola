"""Build the Phase 8 offline SQLite database, modular content packs, and sync manifest."""

from __future__ import annotations

import hashlib
import json
import sqlite3
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
CORPUS_PATH = ROOT / "dataset" / "data" / "processed" / "corpus_after_pedagogy_phase6_011.json"
LESSONS_PATH = ROOT / "dataset" / "lessons" / "pedagogical_lessons_001.json"

OFFLINE_DIR = ROOT / "dataset" / "exports" / "offline"
PACKS_DIR = OFFLINE_DIR / "packs"
SQLITE_PATH = OFFLINE_DIR / "kreyola_offline.sqlite"
MANIFEST_PATH = OFFLINE_DIR / "packs_manifest.json"
BUILD_TIMESTAMP = "2026-12-06T00:00:00Z"


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()


def write_pack(filename: str, payload: dict[str, Any]) -> dict[str, Any]:
    PACKS_DIR.mkdir(parents=True, exist_ok=True)
    out_path = PACKS_DIR / filename
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return {
        "file_path": f"dataset/exports/offline/packs/{filename}",
        "size_bytes": out_path.stat().st_size,
        "sha256": sha256_file(out_path),
    }


def build_sqlite_database(
    corpus: dict[str, Any],
    lessons_doc: dict[str, Any],
    pack_entries: list[dict[str, Any]],
) -> dict[str, int]:
    if SQLITE_PATH.exists():
        SQLITE_PATH.unlink()

    conn = sqlite3.connect(SQLITE_PATH)
    try:
        conn.executescript(
            """
            CREATE TABLE schema_meta (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            );

            CREATE TABLE lexicon (
                id TEXT PRIMARY KEY,
                term_ht TEXT NOT NULL,
                pedagogical_level TEXT NOT NULL,
                validation_status TEXT NOT NULL,
                translations_json TEXT NOT NULL,
                definitions_json TEXT NOT NULL,
                part_of_speech_json TEXT NOT NULL,
                examples_json TEXT NOT NULL,
                pronunciation_json TEXT NOT NULL,
                sources_json TEXT NOT NULL
            );
            CREATE INDEX idx_lexicon_term_ht ON lexicon(term_ht);

            CREATE TABLE lessons (
                id TEXT PRIMARY KEY,
                order_num INTEGER NOT NULL,
                title_ht TEXT NOT NULL,
                title_fr TEXT NOT NULL,
                pedagogical_level TEXT NOT NULL,
                validation_status TEXT NOT NULL,
                xp_reward INTEGER NOT NULL,
                locked_by_default INTEGER NOT NULL,
                payload_json TEXT NOT NULL
            );
            CREATE INDEX idx_lessons_level ON lessons(pedagogical_level);

            CREATE TABLE conversations (
                id TEXT PRIMARY KEY,
                situation TEXT NOT NULL,
                pedagogical_level TEXT NOT NULL,
                validation_status TEXT NOT NULL,
                roles_json TEXT NOT NULL,
                turns_json TEXT NOT NULL,
                vocabulary_ids_json TEXT NOT NULL,
                sources_json TEXT NOT NULL
            );
            CREATE INDEX idx_conversations_level ON conversations(pedagogical_level);

            CREATE TABLE audio_records (
                id TEXT PRIMARY KEY,
                text_ht TEXT NOT NULL,
                file_path TEXT NOT NULL,
                speaker_id TEXT NOT NULL,
                duration_seconds REAL NOT NULL,
                format TEXT NOT NULL,
                quality_status TEXT NOT NULL,
                type TEXT NOT NULL,
                validation_status TEXT NOT NULL,
                sources_json TEXT NOT NULL
            );

            CREATE TABLE sync_state (
                pack_id TEXT PRIMARY KEY,
                version TEXT NOT NULL,
                sha256 TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            """
        )

        meta_rows = [
            ("offline_schema_version", "1.0.0"),
            ("corpus_version", corpus["metadata"]["dataset_version"]),
            ("generated_at", BUILD_TIMESTAMP),
            ("audio_storage_policy", "path_only_no_sqlite_blob"),
        ]
        conn.executemany("INSERT INTO schema_meta (key, value) VALUES (?, ?)", meta_rows)

        lex_count = 0
        for entry in corpus.get("lexicon", []):
            if entry["validation"]["status"] != "VALIDATED":
                continue
            conn.execute(
                """
                INSERT INTO lexicon (
                    id, term_ht, pedagogical_level, validation_status,
                    translations_json, definitions_json, part_of_speech_json,
                    examples_json, pronunciation_json, sources_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    entry["id"],
                    entry["term_ht"],
                    entry.get("pedagogical_level", "unassigned"),
                    entry["validation"]["status"],
                    json.dumps(entry.get("translations", []), ensure_ascii=False),
                    json.dumps(entry.get("definitions", []), ensure_ascii=False),
                    json.dumps(entry.get("part_of_speech", []), ensure_ascii=False),
                    json.dumps(entry.get("examples", []), ensure_ascii=False),
                    json.dumps(entry.get("pronunciation", {}), ensure_ascii=False),
                    json.dumps(entry.get("sources", []), ensure_ascii=False),
                ),
            )
            lex_count += 1

        lesson_count = 0
        for lesson in lessons_doc.get("lessons", []):
            conn.execute(
                """
                INSERT INTO lessons (
                    id, order_num, title_ht, title_fr, pedagogical_level,
                    validation_status, xp_reward, locked_by_default, payload_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    lesson["id"],
                    lesson["order"],
                    lesson["title_ht"],
                    lesson["title_fr"],
                    lesson["pedagogical_level"],
                    lesson["validation"]["status"],
                    lesson["evaluation"]["xp_reward"],
                    1 if lesson["evaluation"]["locked_by_default"] else 0,
                    json.dumps(lesson, ensure_ascii=False),
                ),
            )
            lesson_count += 1

        conv_count = 0
        for conv in corpus.get("conversations", []):
            if conv["validation"]["status"] == "REJECTED":
                continue
            conn.execute(
                """
                INSERT INTO conversations (
                    id, situation, pedagogical_level, validation_status,
                    roles_json, turns_json, vocabulary_ids_json, sources_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    conv["id"],
                    conv["situation"],
                    conv.get("pedagogical_level", "unassigned"),
                    conv["validation"]["status"],
                    json.dumps(conv.get("roles", []), ensure_ascii=False),
                    json.dumps(conv.get("turns", []), ensure_ascii=False),
                    json.dumps(conv.get("vocabulary_ids", []), ensure_ascii=False),
                    json.dumps(conv.get("sources", []), ensure_ascii=False),
                ),
            )
            conv_count += 1

        audio_count = 0
        for rec in corpus.get("audio_records", []):
            if rec["validation"]["status"] == "REJECTED":
                continue
            conn.execute(
                """
                INSERT INTO audio_records (
                    id, text_ht, file_path, speaker_id, duration_seconds,
                    format, quality_status, type, validation_status, sources_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    rec["id"],
                    rec["text_ht"],
                    rec["file_path"],
                    rec["speaker_id"],
                    rec["duration_seconds"],
                    rec["format"],
                    rec["quality_status"],
                    rec["type"],
                    rec["validation"]["status"],
                    json.dumps(rec.get("sources", []), ensure_ascii=False),
                ),
            )
            audio_count += 1

        for pack in pack_entries:
            conn.execute(
                "INSERT INTO sync_state (pack_id, version, sha256, updated_at) VALUES (?, ?, ?, ?)",
                (pack["pack_id"], pack["version"], pack["sha256"], BUILD_TIMESTAMP),
            )

        conn.commit()
        return {
            "lexicon": lex_count,
            "lessons": lesson_count,
            "conversations": conv_count,
            "audio_records": audio_count,
            "sync_state": len(pack_entries),
        }
    finally:
        conn.close()


def main() -> None:
    corpus = json.loads(CORPUS_PATH.read_text(encoding="utf-8"))
    lessons_doc = json.loads(LESSONS_PATH.read_text(encoding="utf-8"))

    OFFLINE_DIR.mkdir(parents=True, exist_ok=True)
    validated_lexicon = [
        e for e in corpus.get("lexicon", []) if e["validation"]["status"] == "VALIDATED"
    ]
    conversations_by_id = {c["id"]: c for c in corpus.get("conversations", [])}

    pack_entries: list[dict[str, Any]] = []

    lex_info = write_pack(
        "pack_core_lexicon_v1.json",
        {
            "pack_id": "core_lexicon",
            "version": "1.0.0",
            "language": "ht",
            "lexicon": validated_lexicon,
        },
    )
    pack_entries.append(
        {
            "pack_id": "core_lexicon",
            "version": "1.0.0",
            "kind": "lexicon",
            "pedagogical_level": "all",
            "required_on_install": False,
            "record_count": len(validated_lexicon),
            "dependencies": [],
            **lex_info,
        }
    )

    for level in ("A1", "A2", "B1"):
        level_lessons = [
            l for l in lessons_doc.get("lessons", []) if l.get("pedagogical_level") == level
        ]
        level_convs = [
            conversations_by_id[l["dialogue_id"]]
            for l in level_lessons
            if l.get("dialogue_id") in conversations_by_id
        ]
        info = write_pack(
            f"pack_lessons_{level.lower()}_v1.json",
            {
                "pack_id": f"lessons_{level.lower()}",
                "version": "1.0.0",
                "language": "ht",
                "pedagogical_level": level,
                "lessons": level_lessons,
                "conversations": level_convs,
            },
        )
        pack_entries.append(
            {
                "pack_id": f"lessons_{level.lower()}",
                "version": "1.0.0",
                "kind": "pedagogical_pack",
                "pedagogical_level": level,
                "required_on_install": level == "A1",
                "record_count": len(level_lessons) + len(level_convs),
                "dependencies": [],
                **info,
            }
        )

    audio_records = corpus.get("audio_records", [])
    audio_info = write_pack(
        "pack_audio_onboarding_v1.json",
        {
            "pack_id": "audio_onboarding",
            "version": "1.0.0",
            "language": "ht",
            "storage_policy": "external_files_only_no_sqlite_blob",
            "audio_records": audio_records,
        },
    )
    pack_entries.append(
        {
            "pack_id": "audio_onboarding",
            "version": "1.0.0",
            "kind": "audio_metadata",
            "pedagogical_level": "A1",
            "required_on_install": True,
            "record_count": len(audio_records),
            "dependencies": [],
            **audio_info,
        }
    )

    table_counts = build_sqlite_database(corpus, lessons_doc, pack_entries)

    manifest = {
        "schema_version": "1.0.0",
        "generated_at": BUILD_TIMESTAMP,
        "corpus_version": corpus["metadata"]["dataset_version"],
        "sqlite_database": {
            "file_path": "dataset/exports/offline/kreyola_offline.sqlite",
            "size_bytes": SQLITE_PATH.stat().st_size,
            "sha256": sha256_file(SQLITE_PATH),
            "table_counts": table_counts,
        },
        "sync_protocol": {
            "strategy": "pack_version_and_sha256",
            "install_mode": "modular_on_demand",
            "note": "Seuls les packs required_on_install=true sont embarqués au départ ; les autres sont téléchargés à la demande.",
        },
        "packs": pack_entries,
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(
        f"Offline export built: SQLite {table_counts}, "
        f"{len(pack_entries)} modular packs, manifest written to {MANIFEST_PATH.name}."
    )


if __name__ == "__main__":
    main()

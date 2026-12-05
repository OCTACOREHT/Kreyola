"""Build the Phase 7 RAG export (JSONL chunks + SQLite FTS5 index) for KREYOLA IA."""

from __future__ import annotations

import argparse
import json
import sqlite3
from collections import Counter
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
CORPUS_PATH = ROOT / "dataset" / "data" / "processed" / "corpus_after_pedagogy_phase6_011.json"
LESSONS_PATH = ROOT / "dataset" / "lessons" / "pedagogical_lessons_001.json"
AI_EXPORT_DIR = ROOT / "dataset" / "exports" / "ai"
CHUNKS_PATH = AI_EXPORT_DIR / "rag_chunks.jsonl"
SQLITE_INDEX_PATH = AI_EXPORT_DIR / "rag_index.sqlite"
MANIFEST_PATH = AI_EXPORT_DIR / "rag_manifest.json"


def build_lexicon_chunks(corpus: dict[str, Any]) -> list[dict[str, Any]]:
    chunks: list[dict[str, Any]] = []
    for entry in corpus.get("lexicon", []):
        status = entry["validation"]["status"]
        if status == "REJECTED":
            continue

        fr_texts = [t["text"] for t in entry.get("translations", []) if t["language"] == "fr"]
        en_texts = [t["text"] for t in entry.get("translations", []) if t["language"] == "en"]
        examples_ht = [ex["text_ht"] for ex in entry.get("examples", [])]
        pos = entry.get("part_of_speech", [])

        parts = [f"Mo kreyòl: {entry['term_ht']}"]
        if pos:
            parts.append(f"Kategori: {', '.join(pos)}")
        if fr_texts:
            parts.append(f"Franse: {'; '.join(fr_texts)}")
        if en_texts:
            parts.append(f"Angle: {'; '.join(en_texts)}")
        if examples_ht:
            parts.append(f"Egzanp: {' | '.join(examples_ht)}")

        chunks.append(
            {
                "chunk_id": f"rag_lex_{entry['id']}",
                "doc_type": "lexicon",
                "source_record_id": entry["id"],
                "title": entry["term_ht"],
                "text": "\n".join(parts),
                "metadata": {
                    "pedagogical_level": entry.get("pedagogical_level", "unassigned"),
                    "part_of_speech": pos,
                    "themes": entry.get("themes", []),
                    "lesson_id": None,
                    "validation_status": status,
                    "is_verified_corpus_fact": status == "VALIDATED",
                },
                "sources": entry.get("sources", []),
            }
        )
    return chunks


def build_lesson_chunks(lessons_doc: dict[str, Any]) -> list[dict[str, Any]]:
    chunks: list[dict[str, Any]] = []
    for lesson in lessons_doc.get("lessons", []):
        status = lesson["validation"]["status"]
        if status == "REJECTED":
            continue

        vocab_lines = [
            f"- {v['word']}: {v['translation_fr']}"
            for v in lesson.get("vocabulary_items", [])
        ]
        quiz_lines = [
            f"Q: {q['question_ht']} | Repons: {q['options'][q['correct_index']]} ({q['correction_explanation_ht']})"
            for q in lesson.get("quizzes", [])
        ]
        parts = [
            f"Leson {lesson['order']}: {lesson['title_ht']} ({lesson['title_fr']})",
            f"Nivo: {lesson['pedagogical_level']} ({lesson['level_validation_status']})",
            "Vokabilè:\n" + "\n".join(vocab_lines),
        ]
        if quiz_lines:
            parts.append("Kwiz ak koreksyon:\n" + "\n".join(quiz_lines))

        chunks.append(
            {
                "chunk_id": f"rag_les_{lesson['id']}",
                "doc_type": "lesson",
                "source_record_id": lesson["id"],
                "title": f"{lesson['title_ht']} ({lesson['title_fr']})",
                "text": "\n".join(parts),
                "metadata": {
                    "pedagogical_level": lesson.get("pedagogical_level", "unassigned"),
                    "part_of_speech": [],
                    "themes": [lesson["title_ht"]],
                    "lesson_id": lesson["id"],
                    "validation_status": status,
                    "is_verified_corpus_fact": status == "VALIDATED",
                },
                "sources": [
                    {
                        "source_id": "kreyola_internal_lessons",
                        "citation": f"KREYOLA lesson ({lesson['id']})",
                        "url": "https://github.com/OCTACOREHT/Kreyola",
                        "license": "Projet KREYOLA (revue linguistique native requise)",
                        "reuse_status": "allowed_with_attribution",
                    }
                ],
            }
        )
    return chunks


def build_conversation_chunks(corpus: dict[str, Any]) -> list[dict[str, Any]]:
    chunks: list[dict[str, Any]] = []
    for conv in corpus.get("conversations", []):
        status = conv["validation"]["status"]
        if status == "REJECTED":
            continue

        turn_lines = []
        for turn in conv.get("turns", []):
            fr = next((t["text"] for t in turn.get("translations", []) if t["language"] == "fr"), "")
            line = f"{turn['speaker']}: {turn['text_ht']}"
            if fr:
                line += f" (FR: {fr})"
            turn_lines.append(line)

        chunks.append(
            {
                "chunk_id": f"rag_conv_{conv['id']}",
                "doc_type": "dialogue",
                "source_record_id": conv["id"],
                "title": conv["situation"],
                "text": f"Dyalòg — {conv['situation']}\n" + "\n".join(turn_lines),
                "metadata": {
                    "pedagogical_level": conv.get("pedagogical_level", "unassigned"),
                    "part_of_speech": [],
                    "themes": [conv["situation"]],
                    "lesson_id": conv["id"].removeprefix("conv_"),
                    "validation_status": status,
                    "is_verified_corpus_fact": status == "VALIDATED",
                },
                "sources": conv.get("sources", []),
            }
        )
    return chunks


def build_sqlite_fts_index(chunks: list[dict[str, Any]], db_path: Path) -> None:
    if db_path.exists():
        db_path.unlink()

    conn = sqlite3.connect(db_path)
    try:
        conn.execute(
            """
            CREATE TABLE rag_documents (
                chunk_id TEXT PRIMARY KEY,
                doc_type TEXT NOT NULL,
                source_record_id TEXT NOT NULL,
                title TEXT NOT NULL,
                text TEXT NOT NULL,
                pedagogical_level TEXT NOT NULL,
                validation_status TEXT NOT NULL,
                is_verified_corpus_fact INTEGER NOT NULL,
                metadata_json TEXT NOT NULL,
                sources_json TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE VIRTUAL TABLE rag_fts USING fts5(
                chunk_id UNINDEXED,
                title,
                text,
                content='rag_documents',
                content_rowid='rowid',
                tokenize='unicode61'
            )
            """
        )
        for chunk in chunks:
            meta = chunk["metadata"]
            conn.execute(
                """
                INSERT INTO rag_documents (
                    chunk_id, doc_type, source_record_id, title, text,
                    pedagogical_level, validation_status, is_verified_corpus_fact,
                    metadata_json, sources_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    chunk["chunk_id"],
                    chunk["doc_type"],
                    chunk["source_record_id"],
                    chunk["title"],
                    chunk["text"],
                    meta["pedagogical_level"],
                    meta["validation_status"],
                    1 if meta["is_verified_corpus_fact"] else 0,
                    json.dumps(meta, ensure_ascii=False),
                    json.dumps(chunk["sources"], ensure_ascii=False),
                ),
            )
        conn.execute("INSERT INTO rag_fts(rag_fts) VALUES('rebuild')")
        conn.commit()
    finally:
        conn.close()


def query_rag_index(
    db_path: Path,
    query: str,
    level: str | None = None,
    verified_only: bool = False,
    limit: int = 5,
) -> list[dict[str, Any]]:
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    try:
        sql = """
            SELECT d.chunk_id, d.doc_type, d.title, d.pedagogical_level,
                   d.validation_status, d.is_verified_corpus_fact, d.sources_json,
                   bm25(rag_fts) AS score
            FROM rag_fts
            JOIN rag_documents d ON d.chunk_id = rag_fts.chunk_id
            WHERE rag_fts MATCH ?
        """
        params: list[Any] = [query]
        if level:
            sql += " AND d.pedagogical_level = ?"
            params.append(level)
        if verified_only:
            sql += " AND d.is_verified_corpus_fact = 1"
        sql += " ORDER BY score LIMIT ?"
        params.append(limit)
        rows = conn.execute(sql, params).fetchall()
        return [dict(row) for row in rows]
    finally:
        conn.close()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--query", type=str, default=None, help="Run a test FTS5 query after building")
    parser.add_argument("--level", type=str, default=None, help="Optional pedagogical_level filter")
    args = parser.parse_args()

    corpus = json.loads(CORPUS_PATH.read_text(encoding="utf-8"))
    lessons_doc = json.loads(LESSONS_PATH.read_text(encoding="utf-8"))

    chunks = (
        build_lexicon_chunks(corpus)
        + build_lesson_chunks(lessons_doc)
        + build_conversation_chunks(corpus)
    )

    AI_EXPORT_DIR.mkdir(parents=True, exist_ok=True)
    with CHUNKS_PATH.open("w", encoding="utf-8") as handle:
        for chunk in chunks:
            handle.write(json.dumps(chunk, ensure_ascii=False) + "\n")

    build_sqlite_fts_index(chunks, SQLITE_INDEX_PATH)

    by_type = Counter(c["doc_type"] for c in chunks)
    by_level = Counter(c["metadata"]["pedagogical_level"] for c in chunks)
    by_status = Counter(c["metadata"]["validation_status"] for c in chunks)

    manifest = {
        "schema_version": "1.0.0",
        "generated_at": "2026-12-06T00:00:00Z",
        "source_corpus_version": corpus["metadata"]["dataset_version"],
        "total_chunks": len(chunks),
        "counts_by_doc_type": dict(by_type),
        "counts_by_pedagogical_level": dict(by_level),
        "counts_by_validation_status": dict(by_status),
        "grounding_policy": (
            "Distinguish is_verified_corpus_fact=true (VALIDATED corpus facts with source attribution) "
            "from REVIEW_REQUIRED pedagogical drafts and ungrounded LLM generation."
        ),
        "artifacts": {
            "chunks_jsonl": "dataset/exports/ai/rag_chunks.jsonl",
            "sqlite_fts_index": "dataset/exports/ai/rag_index.sqlite",
        },
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(
        f"RAG export built: {len(chunks)} chunks "
        f"(types={dict(by_type)}, levels={dict(by_level)}, statuses={dict(by_status)})."
    )

    if args.query:
        hits = query_rag_index(SQLITE_INDEX_PATH, args.query, level=args.level)
        print(f"Sample query {args.query!r} (level={args.level}): {len(hits)} hit(s)")
        for hit in hits:
            print(
                f"  - {hit['chunk_id']} [{hit['doc_type']}/{hit['pedagogical_level']}/"
                f"{hit['validation_status']}] title={hit['title']!r}"
            )


if __name__ == "__main__":
    main()

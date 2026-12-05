"""Offline SQLite FTS5 RAG retrieval for KREYOLA IA."""

from __future__ import annotations

import json
import re
import sqlite3
from pathlib import Path
from typing import Any


PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_RAG_DB_PATH = PROJECT_ROOT / "dataset" / "exports" / "ai" / "rag_index.sqlite"

TOKEN_RE = re.compile(r"[^\W_]+", re.UNICODE)


class RagIndexUnavailableError(FileNotFoundError):
    """Raised when the compiled RAG SQLite index is missing."""


def sanitize_fts_query(raw_query: str) -> str:
    """Convert user text into a safe FTS5 token query."""
    tokens = TOKEN_RE.findall(raw_query.strip())
    if not tokens:
        return ""
    return " OR ".join(f'"{token}"' for token in tokens[:12])


def search_corpus(
    query: str,
    *,
    level: str | None = None,
    verified_only: bool = False,
    limit: int = 5,
    db_path: Path = DEFAULT_RAG_DB_PATH,
) -> list[dict[str, Any]]:
    """Query the local SQLite FTS5 index with optional level and verification filters."""
    if not db_path.exists():
        raise RagIndexUnavailableError(f"RAG index not found at {db_path}")

    fts_query = sanitize_fts_query(query)
    if not fts_query:
        return []

    safe_limit = max(1, min(limit, 20))
    conn = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)
    conn.row_factory = sqlite3.Row
    try:
        sql = """
            SELECT d.chunk_id,
                   d.doc_type,
                   d.source_record_id,
                   d.title,
                   d.text,
                   d.pedagogical_level,
                   d.validation_status,
                   d.is_verified_corpus_fact,
                   d.sources_json,
                   bm25(rag_fts) AS score
            FROM rag_fts
            JOIN rag_documents d ON d.chunk_id = rag_fts.chunk_id
            WHERE rag_fts MATCH ?
        """
        params: list[Any] = [fts_query]
        if level:
            sql += " AND d.pedagogical_level = ?"
            params.append(level)
        if verified_only:
            sql += " AND d.is_verified_corpus_fact = 1"
        sql += " ORDER BY score LIMIT ?"
        params.append(safe_limit)

        rows = conn.execute(sql, params).fetchall()
        results: list[dict[str, Any]] = []
        for row in rows:
            results.append(
                {
                    "chunk_id": row["chunk_id"],
                    "doc_type": row["doc_type"],
                    "source_record_id": row["source_record_id"],
                    "title": row["title"],
                    "text": row["text"],
                    "pedagogical_level": row["pedagogical_level"],
                    "validation_status": row["validation_status"],
                    "is_verified_corpus_fact": bool(row["is_verified_corpus_fact"]),
                    "sources": json.loads(row["sources_json"]),
                    "score": float(row["score"]),
                }
            )
        return results
    finally:
        conn.close()


def build_rag_context_block(hits: list[dict[str, Any]]) -> str:
    """Format retrieved chunks for the LLM while distinguishing verified facts from drafts."""
    if not hits:
        return "Okenn dokiman nan kòpis la pa koresponn ak demann lan."

    lines: list[str] = []
    for idx, hit in enumerate(hits, start=1):
        badge = (
            "VERIFIED_CORPUS_FACT"
            if hit["is_verified_corpus_fact"]
            else "DRAFT_REVIEW_REQUIRED"
        )
        source_ids = ", ".join(s.get("source_id", "unknown") for s in hit.get("sources", []))
        lines.append(
            f"[{idx}] ({badge} | {hit['doc_type']} | nivo={hit['pedagogical_level']} | "
            f"sous={source_ids})\n{hit['text']}"
        )
    return "\n\n".join(lines)

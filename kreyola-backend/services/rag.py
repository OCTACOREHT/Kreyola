"""Offline SQLite FTS5 RAG retrieval for KREYOLA IA."""

from __future__ import annotations

import json
import re
import sqlite3
from pathlib import Path
from typing import Any


PROJECT_ROOT = Path(__file__).resolve().parents[2]
BACKEND_DIR = Path(__file__).resolve().parents[1]
DEFAULT_RAG_DB_PATH = PROJECT_ROOT / "dataset" / "exports" / "ai" / "rag_index.sqlite"
DEFAULT_LEARNED_DB_PATH = BACKEND_DIR / "data" / "kreyola_learned_cache.sqlite"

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


def _ensure_learned_db(db_path: Path) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS learned_interactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            query_text TEXT NOT NULL,
            reply_ht TEXT NOT NULL,
            level TEXT NOT NULL,
            origin TEXT NOT NULL DEFAULT 'api_learned_draft',
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
        """
    )
    conn.execute(
        """
        CREATE VIRTUAL TABLE IF NOT EXISTS learned_fts USING fts5(
            query_text,
            reply_ht,
            content='learned_interactions',
            content_rowid='id',
            tokenize='unicode61'
        )
        """
    )
    conn.commit()
    return conn


def save_learned_interaction(
    query_text: str,
    reply_ht: str,
    *,
    level: str = "Debitan",
    db_path: Path | None = None,
) -> None:
    """Persist an online Gemini response so the offline engine learns its Creole phrasing."""
    clean_q = query_text.strip()
    clean_r = reply_ht.strip()
    if not clean_q or not clean_r:
        return
    conn = _ensure_learned_db(db_path or DEFAULT_LEARNED_DB_PATH)
    try:
        existing = conn.execute(
            "SELECT id FROM learned_interactions WHERE lower(query_text) = lower(?)",
            (clean_q,),
        ).fetchone()
        if existing is not None:
            conn.execute(
                "UPDATE learned_interactions SET reply_ht = ?, level = ? WHERE id = ?",
                (clean_r, level, existing["id"]),
            )
        else:
            conn.execute(
                "INSERT INTO learned_interactions (query_text, reply_ht, level) VALUES (?, ?, ?)",
                (clean_q, clean_r, level),
            )
        conn.execute("INSERT INTO learned_fts(learned_fts) VALUES('rebuild')")
        conn.commit()
    finally:
        conn.close()


def search_learned_reply(
    query_text: str,
    *,
    db_path: Path | None = None,
) -> str | None:
    """Find a previously learned API reply only when the query closely matches."""
    resolved = db_path or DEFAULT_LEARNED_DB_PATH
    if not resolved.exists():
        return None
    fts_query = sanitize_fts_query(query_text)
    if not fts_query:
        return None
    query_tokens = {t.lower() for t in TOKEN_RE.findall(query_text.strip())}
    if not query_tokens:
        return None
    conn = _ensure_learned_db(resolved)
    try:
        rows = conn.execute(
            """
            SELECT l.query_text, l.reply_ht
            FROM learned_fts
            JOIN learned_interactions l ON l.id = learned_fts.rowid
            WHERE learned_fts MATCH ?
            ORDER BY bm25(learned_fts)
            LIMIT 5
            """,
            (fts_query,),
        ).fetchall()
        for row in rows:
            stored_q = str(row["query_text"])
            if stored_q.strip().lower() == query_text.strip().lower():
                return str(row["reply_ht"])
            stored_tokens = {t.lower() for t in TOKEN_RE.findall(stored_q)}
            if not stored_tokens:
                continue
            union = query_tokens | stored_tokens
            jaccard = len(query_tokens & stored_tokens) / len(union)
            if jaccard >= 0.75:
                return str(row["reply_ht"])
        return None
    finally:
        conn.close()

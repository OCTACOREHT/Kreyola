"""SQLite-backed learner profile and lesson progression service."""

from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from data.lessons import LESSONS
from schemas.profile import (
    LearnerProgressResponse,
    LessonCompletionRequest,
    ProfileUpsertRequest,
)


BACKEND_DIR = Path(__file__).resolve().parents[1]
DEFAULT_PROGRESS_DB_PATH = BACKEND_DIR / "data" / "kreyola_progress.sqlite"
PASSING_SCORE_PERCENT = 60


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _ordered_lessons() -> list[dict[str, Any]]:
    return sorted(LESSONS, key=lambda item: item.get("order", 0))


def _initial_unlocked_lessons() -> list[str]:
    ordered = _ordered_lessons()
    unlocked = [l["id"] for l in ordered if not l.get("locked_by_default", True)]
    if not unlocked and ordered:
        unlocked = [ordered[0]["id"]]
    return unlocked


def _ensure_db(db_path: Path) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS learner_profiles (
            user_id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            age INTEGER NOT NULL,
            goal TEXT NOT NULL,
            level TEXT NOT NULL,
            xp INTEGER NOT NULL DEFAULT 0,
            streak_days INTEGER NOT NULL DEFAULT 1,
            completed_lesson_ids_json TEXT NOT NULL,
            unlocked_lesson_ids_json TEXT NOT NULL,
            badges_json TEXT NOT NULL,
            recent_errors_json TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )
        """
    )
    conn.commit()
    return conn


def _row_to_response(row: sqlite3.Row) -> LearnerProgressResponse:
    completed = json.loads(row["completed_lesson_ids_json"])
    unlocked = json.loads(row["unlocked_lesson_ids_json"])
    ordered = _ordered_lessons()
    total = len(ordered) or 1
    progress_percent = round((len(completed) / total) * 100.0, 1)

    next_lesson_id: str | None = None
    for lesson in ordered:
        lid = lesson["id"]
        if lid in unlocked and lid not in completed:
            next_lesson_id = lid
            break

    return LearnerProgressResponse(
        user_id=row["user_id"],
        name=row["name"],
        age=row["age"],
        goal=row["goal"],
        level=row["level"],
        xp=row["xp"],
        streak_days=row["streak_days"],
        completed_lesson_ids=completed,
        unlocked_lesson_ids=unlocked,
        badges=json.loads(row["badges_json"]),
        recent_errors=json.loads(row["recent_errors_json"]),
        progress_percent=progress_percent,
        next_lesson_id=next_lesson_id,
        updated_at=row["updated_at"],
    )


def upsert_profile(
    payload: ProfileUpsertRequest,
    *,
    db_path: Path | None = None,
) -> LearnerProgressResponse:
    conn = _ensure_db(db_path or DEFAULT_PROGRESS_DB_PATH)
    try:
        existing = conn.execute(
            "SELECT * FROM learner_profiles WHERE user_id = ?",
            (payload.user_id,),
        ).fetchone()
        now = _now_iso()
        if existing is None:
            conn.execute(
                """
                INSERT INTO learner_profiles (
                    user_id, name, age, goal, level, xp, streak_days,
                    completed_lesson_ids_json, unlocked_lesson_ids_json,
                    badges_json, recent_errors_json, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    payload.user_id,
                    payload.name,
                    payload.age,
                    payload.goal,
                    payload.level,
                    0,
                    1,
                    json.dumps([]),
                    json.dumps(_initial_unlocked_lessons()),
                    json.dumps([]),
                    json.dumps([]),
                    now,
                ),
            )
        else:
            conn.execute(
                """
                UPDATE learner_profiles
                SET name = ?, age = ?, goal = ?, level = ?, updated_at = ?
                WHERE user_id = ?
                """,
                (payload.name, payload.age, payload.goal, payload.level, now, payload.user_id),
            )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM learner_profiles WHERE user_id = ?",
            (payload.user_id,),
        ).fetchone()
        return _row_to_response(row)
    finally:
        conn.close()


def get_profile(
    user_id: str,
    *,
    db_path: Path | None = None,
) -> LearnerProgressResponse | None:
    conn = _ensure_db(db_path or DEFAULT_PROGRESS_DB_PATH)
    try:
        row = conn.execute(
            "SELECT * FROM learner_profiles WHERE user_id = ?",
            (user_id,),
        ).fetchone()
        if row is None:
            return None
        return _row_to_response(row)
    finally:
        conn.close()


def complete_lesson(
    user_id: str,
    payload: LessonCompletionRequest,
    *,
    db_path: Path | None = None,
) -> LearnerProgressResponse | None:
    ordered = _ordered_lessons()
    lessons_by_id = {l["id"]: l for l in ordered}
    if payload.lesson_id not in lessons_by_id:
        raise ValueError(f"Unknown lesson_id: {payload.lesson_id}")

    conn = _ensure_db(db_path or DEFAULT_PROGRESS_DB_PATH)
    try:
        row = conn.execute(
            "SELECT * FROM learner_profiles WHERE user_id = ?",
            (user_id,),
        ).fetchone()
        if row is None:
            return None

        completed: list[str] = json.loads(row["completed_lesson_ids_json"])
        unlocked: list[str] = json.loads(row["unlocked_lesson_ids_json"])
        badges: list[str] = json.loads(row["badges_json"])
        recent_errors: list[str] = json.loads(row["recent_errors_json"])
        xp: int = int(row["xp"])

        if payload.mistakes:
            for m in payload.mistakes:
                if m not in recent_errors:
                    recent_errors.append(m)
            recent_errors = recent_errors[-10:]

        if payload.score_percent >= PASSING_SCORE_PERCENT:
            if payload.lesson_id not in completed:
                completed.append(payload.lesson_id)
                xp += int(lessons_by_id[payload.lesson_id].get("xp_reward", 50))

            ordered_ids = [l["id"] for l in ordered]
            idx = ordered_ids.index(payload.lesson_id)
            if idx + 1 < len(ordered_ids):
                next_id = ordered_ids[idx + 1]
                if next_id not in unlocked:
                    unlocked.append(next_id)

            if len(completed) >= 1 and "Premye Pa" not in badges:
                badges.append("Premye Pa")
            if len(completed) >= 5 and "Debitan A1" not in badges:
                badges.append("Debitan A1")
            if len(completed) >= len(ordered_ids) and "Mèt Kreyòl" not in badges:
                badges.append("Mèt Kreyòl")

        conn.execute(
            """
            UPDATE learner_profiles
            SET xp = ?,
                completed_lesson_ids_json = ?,
                unlocked_lesson_ids_json = ?,
                badges_json = ?,
                recent_errors_json = ?,
                updated_at = ?
            WHERE user_id = ?
            """,
            (
                xp,
                json.dumps(completed),
                json.dumps(unlocked),
                json.dumps(badges),
                json.dumps(recent_errors),
                _now_iso(),
                user_id,
            ),
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM learner_profiles WHERE user_id = ?",
            (user_id,),
        ).fetchone()
        return _row_to_response(updated)
    finally:
        conn.close()

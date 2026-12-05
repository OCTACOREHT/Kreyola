"""Pydantic schemas for learner profiles, progression, and lesson unlocking."""

from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


LearnerLevel = Literal["Debitan", "Entèmedyè", "Avanse"]


class ProfileUpsertRequest(BaseModel):
    """Create or update a learner profile."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    user_id: str = Field(min_length=1, max_length=64, pattern=r"^[a-zA-Z0-9._-]+$")
    name: str = Field(min_length=1, max_length=80)
    age: int = Field(ge=3, le=120)
    goal: str = Field(min_length=1, max_length=120)
    level: LearnerLevel = "Debitan"


class LessonCompletionRequest(BaseModel):
    """Record a lesson or quiz completion attempt."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    lesson_id: str = Field(min_length=1, max_length=80)
    score_percent: int = Field(ge=0, le=100)
    mistakes: list[str] = Field(default_factory=list, max_length=10)


class LearnerProgressResponse(BaseModel):
    """Full learner profile and progression state."""

    user_id: str
    name: str
    age: int
    goal: str
    level: LearnerLevel
    xp: int
    streak_days: int
    completed_lesson_ids: list[str]
    unlocked_lesson_ids: list[str]
    badges: list[str]
    recent_errors: list[str]
    progress_percent: float
    next_lesson_id: str | None
    updated_at: str

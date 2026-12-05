from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


Emotion = Literal[
    "neutral",
    "listening",
    "thinking",
    "happy",
    "encouraging",
    "correcting",
    "celebrating",
]

Gesture = Literal["none", "wave", "nod", "point"]


class WelcomeRequest(BaseModel):
    """Optional learner context used to personalize the first greeting."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    name: str | None = Field(default=None, min_length=1, max_length=80)
    level: Literal["Debitan", "Entèmedyè", "Avanse"] = "Debitan"


class WelcomeAudioRequest(BaseModel):
    """Exact transcript that KREYOLA must speak aloud."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    text_ht: str = Field(min_length=1, max_length=500)


class ChatReply(BaseModel):
    """Réponse structurée de KREYOLA destinée à l’application Flutter."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    text_ht: str = Field(
        min_length=1,
        max_length=500,
        description="Réponse courte de KREYOLA en créole haïtien.",
    )
    translation_fr: str | None = Field(
        default=None,
        max_length=500,
        description="Traduction française facultative pour aider l’apprenant.",
    )
    emotion: Emotion = Field(
        default="neutral",
        description="État visuel que Flutter associera à une animation du robot.",
    )
    gesture: Gesture = Field(
        default="none",
        description="Geste prédéfini que Flutter peut jouer avec la réponse.",
    )
    exercise_ht: str | None = Field(
        default=None,
        max_length=300,
        description="Petit exercice facultatif en créole haïtien.",
    )


class AssistantChatRequest(BaseModel):
    """Learner message + pedagogical context for grounded KREYOLA IA chat."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    message_ht: str = Field(min_length=1, max_length=1000)
    name: str | None = Field(default=None, min_length=1, max_length=80)
    age: int | None = Field(default=None, ge=3, le=120)
    level: Literal["Debitan", "Entèmedyè", "Avanse"] = "Debitan"
    goal: str | None = Field(default=None, max_length=120)
    current_lesson_id: str | None = Field(default=None, max_length=80)
    recent_errors: list[str] = Field(default_factory=list, max_length=10)
    history: list[str] = Field(default_factory=list, max_length=10)
    verified_only: bool = False


class RagCitation(BaseModel):
    """Traceability record for a corpus chunk retrieved by RAG."""

    chunk_id: str
    doc_type: str
    title: str
    pedagogical_level: str
    validation_status: str
    is_verified_corpus_fact: bool
    sources: list[dict] = Field(default_factory=list)


class GroundedChatReply(ChatReply):
    """ChatReply extended with RAG source citations and execution mode."""

    mode: Literal["local_llm", "rag_offline", "gemini"] = "rag_offline"
    citations: list[RagCitation] = Field(default_factory=list)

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

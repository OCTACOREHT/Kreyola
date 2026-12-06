from pydantic import BaseModel, ConfigDict, Field


class SpeechTranscriptionResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    text: str = Field(min_length=1)
    language: str
    model: str

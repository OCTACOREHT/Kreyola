from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware

from data.lessons import LESSONS
from schemas.chat import ChatReply, WelcomeAudioRequest, WelcomeRequest
from services.assistant import (
    AssistantConfigurationError,
    generate_speech,
    generate_welcome,
)

app = FastAPI(
    title="KREYOLA API",
    description="API de contenu pédagogique pour l’application KREYOLA.",
    version="0.1.0",
    # Disable FastAPI's OpenTelemetry logs for now; the installed OpenTelemetry
    # API currently has an incompatible get_logger signature on this machine.
    telemetry={"logs": False},
)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/", tags=["Accueil"])
def accueil() -> dict[str, str]:
    return {"message": "KREYOLA API fonctionne", "docs": "/docs"}


@app.get("/api/v1/health", tags=["Santé"])
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/v1/lessons", tags=["Leçons"])
def list_lessons() -> list[dict]:
    return LESSONS


@app.get("/api/v1/lessons/{lesson_id}", tags=["Leçons"])
def get_lesson(lesson_id: str) -> dict:
    for lesson in LESSONS:
        if lesson["id"] == lesson_id:
            return lesson
    raise HTTPException(status_code=404, detail="Leçon introuvable")


@app.post(
    "/api/v1/assistant/welcome",
    response_model=ChatReply,
    tags=["Assistant IA"],
    summary="Générer l’accueil pédagogique en créole",
)
def assistant_welcome(request: WelcomeRequest) -> ChatReply:
    try:
        return generate_welcome(request)
    except AssistantConfigurationError as error:
        raise HTTPException(
            status_code=503,
            detail="Le service IA n’est pas encore configuré.",
        ) from error
    except Exception as error:
        raise HTTPException(
            status_code=502,
            detail="Impossible de générer la salutation pour le moment.",
        ) from error


@app.post(
    "/api/v1/assistant/welcome/audio",
    response_class=Response,
    tags=["Assistant IA"],
    summary="Lire à voix haute le texte exact de l’accueil",
)
def assistant_welcome_audio(request: WelcomeAudioRequest) -> Response:
    try:
        audio = generate_speech(request.text_ht)
        return Response(content=audio, media_type="audio/wav")
    except AssistantConfigurationError as error:
        raise HTTPException(
            status_code=503,
            detail="Le service vocal n’est pas encore configuré.",
        ) from error
    except Exception as error:
        raise HTTPException(
            status_code=502,
            detail="Impossible de produire la voix pour le moment.",
        ) from error

import logging
import os
import socket
import tempfile
import wave
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, Query, Response, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool

from data.lessons import LESSONS
from schemas.chat import (
    AssistantChatRequest,
    ChatReply,
    GroundedChatReply,
    WelcomeAudioRequest,
    WelcomeRequest,
)
from schemas.asr import SpeechTranscriptionResponse
from schemas.profile import (
    LearnerProgressResponse,
    LessonCompletionRequest,
    ProfileUpsertRequest,
)
from services.assistant import (
    AssistantConfigurationError,
    generate_grounded_chat,
    generate_speech,
    generate_welcome,
)
from services.offline_sync import (
    OfflineExportUnavailableError,
    get_pack_payload,
    get_packs_manifest,
)
from services.progress import complete_lesson, get_profile, upsert_profile
from services.rag import RagIndexUnavailableError, search_corpus
from services.asr.provider import (
    ASRUnavailableError,
    NoSpeechDetectedError,
    get_asr_provider,
)

LOGGER = logging.getLogger(__name__)
ASR_MAX_UPLOAD_BYTES = int(os.getenv("KREYOLA_ASR_MAX_UPLOAD_BYTES", 10 * 1024 * 1024))
ASR_MAX_DURATION_SECONDS = int(os.getenv("KREYOLA_ASR_MAX_DURATION_SECONDS", 90))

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


def _has_internet(host: str = "generativelanguage.googleapis.com", port: int = 443) -> bool:
    for target_host, target_port, timeout in (
        (host, port, 2.5),
        ("1.1.1.1", 443, 1.5),
    ):
        try:
            with socket.create_connection((target_host, target_port), timeout=timeout):
                return True
        except OSError:
            continue
    return False


@app.get("/api/v1/health", tags=["Santé"])
def health() -> dict[str, object]:
    internet = _has_internet()
    offline_only = os.getenv("KREYOLA_OFFLINE_ONLY", "false").strip().lower() in {
        "1",
        "true",
        "yes",
    }
    gemini_configured = bool(os.getenv("GEMINI_API_KEY", "").strip()) and not offline_only
    local_llm_configured = bool(os.getenv("KREYOLA_LOCAL_LLM_URL", "").strip())

    if internet and gemini_configured:
        active_source = "gemini_api"
        mode = "gemini"
    elif local_llm_configured:
        active_source = "local_llm"
        mode = "local_llm"
    else:
        active_source = "local_rag_sqlite"
        mode = "rag_offline"

    return {
        "status": "ok",
        "internet": internet,
        "gemini_configured": gemini_configured,
        "active_source": active_source,
        "mode": mode,
    }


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


@app.post(
    "/api/v1/assistant/chat",
    response_model=GroundedChatReply,
    tags=["Assistant IA"],
    summary="Discuter avec KREYOLA IA avec ancrage RAG sur le corpus",
)
def assistant_chat(request: AssistantChatRequest) -> GroundedChatReply:
    try:
        return generate_grounded_chat(request)
    except AssistantConfigurationError as error:
        raise HTTPException(
            status_code=503,
            detail="Le service IA n’est pas encore configuré.",
        ) from error

    except RagIndexUnavailableError as error:
        raise HTTPException(
            status_code=503,
            detail="L’index RAG du corpus n’est pas disponible.",
        ) from error
    except Exception as error:
        raise HTTPException(
            status_code=502,
            detail="Impossible de générer la réponse pour le moment.",
        ) from error


@app.post(
    "/api/v1/audio/transcribe",
    response_model=SpeechTranscriptionResponse,
    tags=["Audio & ASR"],
    summary="Transcrire un enregistrement WAV en créole haïtien",
)
async def transcribe_audio(
    file: UploadFile = File(..., description="Enregistrement WAV mono, 24 kHz"),
) -> SpeechTranscriptionResponse:
    """Transcribe learner audio with the configured replaceable ASR provider."""
    filename = (file.filename or "").lower()
    if not filename.endswith(".wav"):
        await file.close()
        raise HTTPException(status_code=415, detail="Voye yon fichye WAV.")

    temp_path: Path | None = None
    total_bytes = 0
    try:
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as temp_file:
            temp_path = Path(temp_file.name)
            while chunk := await file.read(64 * 1024):
                total_bytes += len(chunk)
                if total_bytes > ASR_MAX_UPLOAD_BYTES:
                    raise HTTPException(
                        status_code=413,
                        detail="Anrejistreman an twò gwo (limit 10 Mo).",
                    )
                temp_file.write(chunk)

        if total_bytes == 0:
            raise HTTPException(status_code=400, detail="Fichye odyo a vid.")

        try:
            with wave.open(str(temp_path), "rb") as wav_file:
                frame_rate = wav_file.getframerate()
                frame_count = wav_file.getnframes()
                channels = wav_file.getnchannels()
                if frame_rate <= 0 or frame_count <= 0 or channels not in (1, 2):
                    raise wave.Error("invalid WAV metadata")
                duration = frame_count / frame_rate
                if duration > ASR_MAX_DURATION_SECONDS:
                    raise HTTPException(
                        status_code=413,
                        detail="Anrejistreman an depase limit 90 segonn.",
                    )
        except (wave.Error, EOFError, ZeroDivisionError) as error:
            raise HTTPException(
                status_code=422,
                detail="Fichye a pa yon anrejistreman WAV ki valab.",
            ) from error

        transcription = await run_in_threadpool(
            get_asr_provider().transcribe,
            temp_path,
        )
        return SpeechTranscriptionResponse(
            text=transcription.text,
            language=transcription.language,
            model=transcription.model,
        )
    except NoSpeechDetectedError as error:
        raise HTTPException(
            status_code=422,
            detail="Pa t gen pawòl klè nan anrejistreman an. Eseye pale pi klè.",
        ) from error
    except ASRUnavailableError as error:
        LOGGER.exception("KREYOLA ASR provider is unavailable")
        raise HTTPException(
            status_code=503,
            detail="Sèvis transkripsyon an pa disponib kounye a.",
        ) from error
    except HTTPException:
        raise
    except Exception as error:
        LOGGER.exception("Unexpected KREYOLA ASR failure")
        raise HTTPException(
            status_code=503,
            detail="Transkripsyon an echwe. Eseye ankò pita.",
        ) from error
    finally:
        await file.close()
        if temp_path is not None:
            temp_path.unlink(missing_ok=True)


@app.get(
    "/api/v1/rag/search",
    tags=["Corpus & RAG"],
    summary="Rechercher des faits linguistiques dans l’index RAG hors ligne",
)
def rag_search(
    q: str = Query(min_length=1, max_length=200),
    level: str | None = Query(default=None, pattern="^(A1|A2|B1|B2|unassigned)$"),
    verified_only: bool = False,
    limit: int = Query(default=5, ge=1, le=20),
) -> dict:
    try:
        hits = search_corpus(q, level=level, verified_only=verified_only, limit=limit)
        return {"query": q, "level": level, "verified_only": verified_only, "results": hits}
    except RagIndexUnavailableError as error:
        raise HTTPException(
            status_code=503,
            detail="L’index RAG du corpus n’est pas disponible.",
        ) from error


@app.get(
    "/api/v1/offline/manifest",
    tags=["Synchronisation Offline"],
    summary="Récupérer le manifeste des packs pédagogiques hors ligne",
)
def offline_manifest() -> dict:
    try:
        return get_packs_manifest()
    except OfflineExportUnavailableError as error:
        raise HTTPException(
            status_code=503,
            detail="Le manifeste offline n’est pas encore généré.",
        ) from error


@app.get(
    "/api/v1/offline/packs/{pack_id}",
    tags=["Synchronisation Offline"],
    summary="Télécharger un pack pédagogique modulaire pour le mode hors ligne",
)
def offline_pack(pack_id: str) -> dict:
    try:
        payload = get_pack_payload(pack_id)
    except OfflineExportUnavailableError as error:
        raise HTTPException(
            status_code=503,
            detail="Les packs offline ne sont pas encore disponibles.",
        ) from error
    if payload is None:
        raise HTTPException(status_code=404, detail="Pack offline introuvable")
    return payload


@app.post(
    "/api/v1/profile",
    response_model=LearnerProgressResponse,
    tags=["Profil & Progression"],
    summary="Créer ou mettre à jour le profil de l’apprenant",
)
def save_profile(request: ProfileUpsertRequest) -> LearnerProgressResponse:
    return upsert_profile(request)


@app.get(
    "/api/v1/profile/{user_id}",
    response_model=LearnerProgressResponse,
    tags=["Profil & Progression"],
    summary="Récupérer le profil et la progression de l’apprenant",
)
def read_profile(user_id: str) -> LearnerProgressResponse:
    profile = get_profile(user_id)
    if profile is None:
        raise HTTPException(status_code=404, detail="Profil introuvable")
    return profile


@app.post(
    "/api/v1/profile/{user_id}/lessons/complete",
    response_model=LearnerProgressResponse,
    tags=["Profil & Progression"],
    summary="Enregistrer la réussite d’une leçon et débloquer la suivante",
)
def record_lesson_completion(
    user_id: str,
    request: LessonCompletionRequest,
) -> LearnerProgressResponse:
    try:
        profile = complete_lesson(user_id, request)
    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error)) from error
    if profile is None:
        raise HTTPException(status_code=404, detail="Profil introuvable")
    return profile

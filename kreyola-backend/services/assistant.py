"""Pedagogical text generation for the KREYOLA assistant."""

import base64
import os

import httpx
from google import genai
from dotenv import load_dotenv

load_dotenv()

from schemas.chat import (
    AssistantChatRequest,
    ChatReply,
    GroundedChatReply,
    RagCitation,
    WelcomeRequest,
)
from services.rag import build_rag_context_block, search_corpus


TEXT_MODEL = os.getenv("KREYOLA_TEXT_MODEL", "gemini-3.8-flash")
TTS_MODEL = os.getenv("KREYOLA_TTS_MODEL", "gemini-3.8-flash-lite-tts")
TTS_VOICE = os.getenv("KREYOLA_TTS_VOICE", "Kore")

PEDAGOGICAL_INSTRUCTIONS = """
Ou se KREYOLA, yon asistan pedagojik ki ede moun aprann kreyòl ayisyen.
Reponn an kreyòl ayisyen natirèl, ak òtograf estanda ak fraz ki kout e klè.
Pou yon moun k ap kòmanse, sèvi ak mo senp, ankouraje l san jije l, epi bay
yon ti etap konkrè pou aprann. Pa envante règ lengwistik, tradiksyon oswa
enfòmasyon sou kilti. Si ou pa sèten, rete pridan. Pa pale de teknoloji oswa
modèl la. Pa bay enstriksyon pou animasyon; sèvi sèlman ak emosyon ak jès ki
otorize nan fòma repons lan.
""".strip()

class AssistantConfigurationError(RuntimeError):
    """Raised when the Gemini Developer API key is not configured."""


def _new_client():
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise AssistantConfigurationError("GEMINI_API_KEY is not configured")
    return genai.Client(
        api_key=api_key,
        http_options={"api_version": "v1beta"},
    )


def build_welcome_prompt(request: WelcomeRequest) -> str:
    learner = f"Non elèv la: {request.name}." if request.name else "Pa sipoze non elèv la."
    return (
        "Prepare premye salitasyon vwa KREYOLA pou ekran byenvini a. "
        "Salye elèv la, di li kijan ou pral ede l aprann kreyòl, epi envite l "
        "reponn ou oswa peze bouton Ann kòmanse a. Ekri 2 oswa 3 fraz sèlman. "
        "Nivo elèv la se debutan pou kounye a. "
        f"{learner} "
        "Repons lan pral afiche menm jan ak fason li pral pale; pa mete tit, "
        "etikèt, markdown oswa tèks ki pa dwe li awotvwa."
    )


def generate_welcome(request: WelcomeRequest) -> ChatReply:
    """Generate a spoken welcome and its exact display transcript."""
    client = _new_client()
    result = client.interactions.create(
        model=TEXT_MODEL,
        input=build_welcome_prompt(request),
        system_instruction=PEDAGOGICAL_INSTRUCTIONS,
        generation_config={"temperature": 0.4, "max_output_tokens": 450},
    )

    if result.output_text:
        return ChatReply(text_ht=result.output_text.strip())
    raise ValueError("The language model returned an empty response")


def generate_speech(text: str, *, style: str | None = None) -> bytes:
    """Synthesize text as WAV, optionally guiding the spoken delivery."""
    client = _new_client()
    speech_input = text
    if style:
        speech_input = [{
            "type": "user_input",
            "content": [{
                "type": "text",
                "text": text,
                "annotations": [{"type": "speech_metadata", "style": style}],
            }],
        }]
    result = client.interactions.create(
        model=TTS_MODEL,
        input=speech_input,
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": TTS_VOICE}]},
    )

    if not result.output_audio or not result.output_audio.data:
        raise ValueError("The TTS model returned no audio")
    audio = result.output_audio.data
    if isinstance(audio, str):
        audio = base64.b64decode(audio)
    if not audio.startswith(b"RIFF"):
        raise ValueError("The TTS model returned audio that is not a WAV file")
    return audio


LEVEL_TO_CEFR = {
    "Debitan": "A1",
    "Entèmedyè": "A2",
    "Avanse": "B1",
}


def build_grounded_chat_prompt(
    request: AssistantChatRequest,
    rag_hits: list[dict],
) -> str:
    profile_parts = [f"Nivo: {request.level} ({LEVEL_TO_CEFR.get(request.level, 'A1')})"]
    if request.name:
        profile_parts.append(f"Non: {request.name}")
    if request.age is not None:
        profile_parts.append(f"Laj: {request.age}")
    if request.goal:
        profile_parts.append(f"Objektif: {request.goal}")

    lesson_line = request.current_lesson_id or "Okenn leson espesifik"
    errors_line = ", ".join(request.recent_errors) if request.recent_errors else "Okenn"
    history_line = " | ".join(request.history[-4:]) if request.history else "Okenn"
    rag_block = build_rag_context_block(rag_hits)

    return (
        f"Pwofil elèv la: {', '.join(profile_parts)}\n"
        f"Leson aktyèl: {lesson_line}\n"
        f"Erè resan: {errors_line}\n"
        f"Istorik resan: {history_line}\n\n"
        f"Referans kòpis KREYOLA (RAG):\n{rag_block}\n\n"
        f"Mesaj elèv la: {request.message_ht}\n\n"
        "Reponn sèlman an kreyòl ayisyen klè, kout epi ankourajan. "
        "Poze yon sèl kesyon oswa bay yon ti egzèsis pou l pratike. "
        "Pa konfonn enfòmasyon ki make VERIFIED_CORPUS_FACT ak sa ki pa verifye."
    )


def _call_local_llama_server(prompt: str, local_url: str) -> str:
    """Call a local llama.cpp server (OpenAI-compatible /v1/chat/completions)."""
    response = httpx.post(
        local_url,
        json={
            "messages": [
                {"role": "system", "content": PEDAGOGICAL_INSTRUCTIONS},
                {"role": "user", "content": prompt},
            ],
            "temperature": 0.4,
            "max_tokens": 300,
        },
        timeout=30.0,
    )
    response.raise_for_status()
    data = response.json()
    content = data["choices"][0]["message"]["content"].strip()
    if not content:
        raise ValueError("Local llama.cpp server returned an empty response")
    return content


def _build_offline_rag_reply(
    request: AssistantChatRequest,
    rag_hits: list[dict],
) -> str:
    """Deterministic Haitian Creole reply grounded in local RAG facts when no LLM is active."""
    greeting = f"Bonjou {request.name}!" if request.name else "Bonjou!"
    if not rag_hits:
        return (
            f"{greeting} Mwen poko jwenn yon fich nan kòpis lokal la pou sa. "
            "Eseye ekri yon mo kout oswa chwazi yon leson pou n pratike ansanm."
        )

    top = rag_hits[0]
    first_lines = [line.strip() for line in top["text"].splitlines() if line.strip()]
    summary = " ".join(first_lines[:3])[:280]
    if request.recent_errors:
        tip = f"Sonje pwen sa a tou: {request.recent_errors[-1]}."
    else:
        tip = f"Eseye ekri yon fraz tou kout ak « {top['title']} »."
    return f"{greeting} Men sa kòpis la di: {summary}. {tip}"[:500]


def generate_grounded_chat(request: AssistantChatRequest) -> GroundedChatReply:
    """Retrieve RAG corpus facts and reply offline-first (llama.cpp -> RAG fallback, or Gemini if enabled)."""
    rag_hits = search_corpus(
        request.message_ht,
        verified_only=request.verified_only,
        limit=5,
    )
    prompt = build_grounded_chat_prompt(request, rag_hits)
    citations = [
        RagCitation(
            chunk_id=hit["chunk_id"],
            doc_type=hit["doc_type"],
            title=hit["title"],
            pedagogical_level=hit["pedagogical_level"],
            validation_status=hit["validation_status"],
            is_verified_corpus_fact=hit["is_verified_corpus_fact"],
            sources=hit["sources"],
        )
        for hit in rag_hits
    ]

    local_llm_url = os.getenv("KREYOLA_LOCAL_LLM_URL", "").strip()
    offline_only = os.getenv("KREYOLA_OFFLINE_ONLY", "true").strip().lower() in {"1", "true", "yes"}
    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if local_llm_url:
        reply_text = _call_local_llama_server(prompt, local_llm_url)
        return GroundedChatReply(text_ht=reply_text, mode="local_llm", citations=citations)

    if api_key and not offline_only:
        client = _new_client()
        result = client.interactions.create(
            model=TEXT_MODEL,
            input=prompt,
            system_instruction=PEDAGOGICAL_INSTRUCTIONS,
            generation_config={"temperature": 0.4, "max_output_tokens": 500},
        )
        if not result.output_text:
            raise ValueError("The language model returned an empty response")
        return GroundedChatReply(
            text_ht=result.output_text.strip(),
            mode="gemini",
            citations=citations,
        )

    return GroundedChatReply(
        text_ht=_build_offline_rag_reply(request, rag_hits),
        mode="rag_offline",
        citations=citations,
    )

"""Pedagogical text generation for the KREYOLA assistant."""

import base64
import logging
import os
from pathlib import Path

import httpx
from google import genai
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

from schemas.chat import (
    AssistantChatRequest,
    ChatReply,
    GroundedChatReply,
    RagCitation,
    WelcomeRequest,
)
from services.translation_lookup import (
    extract_translation_term,
    format_translation_reply,
    lookup_translation,
)
from services.rag import (
    build_rag_context_block,
    save_learned_interaction,
    search_corpus,
    search_learned_reply,
)

LOGGER = logging.getLogger(__name__)

TEXT_MODEL = os.getenv("KREYOLA_TEXT_MODEL", "gemini-3.8-flash")
CHAT_MODEL = os.getenv("KREYOLA_CHAT_MODEL", TEXT_MODEL)
TTS_MODEL = os.getenv("KREYOLA_TTS_MODEL", "gemini-3.8-flash-lite-tts")
TTS_VOICE = os.getenv("KREYOLA_TTS_VOICE", "Kore")

PEDAGOGICAL_INSTRUCTIONS = """
Ou se KREYOLA, yon asistan pedagojik ki ede moun aprann kreyòl ayisyen.
Reponn an kreyòl ayisyen natirèl e otantik, ak òtograf estanda ak fraz ki kout e klè.
Evite kalk franse yo : pa janm ekri « De anyen » (sèvi ak « Padkwa », « Pa gen pwoblèm » oswa « Se yon plezi » pito); ekri « Kounye a » (olye de « Koulye a ») epi « Bonjou » san lèt r.
Pou yon moun k ap kòmanse, sèvi ak mo senp, ankouraje l san jije l, epi bay
yon ti etap konkrè pou aprann. Pa envante règ lengwistik, tradiksyon oswa
enfòmasyon sou kilti. Si ou pa sèten, rete pridan. Pa pale de teknoloji oswa
modèl la. Pa bay enstriksyon pou animasyon; sèvi sèlman ak emosyon ak jès ki
otorize nan fòma repons lan.
""".strip()

class AssistantConfigurationError(RuntimeError):
    """Raised when the Gemini Developer API key is not configured."""


_cached_client = None
_cached_api_key = ""


def _new_client():
    global _cached_client, _cached_api_key
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise AssistantConfigurationError("GEMINI_API_KEY is not configured")
    if _cached_client is not None and _cached_api_key == api_key:
        return _cached_client
    _cached_client = genai.Client(
        api_key=api_key,
        http_options={"api_version": "v1beta"},
    )
    _cached_api_key = api_key
    return _cached_client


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


def _extract_field(text: str, prefix: str) -> str | None:
    for line in text.splitlines():
        if line.startswith(prefix):
            return line.removeprefix(prefix).strip()
    return None


def _build_offline_rag_reply(
    request: AssistantChatRequest,
    rag_hits: list[dict],
) -> str:
    """Natural Haitian Creole tutor reply grounded in learned API replies and local RAG facts."""
    translation_term = extract_translation_term(request.message_ht)
    if translation_term:
        entry = lookup_translation(translation_term)
        if entry:
            return format_translation_reply(entry, name=request.name)
        return (
            f"Mwen poko jwenn tradiksyon verifye pou \u00ab {translation_term} \u00bb "
            "nan diksyon\u00e8 lokal la. Mwen pa vle envante yon repons."
        )

    learned_reply = search_learned_reply(request.message_ht)
    if learned_reply:
        return learned_reply[:500]

    name = request.name or "zanmi"
    lower = request.message_ht.lower()

    if "bonjour" in lower or "bonjou" in lower or "salut" in lower:
        return (
            f"Bonjou {name}! An kreyòl ayisyen nou di « Bonjou » (san lèt r). "
            "Kòman ou ye jodi a?"
        )
    if "je ne comprends pas" in lower or "pas compris" in lower or "pa konprann" in lower:
        return (
            f"Pa gen pwoblèm, {name}! An kreyòl nou di « Mwen pa konprann ». "
            "Ki mo oswa fraz ou ta renmen m eksplike ou pi senp?"
        )
    if (
        "pa konnen" in lower
        or "pa konin" in lower
        or "mwen pa konn" in lower
        or "je ne sais pas" in lower
    ):
        typo_note = " (Nou ekri « konnen », pa « konin ».)" if "konin" in lower else ""
        return (
            f"Pa gen pwoblèm ditou, {name}!{typo_note} "
            "An kreyòl, si ou vle di « À plus tard / Au revoir », nou di « N a wè pita » oswa « Babay »."
        )
    if "comment tu vas" in lower or "ça va" in lower or "ca va" in lower:
        return (
            f"Mwen byen anpil, mèsi {name}! An kreyòl nou di « Kòman ou ye? ». "
            "Eseye reponn mwen : « Mwen byen, mèsi »."
        )
    if "ou byen" in lower or "ou anfòm" in lower or "ou anòm" in lower:
        return (
            f"Wi, mwen byen anpil, mèsi {name}! Ou byen poze kesyon an. "
            "E ou menm, kòman ou ye jodi a?"
        )
    if "je vais bien" in lower and ("et toi" in lower or "et vous" in lower):
        return (
            f"Bon repons, {name}! An kreyòl, ou ka di : "
            "« Mwen byen, mèsi. E ou menm? » "
            "Mwen menm, mwen byen tou! Kisa w ap aprann jodi a?"
        )
    if "merci" in lower:
        return (
            f"Padkwa, {name}! An kreyòl nou ekri « Mèsi » (ak è). "
            "Eseye di « Mèsi anpil » nan yon ti fraz."
        )

    if not rag_hits:
        return (
            f"Bonjou {name}! Mwen poko jwenn mo sa a nan kòpis lokal la. "
            "Eseye ekri yon mo kout an kreyòl (tankou manje, lekòl, dlo) pou n pratike."
        )

    top = rag_hits[0]
    if top["doc_type"] == "lexicon":
        term = top["title"]
        fr = _extract_field(top["text"], "Franse:")
        example = _extract_field(top["text"], "Egzanp:")
        if fr:
            base = f"An kreyòl, « {term} » vle di « {fr.rstrip('.')} »."
        else:
            base = f"« {term} » se yon bon mo kreyòl pou pratike."
        if example:
            base += f" Egzanp : « {example} »."
        return f"{base} Kounye a {name}, eseye ekri yon ti fraz ak « {term} »!"[:500]

    first_line = top["text"].splitlines()[0].strip()
    return f"Bonjou {name}! Nan leson « {top['title']} », gade sa : {first_line}. Ki fraz ou ka fè ak sa?"[:500]


def generate_grounded_chat(request: AssistantChatRequest) -> GroundedChatReply:
    """Retrieve RAG corpus facts and reply online-first (Gemini), then local fallback (llama.cpp -> rag_offline)."""
    rag_hits = search_corpus(
        request.message_ht,
        verified_only=request.verified_only,
        limit=3,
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
    offline_only = os.getenv("KREYOLA_OFFLINE_ONLY", "false").strip().lower() in {"1", "true", "yes"}
    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if api_key and not offline_only:
        try:
            url = (
                f"https://generativelanguage.googleapis.com/v1beta/models/"
                f"{CHAT_MODEL}:generateContent?key={api_key}"
            )
            resp = httpx.post(
                url,
                json={
                    "systemInstruction": {
                        "parts": [{"text": PEDAGOGICAL_INSTRUCTIONS}]
                    },
                    "contents": [
                        {"role": "user", "parts": [{"text": prompt}]}
                    ],
                    "generationConfig": {
                        "temperature": 0.4,
                        "maxOutputTokens": 800,
                        "thinkingConfig": {"thinkingBudget": 0},
                    },
                },
                timeout=30.0,
            )
            resp.raise_for_status()
            data = resp.json()
            candidates = data.get("candidates", [])
            parts = candidates[0]["content"]["parts"] if candidates else []
            raw_text = "".join(p.get("text", "") for p in parts).strip()
            if raw_text:
                clean_reply = raw_text[:500]
                save_learned_interaction(
                    request.message_ht,
                    clean_reply,
                    level=request.level,
                )
                return GroundedChatReply(
                    text_ht=clean_reply,
                    mode="gemini",
                    citations=citations,
                )
        except Exception as exc:
            if isinstance(exc, httpx.HTTPStatusError):
                failure = f"HTTP {exc.response.status_code}"
            elif isinstance(exc, httpx.TimeoutException):
                failure = "timeout"
            elif isinstance(exc, httpx.RequestError):
                failure = f"network error ({type(exc).__name__})"
            else:
                failure = type(exc).__name__
            # Avoid exception text because the HTTP URL can contain the API key.
            LOGGER.warning("Gemini chat failed (%s); using local fallback", failure)

    if local_llm_url:
        try:
            reply_text = _call_local_llama_server(prompt, local_llm_url)
            return GroundedChatReply(text_ht=reply_text, mode="local_llm", citations=citations)
        except Exception:
            pass

    return GroundedChatReply(
        text_ht=_build_offline_rag_reply(request, rag_hits),
        mode="rag_offline",
        citations=citations,
    )

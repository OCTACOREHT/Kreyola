"""Pedagogical text generation for the KREYOLA assistant."""

import base64
import os

from google import genai
from dotenv import load_dotenv

load_dotenv()

from schemas.chat import ChatReply, WelcomeRequest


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

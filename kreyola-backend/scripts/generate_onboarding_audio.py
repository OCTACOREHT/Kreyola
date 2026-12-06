"""Generate the fixed KREYOLA onboarding prompts as bundled WAV assets."""

import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
PROJECT_DIR = BACKEND_DIR.parent
sys.path.insert(0, str(BACKEND_DIR))

from services.assistant import generate_speech  # noqa: E402


STYLE = (
    "Speak in authentic Haitian Creole like a warm, patient native Haitian tutor "
    "talking to one learner. Do NOT use French pronunciation habits: never add a "
    "French 'r' at the end of 'Bonjou' (end cleanly on 'ou', like 'Bon-jou'). "
    "Always pronounce the consonant 'n' clearly in 'Ann' ('Anne kòmanse', never "
    "a French nasal 'anh'). Use a friendly conversational rhythm and moderate pace."
)

PROMPTS = {
    "welcome_ht.wav": (
        "Bon-jou! Byenvini nan KREYOLA. Mwen kontan ou la. M ap ede w aprann "
        "kreyòl, etap pa etap. Lè w pare, peze Anne kòmanse."
    ),
    "onboarding_age_ht.wav": (
        "Ki laj ou genyen? Sa ap ede m chwazi egzanp ak leson ki pi bon pou ou."
    ),
    "onboarding_name_ht.wav": (
        "Kijan ou rele? Ekri non ou vle m itilize lè m ap pale avè w."
    ),
    "onboarding_goals_levels_ht.wav": (
        "Pou ki sa ou vle aprann kreyòl? Chwazi youn: lekòl ak etid, pale chak "
        "jou, travay ak pwofesyon, oswa dekouvri kilti ayisyen. Apre sa, chwazi "
        "nivo ou: Debitan si w fèk ap kòmanse, Entèmedyè si w deja konprann, "
        "oswa Avanse si w pale kreyòl deja."
    ),
    "reminder_age_required_ht.wav": (
        "M bezwen konnen laj ou pou m ka adapte leson yo. Tanpri ekri laj ou."
    ),
    "reminder_age_invalid_ht.wav": (
        "Tanpri antre yon laj ant twa ak san ven an pou n kontinye."
    ),
    "reminder_name_required_ht.wav": (
        "M poko konn kijan pou m rele w. Tanpri ekri non ou anvan n kontinye."
    ),
}


def main() -> None:
    requested = set(sys.argv[1:])
    unknown = requested.difference(PROMPTS)
    if unknown:
        raise SystemExit(f"Unknown prompt file(s): {', '.join(sorted(unknown))}")
    prompts = {
        filename: transcript
        for filename, transcript in PROMPTS.items()
        if not requested or filename in requested
    }
    audio_dir = PROJECT_DIR / "assets" / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    for filename, transcript in prompts.items():
        audio = generate_speech(transcript, style=STYLE)
        if not audio.startswith(b"RIFF") or audio[8:12] != b"WAVE":
            raise ValueError(f"Gemini returned an invalid WAV for {filename}")
        output_path = audio_dir / filename
        output_path.write_bytes(audio)
        print(f"Created {output_path.name}: {len(audio)} bytes")


if __name__ == "__main__":
    main()

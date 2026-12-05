"""Build the Phase 5 audio manifest and native recording plan for KREYOLA."""

from __future__ import annotations

import csv
import json
import re
import wave
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
INPUT_CORPUS_PATH = ROOT / "dataset" / "data" / "processed" / "corpus_after_review_batch_009.json"
OUTPUT_CORPUS_PATH = ROOT / "dataset" / "data" / "processed" / "corpus_after_audio_phase5_010.json"
LESSONS_PATH = ROOT / "assets" / "data" / "lessons.json"
RECORDING_PLAN_CSV = ROOT / "dataset" / "data" / "processed" / "audio_recording_plan.csv"
ASSETS_AUDIO_DIR = ROOT / "assets" / "audio"

ONBOARDING_PROMPTS: dict[str, str] = {
    "welcome_ht.wav": (
        "Bonjou! Byenvini nan KREYOLA. Mwen kontan ou la. M ap ede w aprann "
        "kreyòl, etap pa etap. Lè w pare, peze Ann kòmanse."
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


def measure_wav_duration_seconds(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
    if rate <= 0 or frames <= 0:
        raise ValueError(f"Invalid WAV parameters in {wav_path}")
    return round(frames / float(rate), 3)


def slugify_id(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")
    return slug or "item"


def build_existing_audio_records() -> list[dict[str, Any]]:
    records: list[dict[str, Any]] = []
    for filename, transcript in ONBOARDING_PROMPTS.items():
        wav_path = ASSETS_AUDIO_DIR / filename
        if not wav_path.exists():
            raise FileNotFoundError(f"Missing expected onboarding audio file: {wav_path}")
        stem = wav_path.stem
        duration = measure_wav_duration_seconds(wav_path)
        records.append(
            {
                "id": f"aud_les_{stem}",
                "text_ht": transcript,
                "file_path": f"assets/audio/{filename}",
                "speaker_id": "kreyola_gemini_tts_01",
                "duration_seconds": duration,
                "format": "wav",
                "quality_status": "unreviewed",
                "type": "lesson",
                "sources": [
                    {
                        "source_id": "kreyola_internal_tts",
                        "citation": f"KREYOLA onboarding TTS prompt ({filename})",
                        "url": "https://github.com/OCTACOREHT/Kreyola",
                        "license": "Projet KREYOLA (audio généré par IA, revue native requise)",
                        "reuse_status": "allowed_with_attribution",
                        "consulted_at": "2026-12-06",
                    }
                ],
                "validation": {
                    "status": "REVIEW_REQUIRED",
                    "review_notes": (
                        "Audio généré par Gemini TTS ; prononciation créole haïtienne à "
                        "évaluer et à remplacer ou valider par un locuteur natif."
                    ),
                    "checks": {
                        "pronunciation": "not_checked",
                        "provenance": "pass",
                        "license": "pass",
                    },
                },
            }
        )
    return records


def build_recording_plan_rows() -> list[dict[str, str]]:
    lessons_data = json.loads(LESSONS_PATH.read_text(encoding="utf-8"))
    rows: list[dict[str, str]] = []

    for filename, transcript in ONBOARDING_PROMPTS.items():
        stem = Path(filename).stem
        rows.append(
            {
                "audio_id": f"aud_les_{stem}_native",
                "priority": "P1_onboarding",
                "lesson_id": "onboarding",
                "category": "lesson",
                "text_ht": transcript,
                "target_file_path": f"dataset/audio/lessons/{stem}.opus",
                "current_asset": f"assets/audio/{filename}",
                "recording_status": "tts_draft_needs_native_check",
            }
        )

    for lesson in lessons_data.get("lessons", []):
        lesson_id = lesson["id"]
        for idx, vocab in enumerate(lesson.get("vocabulary", []), start=1):
            word = vocab["word"]
            word_slug = slugify_id(word)[:32]
            rows.append(
                {
                    "audio_id": f"aud_voc_{lesson_id}_{idx:02d}_{word_slug}",
                    "priority": "P1_lesson_vocabulary",
                    "lesson_id": lesson_id,
                    "category": "vocabulary",
                    "text_ht": word,
                    "target_file_path": f"dataset/audio/vocabulary/{lesson_id}_{idx:02d}_{word_slug}.opus",
                    "current_asset": "",
                    "recording_status": "to_record_native",
                }
            )
            example_ht = vocab.get("example_ht", "").strip()
            if example_ht:
                rows.append(
                    {
                        "audio_id": f"aud_sent_{lesson_id}_{idx:02d}_{word_slug}",
                        "priority": "P2_lesson_sentences",
                        "lesson_id": lesson_id,
                        "category": "sentences",
                        "text_ht": example_ht,
                        "target_file_path": f"dataset/audio/sentences/{lesson_id}_{idx:02d}_{word_slug}.opus",
                        "current_asset": "",
                        "recording_status": "to_record_native",
                    }
                )

        for d_idx, turn in enumerate(lesson.get("dialogue", []), start=1):
            speaker = slugify_id(turn.get("speaker", "speaker"))
            rows.append(
                {
                    "audio_id": f"aud_dial_{lesson_id}_{d_idx:02d}_{speaker}",
                    "priority": "P2_lesson_dialogues",
                    "lesson_id": lesson_id,
                    "category": "dialogues",
                    "text_ht": turn["text_ht"],
                    "target_file_path": f"dataset/audio/dialogues/{lesson_id}_{d_idx:02d}_{speaker}.opus",
                    "current_asset": "",
                    "recording_status": "to_record_native",
                }
            )

    return rows


def main() -> None:
    corpus = json.loads(INPUT_CORPUS_PATH.read_text(encoding="utf-8"))
    audio_records = build_existing_audio_records()

    corpus["audio_records"] = audio_records
    corpus["metadata"]["updated_at"] = "2026-12-06T00:00:00Z"
    corpus["metadata"]["dataset_version"] = "1.0.0-audio-phase5-010"

    OUTPUT_CORPUS_PATH.write_text(
        json.dumps(corpus, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    plan_rows = build_recording_plan_rows()
    fieldnames = [
        "audio_id",
        "priority",
        "lesson_id",
        "category",
        "text_ht",
        "target_file_path",
        "current_asset",
        "recording_status",
    ]
    with RECORDING_PLAN_CSV.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(plan_rows)

    print(
        f"Audio manifest built: {len(audio_records)} audio_records indexed in "
        f"{OUTPUT_CORPUS_PATH.name}; {len(plan_rows)} recording targets written to "
        f"{RECORDING_PLAN_CSV.name}."
    )


if __name__ == "__main__":
    main()

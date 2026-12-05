"""Build the Phase 6 pedagogical corpus and lesson dialogues for KREYOLA."""

from __future__ import annotations

import csv
import json
import re
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
LESSONS_SRC = ROOT / "assets" / "data" / "lessons.json"
CORPUS_IN = ROOT / "dataset" / "data" / "processed" / "corpus_after_audio_phase5_010.json"
AUDIO_PLAN_CSV = ROOT / "dataset" / "data" / "processed" / "audio_recording_plan.csv"

LESSONS_OUT = ROOT / "dataset" / "lessons" / "pedagogical_lessons_001.json"
CONVERSATIONS_OUT = ROOT / "dataset" / "conversations" / "lesson_dialogues_001.json"
CORPUS_OUT = ROOT / "dataset" / "data" / "processed" / "corpus_after_pedagogy_phase6_011.json"

LEVEL_MAP = {
    "beginner": "A1",
    "intermediate": "A2",
    "advanced": "B1",
}


def slugify_id(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")
    return slug or "item"


def load_audio_plan_index() -> dict[tuple[str, str], str]:
    index: dict[tuple[str, str], str] = {}
    with AUDIO_PLAN_CSV.open("r", encoding="utf-8", newline="") as handle:
        for row in csv.DictReader(handle):
            index[(row["category"], row["text_ht"].strip().lower())] = row["audio_id"]
    return index


def load_validated_lexicon_index(corpus: dict[str, Any]) -> dict[str, str]:
    index: dict[str, str] = {}
    for entry in corpus.get("lexicon", []):
        if entry.get("validation", {}).get("status") == "VALIDATED":
            key = entry["term_ht"].strip().lower()
            index.setdefault(key, entry["id"])
    return index


def build_lesson_objectives(lesson: dict[str, Any]) -> list[dict[str, str]]:
    title_ht = lesson["title_ht"]
    title_fr = lesson["title_fr"]
    return [
        {
            "objective_ht": f"Konprann ak itilize mo ak fraz kle nan tèm « {title_ht} ».",
            "objective_fr": f"Comprendre et utiliser le vocabulaire et les phrases clés du thème « {title_fr} ».",
        },
        {
            "objective_ht": f"Pratike dyalòg ak egzèsis pou nivo {LEVEL_MAP[lesson['level']]} sou « {title_ht} ».",
            "objective_fr": f"Pratiquer le dialogue et les exercices (niveau provisoire {LEVEL_MAP[lesson['level']]}) sur « {title_fr} ».",
        },
    ]


def main() -> None:
    lessons_raw = json.loads(LESSONS_SRC.read_text(encoding="utf-8")).get("lessons", [])
    corpus = json.loads(CORPUS_IN.read_text(encoding="utf-8"))

    lex_index = load_validated_lexicon_index(corpus)
    audio_index = load_audio_plan_index()

    pedagogical_lessons: list[dict[str, Any]] = []
    conversations: list[dict[str, Any]] = []

    total_vocab = 0
    linked_vocab = 0
    total_quizzes = 0
    total_turns = 0

    for lesson in lessons_raw:
        lesson_id = lesson["id"]
        legacy_level = lesson["level"]
        ped_level = LEVEL_MAP.get(legacy_level, "unassigned")

        vocab_items: list[dict[str, Any]] = []
        unlinked_vocab: list[str] = []
        lesson_vocab_ids: list[str] = []

        for vocab in lesson.get("vocabulary", []):
            total_vocab += 1
            word = vocab["word"].strip()
            lex_id = lex_index.get(word.lower())
            if lex_id:
                linked_vocab += 1
                lesson_vocab_ids.append(lex_id)
            else:
                unlinked_vocab.append(word)

            word_audio_id = audio_index.get(("vocabulary", word.lower()))
            example_ht = vocab.get("example_ht", "").strip()
            examples_list: list[dict[str, Any]] = []
            if example_ht:
                examples_list.append(
                    {
                        "text_ht": example_ht,
                        "translation_fr": vocab.get("example_fr", "").strip(),
                        "audio_target_id": audio_index.get(("sentences", example_ht.lower())),
                    }
                )

            vocab_items.append(
                {
                    "word": word,
                    "translation_fr": vocab.get("translation_fr", "").strip(),
                    "lexicon_id": lex_id,
                    "audio_target_id": word_audio_id,
                    "examples": examples_list,
                }
            )

        quizzes_out: list[dict[str, Any]] = []
        for q in lesson.get("quiz", []):
            total_quizzes += 1
            quizzes_out.append(
                {
                    "question_ht": q["question_ht"],
                    "options": q["options"],
                    "correct_index": q["correct_index"],
                    "correction_explanation_ht": q["explanation_ht"],
                }
            )

        dialogue_turns_raw = lesson.get("dialogue", [])
        conv_id: str | None = None
        if dialogue_turns_raw:
            conv_id = f"conv_{lesson_id}"
            roles = list(dict.fromkeys(t["speaker"] for t in dialogue_turns_raw))
            if len(roles) < 2:
                roles.append("Elèv")
            turns_out: list[dict[str, Any]] = []
            for turn in dialogue_turns_raw:
                total_turns += 1
                text_ht = turn["text_ht"].strip()
                turn_obj: dict[str, Any] = {
                    "speaker": turn["speaker"],
                    "text_ht": text_ht,
                    "translations": [
                        {
                            "language": "fr",
                            "text": turn.get("text_fr", "").strip(),
                            "translation_status": "reviewed",
                        }
                    ],
                }
                dial_audio_id = audio_index.get(("dialogues", text_ht.lower()))
                if dial_audio_id:
                    turn_obj["audio_record_id"] = dial_audio_id
                turns_out.append(turn_obj)

            conversations.append(
                {
                    "id": conv_id,
                    "situation": f"{lesson['title_ht']} ({lesson['title_fr']})",
                    "roles": roles,
                    "turns": turns_out,
                    "vocabulary_ids": sorted(set(lesson_vocab_ids)),
                    "pedagogical_level": ped_level,
                    "sources": [
                        {
                            "source_id": "kreyola_internal_lessons",
                            "citation": f"KREYOLA lesson dialogue ({lesson_id})",
                            "url": "https://github.com/OCTACOREHT/Kreyola",
                            "license": "Projet KREYOLA (revue linguistique native requise)",
                            "reuse_status": "allowed_with_attribution",
                            "consulted_at": "2026-12-06",
                        }
                    ],
                    "validation": {
                        "status": "REVIEW_REQUIRED",
                        "review_notes": (
                            "Dialogue issu de assets/data/lessons.json ; orthographe, naturel "
                            "créole et audio natif à valider."
                        ),
                        "checks": {
                            "orthography": "not_checked",
                            "meaning": "not_checked",
                            "provenance": "pass",
                            "license": "pass",
                        },
                    },
                }
            )

        pedagogical_lessons.append(
            {
                "id": lesson_id,
                "order": lesson["order"],
                "title_ht": lesson["title_ht"],
                "title_fr": lesson["title_fr"],
                "pedagogical_level": ped_level,
                "legacy_app_level": legacy_level,
                "level_validation_status": "provisional_mapping",
                "learning_objectives": build_lesson_objectives(lesson),
                "vocabulary_items": vocab_items,
                "unlinked_vocabulary": unlinked_vocab,
                "grammar_notes": [
                    {
                        "grammar_id": None,
                        "topic": f"Règles grammaticales associées à « {lesson['title_ht']} »",
                        "status": "pending_authoring",
                    }
                ],
                "exercises": [
                    {
                        "exercise_id": f"ex_{lesson_id}_{slugify_id(lesson['activity_type'])}",
                        "activity_type": lesson["activity_type"],
                        "prompt_fr": f"Activité interactive ({lesson['activity_type']}) pour la leçon « {lesson['title_fr']} ».",
                    }
                ],
                "quizzes": quizzes_out,
                "dialogue_id": conv_id,
                "evaluation": {
                    "xp_reward": lesson["xp_reward"],
                    "locked_by_default": lesson["locked_by_default"],
                    "passing_criteria": "Réussir le quiz et compléter l'activité interactive pour débloquer la leçon suivante.",
                },
                "validation": {
                    "status": "REVIEW_REQUIRED",
                    "review_notes": (
                        "Contenu pédagogique initial issu de assets/data/lessons.json ; "
                        "niveau A1-B2 provisoire, à faire valider par des locuteurs natifs."
                    ),
                },
            }
        )

    LESSONS_OUT.parent.mkdir(parents=True, exist_ok=True)
    LESSONS_OUT.write_text(
        json.dumps(
            {
                "schema_version": "1.0.0",
                "language": "ht",
                "updated_at": "2026-12-06T00:00:00Z",
                "lessons": pedagogical_lessons,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )

    CONVERSATIONS_OUT.parent.mkdir(parents=True, exist_ok=True)
    CONVERSATIONS_OUT.write_text(
        json.dumps(
            {
                "schema_version": "1.0.0",
                "language": "ht",
                "updated_at": "2026-12-06T00:00:00Z",
                "conversations": conversations,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )

    corpus["conversations"] = conversations
    corpus["metadata"]["updated_at"] = "2026-12-06T00:00:00Z"
    corpus["metadata"]["dataset_version"] = "1.0.0-pedagogy-phase6-011"
    CORPUS_OUT.write_text(
        json.dumps(corpus, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(
        f"Pedagogical corpus built: {len(pedagogical_lessons)} lessons, "
        f"{linked_vocab}/{total_vocab} vocab items linked to validated lexicon, "
        f"{total_quizzes} quizzes, {len(conversations)} conversations ({total_turns} turns)."
    )


if __name__ == "__main__":
    main()

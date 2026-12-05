import json
import sys
from pathlib import Path
from typing import get_args


BACKEND_DIR = Path(__file__).resolve().parents[1]
PROJECT_DIR = BACKEND_DIR.parent
sys.path.insert(0, str(BACKEND_DIR))

from schemas.chat import ChatReply, Emotion, Gesture  # noqa: E402


def main() -> int:
    dataset_path = BACKEND_DIR / "data" / "evaluation.json"
    lessons_path = PROJECT_DIR / "assets" / "data" / "lessons.json"

    try:
        dataset = json.loads(dataset_path.read_text(encoding="utf-8"))
        lessons = json.loads(lessons_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        print(f"ERREUR: impossible de lire les fichiers JSON: {error}")
        return 1

    errors: list[str] = []
    cases = dataset.get("cases")
    if not isinstance(cases, list) or not cases:
        errors.append("Le jeu d’évaluation doit contenir au moins un cas.")
        cases = []

    lesson_ids = {
        lesson.get("id")
        for lesson in lessons.get("lessons", [])
        if isinstance(lesson, dict)
    }
    case_ids: set[str] = set()
    valid_emotions = set(get_args(Emotion))
    valid_gestures = set(get_args(Gesture))

    for index, case in enumerate(cases, start=1):
        label = case.get("id", f"cas #{index}") if isinstance(case, dict) else f"cas #{index}"
        if not isinstance(case, dict):
            errors.append(f"{label}: le cas doit être un objet JSON.")
            continue

        case_id = case.get("id")
        if not isinstance(case_id, str) or not case_id.strip():
            errors.append(f"{label}: identifiant manquant.")
        elif case_id in case_ids:
            errors.append(f"{label}: identifiant dupliqué.")
        else:
            case_ids.add(case_id)

        if not isinstance(case.get("user_message"), str) or not case["user_message"].strip():
            errors.append(f"{label}: user_message manquant ou vide.")
        if case.get("lesson_id") not in lesson_ids:
            errors.append(f"{label}: lesson_id absent de assets/data/lessons.json.")

        for field, allowed in (
            ("expected_emotions", valid_emotions),
            ("expected_gestures", valid_gestures),
        ):
            values = case.get(field)
            if not isinstance(values, list) or not values:
                errors.append(f"{label}: {field} doit être une liste non vide.")
            elif not set(values).issubset(allowed):
                errors.append(f"{label}: valeur invalide dans {field}: {values}.")

        if not isinstance(case.get("expected_facts"), list) or not case["expected_facts"]:
            errors.append(f"{label}: expected_facts doit être une liste non vide.")
        if not isinstance(case.get("checks"), list) or not case["checks"]:
            errors.append(f"{label}: checks doit être une liste non vide.")

    try:
        ChatReply.model_validate(
            {
                "text_ht": "Bonjou! Kijan ou ye?",
                "translation_fr": "Bonjour ! Comment vas-tu ?",
                "emotion": "happy",
                "gesture": "wave",
                "exercise_ht": None,
            }
        )
    except Exception as error:  # Pydantic reports a validation exception here.
        errors.append(f"Le schéma ChatReply refuse l’exemple attendu: {error}")

    if errors:
        print("ÉCHEC de validation du jeu d’évaluation:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(
        f"OK: {len(cases)} cas JSON valides; identifiants uniques; "
        "leçons, émotions et gestes reconnus; exemple ChatReply accepté."
    )
    print(f"Statut de relecture linguistique: {dataset.get('review_status', 'non défini')}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

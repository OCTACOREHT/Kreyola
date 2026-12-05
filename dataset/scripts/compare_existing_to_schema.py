"""Generate a read-only comparison of current resources with corpus_schema."""

from __future__ import annotations

import hashlib
import json
from collections import Counter
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "dataset" / "data"
LESSONS = ROOT / "assets" / "data" / "lessons.json"
REPORT = ROOT / "dataset" / "reports" / "schema_mapping.md"


def read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8-sig"))


def item_list(document: Any) -> list[dict[str, Any]]:
    if not isinstance(document, dict):
        return []
    for key in ("items", "words", "proverbs", "grammar_rules"):
        value = document.get(key)
        if isinstance(value, list):
            return value
    return []


def md_cell(value: str) -> str:
    return value.replace("|", "\\|").replace("\n", " ")


def main() -> None:
    json_files = sorted(DATA.glob("*.json"))
    documents = {path.name: read_json(path) for path in json_files}
    combined = documents["langkreyolla_dataset.json"]
    words = combined["words"]
    definitions = [
        definition
        for word in words
        for definition in word.get("definitions", [])
        if isinstance(definition, dict)
    ]
    source_counts = Counter(
        definition.get("source", "(non indiqué)") for definition in definitions
    )
    source_coverage = sum(bool(definition.get("source") and definition.get("source_url")) for definition in definitions)
    enriched_source = documents["langkreyolla_corpus_words_enriched.json"]["items"]
    raw_terms = len(documents["langkreyolla_corpus_words.json"]["items"])
    enriched_with_definitions = sum(bool(row.get("definitions")) for row in enriched_source)
    proverb_rows = combined["proverbs"]
    grammar_rows = combined["grammar_rules"]
    lessons = read_json(LESSONS)["lessons"]
    lesson_dialogue_turns = sum(len(lesson.get("dialogue", [])) for lesson in lessons)
    audio_files = [path for path in (ROOT / "assets" / "audio").glob("*") if path.is_file()]
    candidate_path = DATA / "processed" / "kaikki_ht_candidates.json"
    candidate_count = len(read_json(candidate_path)["items"]) if candidate_path.exists() else 0

    canonical = lambda value: json.dumps(value, ensure_ascii=False, sort_keys=True)
    duplicate_sets = []
    grouped: dict[str, list[str]] = {}
    for name, document in documents.items():
        grouped.setdefault(canonical(document), []).append(name)
    duplicate_sets = [group for group in grouped.values() if len(group) > 1]

    lines = [
        "# Comparaison des ressources existantes au schéma unifié",
        "",
        "Date de génération : 5 décembre 2026. Comparaison en lecture seule; aucun JSON source n'a été modifié.",
        "",
        "## Inventaire observé",
        "",
        f"- `{DATA.relative_to(ROOT).as_posix()}` contient {len(json_files)} JSON racine : {', '.join(f'`{p.name}`' for p in json_files)}.",
        f"- Corpus combiné : {len(words)} mots avec définitions, {sum(len(w.get('source_urls', [])) > 0 for w in words)} avec URL de collecte; {len(definitions)} objets de définition.",
        f"- Corpus source : {raw_terms} termes; dans l'export enrichi, {enriched_with_definitions} ont au moins une définition et {raw_terms - enriched_with_definitions} n'en ont pas.",
        f"- Sources inscrites sur les objets de définition : {source_coverage}/{len(definitions)} ont à la fois `source` et `source_url`.",
        "- Couverture inégale des champs sur les définitions : " + "; ".join(f"`{key}` {sum(bool(row.get(key)) for row in definitions)}/{len(definitions)}" for key in ["glosses", "english", "french", "part_of_speech", "example", "source_word", "tags", "updated_at"]) + ".",
        f"- Candidats Kaikki préparés à part : {candidate_count}; ils ne font pas partie du dictionnaire chargé par Flutter.",
        f"- Proverbes : {len(proverb_rows)}, dont {sum(bool(row.get('content', '').strip()) for row in proverb_rows)} avec contenu explicatif non vide; {sum(bool(row.get('source_url')) for row in proverb_rows)} avec URL.",
        f"- Grammaire : {len(grammar_rows)}, dont {sum(bool(row.get('content', '').strip()) for row in grammar_rows)} avec contenu non vide; {sum(bool(row.get('source_url')) for row in grammar_rows)} avec URL.",
        f"- Leçons Flutter séparées : {len(lessons)} leçons, {sum(len(x.get('vocabulary', [])) for x in lessons)} items de vocabulaire, {lesson_dialogue_turns} tours de dialogue, {sum(len(x.get('quiz', [])) for x in lessons)} questions de quiz. Aucune leçon ne porte de référence `sources`.",
        f"- `assets/audio/` contient {len(audio_files)} fichiers audio, mais les datasets `dataset/data/*.json` n'ont pas de collection d'enregistrements audio ni de liens vers ces fichiers.",
        f"- {len(duplicate_sets)} groupe(s) de JSON ont un contenu égal après décodage et tri des clés : " + ("; ".join(", ".join(f'`{name}`' for name in group) for group in duplicate_sets) if duplicate_sets else "aucun"),
        "",
        "### Origines des définitions déjà présentes",
        "",
        "| Source déclarée | Définitions |",
        "|---|---:|",
    ]
    for source, count in source_counts.most_common():
        lines.append(f"| {md_cell(str(source))} | {count} |")

    lines.extend([
        "",
        "## Correspondance avec `dataset/schemas/corpus_schema.json`",
        "",
        "| Collection cible | Données actuelles | Réutilisable | À transformer ou absent |",
        "|---|---|---|---|",
        "| `lexicon` | `langkreyolla_dataset.json:words`; aussi `langkreyolla_corpus_words*.json` et Kaikki candidates | `term`, définitions/glosses, traductions FR/EN, POS lorsqu'elles existent, exemples, URLs et noms de sources | Créer un ID stable; ramener les champs hétérogènes dans `translations`/`definitions`; attribuer langue de chaque texte; thèmes absents; niveau souvent absent; licence par élément absente des anciens objets; statut existant non compatible; prononciation absente. Les candidats Kaikki ont licence et revue nécessaire, mais leur `needs_human_validation` doit être mappé vers `REVIEW_REQUIRED`. |",
        "| `grammar` | `langkreyolla_dataset.json:grammar_rules` | `id`, `title`, `content`, `source_url` | Renommer en `title_ht`; séparer l'explication et les exemples actuellement inclus dans du texte libre; ajouter références de licence et statut de validation. |",
        "| `expressions` | `langkreyolla_dataset.json:proverbs` | `id`, `proverb`, `content`, `source_url` | Séparer sens littéral/contextuel, traduction, exemple et contexte culturel; 24/25 explications sont vides; ajouter statut et provenance/licence exploitable. |",
        "| `conversations` | `assets/data/lessons.json` contient des dialogues de leçons; le backend possède aussi des leçons distinctes | `speaker`, `text_ht`, `text_fr` sont proches des tours du schéma | Aucune collection de conversation autonome; contexte/situation, références/licence, liens stables aux mots et validation manquent. Les niveaux `beginner`/`debutant` ne doivent pas être convertis automatiquement en CEFR. |",
        "| `audio_records` | Aucun index audio de corpus | Les fichiers sous `assets/audio/` existent comme assets de l'application | Pas de métadonnées corpus associées : identifiant, transcription liée, locuteur, durée, format normalisé, qualité, licence/source. Ne pas supposer que les WAV d'interface sont des enregistrements linguistiques d'entraînement. |",
        "",
        "## Décision de migration proposée",
        "",
        "1. Garder les fichiers existants comme sources immuables et choisir un export combiné comme entrée de migration après comparaison des copies.",
        "2. Transformer d'abord en copie de travail; attribuer des IDs déterministes à partir du terme/identifiant source, tout en gardant l'URL et l'identifiant original.",
        "3. Mettre les niveaux pédagogiques à `unassigned` et les statuts non examinés à `REVIEW_REQUIRED`; ne pas déduire une validation à partir du simple fait qu'une définition existe.",
        "4. Ne pas transférer de texte provenant d'une source dont la licence est absente ou non autorisée dans l'export redistribuable; conserver cette référence dans l'audit seulement.",
        "5. Construire séparément un registre d'audio; distinguer les audios d'interface, les voix TTS générées et les enregistrements de locuteurs.",
        "",
        "## Limites de cette étape",
        "",
        "Cette comparaison ne nettoie, ne normalise, n'approuve et ne migre aucun contenu. Les leçons Flutter et les leçons backend sont signalées comme ressources connexes; leurs contenus n'ont pas été fusionnés. Le contrôle de conformité complet du schéma requiert encore un validateur Draft 2020-12.",
        "",
    ])

    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Rapport généré : {REPORT.relative_to(ROOT)}")
    print(f"JSON examinés : {len(json_files)}; définitions : {len(definitions)}; sources : {dict(source_counts)}")
    print(f"Proverbes avec explication : {sum(bool(row.get('content', '').strip()) for row in proverb_rows)}/{len(proverb_rows)}")
    print(f"Leçons/départs de dialogue : {len(lessons)}/{lesson_dialogue_turns}; audios assets : {len(audio_files)}")
    print(f"Groupes de JSON redondants : {duplicate_sets}")
    print("SHA-256 combined dataset:", hashlib.sha256((DATA / "langkreyolla_dataset.json").read_bytes()).hexdigest())


if __name__ == "__main__":
    main()

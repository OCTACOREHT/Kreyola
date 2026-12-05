"""Run non-linguistic completeness/provenance checks on the human review CSV."""

from __future__ import annotations

import csv
import json
import unicodedata
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
BATCH = ROOT / "dataset" / "data" / "processed" / "review_batches" / "kaikki_review_batch_001.csv"
REPORT = ROOT / "dataset" / "reports" / "review_batch_001_precheck.md"


def main() -> None:
    with BATCH.open("r", encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))

    ids = [row["candidate_id"] for row in rows]
    normalized_terms = [unicodedata.normalize("NFKC", row["term_ht"]).casefold().strip() for row in rows]
    duplicate_ids = len(ids) - len(set(ids))
    duplicate_terms = len(normalized_terms) - len(set(normalized_terms))
    missing_ipa = 0
    missing_examples = 0
    definition_count = 0
    example_count = 0
    replacement_character_occurrences = 0
    missing_source_data = 0
    prefilled_decisions = 0
    pos_counts: Counter[str] = Counter()

    for row in rows:
        definitions = json.loads(row["definitions_en_json"])
        examples = json.loads(row["examples_ht_json"])
        ipa = json.loads(row["ipa_json"])
        pos = json.loads(row["part_of_speech"])
        definition_count += len(definitions)
        example_count += len(examples)
        if not ipa:
            missing_ipa += 1
        if not examples:
            missing_examples += 1
        if pos:
            pos_counts[pos[0]] += 1
        if not row["source"] or not row["source_url"] or not row["license"] or not row["reuse_status"]:
            missing_source_data += 1
        if row["decision"].strip():
            prefilled_decisions += 1
        text = " ".join([
            row["term_ht"], row["definitions_en_json"],
            row["examples_ht_json"], row["ipa_json"],
        ])
        replacement_character_occurrences += text.count("\ufffd")

    if duplicate_ids or duplicate_terms:
        raise ValueError(f"Duplicate IDs/terms found: {duplicate_ids}/{duplicate_terms}")
    if prefilled_decisions:
        raise ValueError("The review generator should not prefill reviewer decisions")

    lines = [
        "# Précontrôle du lot de revue Kaikki 001",
        "",
        "Généré le 5 décembre 2026. Ce contrôle vérifie la structure, la complétude et la traçabilité; il ne valide pas le créole haïtien.",
        "",
        "## Résultats automatiques",
        "",
        f"- Entrées : {len(rows)}; identifiants dupliqués : {duplicate_ids}; termes dupliqués après normalisation simple : {duplicate_terms}.",
        f"- Catégories grammaticales primaires couvertes : {len(pos_counts)} ({', '.join(sorted(pos_counts))}).",
        f"- Glosses : {definition_count}; exemples : {example_count} dans {sum(bool(json.loads(row['examples_ht_json'])) for row in rows)} entrées.",
        f"- Entrées sans exemple : {missing_examples}; sans IPA : {missing_ipa}.",
        f"- Entrées sans source/URL/licence/statut de réutilisation : {missing_source_data}.",
        f"- Caractères Unicode de remplacement U+FFFD : {replacement_character_occurrences}.",
        f"- Décisions de revue préremplies : {prefilled_decisions}.",
        "",
        "## Points à examiner par les réviseurs",
        "",
        "- Confirmer que chaque forme est bien du créole haïtien et repérer les variantes ou formes d'une autre variété.",
        "- Vérifier le sens anglais, la catégorie grammaticale, l'IPA et, lorsqu'il existe, chaque exemple.",
        "- Les entrées sans exemple ou sans IPA ne sont pas automatiquement rejetées; ces champs sont simplement absents de la source.",
        "- Ne pas convertir ce rapport en décision `VALIDATED`; utiliser le CSV de revue et les règles de `dataset/validation_rules.md`.",
        "",
        "Le lot est ciblé et surreprésente les exemples; ses proportions ne représentent pas le corpus entier.",
        "",
    ]
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text("\n".join(lines), encoding="utf-8")
    print("Precheck OK:", json.dumps({
        "entries": len(rows), "duplicate_ids": duplicate_ids,
        "duplicate_terms": duplicate_terms, "glosses": definition_count,
        "examples": example_count, "without_ipa": missing_ipa,
        "without_examples": missing_examples, "unresolved_provenance": missing_source_data,
        "replacement_characters": replacement_character_occurrences,
        "report": str(REPORT.relative_to(ROOT)),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()

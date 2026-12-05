# KREYOLA — Rapport Phase 6 : Corpus pédagogique

Date : 6 décembre 2026  
Statut : **Phase 6 structurée et générée (revue linguistique native requise)**

---

## 1. Travail effectué

1. **Schéma et référentiel des niveaux créoles (`A1`–`B2`) :**
   - `dataset/schemas/pedagogical_lesson_schema.json` : définit le format complet d'une leçon pédagogique (objectifs, vocabulaire lié au lexique et à l'audio, notes grammaticales, exercices, quiz avec corrections, dialogue, critères d'évaluation et statut de validation).
   - `dataset/lessons/cefr_kreyol_levels.md` : pose le cadre provisoire d'adaptation des niveaux `A1`, `A2`, `B1`, `B2` au créole haïtien (phonologie/nasales, orthographe AKA/IPN, marqueurs TMA `ap/te/pral/ta`, déterminants postposés `la/a/an/lan/nan/yo`, pragmatique culturelle).

2. **Registre des sources (`dataset/sources/source_registry.json`) :**
   - Ajout de la source `kreyola_internal_lessons` pour tracer les contenus issus de `assets/data/lessons.json`.

3. **Génération reproductible (`dataset/scripts/build_pedagogical_corpus.py`) :**
   - `dataset/lessons/pedagogical_lessons_001.json` : les **10 leçons** structurées avec objectifs, **44** éléments de vocabulaire, **13** questions de quiz avec explications de correction, **10** exercices, liens `lexicon_id` et cibles `audio_target_id` issues de Phase 5.
   - `dataset/conversations/lesson_dialogues_001.json` : les **10 dialogues** (**21 répliques**) normalisés au format `conversationEntry` de `corpus_schema.json`, reliés aux `vocabulary_ids` validés et aux cibles `audio_record_id` de Phase 5.
   - `dataset/data/processed/corpus_after_pedagogy_phase6_011.json` : copie unifiée du corpus intégrant ces 10 `conversations`.

---

## 2. Statistiques et écarts identifiés

| Élément | Volume | Statut |
| :--- | :--- | :--- |
| Leçons structurées | 10 (`A1`: 5, `A2`: 3, `B1`: 2, `B2`: 0) | `REVIEW_REQUIRED` (`provisional_mapping`) |
| Éléments de vocabulaire | 44 au total | **24** liés au lexique validé ; **20** non liés (`unlinked_vocabulary`) |
| Dialogues / répliques | 10 dialogues / 21 répliques | `REVIEW_REQUIRED` |
| Quiz avec corrections | 13 questions | `REVIEW_REQUIRED` |
| Explications grammaticales | 10 emplacements préparés | `pending_authoring` |

**Analyse des 20 éléments de vocabulaire non liés (`unlinked_vocabulary`) :**
Ils correspondent soit à des expressions multi-mots (`Kòman ou ye?`, `Mwen byen, mèsi`, `N a wè pita`, `Diri ak pwa`, `Soup joumou`), soit à des mots courants absents de la source Kaikki (`Youn`, `Grann`, `Elèv`, `Kaye`, `Aprèmidi`, `Fatige`, etc.). Ces éléments constituent une liste d'enrichissement prioritaire pour les prochaines itérations du lexique et des expressions.

---

## 3. Vérifications exécutées

- `python dataset/scripts/build_pedagogical_corpus.py` : 10 leçons, 24/44 liens lexique, 13 quiz, 10 conversations (21 répliques).
- `python dataset/scripts/check_corpus_schema_structure.py` : OK (5 collections, 10 références locales, 12 sources alignées).
- `python dataset/scripts/validate_corpus_draft.py --draft dataset/data/processed/corpus_after_pedagogy_phase6_011.json` : OK (`2 046` entrées lexique, `7` `audio_records`, `10` `conversations`, IDs uniques, références résolues ; statuts `VALIDATED: 2039`, `REJECTED: 7`, `REVIEW_REQUIRED: 17`).
- Aucun fichier Flutter (`assets/data/lessons.json`, `lib/`) ni backend (`kreyola-backend/`) n'a été modifié.

---

## 4. Éléments restant à valider & prochaine étape

- **Validation humaine requise** : relecture par des locuteurs natifs et pédagogues haïtiens de l'orthographe, des traductions françaises, des corrigés de quiz et de l'adéquation des niveaux `A1`–`B2`, ainsi que la rédaction des fiches grammaticales (`grammar_notes`).
- **Prochaine étape** : **Phase 7 – Préparation pour l'intelligence artificielle** (indexation documentaire RAG, découpage, métadonnées, filtrage par niveau pédagogique et traçabilité des réponses de `KREYOLA IA`).

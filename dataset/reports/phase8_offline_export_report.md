# KREYOLA — Rapport Phase 8 : Préparation pour le mode hors ligne

Date : 6 décembre 2026  
Statut : **Phase 8 terminée (SQLite structuré, packs modulaires versionnés et manifeste de synchronisation)**

---

## 1. Travail effectué

1. **Script reproductible (`dataset/scripts/build_offline_export.py`)** :
   - Lit `dataset/data/processed/corpus_after_pedagogy_phase6_011.json` et `dataset/lessons/pedagogical_lessons_001.json`.
   - Exclut les entrées `REJECTED` et ne conserve aucun binaire audio dans SQLite.

2. **Base SQLite structurée (`dataset/exports/offline/kreyola_offline.sqlite`)** :
   - Tables : `schema_meta`, `lexicon` (**2 039** entrées `VALIDATED`), `lessons` (**10**), `conversations` (**10**), `audio_records` (**7** métadonnées avec `file_path` relatif, zéro BLOB), `sync_state` (**5** packs).
   - Index sur `lexicon(term_ht)`, `lessons(pedagogical_level)`, `conversations(pedagogical_level)`.

3. **Packs modulaires versionnés (`dataset/exports/offline/packs/`)** :
   - `pack_lessons_a1_v1.json` (`required_on_install: true`) — 5 leçons A1 + 5 dialogues.
   - `pack_audio_onboarding_v1.json` (`required_on_install: true`) — 7 métadonnées audio d'accueil.
   - `pack_lessons_a2_v1.json` (`required_on_install: false`) — 3 leçons A2 + 3 dialogues.
   - `pack_lessons_b1_v1.json` (`required_on_install: false`) — 2 leçons B1 + 2 dialogues.
   - `pack_core_lexicon_v1.json` (`required_on_install: false`) — 2 039 entrées du dictionnaire validé.

4. **Manifeste de synchronisation (`dataset/exports/offline/packs_manifest.json`)** :
   - Enregistre la version, la taille (`size_bytes`), l'empreinte `sha256` et les dépendances de chaque pack ainsi que le checksum de `kreyola_offline.sqlite`.

---

## 2. Vérifications exécutées

- `python dataset/scripts/build_offline_export.py` : SQLite généré (`lexicon: 2039`, `lessons: 10`, `conversations: 10`, `audio_records: 7`, `sync_state: 5`) + 5 packs modulaires.
- Vérification d'intégrité : `PRAGMA integrity_check` = `ok`, **0 colonne `BLOB`**, **5 / 5** checksums SHA-256 vérifiés.
- Aucun fichier Flutter ni backend n'a été modifié.

---

## 3. Bilan du plan directeur (Phases 1 à 8)

Toutes les phases structurelles (Phases 1 à 8) sont désormais en place et reproductibles par scripts dans `dataset/scripts/`. Les étapes suivantes relèvent de l'enrichissement continu (enregistrements audio natifs de `audio_recording_plan.csv`, revue native des leçons/dialogues et branchement progressif dans Flutter et FastAPI).

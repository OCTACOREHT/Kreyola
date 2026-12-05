# KREYOLA — Rapport Phase 7 : Préparation pour l'intelligence artificielle (RAG)

Date : 6 décembre 2026  
Statut : **Phase 7 terminée (exports JSONL, index SQLite FTS5, filtrage par niveau et traçabilité)**

---

## 1. Travail effectué

1. **Script reproductible (`dataset/scripts/build_rag_export.py`)** :
   - Lit `dataset/data/processed/corpus_after_pedagogy_phase6_011.json` et `dataset/lessons/pedagogical_lessons_001.json`.
   - Exclut automatiquement les 7 entrées `REJECTED`.
   - Découpe les connaissances en chunks normalisés (bilingues HT/FR/EN) avec métadonnées complètes (`pedagogical_level`, `part_of_speech`, `themes`, `lesson_id`, `validation_status`, `is_verified_corpus_fact`) et références de sources (`sources`).

2. **Livrables générés dans `dataset/exports/ai/`** :
   - `dataset/exports/ai/rag_chunks.jsonl` : **2 059 chunks** prêts pour l'indexation vectorielle ou lexicale.
   - `dataset/exports/ai/rag_index.sqlite` : base SQLite avec table `rag_documents` et index plein texte `FTS5` (`rag_fts` avec tokeniseur `unicode61` et score `bm25`), permettant des requêtes 100% hors ligne sans dépendance externe.
   - `dataset/exports/ai/rag_manifest.json` : manifeste de statistiques et politique de grounding.

---

## 2. Statistiques de l'export RAG

| Dimension | Répartition |
| :--- | :--- |
| Total de chunks | **2 059** (7 entrées `REJECTED` exclues) |
| Par type (`doc_type`) | `lexicon`: 2 039, `lesson`: 10, `dialogue`: 10 |
| Par niveau (`pedagogical_level`) | `unassigned`: 2 039, `A1`: 10, `A2`: 6, `B1`: 4 |
| Par statut (`validation_status`) | `VALIDATED` (`is_verified_corpus_fact=true`): 2 039 ; `REVIEW_REQUIRED` (`is_verified_corpus_fact=false`): 20 |

---

## 3. Garantie de traçabilité et séparation des faits

- Chaque chunk embarque le champ `sources` (citation, URL, licence, `reuse_status`) et `is_verified_corpus_fact` (`1` pour `VALIDATED`, `0` pour `REVIEW_REQUIRED`).
- Le backend ou le client mobile peut filtrer par `pedagogical_level` (`A1`, `A2`, `B1`, `B2`, `unassigned`) et par `verified_only` afin d'éviter de confondre les faits validés du corpus avec les brouillons ou la génération libre du LLM.

---

## 4. Vérification exécutée

- `python dataset/scripts/build_rag_export.py --query "bonjou" --level A1` :
  - `2 059` chunks exportés et indexés dans `rag_index.sqlite`.
  - La requête test `"bonjou"` filtrée sur `level=A1` retourne 2 résultats pertinents (`rag_conv_conv_lesson_01_salitasyon` et `rag_les_lesson_01_salitasyon`) avec leur statut `REVIEW_REQUIRED` et leurs sources.

---

## 5. Prochaine étape

Passer à la **Phase 8 – Préparation pour le mode hors ligne** :
- Créer `dataset/exports/offline/` avec une base SQLite structurée (sans binaires audio), des packs modulaires téléchargeables et versionnés, et un manifeste de synchronisation backend.

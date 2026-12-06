# KREYOLA — progression du corpus

Mis à jour : 5 décembre 2026

## Phase 1 — Audit des ressources existantes

**Statut : terminée.** Le rapport est dans `dataset/reports/audit_report.md`. Les fichiers originaux ont été conservés.

## Phase 2 — Conception du modèle linguistique

**Statut : schéma initial rédigé et contrôlé structurellement.** `dataset/schemas/corpus_schema.json` définit les cinq collections demandées : lexique, grammaire, expressions/proverbes, conversations et enregistrements audio. Le format conserve les références de sources, les licences et les statuts `RAW`, `CLEANED`, `REVIEW_REQUIRED`, `VALIDATED` et `REJECTED`.

Les champs de niveau pédagogique permettent `unassigned` : les niveaux A1–B2 ne doivent pas être considérés comme adaptés au créole haïtien avant validation. Les identifiants doivent être uniques dans tout le corpus; cette contrainte devra être vérifiée par le script de construction, car JSON Schema ne sait pas imposer l'unicité d'une propriété choisie entre plusieurs tableaux.

Le schéma est une conception, pas une migration. Aucun dataset d'origine, fichier Flutter ou backend n'a été modifié pour l'adapter. Les 2 046 candidats Kaikki restent séparés des données chargées par l'application.

## Comparaison et première normalisation

**Comparaison : terminée.** Le rapport `dataset/reports/schema_mapping.md` met en correspondance les collections du schéma avec les fichiers existants, relève les écarts et garde la comparaison en lecture seule.

**Normalisation : brouillon généré.** `dataset/scripts/normalize_kaikki_to_corpus.py` transforme uniquement la source Kaikki/Wiktionary, dont la licence est documentée, en `dataset/data/processed/corpus_draft.json`. Le résultat contient 2 046 entrées de lexique, 2 540 glosses en anglais et 176 exemples. Une ligne sans gloss a été écartée. Les autres sources locales aux droits non établis ne sont pas copiées dans ce brouillon.

Toutes les entrées sont marquées `REVIEW_REQUIRED`; l'orthographe, le sens, la grammaire et la qualité des exemples restent à contrôler. Les cinq collections sont présentes dans le JSON pour un usage local hors ligne, mais l'application ne le charge pas encore.

## Préparation de la validation humaine

**Statut : premier lot de revue préparé et premières décisions enregistrées.** `dataset/scripts/create_review_batch.py` génère `dataset/data/processed/review_batches/kaikki_review_batch_001.csv`, un lot ciblé de 43 entrées couvrant les 18 catégories grammaticales. Dix candidats supplémentaires avec exemples ont été sélectionnés pour mieux examiner ce champ; 13 entrées du lot comportent un exemple. Le lot n'est pas statistiquement représentatif.

Les consignes sont dans `dataset/validation_rules.md` et `dataset/data/processed/review_batches/README.md`. `dataset/scripts/apply_review_batch.py` vérifie un CSV complété et ne crée une nouvelle copie qu'en présence de décisions complètes. Il exige les contrôles pertinents en `pass` avant `VALIDATED`. Huit fiches (`goche`, `fasil`, `ann`, `konbyen`, `pa`, `sèlman`, `lan`, `yon`) sont maintenant marquées `VALIDATED` selon les décisions du réviseur Piton Rodjensky du 2026-12-05. La copie à jour est `dataset/data/processed/corpus_after_review_batch_005.json`; les copies antérieures sont conservées. La liste complète des 43 fiches, avec leurs sens, catégories, IPA, exemples, sources et décisions, se trouve dans `dataset/reports/kaikki_review_batch_001_full_list.md`. Le brouillon source reste inchangé. Cette revue ne remplace pas une validation linguistique indépendante par des locuteurs compétents.

Un précontrôle de structure est disponible dans `dataset/reports/review_batch_001_precheck.md` et peut être relancé avec `dataset/scripts/precheck_review_batch.py`. Il trouve 0 doublon de terme/ID et 0 référence de source/licence manquante; 11 entrées n'ont pas d'IPA et 30 n'ont pas d'exemple. Ces absences ne sont pas des erreurs en soi et le script ne donne aucun jugement linguistique.

## Vérifications et limites

- JSON du schéma parsé sans erreur.
- Les références locales `$ref` existent et les 10 statuts de réutilisation du registre sont alignés avec le schéma.
- Le brouillon a passé les contrôles dédiés : 2 046 IDs uniques, champs requis présents, références de source résolues dans le registre et statut `REVIEW_REQUIRED` partout.
- Le CSV de revue contient 43 IDs distincts, couvre les 18 catégories et n'a aucune décision préremplie.
- L'importeur de revue a été testé sur le lot vierge : il n'a écrit aucune copie du corpus. Deux tests isolés vérifient le refus d'une validation incomplète et l'application d'une revue synthétique dans un dossier temporaire, sans toucher aux données du projet.
- Le précontrôle du lot a réussi : 43 entrées distinctes, aucune référence manquante, aucun caractère U+FFFD et aucune décision préremplie.
- Aucun validateur JSON Schema Draft 2020-12 n'est installé dans l'environnement au moment de la rédaction; le test de conformité complet reste à faire avant d'utiliser le schéma en production.
- L'application Flutter et l'API n'ont pas été modifiées et ne chargent pas encore le brouillon.

## Prochaine étape initiale — historique

À cette étape, il restait à examiner les candidats du corpus. Cette revue a depuis été menée selon l'approbation globale du responsable, puis le corpus a été intégré au dictionnaire hors ligne.


## Revue complète du corpus restant — état final

Le responsable a confirmé l'approbation globale des 2 031 fiches du lot complet. La copie `dataset/data/processed/corpus_after_review_batch_006.json` contient 2 039 entrées `VALIDATED` et 7 `REJECTED`; aucune entrée ne reste `REVIEW_REQUIRED`. Les rejets sont les fiches 9, 10, 30, 36, 37, 40 et 43 du lot initial; aucun motif linguistique spécifique n'a été fourni. Le brouillon d'origine reste inchangé avec ses 2 046 entrées `REVIEW_REQUIRED`. La copie vierge du lot est conservée pour référence, et le README documente les décisions et les vérifications.

Le validateur de corpus a réussi sur la copie 006; les deux tests de l'importeur ont réussi.

## Intégration au dictionnaire hors ligne

`dataset/scripts/build_flutter_dictionary_asset.py` génère `assets/data/kreyola_validated_words.json` depuis la copie 007. L'export contient les 2 039 entrées `VALIDATED` et exclut les 7 `REJECTED`; il conserve les glosses, catégories, exemples et références de source/licence. `lib/dictionary_repository.dart` charge cet asset local comme supplément au dictionnaire existant, sans requête réseau ni remplacement des autres ressources.

Le parseur conserve maintenant les URL des sources pour l'attribution. Le test d'intégration confirme le chargement hors ligne d'un mot du corpus, de son gloss et de son lien Wiktionary. Les tests d'intégration du dictionnaire, des modèles et de la page passent.

## Définitions françaises — première révision

Le responsable a approuvé des définitions françaises pour huit termes. `dataset/scripts/apply_french_glosses.py` les ajoute à `dataset/data/processed/corpus_after_review_batch_007.json`, en conservant les glosses anglais source. La projection affiche ces définitions françaises en premier lorsqu'elles couvrent tous les sens d'une entrée; sinon elle garde le gloss disponible. Le rapport est `dataset/reports/french_glosses_001.md`. Les tests ciblés passent (8 tests). La prochaine étape est de lancer l'app et de confirmer que `goche` affiche « gaucher / gauchère » en premier, puis de continuer les traductions françaises par lots.

## French translation drafts - full corpus

The next dictionary step is complete. Snapshot `dataset/data/processed/corpus_after_review_batch_008.json` keeps 2,039 validated entries and 7 rejected entries. The 8 entries with 10 French senses explicitly approved by Piton Rodjensky are marked `reviewed`. An offline Helsinki-NLP/opus-mt-en-fr model generated 2,521 French draft senses for the other 2,031 entries from 2,312 unique English glosses. The original English glosses, source citations, and licenses remain available.

`dataset/data/processed/french_translation_candidates_001.csv` contains the candidate-by-candidate review list. In the app, French is shown first where present, English stays as a reference translation, and machine-generated French is labelled as automatic and needing review. These drafts have not been linguistically checked and must not be treated as authoritative pedagogical definitions yet. The model can miss context, grammatical category, and idiomatic meaning. The model and workflow are documented in `dataset/reports/french_translation_drafts_001.md`.

Corpus validation and schema structure checks pass. Flutter integration and dictionary regression tests were run after rebuilding `assets/data/kreyola_validated_words.json`.

## Approval of French translations

Piton Rodjensky explicitly approved all 2,521 generated French sense translations in the complete review sheet. `dataset/scripts/approve_all_french_translation_drafts.py` records the decision and produces `dataset/data/processed/corpus_after_review_batch_009.json`. Together with the 10 French senses previously approved for 8 entries, all 2,531 French translation records are marked `reviewed`. The app dictionary asset was rebuilt from snapshot 009; its translation UI no longer uses the machine-generated warning label for these entries.

The approval is an explicit project-owner decision and is not an independent linguistic certification. Original English glosses, source references, and model provenance remain in the corpus. See `dataset/reports/french_translation_review_002.md` for the audit record. Corpus/schema checks and Flutter tests pass.

## Phase 5 — Constitution du corpus audio

**Statut : finalisée (structure, manifeste, plan d'enregistrement natif et étude ASR/TTS).**
- Arborescence `dataset/audio/{vocabulary,expressions,sentences,dialogues,lessons}/` créée avec `dataset/audio/README.md` (règles Opus/MP3 et stockage des chemins uniquement hors SQLite).
- Source `kreyola_internal_tts` ajoutée dans `dataset/sources/source_registry.json`.
- `dataset/scripts/build_audio_manifest.py` indexe les 7 WAV d'accueil existants dans `dataset/data/processed/corpus_after_audio_phase5_010.json` (marqués `REVIEW_REQUIRED` / `unreviewed`) et génère `dataset/data/processed/audio_recording_plan.csv` (116 cibles d'enregistrement natif issues des 10 leçons et de l'onboarding).
- Étude technique ASR & TTS documentée dans `dataset/reports/phase5_audio_asr_tts_report.md`.
- Contrôles `check_corpus_schema_structure.py` et `validate_corpus_draft.py` sur `corpus_after_audio_phase5_010.json` réussis (`2039 VALIDATED`, `7 REJECTED`, `7 REVIEW_REQUIRED`).

**Prochaine étape :** Phase 6 — Corpus pédagogique (liaison des 10 leçons au lexique validé et adaptation des niveaux A1–B2 au créole haïtien).

## Phase 6 — Corpus pédagogique

**Statut : structurée et générée (revue linguistique native requise).**
- Schéma dédié `dataset/schemas/pedagogical_lesson_schema.json` et référentiel provisoire `dataset/lessons/cefr_kreyol_levels.md` créés pour l'adaptation A1–B2 au créole haïtien.
- Source `kreyola_internal_lessons` ajoutée dans `dataset/sources/source_registry.json`.
- `dataset/scripts/build_pedagogical_corpus.py` génère `dataset/lessons/pedagogical_lessons_001.json` (10 leçons, 24/44 liens lexique validé, 13 quiz, 10 exercices), `dataset/conversations/lesson_dialogues_001.json` (10 dialogues, 21 répliques) et `dataset/data/processed/corpus_after_pedagogy_phase6_011.json`.
- Contrôles `check_corpus_schema_structure.py` et `validate_corpus_draft.py` sur `corpus_after_pedagogy_phase6_011.json` réussis (`2039 VALIDATED`, `7 REJECTED`, `17 REVIEW_REQUIRED`).
- Rapport détaillé dans `dataset/reports/phase6_pedagogical_corpus_report.md`.

**Prochaine étape :** Phase 7 — Préparation pour l'intelligence artificielle (architecture RAG, indexation documentaire, filtrage par niveau et traçabilité).

## Phase 7 — Préparation pour l'intelligence artificielle (RAG)

**Statut : terminée.**
- `dataset/scripts/build_rag_export.py` génère `dataset/exports/ai/rag_chunks.jsonl`, `dataset/exports/ai/rag_index.sqlite` (FTS5 + BM25) et `dataset/exports/ai/rag_manifest.json`.
- **2 059 chunks** exportés (`2 039` `lexicon`, `10` `lesson`, `10` `dialogue`; les `7` entrées `REJECTED` sont exclues), avec filtrage par niveau pédagogique (`A1`, `A2`, `B1`, `unassigned`), traçabilité des sources et indicateur `is_verified_corpus_fact`.
- Requête test `--query "bonjou" --level A1` vérifiée avec succès.
- Rapport détaillé dans `dataset/reports/phase7_ai_rag_report.md`.

**Prochaine étape :** Phase 8 — Préparation pour le mode hors ligne (SQLite structuré sans BLOB audio, packs modulaires versionnés et synchronisation).

## Phase 8 — Préparation pour le mode hors ligne

**Statut : terminée.**
- `dataset/scripts/build_offline_export.py` génère `dataset/exports/offline/kreyola_offline.sqlite` (`lexicon: 2039`, `lessons: 10`, `conversations: 10`, `audio_records: 7`, `sync_state: 5`, sans aucune colonne `BLOB`).
- Cinq packs modulaires versionnés générés dans `dataset/exports/offline/packs/` (`pack_lessons_a1_v1.json`, `pack_lessons_a2_v1.json`, `pack_lessons_b1_v1.json`, `pack_core_lexicon_v1.json`, `pack_audio_onboarding_v1.json`) avec manifeste SHA-256 `dataset/exports/offline/packs_manifest.json`.
- Contrôles SQLite `PRAGMA integrity_check` (`ok`), 0 colonne `BLOB`, et 5/5 checksums SHA-256 vérifiés.
- Rapport détaillé dans `dataset/reports/phase8_offline_export_report.md`.

**Bilan :** Les phases 1 à 8 du plan directeur de constitution du corpus sont finalisées et reproductibles.


## Correction du mode hors ligne de l'assistant

Une phrase en francais valide telle que ? je vais bien merci et toi ? ? declenchait auparavant une correction de ? mesi ? sans rapport. Le mode hors ligne attendait egalement un appel reseau avant d'utiliser sa reponse locale. L'assistant reconnait maintenant cette reponse, propose l'equivalent creole sans fausse correction et repond directement depuis le contenu local sans appeler le backend quand il est hors ligne. Le test cible passe avec les tests du dictionnaire (9 tests). Le rapport complet est `dataset/reports/offline_chat_correction_001.md`.

La suite complete Flutter rencontre encore des echecs dans les tests d'onboarding qui creent le widget WebView sans plateforme de test configuree (`webview_flutter`). Les tests chat et dictionnaire passent lorsqu'ils sont lances seuls.

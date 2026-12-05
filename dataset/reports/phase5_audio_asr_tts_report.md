# KREYOLA — Rapport Phase 5 : Constitution du corpus audio, ASR & TTS

Date : 6 décembre 2026  
Statut : **Phase 5 finalisée (structure, manifeste, plan d'enregistrement et étude technique ASR/TTS)**

---

## 1. Travail effectué

1. **Organisation du répertoire `dataset/audio/`** selon le plan directeur :
   - `dataset/audio/vocabulary/`
   - `dataset/audio/expressions/`
   - `dataset/audio/sentences/`
   - `dataset/audio/dialogues/`
   - `dataset/audio/lessons/`
   - Documentation des règles techniques dans `dataset/audio/README.md`.

2. **Traçabilité des sources audio (`dataset/sources/source_registry.json`)** :
   - Ajout de la source `kreyola_internal_tts` pour tracer les 7 fichiers WAV d'accueil/rappels générés par `kreyola-backend/scripts/generate_onboarding_audio.py`.
   - Statut conservé en `machine_generated_unreviewed` afin de ne pas confondre la synthèse vocale IA avec des enregistrements de locuteurs natifs.

3. **Script reproductible d'indexation et plan d'enregistrement (`dataset/scripts/build_audio_manifest.py`)** :
   - Mesure la durée exacte des 7 fichiers WAV existants dans `assets/audio/` (`welcome_ht.wav`, `onboarding_age_ht.wav`, `onboarding_name_ht.wav`, `onboarding_goals_levels_ht.wav`, `reminder_age_required_ht.wav`, `reminder_age_invalid_ht.wav`, `reminder_name_required_ht.wav`).
   - Génère `dataset/data/processed/corpus_after_audio_phase5_010.json` à partir de la copie `009`, avec les 7 entrées `audio_records` conformes à `corpus_schema.json` (`validation.status = "REVIEW_REQUIRED"`, `quality_status = "unreviewed"`).
   - Extrait `dataset/data/processed/audio_recording_plan.csv` : **116 cibles prioritaires** pour l'enregistrement natif issues de `assets/data/lessons.json` et de l'onboarding :
     - 7 prompts d'accueil et rappels (`P1_onboarding`)
     - 44 mots de vocabulaire (`P1_lesson_vocabulary`)
     - 44 phrases d'exemple (`P2_lesson_sentences`)
     - 21 répliques de dialogues (`P2_lesson_dialogues`)

---

## 2. Architecture de stockage mobile (Offline-First)

- **Pas de BLOB audio dans SQLite** : SQLite stocke uniquement les métadonnées (`id`, `text_ht`, `file_path`, `speaker_id`, `duration_seconds`, `format`, `quality_status`, `type`, `sources`, `validation`) et le chemin relatif vers le fichier.
- **Formats cibles recommandés** :
  - **Opus (`.opus`)** : `24–32 kbps`, mono, `16–24 kHz` (format principal pour les packs téléchargeables offline, taille minimale).
  - **MP3 (`.mp3`)** : `64–96 kbps`, mono (fallback universel Android/iOS/Web).
  - **WAV (`.wav`)** : format source pour l'enregistrement brut ; les 7 fichiers actuels dans `assets/audio/` sont en WAV et devront être convertis en `.opus` ou `.mp3` dès que `ffmpeg` est installé sur le poste de build (ex. `ffmpeg -i input.wav -c:a libopus -b:a 24k -ac 1 output.opus`).

---

## 3. Étude comparative ASR & TTS pour le créole haïtien

> **Règle du projet :** Aucun modèle vocal ne doit être intégré en production sans évaluation réelle sur un échantillon validé par des locuteurs natifs haïtiens.

### 3.1 Reconnaissance vocale (ASR)

| Modèle / Ressource | Exécution locale | Forces | Limites & points à évaluer |
| :--- | :--- | :--- | :--- |
| **Oswald-ASR-0.6-V1** (`jsbeaudry/Oswald-ASR-0.6-V1` / `-GGUF`) | Oui (`llama.cpp` / backend PC) | Conçu spécifiquement pour le créole haïtien offline | Évaluer le WER sur voix d'enfants/adultes, bruits ambiants et accents régionaux |
| **Oswald-mini-V1** (`jsbeaudry/Oswald-mini-V1`) | Oui (mobile / navigateur) | Très léger, adapté aux appareils à RAM limitée | Précision potentiellement moindre sur phrases longues ; tester sur les 44 mots + 21 répliques |
| **Whisper Medium / large-v3-turbo créole** (`whisper-medium-creole-oswald`, `oswald-large-v3-turbo-m2`) | Backend PC / serveur FastAPI | Meilleure robustesse sur phrases complètes | Trop lourd pour exécution mobile directe sur téléphone entrée de gamme |
| **Mozilla Common Voice `ht` 27.0** (`CC0-1.0`) | Jeu de données (ASR) | Licence `CC0-1.0` libre | Volume faible ; utile pour benchmark de test, insuffisant seul pour entraîner un TTS |

**Protocole d'évaluation ASR recommandé :**
1. Enregistrer 30 à 50 énoncés de test issus de `audio_recording_plan.csv` avec au moins 2 locuteurs natifs.
2. Mesurer le **WER** (Word Error Rate) et le **CER** (Character Error Rate, critique pour les accents `è`, `ò` et nasales `an`, `en`, `on`).
3. Conserver la saisie texte + boutons de réponse rapide comme fallback systématique dans Flutter.

### 3.2 Synthèse vocale (TTS)

| Modèle / Ressource | Exécution locale | Forces | Limites & points à évaluer |
| :--- | :--- | :--- | :--- |
| **Audio préenregistré natif** (`.opus`/`.mp3`) | Oui (100% offline, zéro latence) | Prononciation, intonation et prosodie 100% naturelles | Couvre uniquement le contenu fixe (onboarding, 10 leçons, vocabulaire, quiz) |
| **Piper TTS** | Oui (mobile / PC) | Rapide et léger en local | Vérifier s'il existe une voix créole haïtienne de qualité acceptable ; à défaut, ne pas utiliser une voix FR/EN |
| **Voix créole Hugging Face** (`jsbeaudry/haitian_creole_tts_11K`) | Backend / test PC | Entraînée sur du créole haïtien | Évaluer le naturel (MOS), les voyelles nasales et la licence avant toute intégration |
| **Gemini TTS** (`kreyola-backend/scripts/generate_onboarding_audio.py`) | Online uniquement (API) | Utile pour prototypage rapide (7 WAV onboarding déjà générés) | Nécessite Internet en dynamique ; accent/prosodie à faire valider par des locuteurs natifs |

**Décision recommandée pour KREYOLA (offline-first) :**
- **Contenu pédagogique fixe (onboarding + 10 leçons)** : privilégier les **enregistrements natifs compressés (Opus/MP3)** listés dans `audio_recording_plan.csv`.
- **Réponses dynamiques de KREYOLA IA** : affichage texte créole immédiat en offline ; audio TTS uniquement si un modèle local valide le seuil de qualité natif ou via le backend connecté (`/api/v1/assistant/welcome/audio`).

---

## 4. Vérifications exécutées

- `python dataset/scripts/build_audio_manifest.py` : 7 `audio_records` indexés dans `corpus_after_audio_phase5_010.json`, 116 cibles dans `audio_recording_plan.csv`.
- `python dataset/scripts/check_corpus_schema_structure.py` : OK (5 collections, 10 références locales, 11 sources alignées).
- `python dataset/scripts/validate_corpus_draft.py --draft dataset/data/processed/corpus_after_audio_phase5_010.json` : OK (`REJECTED: 7`, `VALIDATED: 2039`, `REVIEW_REQUIRED: 7`, IDs uniques, références résolues).

## 5. Prochaine étape

Passer à la **Phase 6 – Corpus pédagogique** :
- Relier les 10 leçons de `assets/data/lessons.json` aux entrées du lexique validé et aux futurs enregistrements audio.
- Adapter et documenter les niveaux pédagogiques (`A1`, `A2`, `B1`, `B2`) pour le créole haïtien avec l'équipe.

# KREYOLA — Corpus Audio (Phase 5)

Ce répertoire est organisé selon le plan directeur du corpus linguistique :

- `vocabulary/` : prononciations isolées des mots du lexique (`aud_voc_<id>.opus` ou `.mp3`).
- `expressions/` : proverbes et expressions idiomatiques (`aud_exp_<id>.opus` ou `.mp3`).
- `sentences/` : phrases d'exemple et dictées (`aud_sent_<id>.opus` ou `.mp3`).
- `dialogues/` : répliques et conversations complètes (`aud_dial_<id>.opus` ou `.mp3`).
- `lessons/` : consignes, intros de leçons et prompts d'accueil (`aud_les_<id>.opus` ou `.mp3`).

## Règles techniques et stockage mobile

1. **Ne jamais stocker les fichiers audio binaires dans SQLite.** La base SQLite/JSON conserve uniquement les métadonnées (`audio_records` dans `corpus_schema.json`) et le chemin relatif (`file_path`).
2. **Formats recommandés pour mobile :**
   - **Opus (`.opus`)** en priorité : `24–32 kbps`, mono, `16 kHz` ou `24 kHz` (excellent ratio qualité/taille pour la voix).
   - **MP3 (`.mp3`)** en alternative universelle : `64–96 kbps`, mono, `22.05 kHz` ou `44.1 kHz`.
   - **WAV (`.wav`)** : format source non compressé uniquement pour la capture ou les assets embarqués temporaires (à convertir vers `.opus`/`.mp3` via `ffmpeg` pour les packs offline).
3. **Traçabilité et qualité :**
   - Tout audio généré par IA (ex. Gemini TTS dans `assets/audio/`) doit être marqué `validation.status = "REVIEW_REQUIRED"` et `quality_status = "unreviewed"` tant qu'un locuteur natif n'a pas validé la prononciation.
   - Chaque enregistrement natif doit renseigner `speaker_id`, `duration_seconds`, `format`, `quality_status`, `sources` (avec licence explicite) et `validation`.

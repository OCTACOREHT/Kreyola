# French translation drafts for the offline dictionary

Date: 5 December 2026

## Result

- 2,039 validated Haitian Creole entries are included in the Flutter dictionary.
- The 8 entries explicitly approved by Piton Rodjensky retain 10 French senses marked `reviewed`.
- The other 2,031 entries have 2,521 machine-generated French senses covering 2,312 distinct English glosses.
- The 7 rejected entries remain excluded from the app asset.
- English source glosses and source citations are retained.

## Model and limits

Drafts were generated locally and offline with Helsinki-NLP/opus-mt-en-fr, pinned to revision `dd7f6540a7a48a7f4db59e5c0b9c42c8eea67f18`. The model card declares Apache-2.0. These are automatic translation candidates, not linguistically reviewed Haitian Creole dictionary definitions. The model can miss context, part of speech, or idiomatic meaning; review them before treating them as authoritative teaching content.

## Files

- `dataset/data/processed/corpus_after_review_batch_008.json`: corpus snapshot with translations and per-translation status.
- `dataset/data/processed/french_translation_candidates_001.csv`: review table pairing each English sense with its French draft, source URL, license, and model revision.
- `assets/data/kreyola_validated_words.json`: offline Flutter projection. French appears first where available; English source meaning remains in translations. Machine-generated definitions display the automatic-review label.
- `dataset/scripts/generate_french_translation_drafts.py`: reproducible offline generation script.
- `dataset/scripts/build_flutter_dictionary_asset.py`: rebuilds the Flutter asset from snapshot 008.

## Checks

The corpus validator reports 2,039 `VALIDATED` and 7 `REJECTED` entries with unique IDs and resolved source registry references. The schema structure check passes. Flutter integration and regression tests are recorded in the project progress report.

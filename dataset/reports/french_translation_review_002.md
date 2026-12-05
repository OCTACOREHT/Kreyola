# Approval of French translation candidates

Date: 5 December 2026

Piton Rodjensky explicitly approved all 2,521 French translation candidates in `dataset/data/processed/review_batches/french_translation_review_all.csv`. The approval covers 2,031 entries and 2,312 distinct English glosses. The 10 French senses previously approved for 8 entries remain unchanged.

`dataset/scripts/approve_all_french_translation_drafts.py` records the approval by marking each candidate `reviewed`, adding reviewer and timestamp fields, and creating `dataset/data/processed/corpus_after_review_batch_009.json`. The original English definitions, model ID, model revision, source senses, and citations remain preserved. The Flutter dictionary asset is rebuilt from snapshot 009.

The approval records the project owner's decision. It does not mean each translation was independently checked by a professional French or Haitian Creole linguist. The model's known errors and limitations remain documented in `dataset/reports/french_translation_drafts_001.md`.

## Validation

- 2,039 entries remain `VALIDATED`; 7 remain `REJECTED` and excluded from the app.
- All 2,531 French translations (10 previously reviewed plus 2,521 newly approved) have status `reviewed`.
- Corpus validation and corpus schema structure checks pass.
- Flutter dictionary integration and regression tests pass.

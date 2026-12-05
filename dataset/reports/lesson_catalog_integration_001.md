# Shared lesson catalog integration

Date: 5 December 2026

## Audit finding

Flutter's `assets/data/lessons.json` contains 10 lessons: 44 vocabulary items, 21 dialogue turns, and 13 quiz questions. The backend's in-memory Python catalog contained only 3 lessons with 12 vocabulary items, 6 examples, and 3 quiz questions. The catalogs had incompatible lesson IDs and different payload shapes.

## Change

The backend lesson module now loads `assets/data/lessons.json`, the same local catalog bundled by Flutter. Both API routes therefore expose the same 10 lesson IDs and content. The original Flutter JSON is unchanged. Unknown lesson IDs still return HTTP 404.

## Validation

- Backend unit suite: 14 tests pass, including three lesson endpoint checks.
- `scripts/validate_evaluation.py`: 8 evaluation cases valid against the shared Flutter lesson IDs.
- The corpus and lesson JSON remain local files; no API or network call is needed to load the lesson catalog.

## Remaining content work

The lesson catalog has no per-lesson sources or licensing metadata, so it is not ready to be treated as training data. Its Creole spelling, French translations, pedagogy, and answer keys still need review by the project team and competent Haitian Creole speakers. This integration only prevents Flutter and the backend from serving different lesson versions.

# Offline chat reply correction

Date: 5 December 2026

## Issue observed

The offline reply rules checked for a generic French/English "merci/thank" before recognizing a French well-being answer such as "je vais bien merci et toi ?". That caused an irrelevant spelling correction instead of acknowledging the meaning and teaching the Haitian Creole equivalent. The chat screen also attempted a backend request while labelled offline, so it could wait for the 35-second network timeout before using its local fallback.

## Changes

- Recognize "je vais bien" before generic gratitude handling; answer with the Haitian Creole equivalent and a short practice prompt without marking the valid French sentence as an error.
- Generic "merci/thank" replies now teach "mèsi" and no longer present the French word as a spelling mistake.
- When the connection state is offline, use the bundled local reply rules immediately and do not make a backend chat request.
- Added injectable chat/status functions to exercise the offline route deterministically in a widget test.

## Validation

- The new offline chat widget test verifies the expected Creole translation, absence of a false correction, and that the backend sender is not called.
- Offline chat plus dictionary integration/model/page test selection passes (9 tests).
- The full Flutter suite still has failures in the unrelated onboarding/widget tests because `webview_flutter` has no platform implementation configured in the test binding. The chat and dictionary tests pass when run independently.

## Limit

The offline assistant is currently a local rule-and-content responder, not a general conversational language model. This change fixes the reported intent and prevents network waiting when offline; it does not make arbitrary French paraphrases reliably understood.

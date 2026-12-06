"""Language-preserving normalization and error metrics for ASR evaluation."""

from __future__ import annotations

import unicodedata
from collections.abc import Sequence


def normalize_for_scoring(text: str) -> str:
    """Ignore case and outer punctuation while preserving Creole spelling.

    Accents, apostrophes and internal hyphens are deliberately retained. This
    is a scoring convention only; it does not rewrite or replace ASR output.
    """
    text = unicodedata.normalize("NFC", text).casefold()
    normalized: list[str] = []
    for index, char in enumerate(text):
        category = unicodedata.category(char)
        if category.startswith("P"):
            internal_joiner = (
                char in {"'", "’", "-", "‐", "‑"}
                and index > 0
                and index + 1 < len(text)
                and text[index - 1].isalnum()
                and text[index + 1].isalnum()
            )
            if internal_joiner:
                normalized.append("'" if char == "’" else char)
            else:
                normalized.append(" ")
        elif char.isspace() or category.startswith("Z"):
            normalized.append(" ")
        else:
            normalized.append(char)
    return " ".join("".join(normalized).split())


def edit_counts(reference: Sequence[str], hypothesis: Sequence[str]) -> dict[str, int]:
    """Return deterministic substitution, deletion, insertion counts."""
    rows = len(reference) + 1
    columns = len(hypothesis) + 1
    costs = [[0] * columns for _ in range(rows)]
    operations = [[""] * columns for _ in range(rows)]

    for i in range(1, rows):
        costs[i][0] = i
        operations[i][0] = "delete"
    for j in range(1, columns):
        costs[0][j] = j
        operations[0][j] = "insert"

    for i in range(1, rows):
        for j in range(1, columns):
            if reference[i - 1] == hypothesis[j - 1]:
                costs[i][j] = costs[i - 1][j - 1]
                operations[i][j] = "equal"
                continue
            # Stable tie order makes per-error counts reproducible.
            choices = (
                (costs[i - 1][j - 1] + 1, "substitute"),
                (costs[i - 1][j] + 1, "delete"),
                (costs[i][j - 1] + 1, "insert"),
            )
            costs[i][j], operations[i][j] = min(choices, key=lambda item: item[0])

    counts = {"substitutions": 0, "deletions": 0, "insertions": 0}
    i, j = len(reference), len(hypothesis)
    while i or j:
        operation = operations[i][j]
        if operation == "equal":
            i -= 1
            j -= 1
        elif operation == "substitute":
            counts["substitutions"] += 1
            i -= 1
            j -= 1
        elif operation == "delete":
            counts["deletions"] += 1
            i -= 1
        elif operation == "insert":
            counts["insertions"] += 1
            j -= 1
        else:  # pragma: no cover - guards an impossible matrix state.
            raise RuntimeError(f"Unknown edit operation at ({i}, {j}).")
    return counts


def normalize_nfc_whitespace(text: str) -> str:
    """Canonicalize Unicode encoding and spacing without changing spelling."""
    return " ".join(unicodedata.normalize("NFC", text).split())


def _score_prepared(reference_normalized: str, hypothesis_normalized: str):
    reference_words = reference_normalized.split()
    hypothesis_words = hypothesis_normalized.split()
    reference_chars = list(reference_normalized)
    hypothesis_chars = list(hypothesis_normalized)
    if not reference_words or not reference_chars:
        raise ValueError("A reference transcript must contain at least one word.")

    word_errors = edit_counts(reference_words, hypothesis_words)
    char_errors = edit_counts(reference_chars, hypothesis_chars)
    word_edits = sum(word_errors.values())
    char_edits = sum(char_errors.values())
    return {
        **{f"word_{key}": value for key, value in word_errors.items()},
        **{f"char_{key}": value for key, value in char_errors.items()},
        "reference_words": len(reference_words),
        "reference_characters": len(reference_chars),
        "wer": word_edits / len(reference_words),
        "cer": char_edits / len(reference_chars),
    }


def score_text(reference: str, hypothesis: str) -> dict[str, int | float]:
    """Score outputs as written, preserving capitalization and punctuation."""
    return _score_prepared(
        normalize_nfc_whitespace(reference),
        normalize_nfc_whitespace(hypothesis),
    )


def score_text_normalized(
    reference: str, hypothesis: str
) -> dict[str, int | float]:
    """Score after case/punctuation normalization; keep accents and spelling."""
    return _score_prepared(
        normalize_for_scoring(reference),
        normalize_for_scoring(hypothesis),
    )


def aggregate_scores(scores: Sequence[dict[str, int | float]]) -> dict[str, int | float]:
    """Compute corpus-level (micro-averaged) WER/CER from per-clip scores."""
    if not scores:
        raise ValueError("At least one scored clip is required.")

    word_substitutions = sum(int(score["word_substitutions"]) for score in scores)
    word_deletions = sum(int(score["word_deletions"]) for score in scores)
    word_insertions = sum(int(score["word_insertions"]) for score in scores)
    char_substitutions = sum(int(score["char_substitutions"]) for score in scores)
    char_deletions = sum(int(score["char_deletions"]) for score in scores)
    char_insertions = sum(int(score["char_insertions"]) for score in scores)
    reference_words = sum(int(score["reference_words"]) for score in scores)
    reference_characters = sum(int(score["reference_characters"]) for score in scores)
    return {
        "clips": len(scores),
        "reference_words": reference_words,
        "reference_characters": reference_characters,
        "word_substitutions": word_substitutions,
        "word_deletions": word_deletions,
        "word_insertions": word_insertions,
        "char_substitutions": char_substitutions,
        "char_deletions": char_deletions,
        "char_insertions": char_insertions,
        "wer": (word_substitutions + word_deletions + word_insertions)
        / reference_words,
        "cer": (char_substitutions + char_deletions + char_insertions)
        / reference_characters,
    }

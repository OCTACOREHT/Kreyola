"""Evaluate a local ASR provider on a speaker-disjoint, reviewed manifest."""

from __future__ import annotations

import argparse
import csv
import importlib
import json
import sys
import time
from dataclasses import dataclass
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

BACKEND_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_DIR))

from services.asr.evaluation import (  # noqa: E402
    aggregate_scores,
    normalize_for_scoring,
    score_text,
)

REQUIRED_FIELDS = {
    "clip_id",
    "audio_path",
    "reference_text",
    "speaker_id",
    "split",
    "source_id",
    "license_id",
    "rights_status",
    "validation_status",
    "audio_quality",
}
ALLOWED_SPLITS = {"train", "dev", "test"}
ALLOWED_RIGHTS = {"consent_documented", "license_verified"}
ALLOWED_VALIDATION = {"human_verified", "community_validated"}
ALLOWED_AUDIO_QUALITY = {"clean", "noisy", "clipped", "unknown"}


@dataclass(frozen=True)
class EvaluationClip:
    clip_id: str
    audio_path: Path
    reference_text: str
    speaker_id: str
    split: str
    source_id: str
    license_id: str
    rights_status: str
    validation_status: str
    audio_quality: str


def load_manifest(path: Path) -> list[EvaluationClip]:
    """Load and fail-closed validate the manifest and speaker-level splits."""
    with path.open("r", encoding="utf-8-sig", newline="") as manifest_file:
        reader = csv.DictReader(manifest_file)
        missing = REQUIRED_FIELDS - set(reader.fieldnames or ())
        if missing:
            raise ValueError(f"Manifest missing columns: {', '.join(sorted(missing))}")

        clips: list[EvaluationClip] = []
        clip_ids: set[str] = set()
        audio_paths: set[Path] = set()
        speaker_splits: dict[str, set[str]] = {}
        errors: list[str] = []
        for row_number, row in enumerate(reader, start=2):
            label = row.get("clip_id", "").strip() or f"line {row_number}"
            values = {key: (row.get(key) or "").strip() for key in REQUIRED_FIELDS}
            if any(not values[key] for key in REQUIRED_FIELDS):
                errors.append(f"{label}: a required field is blank")
                continue
            if values["clip_id"] in clip_ids:
                errors.append(f"{label}: duplicate clip_id")
            clip_ids.add(values["clip_id"])
            if values["split"] not in ALLOWED_SPLITS:
                errors.append(f"{label}: split must be train, dev, or test")
            if values["rights_status"] not in ALLOWED_RIGHTS:
                errors.append(
                    f"{label}: rights_status must be consent_documented or license_verified"
                )
            if values["validation_status"] not in ALLOWED_VALIDATION:
                errors.append(
                    f"{label}: validation_status must be one of "
                    f"{', '.join(sorted(ALLOWED_VALIDATION))}"
                )
            if values["audio_quality"] not in ALLOWED_AUDIO_QUALITY:
                errors.append(
                    f"{label}: audio_quality must be one of "
                    f"{', '.join(sorted(ALLOWED_AUDIO_QUALITY))}"
                )

            speaker_splits.setdefault(values["speaker_id"], set()).add(
                values["split"]
            )
            audio_path = Path(values["audio_path"]).expanduser()
            if not audio_path.is_absolute():
                audio_path = (path.parent / audio_path).resolve()
            if audio_path in audio_paths:
                errors.append(f"{label}: audio_path is duplicated")
            audio_paths.add(audio_path)
            if not audio_path.is_file():
                errors.append(f"{label}: audio file not found: {audio_path}")
            clips.append(
                EvaluationClip(
                    clip_id=values["clip_id"],
                    audio_path=audio_path,
                    reference_text=values["reference_text"],
                    speaker_id=values["speaker_id"],
                    split=values["split"],
                    source_id=values["source_id"],
                    license_id=values["license_id"],
                    rights_status=values["rights_status"],
                    validation_status=values["validation_status"],
                    audio_quality=values["audio_quality"],
                )
            )

        for speaker_id, splits in speaker_splits.items():
            if len(splits) > 1:
                errors.append(
                    f"{speaker_id}: speaker appears across splits ({', '.join(sorted(splits))})"
                )
        if errors:
            raise ValueError("Invalid ASR manifest:\n- " + "\n- ".join(errors))
        return clips


def _load_callable(spec: str):
    module_name, separator, attribute_name = spec.partition(":")
    if not separator or not module_name or not attribute_name:
        raise ValueError("Expected a Python callable as module.path:function_name")
    module = importlib.import_module(module_name)
    candidate = getattr(module, attribute_name)
    if not callable(candidate):
        raise ValueError(f"Configured object is not callable: {spec}")
    return candidate


def load_provider(spec: str):
    if spec == "current":
        from services.asr.provider import get_asr_provider

        return get_asr_provider()
    return _load_callable(spec)()


def load_normalizer(spec: str | None):
    return normalize_for_scoring if spec is None else _load_callable(spec)


def _transcription_text(result: Any) -> str:
    if isinstance(result, str):
        return result
    if isinstance(result, dict) and isinstance(result.get("text"), str):
        return result["text"]
    text = getattr(result, "text", None)
    if isinstance(text, str):
        return text
    raise TypeError("Provider must return text or an object with a text field")


def evaluate_provider(
    provider_name: str,
    provider: Any,
    clips: list[EvaluationClip],
    normalizer,
) -> dict[str, Any]:
    raw_scores: list[dict[str, int | float]] = []
    normalized_scores: list[dict[str, int | float]] = []
    clip_results: list[dict[str, Any]] = []

    for clip in clips:
        started = time.perf_counter()
        error: str | None = None
        try:
            raw_text = _transcription_text(provider.transcribe(clip.audio_path))
        except Exception as exception:  # Record model failures as deletions.
            raw_text = ""
            error = f"{type(exception).__name__}: {exception}"
        elapsed_seconds = time.perf_counter() - started
        normalized_text = normalizer(raw_text)
        raw_score = score_text(clip.reference_text, raw_text)
        normalized_score = score_text(clip.reference_text, normalized_text)
        raw_scores.append(raw_score)
        normalized_scores.append(normalized_score)
        clip_results.append(
            {
                "clip_id": clip.clip_id,
                "speaker_id": clip.speaker_id,
                "audio_quality": clip.audio_quality,
                "source_id": clip.source_id,
                "license_id": clip.license_id,
                "validation_status": clip.validation_status,
                "audio_path": str(clip.audio_path),
                "reference_text": clip.reference_text,
                "raw_transcription": raw_text,
                "normalized_transcription": normalized_text,
                "raw_score": raw_score,
                "normalized_score": normalized_score,
                "elapsed_seconds": round(elapsed_seconds, 4),
                "error": error,
            }
        )

    def grouped_metrics(key: str, score_key: str) -> dict[str, Any]:
        groups: dict[str, list[dict[str, int | float]]] = {}
        for clip_result in clip_results:
            groups.setdefault(clip_result[key], []).append(clip_result[score_key])
        return {
            label: aggregate_scores(group_scores)
            for label, group_scores in groups.items()
        }

    return {
        "provider": provider_name,
        "clip_count": len(clips),
        "failed_clip_count": sum(item["error"] is not None for item in clip_results),
        "raw_metrics": aggregate_scores(raw_scores),
        "normalized_metrics": aggregate_scores(normalized_scores),
        "raw_metrics_by_speaker": grouped_metrics("speaker_id", "raw_score"),
        "normalized_metrics_by_speaker": grouped_metrics(
            "speaker_id", "normalized_score"
        ),
        "raw_metrics_by_audio_quality": grouped_metrics(
            "audio_quality", "raw_score"
        ),
        "normalized_metrics_by_audio_quality": grouped_metrics(
            "audio_quality", "normalized_score"
        ),
        "clips": clip_results,
    }


def _parse_provider(value: str) -> tuple[str, str]:
    name, separator, spec = value.partition("=")
    if separator:
        return name.strip(), spec.strip()
    return value, value


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", required=True, type=Path)
    parser.add_argument("--split", default="test", choices=sorted(ALLOWED_SPLITS))
    parser.add_argument(
        "--provider",
        action="append",
        help="Provider as 'name=current' or 'name=module.path:factory'; repeat to compare.",
    )
    parser.add_argument(
        "--normalizer",
        help="Optional text normalizer as module.path:function_name. Default only ignores case/punctuation.",
    )
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()

    try:
        all_clips = load_manifest(args.manifest.resolve())
        clips = [clip for clip in all_clips if clip.split == args.split]
        if not clips:
            raise ValueError(f"No clips are assigned to the '{args.split}' split.")
        normalizer = load_normalizer(args.normalizer)
        provider_specs = args.provider or ["current"]
        results = []
        for value in provider_specs:
            name, spec = _parse_provider(value)
            if not name or not spec:
                raise ValueError(f"Invalid provider specification: {value}")
            provider = load_provider(spec)
            results.append(evaluate_provider(name, provider, clips, normalizer))

        output = {
            "schema_version": "1.0",
            "created_at_utc": datetime.now(UTC).isoformat(),
            "manifest": str(args.manifest.resolve()),
            "split": args.split,
            "speaker_disjoint_split_validation": "passed",
            "score_normalization": (
                args.normalizer or "casefold + punctuation/spacing; accents retained"
            ),
            "results": results,
        }
        output_path = args.output.resolve()
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(
            json.dumps(output, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
    except (OSError, ValueError, ImportError, AttributeError) as error:
        print(f"ASR evaluation failed: {error}", file=sys.stderr)
        return 1

    for result in results:
        raw = result["raw_metrics"]
        normalized = result["normalized_metrics"]
        print(
            f"{result['provider']}: {result['clip_count']} clips; "
            f"WER raw={raw['wer']:.3f}, normalized={normalized['wer']:.3f}; "
            f"CER raw={raw['cer']:.3f}, normalized={normalized['cer']:.3f}; "
            f"failures={result['failed_clip_count']}"
        )
    print(f"Detailed results saved locally to: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

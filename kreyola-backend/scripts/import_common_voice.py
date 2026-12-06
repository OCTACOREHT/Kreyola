"""Import Common Voice Haitian test clips into KREYOLA's local ASR manifest."""

from __future__ import annotations

import argparse
import csv
import hashlib
import shutil
import sys
import tempfile
import wave
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_DIR))

DATASET_ID = "common_voice_27.0_ht"
LICENSE_ID = "CC0-1.0"
MANIFEST_FIELDS = [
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
]


def read_split_tsv(source_dir: Path, split: str) -> list[dict[str, str]]:
    tsv_path = source_dir / f"{split}.tsv"
    if not tsv_path.is_file():
        raise FileNotFoundError(
            f"Missing {tsv_path}. Extract the Common Voice 27.0 Haitian archive "
            "and point --source-dir at the folder containing test.tsv and clips/."
        )
    with tsv_path.open("r", encoding="utf-8-sig", newline="") as source_file:
        reader = csv.DictReader(source_file, delimiter="\t")
        required = {"client_id", "path", "sentence"}
        missing = required - set(reader.fieldnames or ())
        if missing:
            raise ValueError(f"{tsv_path.name} is missing columns: {', '.join(sorted(missing))}")
        rows = list(reader)
    if not rows:
        raise ValueError(f"{tsv_path} has no records")
    return rows


def speaker_alias(client_id: str) -> str:
    """Keep split consistency without copying Mozilla's source speaker ID."""
    digest = hashlib.sha256(client_id.encode("utf-8")).hexdigest()[:16]
    return f"cv_{digest}"


def source_audio_path(source_dir: Path, row_path: str) -> Path:
    relative = Path(row_path)
    if relative.is_absolute() or ".." in relative.parts:
        raise ValueError(f"Unsafe clip path in Common Voice TSV: {row_path}")
    candidate = source_dir / relative
    if not candidate.is_file() and len(relative.parts) == 1:
        candidate = source_dir / "clips" / relative
    if not candidate.is_file():
        raise FileNotFoundError(f"Audio clip not found for TSV path: {row_path}")
    return candidate


def convert_to_wav(source: Path, destination: Path) -> None:
    """Decode MP3 and write mono 16 kHz PCM WAV using the installed PyAV."""
    try:
        import av
    except ImportError as error:
        raise RuntimeError(
            "PyAV is required to convert Common Voice MP3 clips. Install the "
            "backend requirements first."
        ) from error

    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary_path = destination.with_suffix(".wav.part")
    try:
        with av.open(str(source)) as container:
            audio_streams = [stream for stream in container.streams if stream.type == "audio"]
            if not audio_streams:
                raise ValueError(f"No audio stream in {source}")
            resampler = av.AudioResampler(format="s16", layout="mono", rate=16000)
            with wave.open(str(temporary_path), "wb") as wav_file:
                wav_file.setnchannels(1)
                wav_file.setsampwidth(2)
                wav_file.setframerate(16000)
                for frame in container.decode(audio_streams[0]):
                    for output_frame in resampler.resample(frame):
                        wav_file.writeframes(output_frame.to_ndarray().reshape(-1).tobytes())
                for output_frame in resampler.resample(None):
                    wav_file.writeframes(output_frame.to_ndarray().reshape(-1).tobytes())
        temporary_path.replace(destination)
    except Exception:
        temporary_path.unlink(missing_ok=True)
        raise


def import_split(
    source_dir: Path,
    split: str,
    manifest_path: Path,
    limit: int = 0,
    overwrite: bool = False,
) -> int:
    rows = read_split_tsv(source_dir, split)
    if limit > 0:
        rows = rows[:limit]

    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    if manifest_path.exists() and not overwrite:
        raise FileExistsError(
            f"Refusing to overwrite {manifest_path}; pass --overwrite to replace it."
        )

    audio_dir = manifest_path.parent / "recordings" / f"{DATASET_ID}_{split}"
    if audio_dir.exists() and not overwrite:
        raise FileExistsError(
            f"Refusing to overwrite imported audio in {audio_dir}; pass --overwrite "
            "to replace this import."
        )
    recordings_root = audio_dir.parent
    recordings_root.mkdir(parents=True, exist_ok=True)
    converted: list[dict[str, str]] = []
    temporary_manifest = manifest_path.with_suffix(manifest_path.suffix + ".part")
    backup_dir: Path | None = None
    audio_committed = False
    with tempfile.TemporaryDirectory(
        prefix=f".{DATASET_ID}_{split}_staging_", dir=recordings_root
    ) as staging_name:
        staging_dir = Path(staging_name)
        try:
            for index, row in enumerate(rows, start=1):
                client_id = row["client_id"].strip()
                reference = row["sentence"].strip()
                if not client_id or not reference:
                    raise ValueError(f"Blank speaker ID or reference on TSV row {index + 1}")
                source_audio = source_audio_path(source_dir, row["path"].strip())
                clip_id = f"cv27_ht_{split}_{index:05d}"
                staged_audio = staging_dir / f"{clip_id}.wav"
                final_audio = audio_dir / f"{clip_id}.wav"
                convert_to_wav(source_audio, staged_audio)
                converted.append(
                    {
                        "clip_id": clip_id,
                        "audio_path": final_audio.relative_to(manifest_path.parent).as_posix(),
                        "reference_text": reference,
                        "speaker_id": speaker_alias(client_id),
                        "split": split,
                        "source_id": f"{DATASET_ID}_{split}",
                        "license_id": LICENSE_ID,
                        "rights_status": "license_verified",
                        "validation_status": "community_validated",
                        "audio_quality": "unknown",
                    }
                )

            with temporary_manifest.open("w", encoding="utf-8", newline="") as output_file:
                writer = csv.DictWriter(output_file, fieldnames=MANIFEST_FIELDS)
                writer.writeheader()
                writer.writerows(converted)

            if audio_dir.exists():
                backup_dir = recordings_root / f".{audio_dir.name}_backup"
                if backup_dir.exists():
                    raise FileExistsError(
                        f"Import backup already exists: {backup_dir}; inspect it before retrying."
                    )
                audio_dir.replace(backup_dir)
            staging_dir.replace(audio_dir)
            audio_committed = True
            temporary_manifest.replace(manifest_path)
        except Exception:
            temporary_manifest.unlink(missing_ok=True)
            if audio_committed and audio_dir.exists():
                shutil.rmtree(audio_dir)
            if backup_dir is not None and backup_dir.exists():
                backup_dir.replace(audio_dir)
            raise

    if backup_dir is not None and backup_dir.exists():
        shutil.rmtree(backup_dir)
    return len(converted)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source-dir", required=True, type=Path)
    parser.add_argument("--split", default="test", choices=("train", "dev", "test"))
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument(
        "--limit", type=int, default=0,
        help="Import only the first N rows (0 imports the complete split).",
    )
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()
    try:
        count = import_split(
            args.source_dir.resolve(),
            args.split,
            args.output.resolve(),
            args.limit,
            args.overwrite,
        )
    except Exception as error:
        parser.exit(2, f"Import failed: {error}\n")
    print(f"Imported {count} Common Voice clips into {args.output}")
    print("References are community-validated, not individually re-transcribed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

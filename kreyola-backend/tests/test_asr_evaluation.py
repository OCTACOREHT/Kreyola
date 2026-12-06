import csv
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from services.asr.evaluation import (
    aggregate_scores,
    normalize_for_scoring,
    score_text,
)
from services.asr.oswald import OswaldQwenASR
from scripts.evaluate_asr import evaluate_provider, load_manifest
from scripts.import_common_voice import import_split, read_split_tsv, speaker_alias


FIELDS = [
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


class ASREvaluationTests(unittest.TestCase):
    def test_common_voice_reader_and_speaker_alias(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            (root / "test.tsv").write_text(
                "client_id\tpath\tsentence\nabc123\tclips/a.mp3\tBonjou\n",
                encoding="utf-8",
            )
            rows = read_split_tsv(root, "test")
            self.assertEqual(rows[0]["sentence"], "Bonjou")
            self.assertEqual(speaker_alias("abc123"), speaker_alias("abc123"))
            self.assertNotIn("abc123", speaker_alias("abc123"))

    def test_common_voice_import_preserves_reference_and_marks_vote_validation(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            source = root / "source"
            (source / "clips").mkdir(parents=True)
            (source / "clips" / "a.mp3").write_bytes(b"fake-mp3")
            (source / "test.tsv").write_text(
                "client_id\tpath\tsentence\nabc123\tclips/a.mp3\tBonjou, kòman ou ye?\n",
                encoding="utf-8",
            )
            manifest = root / "asr_eval" / "manifest.csv"

            def fake_convert(_source, destination):
                destination.parent.mkdir(parents=True, exist_ok=True)
                destination.write_bytes(b"wav")

            with patch("scripts.import_common_voice.convert_to_wav", fake_convert):
                count = import_split(source, "test", manifest)
            self.assertEqual(count, 1)
            clips = load_manifest(manifest)
            self.assertEqual(clips[0].reference_text, "Bonjou, kòman ou ye?")
            self.assertEqual(clips[0].license_id, "CC0-1.0")
            self.assertEqual(clips[0].validation_status, "community_validated")

    def test_oswald_generation_length_is_bounded_by_audio_duration(self):
        self.assertEqual(OswaldQwenASR.max_new_tokens(0.2), 24)
        self.assertEqual(OswaldQwenASR.max_new_tokens(5), 42)
        self.assertEqual(OswaldQwenASR.max_new_tokens(100), 256)

    def test_oswald_beam_count_is_configurable_and_bounded(self):
        self.assertEqual(OswaldQwenASR().num_beams, 4)
        self.assertEqual(OswaldQwenASR(num_beams=1).num_beams, 1)
        with self.assertRaises(ValueError):
            OswaldQwenASR(num_beams=0)

    def test_scoring_normalization_keeps_creole_diacritics_and_joiners(self):
        self.assertEqual(
            normalize_for_scoring("BONJOU, KÒMAN ou ye? L'ap vini-".rstrip("-")),
            "bonjou kòman ou ye l'ap vini",
        )

    def test_raw_score_counts_case_and_punctuation(self):
        result = score_text("Bonjou, kòman ou ye?", "bonjou kòman ou ye")
        self.assertGreater(result["wer"], 0)
        self.assertGreater(result["cer"], 0)

    def test_micro_averaging_uses_total_reference_tokens(self):
        first = score_text("Bonjou kreyola", "Bonjou kreyola")
        second = score_text("Bonjou", "Bonswa")
        result = aggregate_scores([first, second])
        self.assertEqual(result["clips"], 2)
        self.assertEqual(result["reference_words"], 3)
        self.assertAlmostEqual(result["wer"], 1 / 3)

    def test_manifest_requires_human_verified_rights_and_existing_audio(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            audio = root / "clip.wav"
            audio.write_bytes(b"fixture")
            manifest = root / "manifest.csv"
            with manifest.open("w", encoding="utf-8", newline="") as output:
                writer = csv.DictWriter(output, fieldnames=FIELDS)
                writer.writeheader()
                writer.writerow(
                    {
                        "clip_id": "clip_001",
                        "audio_path": "clip.wav",
                        "reference_text": "Bonjou, kòman ou ye?",
                        "speaker_id": "spk_001",
                        "split": "test",
                        "source_id": "pilot_round_1",
                        "license_id": "consent_001",
                        "rights_status": "consent_documented",
                        "validation_status": "human_verified",
                        "audio_quality": "clean",
                    }
                )
            clips = load_manifest(manifest)
            self.assertEqual(len(clips), 1)
            self.assertEqual(clips[0].audio_path, audio)

    def test_manifest_accepts_common_voice_community_validated_reference(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            audio = root / "clip.wav"
            audio.write_bytes(b"fixture")
            manifest = root / "manifest.csv"
            with manifest.open("w", encoding="utf-8", newline="") as output:
                writer = csv.DictWriter(output, fieldnames=FIELDS)
                writer.writeheader()
                writer.writerow(
                    {
                        "clip_id": "cv27_ht_test_00001",
                        "audio_path": "clip.wav",
                        "reference_text": "Bonjou",
                        "speaker_id": "cv_0123456789abcdef",
                        "split": "test",
                        "source_id": "common_voice_27.0_ht_test",
                        "license_id": "CC0-1.0",
                        "rights_status": "license_verified",
                        "validation_status": "community_validated",
                        "audio_quality": "unknown",
                    }
                )
            clips = load_manifest(manifest)
            self.assertEqual(clips[0].validation_status, "community_validated")

    def test_manifest_rejects_speaker_leakage(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            for filename in ("a.wav", "b.wav"):
                (root / filename).write_bytes(b"fixture")
            manifest = root / "manifest.csv"
            common = {
                "reference_text": "Bonjou",
                "speaker_id": "same_speaker",
                "source_id": "pilot_round_1",
                "license_id": "consent_001",
                "rights_status": "consent_documented",
                "validation_status": "human_verified",
                "audio_quality": "clean",
            }
            rows = [
                dict(common, clip_id="a", audio_path="a.wav", split="dev"),
                dict(common, clip_id="b", audio_path="b.wav", split="test"),
            ]
            with manifest.open("w", encoding="utf-8", newline="") as output:
                writer = csv.DictWriter(output, fieldnames=FIELDS)
                writer.writeheader()
                writer.writerows(rows)
            with self.assertRaisesRegex(ValueError, "speaker appears across splits"):
                load_manifest(manifest)

    def test_provider_failure_counts_as_deletion_not_excluded(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            audio = Path(temporary_directory) / "clip.wav"
            audio.write_bytes(b"fixture")
            from scripts.evaluate_asr import EvaluationClip

            clip = EvaluationClip(
                clip_id="clip_001",
                audio_path=audio,
                reference_text="Bonjou kreyola",
                speaker_id="spk_001",
                split="test",
                source_id="pilot_round_1",
                license_id="consent_001",
                rights_status="consent_documented",
                validation_status="human_verified",
                audio_quality="clean",
            )

            class FailedProvider:
                def transcribe(self, _path):
                    raise RuntimeError("model unavailable")

            result = evaluate_provider(
                "failed-model", FailedProvider(), [clip], normalize_for_scoring
            )
            self.assertEqual(result["failed_clip_count"], 1)
            self.assertEqual(result["raw_metrics"]["word_deletions"], 2)
            self.assertEqual(result["raw_metrics"]["clips"], 1)
            self.assertIn("spk_001", result["raw_metrics_by_speaker"])
            self.assertIn("clean", result["raw_metrics_by_audio_quality"])
            self.assertEqual(
                result["clips"][0]["error"], "RuntimeError: model unavailable"
            )


if __name__ == "__main__":
    unittest.main()

import 'dart:typed_data';

Future<void> deleteRecordingArtifact(String path) async {}

Future<Uint8List> readRecordingArtifact(String path) async =>
    throw UnsupportedError(
      'Audio transcription is unavailable on this platform.',
    );

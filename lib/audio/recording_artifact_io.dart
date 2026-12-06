import 'dart:io';
import 'dart:typed_data';

Future<void> deleteRecordingArtifact(String path) async {
  final file = File(path);
  if (await file.exists()) await file.delete();
}

Future<Uint8List> readRecordingArtifact(String path) =>
    File(path).readAsBytes();

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/foundation.dart';
import 'package:path_provider/path_provider.dart';
import 'package:record/record.dart';

import 'recording_artifact_stub.dart'
    if (dart.library.io) 'recording_artifact_io.dart'
    if (dart.library.html) 'recording_artifact_web.dart'
    as artifact;

/// Records and replays a local practice take. It does not transcribe speech.
abstract interface class VoicePracticeRecorder {
  Future<void> start();
  Future<String> stop();
  Future<Uint8List> readBytes(String recordingPath);
  Future<void> play(String recordingPath);
  Future<void> delete(String recordingPath);
  Future<void> dispose();
}

class VoiceRecordingService implements VoicePracticeRecorder {
  VoiceRecordingService({AudioRecorder? recorder, AudioPlayer? player})
    : _recorder = recorder ?? AudioRecorder(),
      _player = player ?? AudioPlayer();

  final AudioRecorder _recorder;
  final AudioPlayer _player;

  @override
  Future<void> start() async {
    if (!kIsWeb &&
        defaultTargetPlatform != TargetPlatform.windows &&
        !await _recorder.hasPermission()) {
      throw const VoiceRecordingException(
        'Pèmèt aksè mikwo a nan paramèt aparèy la pou anrejistre vwa ou.',
      );
    }

    var path = 'kreyola_take.wav';
    if (!kIsWeb) {
      final directory = await getTemporaryDirectory();
      path =
          '${directory.path}/kreyola_take_${DateTime.now().millisecondsSinceEpoch}.wav';
    }

    await _recorder.start(
      const RecordConfig(
        encoder: AudioEncoder.wav,
        sampleRate: 24000,
        numChannels: 1,
        echoCancel: true,
        noiseSuppress: true,
      ),
      path: path,
    );
  }

  /// Returns a file path on native targets and a browser Blob URL on web.
  @override
  Future<String> stop() async {
    final path = await _recorder.stop();
    if (path == null || path.isEmpty) {
      throw const VoiceRecordingException(
        'Pa gen anrejistreman ki te kreye. Eseye ankò.',
      );
    }
    return path;
  }

  @override
  Future<void> play(String recordingPath) async {
    await _player.stop();
    await _player.play(
      kIsWeb ? UrlSource(recordingPath) : DeviceFileSource(recordingPath),
    );
  }

  @override
  Future<Uint8List> readBytes(String recordingPath) =>
      artifact.readRecordingArtifact(recordingPath);

  Future<void> stopPlayback() => _player.stop();

  @override
  Future<void> delete(String recordingPath) async {
    await _player.stop();
    await artifact.deleteRecordingArtifact(recordingPath);
  }

  @override
  Future<void> dispose() async {
    await _player.dispose();
    await _recorder.dispose();
  }
}

class VoiceRecordingException implements Exception {
  const VoiceRecordingException(this.message);

  final String message;

  @override
  String toString() => message;
}

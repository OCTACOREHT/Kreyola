import 'package:audioplayers/audioplayers.dart';

/// Shared playback controls for lesson, dictionary, dialogue and practice audio.
class AudioPlaybackService {
  AudioPlaybackService({AudioPlayer? player})
    : _player = player ?? AudioPlayer();

  final AudioPlayer _player;

  Stream<PlayerState> get onPlayerStateChanged => _player.onPlayerStateChanged;
  Stream<Duration> get onPositionChanged => _player.onPositionChanged;
  Stream<Duration?> get onDurationChanged => _player.onDurationChanged;
  Stream<void> get onPlayerComplete => _player.onPlayerComplete;

  Future<void> playAsset(String assetPath) => _play(
    AssetSource(
      assetPath.startsWith('assets/') ? assetPath.substring(7) : assetPath,
    ),
  );

  Future<void> playFile(String filePath) => _play(DeviceFileSource(filePath));

  Future<void> playUrl(String url) => _play(UrlSource(url));

  Future<void> _play(Source source) async {
    try {
      await _player.play(source);
    } catch (error) {
      throw AudioPlaybackException('Pa t kapab jwe fichye odyo sa a.', error);
    }
  }

  Future<void> pause() => _player.pause();
  Future<void> resume() => _player.resume();
  Future<void> stop() => _player.stop();
  Future<void> seek(Duration position) => _player.seek(position);

  Future<void> setVolume(double volume) {
    validateVolume(volume);
    return _player.setVolume(volume);
  }

  Future<void> setSpeed(double speed) {
    validateSpeed(speed);
    return _player.setPlaybackRate(speed);
  }

  static void validateVolume(double volume) {
    if (volume < 0 || volume > 1) {
      throw ArgumentError.value(volume, 'volume', 'Must be between 0 and 1');
    }
  }

  static void validateSpeed(double speed) {
    if (speed < 0.5 || speed > 2) {
      throw ArgumentError.value(speed, 'speed', 'Must be between 0.5 and 2');
    }
  }

  Future<void> setRepeat(bool repeat) =>
      _player.setReleaseMode(repeat ? ReleaseMode.loop : ReleaseMode.release);

  Future<void> dispose() => _player.dispose();
}

class AudioPlaybackException implements Exception {
  const AudioPlaybackException(this.message, this.cause);

  final String message;
  final Object cause;

  @override
  String toString() => message;
}

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/services.dart';

/// Lightweight UI sound effects manager for tactile feedback across the app.
class KreyolaSound {
  static bool enabled = true;
  static AudioPlayer? _player;
  static final Map<String, Uint8List> _cache = {};
  static int _playRequest = 0;

  static Future<void> tap() => _play('assets/audio/tap.wav', volume: 0.65);

  static Future<void> correct() =>
      _play('assets/audio/correct.wav', volume: 0.85);

  static Future<void> wrong() => _play('assets/audio/wrong.wav', volume: 0.75);

  static Future<void> complete() =>
      _play('assets/audio/complete.wav', volume: 0.90);

  static Future<void> stop() async {
    _playRequest++;
    try {
      await _player?.stop();
    } catch (_) {
      // Safe no-op if the player has not been initialized or is unavailable.
    }
  }

  static Future<void> _play(String assetPath, {double volume = 0.8}) async {
    if (!enabled) return;
    final request = ++_playRequest;
    try {
      var bytes = _cache[assetPath];
      if (bytes == null) {
        final data = await rootBundle.load(assetPath);
        bytes = data.buffer.asUint8List();
        _cache[assetPath] = bytes;
      }
      if (request != _playRequest) return;
      _player ??= AudioPlayer();
      await _player!.stop();
      if (request != _playRequest) return;
      await _player!.setVolume(volume);
      if (request != _playRequest) return;
      await _player!.play(BytesSource(bytes));
    } catch (_) {
      // Safe no-op in headless/widget-test environments or blocked autoplay.
    }
  }
}

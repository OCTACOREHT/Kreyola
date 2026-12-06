import 'dart:async';
import 'dart:typed_data';

/// Web playback is only selected when the app runs in a browser.
class OnboardingVoicePlayer {
  OnboardingVoicePlayer({required this.onPlayingChanged, this.onError});

  final void Function(bool) onPlayingChanged;
  final void Function()? onError;

  void setSource(Uint8List bytes) =>
      throw UnsupportedError('Web voice playback is unavailable.');

  Future<void> playFromGesture() => Future<void>.error(
    UnsupportedError('Web voice playback is unavailable.'),
  );

  Future<void> play() => playFromGesture();

  void stop() {}

  void dispose() {}
}

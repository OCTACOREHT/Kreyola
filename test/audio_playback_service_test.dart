import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/audio/audio_playback_service.dart';

void main() {
  test('volume and speed reject values outside supported controls', () {
    expect(
      () => AudioPlaybackService.validateVolume(-0.1),
      throwsArgumentError,
    );
    expect(() => AudioPlaybackService.validateVolume(1.1), throwsArgumentError);
    expect(() => AudioPlaybackService.validateSpeed(0.4), throwsArgumentError);
    expect(() => AudioPlaybackService.validateSpeed(2.1), throwsArgumentError);
    expect(() => AudioPlaybackService.validateVolume(0.5), returnsNormally);
    expect(() => AudioPlaybackService.validateSpeed(1.25), returnsNormally);
  });
}

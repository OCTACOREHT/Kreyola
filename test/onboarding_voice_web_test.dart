import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/audio/onboarding_voice_stub.dart'
    if (dart.library.html) 'package:kreyola_app/audio/onboarding_voice_web.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  group('browser onboarding voice', () {
    test('rejects playback before a prompt has been prepared', () async {
      final player = OnboardingVoicePlayer(onPlayingChanged: (_) {});
      addTearDown(player.dispose);

      await expectLater(player.playFromGesture(), throwsStateError);
      expect(() => player.setSource(Uint8List(0)), throwsFormatException);
    });

    test('reuses the player for prompts and reports when playback stops', () async {
      final states = <bool>[];
      final player = OnboardingVoicePlayer(onPlayingChanged: states.add);
      addTearDown(player.dispose);
      final asset = await rootBundle.load('assets/audio/welcome_ht.wav');
      final bytes = asset.buffer.asUint8List(
        asset.offsetInBytes,
        asset.lengthInBytes,
      );

      player.setSource(bytes);
      player.setSource(bytes);
      player.stop();

      expect(states, isNotEmpty);
      expect(states.last, isFalse);
      player.dispose();
      expect(() => player.setSource(bytes), throwsStateError);
      await expectLater(player.play(), throwsStateError);
    });
  }, skip: !kIsWeb);
}

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/onboarding.dart';
import 'package:kreyola_app/voice_orb.dart';

void main() {
  testWidgets(
    'onboarding keeps navigation without voice on/off controls',
    (tester) async {
      await tester.binding.setSurfaceSize(const Size(800, 1200));
      addTearDown(() => tester.binding.setSurfaceSize(null));

      await tester.pumpWidget(
        MaterialApp(
          builder: (context, child) => MediaQuery(
            data: MediaQuery.of(context).copyWith(disableAnimations: true),
            child: child!,
          ),
          home: WelcomeOnboarding(
            onComplete: (_, _, _, _) {},
            autoPlayWelcomeVoice: false,
          ),
        ),
      );
      await tester.pumpAndSettle();

      void expectNoVoiceControl() {
        expect(find.byType(VoiceOrb), findsOneWidget);
        expect(find.byIcon(Icons.volume_up_rounded), findsNothing);
        expect(find.byIcon(Icons.pause_circle_outline_rounded), findsNothing);
        expect(find.byTooltip('Poz vwa a'), findsNothing);
        expect(find.byTooltip('Repete kestyon an'), findsNothing);
        expect(find.byTooltip('Repete salitasyon an'), findsNothing);
      }

      expectNoVoiceControl();
      await tester.tap(find.text('Ann kòmanse'));
      await tester.pumpAndSettle();
      expectNoVoiceControl();
      expect(find.byTooltip('Retounen'), findsOneWidget);

      await tester.enterText(find.byType(TextField), '17');
      await tester.tap(find.text('Kontinye'));
      await tester.pumpAndSettle();
      expectNoVoiceControl();
      expect(find.byType(TextField), findsOneWidget);

      await tester.enterText(find.byType(TextField), 'Ana');
      await tester.tap(find.text('Kontinye'));
      await tester.pumpAndSettle();
      expectNoVoiceControl();
      expect(find.text('Objektif'), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
    variant: TargetPlatformVariant.only(TargetPlatform.windows),
  );
}

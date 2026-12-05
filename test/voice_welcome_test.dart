import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/onboarding.dart';
import 'package:kreyola_app/voice_orb.dart';

void main() {
  testWidgets('onboarding uses the orb while keeping inputs and choices', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: WelcomeOnboarding(
          onComplete: (_, _, _, _) {},
          welcomeTextLoader: () async => 'Bonjou! Byenvini nan KREYOLA.',
          autoPlayWelcomeVoice: false,
        ),
      ),
    );
    await tester.pumpAndSettle();

    await tester.tap(find.text('Ann kòmanse'));
    await tester.pumpAndSettle();
    expect(find.byType(VoiceOrb), findsOneWidget);
    expect(find.text('Ki laj ou genyen?'), findsNothing);
    await tester.enterText(find.byType(TextField), '17');
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();

    expect(find.byType(VoiceOrb), findsOneWidget);
    expect(find.text('Kòman ou rele?'), findsNothing);
    await tester.enterText(find.byType(TextField), 'Ana');
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();

    expect(find.byType(VoiceOrb), findsOneWidget);
    expect(find.text('Objektif'), findsOneWidget);
    expect(find.text('Nivo kreyòl'), findsOneWidget);
    expect(find.text('Ki objektif ou?'), findsNothing);
    expect(find.text('Ki nivo ou nan kreyòl?'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('missing age is announced and cannot advance', (tester) async {
    var completed = false;
    await tester.pumpWidget(
      MaterialApp(
        home: WelcomeOnboarding(
          onComplete: (_, _, _, _) => completed = true,
          autoPlayWelcomeVoice: false,
        ),
      ),
    );
    await tester.pumpAndSettle();

    await tester.tap(find.text('Ann kòmanse'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();

    expect(find.text('Tanpri ekri laj ou pou n kontinye.'), findsOneWidget);
    expect(find.text('Prenon ou'), findsNothing);
    expect(completed, isFalse);
  });

  testWidgets('missing name is announced and cannot advance', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: WelcomeOnboarding(
          onComplete: (_, _, _, _) {},
          autoPlayWelcomeVoice: false,
        ),
      ),
    );
    await tester.pumpAndSettle();

    await tester.tap(find.text('Ann kòmanse'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), '17');
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();

    expect(find.text('Tanpri ekri non ou anvan n kontinye.'), findsOneWidget);
    expect(find.text('Objektif'), findsNothing);
  });

  testWidgets('welcome shows the voice animation, Creole greeting and CTA', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(360, 800));
    addTearDown(() => tester.binding.setSurfaceSize(null));

    await tester.pumpWidget(
      MaterialApp(
        home: WelcomeOnboarding(
          onComplete: (_, _, _, _) {},
          welcomeTextLoader: () async =>
              'Bonjou! Byenvini nan KREYOLA. Ann aprann ansanm.',
          autoPlayWelcomeVoice: false,
        ),
      ),
    );
    await tester.pump(const Duration(milliseconds: 1900));

    expect(find.byType(VoiceOrb), findsOneWidget);
    expect(find.bySemanticsLabel('Asistan vwa KREYOLA'), findsOneWidget);
    expect(
      find.text('Bonjou! Byenvini nan KREYOLA. Ann aprann ansanm.'),
      findsNothing,
    );
    expect(find.text('Ann kòmanse'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:kreyola_app/main.dart';
import 'package:kreyola_app/onboarding.dart';
import 'package:kreyola_app/splash_screen.dart';
import 'package:shared_preferences/shared_preferences.dart';

Future<String> testWelcomeText() async => 'Bonjou! Byenvini nan KREYOLA.';

Future<void> completeOnboarding(WidgetTester tester) async {
  expect(find.text('Bonjou! Byenvini nan KREYOLA.'), findsOneWidget);
  await tester.ensureVisible(find.text('Ann kòmanse'));
  await tester.tap(find.text('Ann kòmanse'));
  await tester.pumpAndSettle();

  expect(find.text('Ki laj ou?'), findsOneWidget);
  await tester.enterText(find.byType(TextField).first, '25');
  tester.testTextInput.hide();
  await tester.ensureVisible(find.text('Kontinye'));
  await tester.tap(find.text('Kontinye'));
  await tester.pumpAndSettle();

  expect(find.text('Kòman ou rele?'), findsOneWidget);
  await tester.enterText(find.byType(TextField).first, 'Marie Pierre');
  tester.testTextInput.hide();
  await tester.ensureVisible(find.text('Kontinye'));
  await tester.tap(find.text('Kontinye'));
  await tester.pumpAndSettle();

  expect(find.text('Objektif ak nivo ou'), findsOneWidget);
  await tester.ensureVisible(find.text('Kòmanse aprann'));
  await tester.tap(find.text('Kòmanse aprann'));
  await tester.pumpAndSettle();
}

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  testWidgets('first launch completes and saves the welcome flow', (
    tester,
  ) async {
    await tester.pumpWidget(
      KreyolaApp(
        showSplash: false,
        welcomeTextLoader: testWelcomeText,
        autoPlayWelcomeVoice: false,
      ),
    );
    await tester.pumpAndSettle();

    await completeOnboarding(tester);

    expect(find.text('Bonjou, Marie Pierre!'), findsOneWidget);
    await tester.ensureVisible(find.text('Pratike yon konpetans'));
    expect(find.text('Pratike yon konpetans'), findsOneWidget);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getString('kreyola_language'), 'ht');
    expect(prefs.getInt('kreyola_age'), 25);
    expect(prefs.getString('kreyola_name'), 'Marie Pierre');
    expect(prefs.getString('kreyola_level'), 'Debitan');
    await tester.runAsync(() => GoogleFonts.pendingFonts());
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  });

  testWidgets('a returning learner goes directly to the home screen', (
    tester,
  ) async {
    SharedPreferences.setMockInitialValues({
      'kreyola_language': 'ht',
      'kreyola_age': 25,
      'kreyola_name': 'Marie Pierre',
      'kreyola_goal': 'Pou lekòl ak etid',
      'kreyola_level': 'Debitan',
    });
    await tester.pumpWidget(
      KreyolaApp(
        showSplash: false,
        welcomeTextLoader: testWelcomeText,
        autoPlayWelcomeVoice: false,
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('Bonjou, Marie Pierre!'), findsOneWidget);
    expect(find.text('Bonjou! Byenvini nan KREYOLA.'), findsNothing);
    await tester.tap(find.text('Pwogrè').last);
    await tester.pumpAndSettle();
    expect(find.text('Pwogrè mwen'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('age and name are validated before completing setup', (
    tester,
  ) async {
    var completed = false;
    await tester.pumpWidget(
      MaterialApp(
        home: WelcomeOnboarding(
          onComplete: (_, _, _, _) => completed = true,
          autoPlayWelcomeVoice: false,
        ),
      ),
    );
    await tester.tap(find.text('Ann kòmanse'));
    await tester.pumpAndSettle();

    await tester.enterText(find.byType(TextField).first, '2');
    tester.testTextInput.hide();
    await tester.ensureVisible(find.text('Kontinye'));
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();
    expect(find.text('Mete yon laj ant 3 ak 120 an.'), findsOneWidget);
    expect(completed, isFalse);

    await tester.enterText(find.byType(TextField).first, '25');
    tester.testTextInput.hide();
    await tester.ensureVisible(find.text('Kontinye'));
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();

    await tester.ensureVisible(find.text('Kontinye'));
    await tester.tap(find.text('Kontinye'));
    await tester.pumpAndSettle();
    expect(find.text('Ekri prenon ou pou kontinye.'), findsOneWidget);
    expect(completed, isFalse);
  });

  testWidgets('welcome flow and home fit a narrow phone', (tester) async {
    await tester.binding.setSurfaceSize(const Size(320, 640));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(
      KreyolaApp(
        showSplash: false,
        welcomeTextLoader: testWelcomeText,
        autoPlayWelcomeVoice: false,
      ),
    );
    await tester.pumpAndSettle();

    await completeOnboarding(tester);

    expect(find.text('Bonjou, Marie Pierre!'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('splash screen avoids pixel overflow in tiny and narrow views', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(2, 2));
    addTearDown(() => tester.binding.setSurfaceSize(null));

    await tester.pumpWidget(MaterialApp(home: SplashScreen(onFinished: () {})));
    await tester.pump(const Duration(milliseconds: 50));
    expect(tester.takeException(), isNull);

    await tester.binding.setSurfaceSize(const Size(320, 640));
    await tester.pump();
    expect(tester.takeException(), isNull);
  });
}

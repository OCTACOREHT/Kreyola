import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/main.dart';
import 'package:kreyola_app/onboarding.dart';
import 'package:shared_preferences/shared_preferences.dart';

Future<void> completeOnboarding(WidgetTester tester) async {
  expect(find.text('Byenvini nan Kreyola!'), findsOneWidget);
  await tester.tap(find.text('Ann kòmanse'));
  await tester.pumpAndSettle();

  expect(find.text('Ki lang ou vle aprann?'), findsOneWidget);
  expect(find.text('Kreyòl ayisyen'), findsOneWidget);
  await tester.tap(find.text('Kreyòl ayisyen'));
  await tester.pumpAndSettle();
  await tester.ensureVisible(find.text('Kontinye'));
  await tester.tap(find.text('Kontinye'));
  await tester.pumpAndSettle();

  expect(find.text('Ki laj ou?'), findsOneWidget);
  await tester.enterText(find.byType(TextField).first, '25');
  tester.testTextInput.hide();
  await tester.ensureVisible(find.text('Kontinye'));
  await tester.tap(find.text('Kontinye'));
  await tester.pumpAndSettle();

  expect(find.text('Kijan ou rele?'), findsOneWidget);
  await tester.enterText(find.byType(TextField).first, 'Marie Pierre');
  tester.testTextInput.hide();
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
    await tester.pumpWidget(const KreyolaApp());
    await tester.pumpAndSettle();

    await completeOnboarding(tester);

    expect(find.text('Ready to train?'), findsOneWidget);
    expect(find.text('Train a skill'), findsOneWidget);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getString('kreyola_language'), 'ht');
    expect(prefs.getInt('kreyola_age'), 25);
    expect(prefs.getString('kreyola_name'), 'Marie Pierre');
    expect(tester.takeException(), isNull);
  });

  testWidgets('a returning learner goes directly to the home screen', (
    tester,
  ) async {
    SharedPreferences.setMockInitialValues({
      'kreyola_language': 'ht',
      'kreyola_age': 25,
      'kreyola_name': 'Marie Pierre',
    });
    await tester.pumpWidget(const KreyolaApp());
    await tester.pumpAndSettle();

    expect(find.text('Ready to train?'), findsOneWidget);
    expect(find.text('Byenvini nan Kreyola!'), findsNothing);
    await tester.tap(find.text('Progress').last);
    await tester.pumpAndSettle();
    expect(find.text('Unlock your progress in 3 steps'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('age and name are validated before completing setup', (
    tester,
  ) async {
    var completed = false;
    await tester.pumpWidget(
      MaterialApp(
        home: WelcomeOnboarding(onComplete: (_, _) => completed = true),
      ),
    );
    await tester.tap(find.text('Ann kòmanse'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Kreyòl ayisyen'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Kontinye'));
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
    await tester.ensureVisible(find.text('Kòmanse aprann'));
    await tester.tap(find.text('Kòmanse aprann'));
    await tester.pumpAndSettle();
    expect(find.text('Ekri non ou pou kontinye.'), findsOneWidget);
    expect(completed, isFalse);
  });

  testWidgets('welcome flow and home fit a narrow phone', (tester) async {
    await tester.binding.setSurfaceSize(const Size(320, 640));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const KreyolaApp());
    await tester.pumpAndSettle();

    await completeOnboarding(tester);

    expect(find.text('Ready to train?'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}

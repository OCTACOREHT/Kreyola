import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/games_map_3d.dart';
import 'package:kreyola_app/practice_games.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  testWidgets('word search shows 3D map and opens unlocked board', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: PracticeGamesPage(initialGame: 'search', onEarnXp: (_) {}),
      ),
    );
    await tester.pumpAndSettle();

    await tester.ensureVisible(find.text('Mwen konprann, ann jwe'));
    await tester.tap(find.text('Mwen konprann, ann jwe'));
    await tester.pumpAndSettle();

    expect(find.byType(KreyolaGamesMap3D), findsOneWidget);
    expect(find.text('0 / 10'), findsOneWidget);
    expect(find.text('Tablo 1'), findsOneWidget);

    // Tapping a locked node shows notice without leaving the map.
    await tester.tap(find.text('Tablo 2'));
    await tester.pumpAndSettle();
    expect(find.text('Fini tablo anvan an dabò.'), findsOneWidget);
    expect(find.byType(KreyolaGamesMap3D), findsOneWidget);

    // Tapping unlocked Tablo 1 opens the word search grid, and Kat 3D returns.
    await tester.tap(find.text('Tablo 1'));
    await tester.pumpAndSettle();
    expect(find.text('Mo pou chèche (5)'), findsOneWidget);

    await tester.tap(find.text('Kat 3D'));
    await tester.pumpAndSettle();
    expect(find.byType(KreyolaGamesMap3D), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('word order shows 5-step 3D map and opens exercise', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: PracticeGamesPage(initialGame: 'order', onEarnXp: (_) {}),
      ),
    );
    await tester.pumpAndSettle();

    await tester.ensureVisible(find.text('Mwen konprann, ann jwe'));
    await tester.tap(find.text('Mwen konprann, ann jwe'));
    await tester.pumpAndSettle();

    expect(find.byType(KreyolaGamesMap3D), findsOneWidget);
    expect(find.text('0 / 5'), findsOneWidget);
    expect(find.text('Egzèsis 1'), findsOneWidget);

    await tester.tap(find.text('Egzèsis 1'));
    await tester.pumpAndSettle();
    expect(find.text('Tape mo yo pou fòme yon fraz kreyòl.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}

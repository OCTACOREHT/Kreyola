import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/dictionary_models.dart';
import 'package:kreyola_app/dictionary_page.dart';
import 'package:kreyola_app/dictionary_repository.dart';

class _FakeRepository extends DictionaryRepository {
  _FakeRepository(this.result);

  final Future<DictionaryCatalog> Function() result;

  @override
  Future<DictionaryCatalog> load() => result();
}

DictionaryCatalog _catalog() => DictionaryCatalog.fromCollections(
  words: [
    DictionaryWord(
      term: 'kreyòl',
      partsOfSpeech: const ['non'],
      frenchDefinitionStatus: 'machine_generated',
      definitions: const ['Lang Ayiti pale.'],
      sources: const [
        DictionarySourceReference(
          source: 'Kaikki / Wiktionary',
          url: 'https://en.wiktionary.org/wiki/krey%C3%B2l#Haitian_Creole',
        ),
      ],
      translations: const [
        DictionaryTranslation(language: 'Fransè', text: 'créole'),
      ],
      examples: const ['Mwen pale kreyòl.'],
    ),
  ],
  proverbs: [
    DictionaryProverb(
      identity: 'p1',
      proverb: 'Piti piti zwazo fè nich.',
      explanation: 'Pèseverans ede moun rive.',
      examples: const ['Travay chak jou.'],
    ),
  ],
  grammarRules: [
    GrammarRule(
      identity: 'r1',
      title: 'Mak tan pase',
      content: 'Te se yon mak tan pase.',
      examples: const ['Mwen te la.'],
    ),
  ],
);

void main() {
  testWidgets('shows word content and finds it without accents', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: DictionaryPage(
          repository: _FakeRepository(() async => _catalog()),
        ),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('kreyòl'), findsOneWidget);
    expect(find.text('non'), findsOneWidget);
    expect(find.text('Lang Ayiti pale.'), findsOneWidget);
    expect(
      find.text('Definisyon (tradiksyon otomatik - pou verifye)'),
      findsOneWidget,
    );
    expect(find.text('Fransè : créole', findRichText: true), findsOneWidget);
    expect(find.text('« Mwen pale kreyòl. »'), findsOneWidget);
    expect(find.text('Sous'), findsNothing);

    await tester.enterText(find.byType(TextField), 'KREYOL');
    await tester.pumpAndSettle();
    expect(find.text('kreyòl'), findsOneWidget);

    await tester.enterText(find.byType(TextField), 'absentzz');
    await tester.pumpAndSettle();
    expect(find.text('Pa gen rezilta pou rechèch sa a.'), findsOneWidget);
  });

  testWidgets('shows proverbs and grammar with explanations and examples', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: DictionaryPage(
          repository: _FakeRepository(() async => _catalog()),
        ),
      ),
    );
    await tester.pumpAndSettle();

    await tester.tap(find.text('Pwovèb').first);
    await tester.pumpAndSettle();
    expect(find.text('Piti piti zwazo fè nich.'), findsOneWidget);
    expect(find.text('Pèseverans ede moun rive.'), findsOneWidget);
    expect(find.text('« Travay chak jou. »'), findsOneWidget);

    await tester.tap(find.text('Gramè'));
    await tester.pumpAndSettle();
    expect(find.text('Mak tan pase'), findsOneWidget);
    expect(find.text('Te se yon mak tan pase.'), findsOneWidget);
    expect(find.text('« Mwen te la. »'), findsOneWidget);
  });

  testWidgets('handles loading, empty catalog and loading error', (
    tester,
  ) async {
    final pending = Completer<DictionaryCatalog>();
    await tester.pumpWidget(
      MaterialApp(
        home: DictionaryPage(repository: _FakeRepository(() => pending.future)),
      ),
    );
    expect(find.byType(CircularProgressIndicator), findsOneWidget);
    pending.complete(
      const DictionaryCatalog(words: [], proverbs: [], grammarRules: []),
    );
    await tester.pumpAndSettle();
    expect(find.text('Diksyonè a vid pou kounye a.'), findsOneWidget);

    await tester.pumpWidget(
      MaterialApp(
        home: DictionaryPage(
          key: const ValueKey('error'),
          repository: _FakeRepository(() async => throw Exception('failed')),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Nou pa rive chaje diksyonè a.'), findsOneWidget);
    expect(find.text('Eseye ankò'), findsOneWidget);
  });

  testWidgets('places exact searched word above alphabetical definition matches', (
    tester,
  ) async {
    final catalog = DictionaryCatalog.fromCollections(
      words: [
        DictionaryWord(
          term: 'abitan',
          partsOfSpeech: const ['non'],
          definitions: const ['Moun ki pale kreyòl.'],
          translations: const [],
          examples: const [],
        ),
        DictionaryWord(
          term: 'kreyòl',
          partsOfSpeech: const ['non'],
          definitions: const ['Lang Ayiti pale.'],
          translations: const [],
          examples: const [],
        ),
      ],
      proverbs: const [],
      grammarRules: const [],
    );

    await tester.pumpWidget(
      MaterialApp(
        home: DictionaryPage(
          repository: _FakeRepository(() async => catalog),
        ),
      ),
    );
    await tester.pumpAndSettle();

    await tester.enterText(find.byType(TextField), 'kreyol');
    await tester.pumpAndSettle();

    final kreyolTop = tester.getTopLeft(find.text('kreyòl')).dy;
    final abitanTop = tester.getTopLeft(find.text('abitan')).dy;
    expect(kreyolTop, lessThan(abitanTop));
  });
}

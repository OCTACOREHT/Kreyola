import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/dictionary_models.dart';
import 'package:kreyola_app/dictionary_repository.dart';
import 'package:kreyola_app/dictionary_text.dart';

void main() {
  test('search folds accents while keeping distinct original words', () {
    final accented = DictionaryWord(
      term: 'kreyòl',
      partsOfSpeech: const ['non'],
      definitions: const ['lang ayisyen'],
      translations: const [],
      examples: const [],
    );
    final fo = DictionaryWord(
      term: 'fo',
      partsOfSpeech: const [],
      definitions: const [],
      translations: const [],
      examples: const [],
    );
    final foAccented = DictionaryWord(
      term: 'fò',
      partsOfSpeech: const [],
      definitions: const [],
      translations: const [],
      examples: const [],
    );
    final catalog = DictionaryCatalog.fromCollections(
      words: [accented, fo, foAccented],
      proverbs: const [],
      grammarRules: const [],
    );

    expect(catalog.search('kreyol').words.single.term, 'kreyòl');
    expect(catalog.search('kreyo\u0300l').words.single.term, 'kreyòl');
    expect(catalog.search('fo').words.map((word) => word.term), ['fo', 'fò']);
    expect(catalog.words, hasLength(3));
  });

  test('search ranks exact and prefix term matches before definition hits', () {
    final catalog = DictionaryCatalog.fromCollections(
      words: [
        DictionaryWord(
          term: 'abitan',
          partsOfSpeech: const ['non'],
          definitions: const ['Moun ki pale kreyòl nan mòn.'],
          translations: const [],
          examples: const [],
        ),
        DictionaryWord(
          term: 'kreyòl ayisyen',
          partsOfSpeech: const ['non'],
          definitions: const ['Lang nasyonal Ayiti.'],
          translations: const [],
          examples: const [],
        ),
        DictionaryWord(
          term: 'kreyòl',
          partsOfSpeech: const ['non'],
          definitions: const ['Lang pèp ayisyen.'],
          translations: const [],
          examples: const [],
        ),
      ],
      proverbs: const [],
      grammarRules: const [],
    );

    expect(
      catalog.search('kreyol').words.map((w) => w.term).toList(),
      ['kreyòl', 'kreyòl ayisyen', 'abitan'],
    );
  });

  test('word projection keeps linguistic fields and provenance', () {
    final word = DictionaryWord.tryParse({
      'term': 'egzanp',
      'source_urls': ['https://example.test/hidden'],
      'definitions': [
        {
          'glosses': ['an example'],
          'part_of_speech': 'noun',
          'english': 'example',
          'french': 'exemple',
          'example': 'Men yon egzanp.',
          'source': 'Hidden source',
          'source_url': 'https://example.test/hidden',
          'updated_at': 'never show this',
        },
      ],
    });
    expect(word, isNotNull);
    expect(word!.definitions, ['an example']);
    expect(word.partsOfSpeech, ['noun']);
    expect(word.translations.map((item) => item.text), ['example', 'exemple']);
    expect(word.examples, ['Men yon egzanp.']);
    expect(word.sources, hasLength(2));
    expect(word.sources.map((item) => item.source), contains('Hidden source'));

    final catalog = DictionaryCatalog.fromCollections(
      words: [word],
      proverbs: const [],
      grammarRules: const [],
    );
    expect(catalog.search('hidden source').isEmpty, isTrue);
    expect(catalog.search('example').words, isNotEmpty);
  });

  test('proverb validation and grammar sanitisation retain useful content', () {
    final rejected = DictionaryProverb.tryParse({
      'id': 'valid-creole-proverb',
      'proverb': 'Unrelated promotional title',
      'content': 'Not linguistic content',
    });
    final accepted = DictionaryProverb.tryParse({
      'id': 'se-lapli-ki-fe-rivye',
      'proverb': 'Se lapli ki fè rivyè',
      'content': 'Yon eksplikasyon itil.',
      'source_url': 'https://example.test/hidden',
    });
    final rule = GrammarRule.tryParse({
      'id': 'rule',
      'title': 'Règ itil',
      'content': 'Kontni lengwistik.\n\nKÈK LYEN ENPÒTAN\nhttps://example.test',
    });

    expect(rejected, isNull);
    expect(accepted?.explanation, 'Yon eksplikasyon itil.');
    expect(rule?.content, 'Kontni lengwistik.');
  });

  testWidgets('repository loads, sorts and deduplicates bundled JSON assets', (
    tester,
  ) async {
    final catalog = await tester.runAsync(() => DictionaryRepository().load());
    expect(catalog, isNotNull);
    final loadedCatalog = catalog!;

    expect(loadedCatalog.words.length, greaterThan(500));
    expect(loadedCatalog.proverbs, hasLength(24));
    expect(loadedCatalog.grammarRules, hasLength(19));
    expect(
      loadedCatalog.proverbs.any((item) => item.proverb.contains('XYZ33')),
      isFalse,
    );
    expect(
      loadedCatalog.words,
      orderedEquals(
        [
          ...loadedCatalog.words,
        ]..sort((a, b) => DictionaryText.compareAlphabetically(a.term, b.term)),
      ),
    );
    expect(loadedCatalog.search('kreyol').isEmpty, isFalse);
    expect(loadedCatalog.search('langkreyolla').isEmpty, isTrue);
    expect(
      loadedCatalog.words.firstWhere((item) => item.term == 'yon').sources,
      isNotEmpty,
    );
  });
}

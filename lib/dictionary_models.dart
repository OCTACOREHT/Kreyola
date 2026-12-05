import 'dictionary_text.dart';

/// The learner-facing projection of the local dictionary assets.
///
/// It deliberately contains no provenance, URLs, scraper details or raw JSON.
class DictionaryCatalog {
  const DictionaryCatalog({
    required this.words,
    required this.proverbs,
    required this.grammarRules,
  });

  final List<DictionaryWord> words;
  final List<DictionaryProverb> proverbs;
  final List<GrammarRule> grammarRules;

  bool get isEmpty => words.isEmpty && proverbs.isEmpty && grammarRules.isEmpty;

  factory DictionaryCatalog.fromCollections({
    required Iterable<DictionaryWord> words,
    required Iterable<DictionaryProverb> proverbs,
    required Iterable<GrammarRule> grammarRules,
  }) {
    final mergedWords = <String, DictionaryWord>{};
    for (final word in words) {
      final key = DictionaryText.identityKey(word.term);
      final existing = mergedWords[key];
      mergedWords[key] = existing == null ? word : existing.merge(word);
    }

    final mergedProverbs = <String, DictionaryProverb>{};
    for (final proverb in proverbs) {
      final key = proverb.identity;
      final existing = mergedProverbs[key];
      mergedProverbs[key] = existing == null
          ? proverb
          : existing.merge(proverb);
    }

    final mergedRules = <String, GrammarRule>{};
    for (final rule in grammarRules) {
      final key = rule.identity;
      final existing = mergedRules[key];
      mergedRules[key] = existing == null ? rule : existing.merge(rule);
    }

    final sortedWords = mergedWords.values.toList()
      ..sort((a, b) => DictionaryText.compareAlphabetically(a.term, b.term));
    final sortedProverbs = mergedProverbs.values.toList()
      ..sort(
        (a, b) => DictionaryText.compareAlphabetically(a.proverb, b.proverb),
      );
    final sortedRules = mergedRules.values.toList()
      ..sort((a, b) => DictionaryText.compareAlphabetically(a.title, b.title));

    return DictionaryCatalog(
      words: List.unmodifiable(sortedWords),
      proverbs: List.unmodifiable(sortedProverbs),
      grammarRules: List.unmodifiable(sortedRules),
    );
  }

  DictionarySearchResult search(String query) {
    final queryKey = DictionaryText.searchKey(query);
    final tokens = queryKey.isEmpty
        ? const <String>[]
        : List<String>.unmodifiable(queryKey.split(' '));

    return DictionarySearchResult(
      hasQuery: tokens.isNotEmpty,
      words: List.unmodifiable(words.where((item) => item.matches(tokens))),
      proverbs: List.unmodifiable(
        proverbs.where((item) => item.matches(tokens)),
      ),
      grammarRules: List.unmodifiable(
        grammarRules.where((item) => item.matches(tokens)),
      ),
    );
  }

  Map<String, List<DictionaryWord>> groupWords(
    Iterable<DictionaryWord> values,
  ) {
    final groups = <String, List<DictionaryWord>>{};
    for (final word in values) {
      final group = DictionaryText.alphabeticalGroup(word.term);
      groups.putIfAbsent(group, () => []).add(word);
    }
    return groups.map((key, value) => MapEntry(key, List.unmodifiable(value)));
  }
}

class DictionarySearchResult {
  const DictionarySearchResult({
    required this.hasQuery,
    required this.words,
    required this.proverbs,
    required this.grammarRules,
  });

  final bool hasQuery;
  final List<DictionaryWord> words;
  final List<DictionaryProverb> proverbs;
  final List<GrammarRule> grammarRules;

  bool get isEmpty => words.isEmpty && proverbs.isEmpty && grammarRules.isEmpty;
}

class DictionaryWord {
  DictionaryWord({
    required this.term,
    required Iterable<String> partsOfSpeech,
    required Iterable<String> definitions,
    required Iterable<DictionaryTranslation> translations,
    required Iterable<String> examples,
  }) : partsOfSpeech = List.unmodifiable(
         DictionaryText.deduplicate(partsOfSpeech),
       ),
       definitions = List.unmodifiable(DictionaryText.deduplicate(definitions)),
       translations = List.unmodifiable(
         DictionaryTranslation.deduplicate(translations),
       ),
       examples = List.unmodifiable(DictionaryText.deduplicate(examples));

  final String term;
  final List<String> partsOfSpeech;
  final List<String> definitions;
  final List<DictionaryTranslation> translations;
  final List<String> examples;

  late final String _searchIndex = DictionaryText.searchKey(
    [
      term,
      ...partsOfSpeech,
      ...definitions,
      ...translations.map((translation) => translation.text),
      ...examples,
    ].join(' '),
  );

  static DictionaryWord? tryParse(dynamic raw) {
    if (raw is! Map) return null;
    final term = DictionaryText.displayText(raw['term']);
    if (term == null) return null;

    final partsOfSpeech = <String>[];
    final definitions = <String>[];
    final translations = <DictionaryTranslation>[];
    final examples = <String>[];

    final rawDefinitions = raw['definitions'];
    if (rawDefinitions is List<dynamic>) {
      for (final rawDefinition in rawDefinitions) {
        if (rawDefinition is! Map) continue;
        definitions.addAll(
          DictionaryText.displayTextList(rawDefinition['glosses']),
        );
        partsOfSpeech.addAll(
          DictionaryText.displayTextList(rawDefinition['part_of_speech']),
        );
        final derivedPartOfSpeech = DictionaryText.partOfSpeechFromHeadword(
          rawDefinition['headword'],
        );
        if (derivedPartOfSpeech != null) {
          partsOfSpeech.add(derivedPartOfSpeech);
        }

        final english = DictionaryText.displayText(rawDefinition['english']);
        if (english != null) {
          translations.add(
            DictionaryTranslation(language: 'Anglè', text: english),
          );
        }
        final french = DictionaryText.displayText(rawDefinition['french']);
        if (french != null) {
          translations.add(
            DictionaryTranslation(language: 'Fransè', text: french),
          );
        }
        examples.addAll(
          DictionaryText.displayTextList(rawDefinition['example']),
        );
        examples.addAll(
          DictionaryText.displayTextList(rawDefinition['examples']),
        );
      }
    }

    return DictionaryWord(
      term: term,
      partsOfSpeech: partsOfSpeech,
      definitions: definitions,
      translations: translations,
      examples: examples,
    );
  }

  DictionaryWord merge(DictionaryWord other) => DictionaryWord(
    term: term,
    partsOfSpeech: [...partsOfSpeech, ...other.partsOfSpeech],
    definitions: [...definitions, ...other.definitions],
    translations: [...translations, ...other.translations],
    examples: [...examples, ...other.examples],
  );

  bool matches(List<String> queryTokens) =>
      DictionaryText.matchesQuery(_searchIndex, queryTokens);
}

class DictionaryTranslation {
  const DictionaryTranslation({required this.language, required this.text});

  final String language;
  final String text;

  static List<DictionaryTranslation> deduplicate(
    Iterable<DictionaryTranslation> values,
  ) {
    final seen = <String>{};
    final result = <DictionaryTranslation>[];
    for (final value in values) {
      final language = DictionaryText.displayText(value.language);
      final text = DictionaryText.displayText(value.text);
      if (language == null || text == null) continue;
      final key =
          '${DictionaryText.identityKey(language)}|${DictionaryText.identityKey(text)}';
      if (seen.add(key)) {
        result.add(DictionaryTranslation(language: language, text: text));
      }
    }
    return List.unmodifiable(result);
  }
}

class DictionaryProverb {
  DictionaryProverb({
    required this.identity,
    required this.proverb,
    this.explanation,
    required Iterable<String> examples,
  }) : examples = List.unmodifiable(DictionaryText.deduplicate(examples));

  /// Internal deduplication key. It is never sent to the interface.
  final String identity;
  final String proverb;
  final String? explanation;
  final List<String> examples;

  late final String _searchIndex = DictionaryText.searchKey(
    [proverb, explanation, ...examples].whereType<String>().join(' '),
  );

  static DictionaryProverb? tryParse(dynamic raw) {
    if (raw is! Map) return null;
    final proverb = DictionaryText.displayText(raw['proverb']);
    if (proverb == null) return null;
    final identifier = DictionaryText.displayText(raw['id']);

    // In this dataset an id is the proverb slug. A mismatch catches malformed
    // scraped entries without relying on a site, source name or hardcoded word.
    if (identifier != null && !_matchesIdentifier(identifier, proverb)) {
      return null;
    }

    return DictionaryProverb(
      identity: identifier == null
          ? DictionaryText.identityKey(proverb)
          : DictionaryText.identityKey(identifier),
      proverb: proverb,
      explanation: DictionaryText.displayText(raw['content']),
      examples: [
        ...DictionaryText.displayTextList(raw['example']),
        ...DictionaryText.displayTextList(raw['examples']),
      ],
    );
  }

  static bool _matchesIdentifier(String identifier, String proverb) {
    final idKey = DictionaryText.searchKey(identifier).replaceAll(' ', '');
    final proverbKey = DictionaryText.searchKey(proverb).replaceAll(' ', '');
    return idKey.isEmpty ||
        proverbKey.contains(idKey) ||
        idKey.contains(proverbKey);
  }

  DictionaryProverb merge(DictionaryProverb other) => DictionaryProverb(
    identity: identity,
    proverb: proverb,
    explanation: explanation ?? other.explanation,
    examples: [...examples, ...other.examples],
  );

  bool matches(List<String> queryTokens) =>
      DictionaryText.matchesQuery(_searchIndex, queryTokens);
}

class GrammarRule {
  GrammarRule({
    required this.identity,
    required this.title,
    this.content,
    required Iterable<String> examples,
  }) : examples = List.unmodifiable(DictionaryText.deduplicate(examples));

  /// Internal deduplication key. It is never sent to the interface.
  final String identity;
  final String title;
  final String? content;
  final List<String> examples;

  late final String _searchIndex = DictionaryText.searchKey(
    [title, content, ...examples].whereType<String>().join(' '),
  );

  static GrammarRule? tryParse(dynamic raw) {
    if (raw is! Map) return null;
    final title = DictionaryText.displayText(raw['title']);
    if (title == null) return null;
    final identifier = DictionaryText.displayText(raw['id']);

    return GrammarRule(
      identity: identifier == null
          ? DictionaryText.identityKey(title)
          : DictionaryText.identityKey(identifier),
      title: title,
      content: DictionaryText.displayText(raw['content']),
      examples: [
        ...DictionaryText.displayTextList(raw['example']),
        ...DictionaryText.displayTextList(raw['examples']),
      ],
    );
  }

  GrammarRule merge(GrammarRule other) => GrammarRule(
    identity: identity,
    title: title,
    content: content ?? other.content,
    examples: [...examples, ...other.examples],
  );

  bool matches(List<String> queryTokens) =>
      DictionaryText.matchesQuery(_searchIndex, queryTokens);
}

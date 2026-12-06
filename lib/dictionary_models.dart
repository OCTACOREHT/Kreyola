import 'dictionary_text.dart';

/// The learner-facing projection of the local dictionary assets.
///
/// Learner-facing content with source references retained for attribution.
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
    final rawIdentityQuery = DictionaryText.identityKey(query);
    final tokens = queryKey.isEmpty
        ? const <String>[]
        : List<String>.unmodifiable(queryKey.split(' '));
    if (tokens.isEmpty) {
      return DictionarySearchResult(
        hasQuery: false,
        words: words,
        proverbs: proverbs,
        grammarRules: grammarRules,
      );
    }

    final matchedWords = words.where((item) => item.matches(tokens)).toList()
      ..sort((a, b) {
        final byRank = a
            .searchRank(queryKey, tokens, rawIdentityQuery)
            .compareTo(b.searchRank(queryKey, tokens, rawIdentityQuery));
        if (byRank != 0) return byRank;
        return DictionaryText.compareAlphabetically(a.term, b.term);
      });

    final matchedProverbs =
        proverbs.where((item) => item.matches(tokens)).toList()..sort((a, b) {
          final byRank = a
              .searchRank(queryKey, tokens)
              .compareTo(b.searchRank(queryKey, tokens));
          if (byRank != 0) return byRank;
          return DictionaryText.compareAlphabetically(a.proverb, b.proverb);
        });

    final matchedRules =
        grammarRules.where((item) => item.matches(tokens)).toList()
          ..sort((a, b) {
            final byRank = a
                .searchRank(queryKey, tokens)
                .compareTo(b.searchRank(queryKey, tokens));
            if (byRank != 0) return byRank;
            return DictionaryText.compareAlphabetically(a.title, b.title);
          });

    return DictionarySearchResult(
      hasQuery: true,
      words: List.unmodifiable(matchedWords),
      proverbs: List.unmodifiable(matchedProverbs),
      grammarRules: List.unmodifiable(matchedRules),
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
    Iterable<DictionarySourceReference> sources = const [],
    this.frenchDefinitionStatus,
  }) : partsOfSpeech = List.unmodifiable(
         DictionaryText.deduplicate(partsOfSpeech),
       ),
       definitions = List.unmodifiable(DictionaryText.deduplicate(definitions)),
       translations = List.unmodifiable(
         DictionaryTranslation.deduplicate(translations),
       ),
       examples = List.unmodifiable(DictionaryText.deduplicate(examples)),
       sources = DictionarySourceReference.deduplicate(sources);

  final String term;
  final List<String> partsOfSpeech;
  final List<String> definitions;
  final List<DictionaryTranslation> translations;
  final List<String> examples;
  final List<DictionarySourceReference> sources;
  final String? frenchDefinitionStatus;

  late final String _termSearchKey = DictionaryText.searchKey(term);
  late final List<String> _termTokens = _termSearchKey.isEmpty
      ? const <String>[]
      : _termSearchKey.split(' ');
  late final List<String> _translationSearchKeys = translations
      .map((translation) => DictionaryText.searchKey(translation.text))
      .where((key) => key.isNotEmpty)
      .toList(growable: false);

  late final String _searchIndex = DictionaryText.searchKey(
    [
      term,
      ...partsOfSpeech,
      ...definitions,
      ...translations.map((translation) => translation.text),
      ...examples,
    ].join(' '),
  );

  int searchRank(String queryKey, List<String> tokens, String rawIdentityQuery) {
    if (_termSearchKey == queryKey) {
      return DictionaryText.identityKey(term) == rawIdentityQuery ? 0 : 1;
    }
    if (_termSearchKey.startsWith(queryKey)) return 2;
    if (_termTokens.any((w) => tokens.any((t) => w == t || w.startsWith(t)))) {
      return 3;
    }
    if (_termSearchKey.contains(queryKey)) return 4;
    if (_translationSearchKeys.any((k) => k == queryKey)) return 5;
    if (_translationSearchKeys.any((k) => k.startsWith(queryKey))) return 6;
    if (_translationSearchKeys.any((k) => tokens.every(k.contains))) return 7;
    return 8;
  }

  static DictionaryWord? tryParse(dynamic raw) {
    if (raw is! Map) return null;
    final term = DictionaryText.displayText(raw['term']);
    if (term == null) return null;

    final partsOfSpeech = <String>[];
    final definitions = <String>[];
    final translations = <DictionaryTranslation>[];
    final examples = <String>[];
    final sources = <DictionarySourceReference>[];

    final rawDefinitions = raw['definitions'];
    if (rawDefinitions is List<dynamic>) {
      for (final rawDefinition in rawDefinitions) {
        if (rawDefinition is! Map) continue;
        final source = DictionaryText.displayText(rawDefinition['source']);
        final sourceUrl = DictionaryText.sourceUrl(rawDefinition['source_url']);
        if (source != null || sourceUrl != null) {
          sources.add(
            DictionarySourceReference(source: source, url: sourceUrl),
          );
        }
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

    // Definition-level citations are the most useful attribution and appear
    // first. Page-occurrence URLs are retained after them for audit purposes.
    final topSource = DictionaryText.displayText(raw['source']);
    final topUrl = DictionaryText.sourceUrl(raw['source_url']);
    final topUrls = DictionaryText.sourceUrlList(raw['source_urls']);
    if (topSource != null || topUrl != null) {
      sources.add(DictionarySourceReference(source: topSource, url: topUrl));
    }
    for (final url in topUrls) {
      sources.add(DictionarySourceReference(source: topSource, url: url));
    }

    return DictionaryWord(
      term: term,
      partsOfSpeech: partsOfSpeech,
      definitions: definitions,
      translations: translations,
      examples: examples,
      sources: sources,
      frenchDefinitionStatus: DictionaryText.displayText(
        raw['french_definition_status'],
      ),
    );
  }

  DictionaryWord merge(DictionaryWord other) => DictionaryWord(
    term: term,
    partsOfSpeech: [...partsOfSpeech, ...other.partsOfSpeech],
    definitions: [...definitions, ...other.definitions],
    translations: [...translations, ...other.translations],
    examples: [...examples, ...other.examples],
    sources: [...sources, ...other.sources],
    frenchDefinitionStatus:
        frenchDefinitionStatus ?? other.frenchDefinitionStatus,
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

class DictionarySourceReference {
  const DictionarySourceReference({this.source, this.url});

  final String? source;
  final String? url;

  String get label => source ?? url ?? 'Sous ref';

  static List<DictionarySourceReference> deduplicate(
    Iterable<DictionarySourceReference> values,
  ) {
    final seen = <String>{};
    final result = <DictionarySourceReference>[];
    for (final value in values) {
      final source = DictionaryText.displayText(value.source);
      final url = DictionaryText.sourceUrl(value.url);
      if (source == null && url == null) continue;
      final key = '${source ?? ''}|${url ?? ''}';
      if (seen.add(key)) {
        result.add(DictionarySourceReference(source: source, url: url));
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
    Iterable<DictionarySourceReference> sources = const [],
  }) : examples = List.unmodifiable(DictionaryText.deduplicate(examples)),
       sources = DictionarySourceReference.deduplicate(sources);

  /// Internal deduplication key. It is never sent to the interface.
  final String identity;
  final String proverb;
  final String? explanation;
  final List<String> examples;
  final List<DictionarySourceReference> sources;

  late final String _proverbSearchKey = DictionaryText.searchKey(proverb);
  late final String _searchIndex = DictionaryText.searchKey(
    [proverb, explanation, ...examples].whereType<String>().join(' '),
  );

  int searchRank(String queryKey, List<String> tokens) {
    if (_proverbSearchKey == queryKey) return 0;
    if (_proverbSearchKey.startsWith(queryKey)) return 1;
    if (tokens.every(_proverbSearchKey.contains)) return 2;
    return 3;
  }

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
      sources: _sourceReferences(raw),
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
    sources: [...sources, ...other.sources],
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
    Iterable<DictionarySourceReference> sources = const [],
  }) : examples = List.unmodifiable(DictionaryText.deduplicate(examples)),
       sources = DictionarySourceReference.deduplicate(sources);

  /// Internal deduplication key. It is never sent to the interface.
  final String identity;
  final String title;
  final String? content;
  final List<String> examples;
  final List<DictionarySourceReference> sources;

  late final String _titleSearchKey = DictionaryText.searchKey(title);
  late final String _searchIndex = DictionaryText.searchKey(
    [title, content, ...examples].whereType<String>().join(' '),
  );

  int searchRank(String queryKey, List<String> tokens) {
    if (_titleSearchKey == queryKey) return 0;
    if (_titleSearchKey.startsWith(queryKey)) return 1;
    if (tokens.every(_titleSearchKey.contains)) return 2;
    return 3;
  }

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
      sources: _sourceReferences(raw),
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
    sources: [...sources, ...other.sources],
  );

  bool matches(List<String> queryTokens) =>
      DictionaryText.matchesQuery(_searchIndex, queryTokens);
}

List<DictionarySourceReference> _sourceReferences(Map raw) {
  final source = DictionaryText.displayText(raw['source']);
  final url = DictionaryText.displayText(raw['source_url']);
  return source == null && url == null
      ? const []
      : [DictionarySourceReference(source: source, url: url)];
}

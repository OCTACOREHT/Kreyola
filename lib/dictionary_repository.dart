import 'dart:convert';

import 'package:flutter/services.dart';

import 'dictionary_models.dart';

/// Loads the bundled dictionary assets. No network request is made.
class DictionaryRepository {
  DictionaryRepository({AssetBundle? assetBundle})
    : _assetBundle = assetBundle ?? rootBundle;

  static const mainAssetPath = 'assets/data/langkreyolla_dataset.json';
  static const wordsAssetPath =
      'assets/data/langkreyolla_words_with_definitions.json';
  static const proverbsAssetPath = 'assets/data/langkreyolla_proverbs.json';
  static const grammarRulesAssetPath =
      'assets/data/langkreyolla_grammar_rules.json';

  final AssetBundle _assetBundle;

  /// Uses the combined dataset as the source of truth. The three focused files
  /// are loaded as local supplements only, then merged by an accent-preserving
  /// identity key so their duplicate records are never repeated in the UI.
  Future<DictionaryCatalog> load() async {
    final primary = await _readDocument(mainAssetPath);
    final supplements = await Future.wait([
      _readOptionalDocument(wordsAssetPath),
      _readOptionalDocument(proverbsAssetPath),
      _readOptionalDocument(grammarRulesAssetPath),
    ]);

    final words = <DictionaryWord>[
      ..._parseWords(_items(primary['words'])),
      ..._parseWords(_items(supplements[0]?['items'])),
    ];
    final proverbs = <DictionaryProverb>[
      ..._parseProverbs(_items(primary['proverbs'])),
      ..._parseProverbs(_items(supplements[1]?['items'])),
    ];
    final grammarRules = <GrammarRule>[
      ..._parseGrammarRules(_items(primary['grammar_rules'])),
      ..._parseGrammarRules(_items(supplements[2]?['items'])),
    ];

    return DictionaryCatalog.fromCollections(
      words: words,
      proverbs: proverbs,
      grammarRules: grammarRules,
    );
  }

  Future<Map<String, dynamic>> _readDocument(String assetPath) async {
    final raw = await _assetBundle.loadString(assetPath);
    // The supplied files are UTF-8 with a byte-order mark. Dart's jsonDecode
    // expects the JSON token to begin at the first character.
    final jsonText = raw.startsWith('\uFEFF') ? raw.substring(1) : raw;
    final decoded = jsonDecode(jsonText);
    if (decoded is! Map) {
      throw const FormatException(
        'Le fichier dictionnaire doit être un objet JSON.',
      );
    }
    return Map<String, dynamic>.from(decoded);
  }

  Future<Map<String, dynamic>?> _readOptionalDocument(String assetPath) async {
    try {
      return await _readDocument(assetPath);
    } catch (_) {
      // The main file remains sufficient if a focused duplicate file is absent
      // or malformed. The page will still show a clear error if the main file
      // cannot be loaded.
      return null;
    }
  }

  static List<dynamic> _items(dynamic raw) =>
      raw is List<dynamic> ? raw : const <dynamic>[];

  static Iterable<DictionaryWord> _parseWords(Iterable<dynamic> rawItems) =>
      rawItems.map(DictionaryWord.tryParse).whereType<DictionaryWord>();

  static Iterable<DictionaryProverb> _parseProverbs(
    Iterable<dynamic> rawItems,
  ) => rawItems.map(DictionaryProverb.tryParse).whereType<DictionaryProverb>();

  static Iterable<GrammarRule> _parseGrammarRules(Iterable<dynamic> rawItems) =>
      rawItems.map(GrammarRule.tryParse).whereType<GrammarRule>();
}

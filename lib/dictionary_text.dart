/// Utilities for displaying and finding Haitian Creole dictionary content.
///
/// The original spelling is always retained for presentation.  The folded key
/// is used only for sorting, grouping and accent-insensitive search.
class DictionaryText {
  DictionaryText._();

  static const Map<String, String> _accentFold = {
    'à': 'a',
    'á': 'a',
    'â': 'a',
    'ä': 'a',
    'ã': 'a',
    'å': 'a',
    'ā': 'a',
    'ă': 'a',
    'ą': 'a',
    'è': 'e',
    'é': 'e',
    'ê': 'e',
    'ë': 'e',
    'ē': 'e',
    'ĕ': 'e',
    'ę': 'e',
    'ì': 'i',
    'í': 'i',
    'î': 'i',
    'ï': 'i',
    'ī': 'i',
    'ĭ': 'i',
    'į': 'i',
    'ò': 'o',
    'ó': 'o',
    'ô': 'o',
    'ö': 'o',
    'õ': 'o',
    'ō': 'o',
    'ŏ': 'o',
    'ø': 'o',
    'ù': 'u',
    'ú': 'u',
    'û': 'u',
    'ü': 'u',
    'ū': 'u',
    'ŭ': 'u',
    'ý': 'y',
    'ÿ': 'y',
    'ç': 'c',
    'ñ': 'n',
    'œ': 'oe',
    'æ': 'ae',
  };

  /// Returns a lower-case comparison/search key with accents folded.
  static String searchKey(String value) {
    final buffer = StringBuffer();
    for (final rune in value.toLowerCase().runes) {
      if ((rune >= 0x0300 && rune <= 0x036f) ||
          (rune >= 0x1ab0 && rune <= 0x1aff) ||
          (rune >= 0x1dc0 && rune <= 0x1dff) ||
          (rune >= 0x20d0 && rune <= 0x20ff) ||
          (rune >= 0xfe20 && rune <= 0xfe2f)) {
        continue;
      }
      final character = String.fromCharCode(rune);
      buffer.write(_accentFold[character] ?? character);
    }
    return buffer
        .toString()
        .replaceAll(RegExp(r'[^a-z0-9]+'), ' ')
        .trim()
        .replaceAll(RegExp(r'\s+'), ' ');
  }

  /// Keeps accents, because terms such as `fò` and `fo` are distinct words.
  static String identityKey(String value) =>
      value.trim().toLowerCase().replaceAll(RegExp(r'\s+'), ' ');

  static int compareAlphabetically(String a, String b) {
    final byFoldedValue = searchKey(a).compareTo(searchKey(b));
    if (byFoldedValue != 0) return byFoldedValue;
    return identityKey(a).compareTo(identityKey(b));
  }

  static String alphabeticalGroup(String value) {
    final key = searchKey(value);
    if (key.isEmpty) return '#';
    return key[0].toUpperCase();
  }

  static bool matchesQuery(String indexedText, List<String> queryTokens) =>
      queryTokens.every(indexedText.contains);

  /// Keeps only text suitable for learners and removes URLs defensively.
  /// Source fields themselves are never read by the data models.
  static String? displayText(dynamic raw) {
    if (raw is! String) return null;

    var value = raw
        .replaceAll(RegExp(r'https?://[^\s<>()]+', caseSensitive: false), '')
        .replaceAll(
          RegExp(
            r'^\s*(?:source|source_url|url|site|metadata|scraped_at)\s*:\s*.*$',
            caseSensitive: false,
            multiLine: true,
          ),
          '',
        );

    // The supplied grammar pages end with this source-navigation relic.
    value = value.replaceFirst(
      RegExp(r'\s*KÈK\s+LYEN\s+ENPÒTAN\s*$', caseSensitive: false),
      '',
    );

    value = value
        .replaceAll(RegExp(r'[ \t]+\n'), '\n')
        .replaceAll(RegExp(r'\n{3,}'), '\n\n')
        .trim();
    return value.isEmpty ? null : value;
  }

  static List<String> displayTextList(dynamic raw) {
    if (raw is String) {
      final value = displayText(raw);
      return value == null ? const [] : [value];
    }
    if (raw is! List<dynamic>) return const [];

    return deduplicate(raw.map(displayText).whereType<String>());
  }

  /// Retains web URLs for source attribution while rejecting malformed values.
  static String? sourceUrl(dynamic raw) {
    if (raw is! String) return null;
    final value = raw.trim();
    final uri = Uri.tryParse(value);
    if (uri == null ||
        !const {'http', 'https'}.contains(uri.scheme.toLowerCase()) ||
        uri.host.isEmpty) {
      return null;
    }
    return value;
  }

  static List<String> sourceUrlList(dynamic raw) {
    final values = raw is String ? [raw] : raw;
    if (values is! List<dynamic>) return const [];
    return List.unmodifiable(values.map(sourceUrl).whereType<String>().toSet());
  }

  static List<String> deduplicate(Iterable<String> values) {
    final seen = <String>{};
    final result = <String>[];
    for (final value in values) {
      final cleaned = displayText(value);
      if (cleaned == null) continue;
      final key = identityKey(cleaned);
      if (key.isNotEmpty && seen.add(key)) result.add(cleaned);
    }
    return List.unmodifiable(result);
  }

  static String? partOfSpeechFromHeadword(dynamic raw) {
    final headword = displayText(raw);
    if (headword == null) return null;
    final match = RegExp(r'\(([^()]{1,32})\)').firstMatch(headword);
    return match == null ? null : displayText(match.group(1));
  }
}

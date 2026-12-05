import 'dart:convert';
import 'dart:typed_data';

import 'package:http/http.dart' as http;

class AssistantApi {
  AssistantApi._();

  static const _baseUrl = String.fromEnvironment(
    'KREYOLA_API_BASE_URL',
    defaultValue: 'http://127.0.0.1:8000',
  );

  static Future<bool> isOnline() async {
    try {
      final response = await http
          .get(Uri.parse('$_baseUrl/api/v1/health'))
          .timeout(const Duration(seconds: 3));
      return response.statusCode == 200;
    } catch (_) {
      return false;
    }
  }

  static Future<String> fetchWelcomeText() async {
    final response = await http
        .post(
          Uri.parse('$_baseUrl/api/v1/assistant/welcome'),
          headers: const {'Content-Type': 'application/json'},
          body: jsonEncode(const <String, Object?>{}),
        )
        // Free-tier model cold starts may take over 30 seconds on first use.
        .timeout(const Duration(seconds: 150));

    if (response.statusCode != 200) {
      throw AssistantApiException(response.statusCode);
    }

    final payload = jsonDecode(response.body);
    if (payload is! Map<String, dynamic> || payload['text_ht'] is! String) {
      throw const FormatException('Réponse de bienvenue invalide.');
    }

    final text = (payload['text_ht'] as String).trim();
    if (text.isEmpty) throw const FormatException('Texte de bienvenue vide.');
    return text;
  }

  static Future<Uint8List> fetchWelcomeAudio(String text) async {
    return fetchSpeechAudio(text);
  }

  static Future<Uint8List> fetchSpeechAudio(String text) async {
    final response = await http
        .post(
          Uri.parse('$_baseUrl/api/v1/assistant/welcome/audio'),
          headers: const {'Content-Type': 'application/json'},
          body: jsonEncode({'text_ht': text}),
        )
        .timeout(const Duration(seconds: 60));

    if (response.statusCode != 200) {
      throw AssistantApiException(response.statusCode);
    }
    if (response.bodyBytes.length < 12 ||
        String.fromCharCodes(response.bodyBytes.take(4)) != 'RIFF' ||
        String.fromCharCodes(response.bodyBytes.skip(8).take(4)) != 'WAVE') {
      throw const FormatException('Odyo salitasyon an pa yon fichye WAV.');
    }
    return response.bodyBytes;
  }
}

class AssistantApiException implements Exception {
  const AssistantApiException(this.statusCode);

  final int statusCode;

  @override
  String toString() => 'Assistant API returned HTTP $statusCode';
}

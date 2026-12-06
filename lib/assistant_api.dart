import 'dart:convert';
import 'dart:typed_data';

import 'package:http/http.dart' as http;
import 'package:internet_connection_checker_plus/internet_connection_checker_plus.dart';

class AssistantApi {
  AssistantApi._();

  static const _baseUrl = String.fromEnvironment(
    'KREYOLA_API_BASE_URL',
    defaultValue: 'http://127.0.0.1:8000',
  );

  static Future<AssistantConnectionStatus> checkStatus() async {
    // Check the user's device independently from the backend. The backend may
    // be offline (or unable to reach Gemini) while the device still has access
    // to the Internet.
    final deviceInternetFuture = _checkDeviceInternet();
    try {
      final response = await http
          .get(Uri.parse('$_baseUrl/api/v1/health'))
          .timeout(const Duration(seconds: 2));
      if (response.statusCode == 200) {
        final payload = jsonDecode(response.body);
        if (payload is Map<String, dynamic>) {
          final hasInternet = payload['internet'] == true;
          final mode = payload['mode'] is String
              ? payload['mode'] as String
              : (hasInternet ? 'gemini' : 'rag_offline');
          return AssistantConnectionStatus(
            backendReachable: true,
            hasInternet: hasInternet,
            deviceHasInternet: await deviceInternetFuture,
            mode: mode,
          );
        }
        return AssistantConnectionStatus(
          backendReachable: true,
          hasInternet: false,
          deviceHasInternet: await deviceInternetFuture,
          mode: 'rag_offline',
        );
      }
    } catch (_) {
      // Backend local non démarré : on vérifie directement si l'appareil a Internet.
    }

    final directInternet = await deviceInternetFuture;
    return AssistantConnectionStatus(
      backendReachable: false,
      hasInternet: directInternet,
      deviceHasInternet: directInternet,
      mode: 'flutter_offline',
    );
  }

  static Future<bool> _checkDeviceInternet() async {
    try {
      return await InternetConnection().hasInternetAccess;
    } catch (_) {
      return false;
    }
  }

  static Future<bool> isOnline() async {
    final status = await checkStatus();
    return status.hasInternet;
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

  static Future<AssistantChatResult> sendChat({
    required String messageHt,
    required String name,
    required int age,
    required String goal,
    required String level,
    List<String> history = const [],
  }) async {
    final normalizedLevel = switch (level) {
      'Entèmedyè' => 'Entèmedyè',
      'Avanse' => 'Avanse',
      _ => 'Debitan',
    };
    final response = await http
        .post(
          Uri.parse('$_baseUrl/api/v1/assistant/chat'),
          headers: const {'Content-Type': 'application/json'},
          body: jsonEncode({
            'message_ht': messageHt,
            'name': name,
            'age': age,
            'goal': goal,
            'level': normalizedLevel,
            'history': history,
          }),
        )
        .timeout(const Duration(seconds: 35));

    if (response.statusCode != 200) {
      throw AssistantApiException(response.statusCode);
    }

    final payload = jsonDecode(response.body);
    if (payload is! Map<String, dynamic> || payload['text_ht'] is! String) {
      throw const FormatException('Réponse chat invalide.');
    }
    final text = (payload['text_ht'] as String).trim();
    if (text.isEmpty) throw const FormatException('Réponse chat vide.');
    final mode = payload['mode'] is String
        ? payload['mode'] as String
        : 'rag_offline';
    return AssistantChatResult(textHt: text, mode: mode);
  }
}

class AssistantChatResult {
  const AssistantChatResult({required this.textHt, required this.mode});

  final String textHt;
  final String mode;
}

class AssistantConnectionStatus {
  const AssistantConnectionStatus({
    required this.backendReachable,
    required this.hasInternet,
    bool? deviceHasInternet,
    required this.mode,
  }) : deviceHasInternet = deviceHasInternet ?? hasInternet;

  final bool backendReachable;

  /// Internet availability reported by the assistant backend.
  final bool hasInternet;

  /// Internet availability checked directly from the user's device.
  final bool deviceHasInternet;
  final String mode;
}

class AssistantApiException implements Exception {
  const AssistantApiException(this.statusCode);

  final int statusCode;

  @override
  String toString() => 'Assistant API returned HTTP $statusCode';
}

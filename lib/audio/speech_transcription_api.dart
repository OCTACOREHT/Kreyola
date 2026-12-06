import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:http/http.dart' as http;

class SpeechTranscription {
  const SpeechTranscription({
    required this.text,
    required this.language,
    required this.model,
  });

  final String text;
  final String language;
  final String model;
}

abstract interface class SpeechTranscriber {
  Future<SpeechTranscription> transcribe(Uint8List wavBytes);
}

class SpeechTranscriptionException implements Exception {
  const SpeechTranscriptionException(this.message);

  final String message;

  @override
  String toString() => message;
}

class SpeechTranscriptionApi implements SpeechTranscriber {
  SpeechTranscriptionApi({http.Client? client}) : _client = client;

  static const _baseUrl = String.fromEnvironment(
    'KREYOLA_API_BASE_URL',
    defaultValue: 'http://127.0.0.1:8000',
  );
  static const maxUploadBytes = 10 * 1024 * 1024;
  static const requestTimeout = Duration(seconds: 120);

  final http.Client? _client;

  @override
  Future<SpeechTranscription> transcribe(Uint8List wavBytes) async {
    if (wavBytes.isEmpty) {
      throw const SpeechTranscriptionException(
        'Pa gen odyo pou transkri. Anrejistre vwa ou ankò.',
      );
    }
    if (wavBytes.length > maxUploadBytes) {
      throw const SpeechTranscriptionException(
        'Anrejistreman an twò gwo. Limit la se 10 Mo.',
      );
    }

    final request =
        http.MultipartRequest(
            'POST',
            Uri.parse('$_baseUrl/api/v1/audio/transcribe'),
          )
          ..files.add(
            http.MultipartFile.fromBytes(
              'file',
              wavBytes,
              filename: 'kreyola_recording.wav',
            ),
          );

    try {
      final streamedResponse = await (_client?.send(request) ?? request.send())
          .timeout(requestTimeout);
      final response = await http.Response.fromStream(
        streamedResponse,
      ).timeout(requestTimeout);

      Map<String, dynamic>? payload;
      try {
        final decoded = jsonDecode(response.body);
        if (decoded is Map<String, dynamic>) payload = decoded;
      } catch (_) {
        // A non-JSON error response is reported with a generic message below.
      }

      if (response.statusCode != 200) {
        final detail = payload?['detail'];
        throw SpeechTranscriptionException(
          detail is String && detail.isNotEmpty
              ? detail
              : 'Transkripsyon an echwe (HTTP ${response.statusCode}). Eseye ankò.',
        );
      }

      final text = payload?['text'];
      if (text is! String || text.trim().isEmpty) {
        throw const SpeechTranscriptionException(
          'Sèvis la pa retounen okenn transkripsyon. Eseye pale pi klè.',
        );
      }

      return SpeechTranscription(
        text: text.trim(),
        language: payload?['language'] as String? ?? 'ht',
        model: payload?['model'] as String? ?? 'unknown',
      );
    } on SpeechTranscriptionException {
      rethrow;
    } on TimeoutException {
      throw const SpeechTranscriptionException(
        'Transkripsyon an pran twòp tan. Eseye ankò.',
      );
    } on http.ClientException {
      throw const SpeechTranscriptionException(
        'Pa kapab konekte ak API a. Verifye koneksyon an epi eseye ankò.',
      );
    } catch (_) {
      throw const SpeechTranscriptionException(
        'Pa t kapab voye anrejistreman an. Verifye rezo a epi eseye ankò.',
      );
    }
  }
}

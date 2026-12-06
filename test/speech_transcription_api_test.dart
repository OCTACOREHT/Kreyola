import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:kreyola_app/audio/speech_transcription_api.dart';

void main() {
  test('parses an actual transcription response from the API', () async {
    final api = SpeechTranscriptionApi(
      client: MockClient((request) async {
        expect(request.method, 'POST');
        expect(request.url.path, '/api/v1/audio/transcribe');
        expect(
          request.headers['content-type'],
          startsWith('multipart/form-data; boundary='),
        );
        return http.Response(
          jsonEncode({
            'text': 'Bonjou, kòman ou ye?',
            'language': 'ht',
            'model': 'base',
          }),
          200,
          headers: {'content-type': 'application/json'},
        );
      }),
    );

    final transcript = await api.transcribe(Uint8List.fromList([1, 2, 3]));

    expect(transcript.text, 'Bonjou, kòman ou ye?');
    expect(transcript.language, 'ht');
    expect(transcript.model, 'base');
  });

  test('reports API transcription errors without inventing text', () async {
    final api = SpeechTranscriptionApi(
      client: MockClient(
        (_) async => http.Response(
          jsonEncode({'detail': 'Pa t gen pawòl klè.'}),
          422,
          headers: {'content-type': 'application/json'},
        ),
      ),
    );

    await expectLater(
      api.transcribe(Uint8List.fromList([1, 2, 3])),
      throwsA(
        isA<SpeechTranscriptionException>().having(
          (error) => error.message,
          'message',
          'Pa t gen pawòl klè.',
        ),
      ),
    );
  });

  test('rejects oversized audio before sending it', () async {
    var requestSent = false;
    final api = SpeechTranscriptionApi(
      client: MockClient((_) async {
        requestSent = true;
        return http.Response('{}', 200);
      }),
    );

    await expectLater(
      api.transcribe(Uint8List(SpeechTranscriptionApi.maxUploadBytes + 1)),
      throwsA(isA<SpeechTranscriptionException>()),
    );
    expect(requestSent, isFalse);
  });
}

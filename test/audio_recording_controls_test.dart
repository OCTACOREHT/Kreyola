import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/assistant_api.dart';
import 'package:kreyola_app/audio/speech_transcription_api.dart';
import 'package:kreyola_app/audio/voice_recording_service.dart';
import 'package:kreyola_app/chat_page.dart';

class _FakeVoiceRecorder implements VoicePracticeRecorder {
  bool started = false;
  bool stopped = false;
  bool played = false;

  @override
  Future<Uint8List> readBytes(String recordingPath) async =>
      Uint8List.fromList([1, 2, 3]);

  @override
  Future<void> start() async {
    started = true;
  }

  @override
  Future<String> stop() async {
    stopped = true;
    return 'practice.wav';
  }

  @override
  Future<void> play(String recordingPath) async {
    played = true;
  }

  @override
  Future<void> delete(String recordingPath) async {}

  @override
  Future<void> dispose() async {}
}

class _FakeSpeechTranscriber implements SpeechTranscriber {
  @override
  Future<SpeechTranscription> transcribe(Uint8List wavBytes) async =>
      const SpeechTranscription(
        text: 'Bonjou, kòman ou ye?',
        language: 'ht',
        model: 'test-model',
      );
}

void main() {
  testWidgets('mic records a take and offers local playback', (tester) async {
    final recorder = _FakeVoiceRecorder();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChatPage(
            name: 'Rodjensky',
            age: 20,
            goal: 'Pou pale chak jou',
            level: 'Debitan',
            voiceRecorder: recorder,
            speechTranscriber: _FakeSpeechTranscriber(),
            statusChecker: () async => const AssistantConnectionStatus(
              backendReachable: false,
              hasInternet: false,
              mode: 'flutter_offline',
            ),
          ),
        ),
      ),
    );

    await tester.tap(find.byTooltip('Anrejistre vwa ou'));
    await tester.pump();
    expect(recorder.started, isTrue);
    expect(find.byTooltip('Sispann anrejistreman'), findsOneWidget);

    await tester.tap(find.byTooltip('Sispann anrejistreman'));
    await tester.pump();
    await tester.pump();
    expect(recorder.stopped, isTrue);
    expect(find.byTooltip('Koute anrejistreman an'), findsOneWidget);
    expect(
      tester.widget<TextField>(find.byType(TextField)).controller?.text,
      'Bonjou, kòman ou ye?',
    );
    expect(find.widgetWithText(Text, 'Bonjou, kòman ou ye?'), findsNothing);

    await tester.tap(find.byTooltip('Koute anrejistreman an'));
    await tester.pump();
    expect(recorder.played, isTrue);

    expect(
      tester.widget<TextField>(find.byType(TextField)).controller?.text,
      'Bonjou, kòman ou ye?',
    );
  });
}

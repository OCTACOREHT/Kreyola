import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/audio/speech_transcription_api.dart';
import 'package:kreyola_app/audio/voice_practice_panel.dart';
import 'package:kreyola_app/audio/voice_recording_service.dart';

class _FakeRecorder implements VoicePracticeRecorder {
  bool started = false;
  bool stopped = false;
  bool played = false;

  @override
  Future<void> start() async {
    started = true;
  }

  @override
  Future<String> stop() async {
    stopped = true;
    return 'learner.wav';
  }

  @override
  Future<Uint8List> readBytes(String recordingPath) async =>
      Uint8List.fromList([1, 2, 3]);

  @override
  Future<void> play(String recordingPath) async {
    played = true;
  }

  @override
  Future<void> delete(String recordingPath) async {}

  @override
  Future<void> dispose() async {}
}

class _FakeTranscriber implements SpeechTranscriber {
  @override
  Future<SpeechTranscription> transcribe(Uint8List wavBytes) async =>
      const SpeechTranscription(
        text: 'Bonjou, kòman ou ye maten an?',
        language: 'ht',
        model: 'test-model',
      );
}

void main() {
  testWidgets('dialogue practice records, replays and shows transcription', (
    tester,
  ) async {
    final recorder = _FakeRecorder();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: SingleChildScrollView(
            child: VoicePracticePanel(
              referenceText: 'Bonjou! Kòman ou ye maten an?',
              voiceRecorder: recorder,
              speechTranscriber: _FakeTranscriber(),
            ),
          ),
        ),
      ),
    );

    expect(find.text('« Bonjou! Kòman ou ye maten an? »'), findsOneWidget);
    await tester.tap(find.text('Anrejistre'));
    await tester.pump();
    expect(recorder.started, isTrue);

    await tester.tap(find.text('Sispann'));
    await tester.pump();
    await tester.pump();
    expect(recorder.stopped, isTrue);
    expect(find.text('Bonjou, kòman ou ye maten an?'), findsOneWidget);

    await tester.tap(find.text('Koute'));
    await tester.pump();
    expect(recorder.played, isTrue);
  });

  testWidgets('shows a clear message when transcription fails', (tester) async {
    final recorder = _FakeRecorder();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: SingleChildScrollView(
            child: VoicePracticePanel(
              referenceText: 'Bonjou!',
              voiceRecorder: recorder,
              speechTranscriber: _FailingTranscriber(),
            ),
          ),
        ),
      ),
    );

    await tester.tap(find.text('Anrejistre'));
    await tester.pump();
    await tester.tap(find.text('Sispann'));
    await tester.pump();
    await tester.pump();

    expect(find.text('Pa t gen pawòl klè.'), findsOneWidget);
    expect(find.text('Eseye ankò'), findsOneWidget);
  });
}

class _FailingTranscriber implements SpeechTranscriber {
  @override
  Future<SpeechTranscription> transcribe(Uint8List wavBytes) async {
    throw const SpeechTranscriptionException('Pa t gen pawòl klè.');
  }
}

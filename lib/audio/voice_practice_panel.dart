import 'dart:async';

import 'package:flutter/material.dart';

import 'speech_transcription_api.dart';
import 'voice_recording_service.dart';
import '../theme.dart';

/// Lets the learner record, replay, and transcribe one reference dialogue line.
class VoicePracticePanel extends StatefulWidget {
  const VoicePracticePanel({
    required this.referenceText,
    this.voiceRecorder,
    this.speechTranscriber,
    super.key,
  });

  final String referenceText;
  final VoicePracticeRecorder? voiceRecorder;
  final SpeechTranscriber? speechTranscriber;

  @override
  State<VoicePracticePanel> createState() => _VoicePracticePanelState();
}

class _VoicePracticePanelState extends State<VoicePracticePanel> {
  late final VoicePracticeRecorder _recorder;
  String? _take;
  String? _transcript;
  String? _error;
  bool _recording = false;
  bool _transcribing = false;

  @override
  void initState() {
    super.initState();
    _recorder = widget.voiceRecorder ?? VoiceRecordingService();
  }

  @override
  void dispose() {
    unawaited(_cleanup());
    super.dispose();
  }

  Future<void> _cleanup() async {
    final take = _take;
    if (take != null) await _recorder.delete(take);
    await _recorder.dispose();
  }

  Future<void> _toggleRecording() async {
    if (_recording) {
      try {
        final take = await _recorder.stop();
        if (!mounted) return;
        final previous = _take;
        setState(() {
          _take = take;
          _recording = false;
          _transcript = null;
          _error = null;
        });
        if (previous != null) await _recorder.delete(previous);
        unawaited(_transcribe());
      } catch (error) {
        if (!mounted) return;
        setState(() {
          _recording = false;
          _error = _errorText(error);
        });
      }
      return;
    }

    try {
      final previous = _take;
      if (previous != null) await _recorder.delete(previous);
      if (mounted) setState(() => _take = null);
      await _recorder.start();
      if (!mounted) {
        final abandonedTake = await _recorder.stop();
        await _recorder.delete(abandonedTake);
        return;
      }
      setState(() {
        _take = null;
        _recording = true;
        _transcript = null;
        _error = null;
      });
    } catch (error) {
      if (!mounted) return;
      setState(() => _error = _errorText(error));
    }
  }

  Future<void> _transcribe() async {
    final take = _take;
    if (take == null || _transcribing) return;
    setState(() {
      _transcribing = true;
      _error = null;
    });
    try {
      final bytes = await _recorder.readBytes(take);
      final result =
          await (widget.speechTranscriber ?? SpeechTranscriptionApi())
              .transcribe(bytes);
      if (mounted) setState(() => _transcript = result.text);
    } catch (error) {
      if (mounted) setState(() => _error = _errorText(error));
    } finally {
      if (mounted) setState(() => _transcribing = false);
    }
  }

  String _errorText(Object error) => error is SpeechTranscriptionException
      ? error.message
      : error is VoiceRecordingException
      ? error.message
      : 'Pa t kapab trete vwa a. Verifye mikwo a ak koneksyon an, epi eseye ankò.';

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(top: 10),
      padding: const EdgeInsets.all(12),
      decoration: ShapeDecoration(
        color: Colors.white,
        shape: kreyolaSquircle(12, borderColor: KreyolaColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Pratike fraz sa a',
            style: AppText.body(
              12,
              color: KreyolaColors.muted,
              weight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 3),
          Text(
            '« ${widget.referenceText} »',
            style: AppText.body(
              14,
              color: KreyolaColors.text,
              weight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 9),
          Wrap(
            spacing: 8,
            runSpacing: 6,
            children: [
              OutlinedButton.icon(
                onPressed: _transcribing ? null : _toggleRecording,
                icon: Icon(
                  _recording ? Icons.stop_rounded : Icons.mic_none_rounded,
                ),
                label: Text(_recording ? 'Sispann' : 'Anrejistre'),
              ),
              if (_take != null)
                OutlinedButton.icon(
                  onPressed: () async {
                    try {
                      await _recorder.play(_take!);
                    } catch (error) {
                      if (mounted) setState(() => _error = _errorText(error));
                    }
                  },
                  icon: const Icon(Icons.play_arrow_rounded),
                  label: const Text('Koute'),
                ),
              if (_error != null && _take != null)
                OutlinedButton.icon(
                  onPressed: _transcribing ? null : _transcribe,
                  icon: const Icon(Icons.refresh_rounded),
                  label: const Text('Eseye ankò'),
                ),
            ],
          ),
          if (_transcribing) ...[
            const SizedBox(height: 10),
            const Row(
              children: [
                SizedBox(
                  width: 16,
                  height: 16,
                  child: CircularProgressIndicator(strokeWidth: 2),
                ),
                SizedBox(width: 8),
                Text('M ap transkri vwa a...'),
              ],
            ),
          ],
          if (_transcript != null) ...[
            const SizedBox(height: 10),
            Text(
              'Transkripsyon',
              style: AppText.body(
                12,
                color: KreyolaColors.blue,
                weight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 3),
            Text(_transcript!, style: AppText.body(14)),
            const SizedBox(height: 4),
            Text(
              'Kòpare l ak fraz la; kèk mo ka pa byen rekonèt.',
              style: AppText.body(11, color: KreyolaColors.muted),
            ),
          ],
          if (_error != null) ...[
            const SizedBox(height: 8),
            Text(_error!, style: AppText.body(12, color: KreyolaColors.red)),
          ],
        ],
      ),
    );
  }
}

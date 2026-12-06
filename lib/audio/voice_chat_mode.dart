import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../voice_orb.dart';
import 'speech_transcription_api.dart';
import 'voice_recording_service.dart';

/// Full screen voice capture for chat. The recorder stays owned by ChatPage.
class VoiceChatMode extends StatefulWidget {
  const VoiceChatMode({
    required this.recorder,
    required this.transcriber,
    required this.onSend,
    super.key,
  });

  final VoicePracticeRecorder recorder;
  final SpeechTranscriber transcriber;
  final Future<String?> Function(String transcript) onSend;

  @override
  State<VoiceChatMode> createState() => _VoiceChatModeState();
}

class _VoiceChatModeState extends State<VoiceChatMode> {
  StreamSubscription<double>? _amplitudeSubscription;
  bool _starting = true;
  bool _recording = false;
  bool _transcribing = false;
  bool _sendingToAssistant = false;
  double _audioLevel = 0;
  late final ValueNotifier<double> _waveformLevel = ValueNotifier(0);
  late final ValueNotifier<Offset?> _orbPosition = ValueNotifier(null);
  String? _take;
  String? _transcript;
  String? _error;
  String? _assistantReply;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => _startRecording());
  }

  @override
  void dispose() {
    unawaited(_amplitudeSubscription?.cancel());
    _waveformLevel.dispose();
    _orbPosition.dispose();
    super.dispose();
  }

  void _listenToAmplitude() {
    final recorder = widget.recorder;
    if (recorder is! VoiceAmplitudeSource) return;
    final amplitudeSource = recorder as VoiceAmplitudeSource;
    unawaited(_amplitudeSubscription?.cancel());
    _amplitudeSubscription = amplitudeSource.amplitudeLevels.listen((level) {
      if (!mounted || !_recording) return;
      final smoothedLevel = level >= _audioLevel
          ? _audioLevel * .25 + level * .75
          : _audioLevel * .55 + level * .45;
      final visibleLevel = smoothedLevel < .035 ? 0.0 : smoothedLevel;
      _audioLevel = visibleLevel;
      if (visibleLevel == 0 ||
          (visibleLevel - _waveformLevel.value).abs() >= .008) {
        _waveformLevel.value = visibleLevel;
      }
    });
  }

  Future<void> _startRecording() async {
    try {
      await widget.recorder.start();
      if (!mounted) {
        final take = await widget.recorder.stop();
        await widget.recorder.delete(take);
        return;
      }
      setState(() {
        _starting = false;
        _recording = true;
        _audioLevel = 0;
        _waveformLevel.value = 0;
      });
      _listenToAmplitude();
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _starting = false;
        _error = error is VoiceRecordingException
            ? error.message
            : 'Pa t kapab k\u00f2manse mikwo a. Verifye p\u00e8misyon mikwo a.';
      });
    }
  }

  Future<void> _retryRecording() async {
    setState(() {
      _starting = true;
      _transcript = null;
      _error = null;
      _assistantReply = null;
    });
    await _startRecording();
  }

  Future<void> _stopAndTranscribe() async {
    if (!_recording || _transcribing) return;
    await _amplitudeSubscription?.cancel();
    _amplitudeSubscription = null;
    setState(() {
      _recording = false;
      _transcribing = true;
      _error = null;
      _audioLevel = 0;
      _waveformLevel.value = 0;
    });
    String? take;
    try {
      take = await widget.recorder.stop();
      _take = take;
      final bytes = await widget.recorder.readBytes(take);
      final result = await widget.transcriber.transcribe(bytes);
      if (!mounted) return;
      setState(() {
        _transcript = result.text.trim();
        _transcribing = false;
      });
      if (_transcript!.isEmpty) {
        setState(() => _error = 'Mwen pa t tande paw\u00f2l. Eseye ank\u00f2.');
      }
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _transcribing = false;
        _error = error is SpeechTranscriptionException
            ? error.message
            : error is VoiceRecordingException
            ? error.message
            : 'Pa t kapab transkri vwa a. Eseye ank\u00f2.';
      });
    } finally {
      final completedTake = take ?? _take;
      _take = null;
      if (completedTake != null) {
        try {
          await widget.recorder.delete(completedTake);
        } catch (_) {}
      }
    }
  }

  Future<void> _send() async {
    if (_recording) await _stopAndTranscribe();
    if (!mounted || _transcribing || _sendingToAssistant) return;
    final transcript = _transcript;
    if (transcript != null && transcript.isNotEmpty) {
      setState(() => _sendingToAssistant = true);
      try {
        final reply = await widget.onSend(transcript);
        if (!mounted) return;
        setState(() {
          _assistantReply = reply;
          _transcript = null;
          _sendingToAssistant = false;
        });
      } catch (_) {
        if (!mounted) return;
        setState(() {
          _sendingToAssistant = false;
          _error = 'Pa t kapab voye mesaj la. Eseye ank\u00f2.';
        });
      }
    }
  }

  Future<void> _cancel() async {
    if (_recording) {
      await _amplitudeSubscription?.cancel();
      _amplitudeSubscription = null;
      try {
        final take = await widget.recorder.stop();
        await widget.recorder.delete(take);
      } catch (_) {}
    }
    if (!mounted) return;
    setState(() {
      _recording = false;
      _starting = false;
      _transcribing = false;
      _sendingToAssistant = false;
      _audioLevel = 0;
      _waveformLevel.value = 0;
    });
    Navigator.of(context).pop();
  }

  void _moveOrb(Offset delta, Size bounds) {
    final radiusX = math.min(104.0, bounds.width / 2);
    final radiusY = math.min(104.0, bounds.height / 2);
    final center =
        _orbPosition.value ?? Offset(bounds.width / 2, bounds.height * .4);
    _orbPosition.value = Offset(
      (center.dx + delta.dx)
          .clamp(radiusX, bounds.width - radiusX)
          .toDouble(),
      (center.dy + delta.dy)
          .clamp(radiusY, bounds.height - radiusY)
          .toDouble(),
    );
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop:
          !_recording && !_starting && !_transcribing && !_sendingToAssistant,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) _cancel();
      },
      child: Scaffold(
        backgroundColor: const Color(0xFF090B10),
        body: LayoutBuilder(
          builder: (context, constraints) {
            final bounds = Size(constraints.maxWidth, constraints.maxHeight);
            final restingOrbCenter =
                Offset(bounds.width / 2, bounds.height * .4);
            return Stack(
              fit: StackFit.expand,
              children: [
                const DecoratedBox(
                  decoration: BoxDecoration(
                    gradient: RadialGradient(
                      center: Alignment(0, -.15),
                      radius: 1.1,
                      colors: [Color(0xFF182536), Color(0xFF090B10)],
                    ),
                  ),
                ),
                SafeArea(
                  child: Align(
                    alignment: Alignment.topCenter,
                    child: Padding(
                      padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
                      child: Row(
                        children: [
                          IconButton(
                            tooltip: 'Fèmen mòd vwa a',
                            onPressed: _cancel,
                            icon: const Icon(Icons.close_rounded),
                            color: Colors.white,
                            style: IconButton.styleFrom(
                              backgroundColor: Colors.white.withValues(alpha: .1),
                            ),
                          ),
                          const Spacer(),
                          Text(
                            _sendingToAssistant
                                ? 'KREYOLA ap reponn...'
                                : _transcribing
                                ? 'M ap koute...'
                                : _recording
                                ? 'M ap koute vwa ou'
                                : _transcript != null
                                ? 'Pare pou voye'
                                : 'Pale ak KREYOLA',
                            style: const TextStyle(
                              color: Colors.white,
                              fontSize: 16,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          const Spacer(),
                          const SizedBox(width: 48),
                        ],
                      ),
                    ),
                  ),
                ),
                Positioned(
                  left: restingOrbCenter.dx - 104,
                  top: restingOrbCenter.dy - 104,
                  width: 208,
                  height: 208,
                  child: ValueListenableBuilder<Offset?>(
                    valueListenable: _orbPosition,
                    child: GestureDetector(
                      behavior: HitTestBehavior.opaque,
                      onPanUpdate: (details) =>
                          _moveOrb(details.delta, bounds),
                      child: Semantics(
                        label:
                            'Orbe KREYOLA, d\u00e9placer pour choisir sa position',
                        child: IgnorePointer(
                          child: RepaintBoundary(
                            child: VoiceOrb(
                              size: 208,
                              isSpeaking:
                                  _recording ||
                                  _transcribing ||
                                  _sendingToAssistant,
                            ),
                          ),
                        ),
                      ),
                    ),
                    builder: (context, position, orb) => Transform.translate(
                      offset: position == null
                          ? Offset.zero
                          : position - restingOrbCenter,
                      transformHitTests: true,
                      child: orb,
                    ),
                  ),
                ),
                if (_error != null)
                  Positioned(
                    left: 24,
                    right: 24,
                    bottom: 150,
                    child: Text(
                      _error!,
                      textAlign: TextAlign.center,
                      style: const TextStyle(color: Colors.white70, fontSize: 14),
                    ),
                  ),
                if (_assistantReply != null)
                  Positioned(
                    left: 24,
                    right: 24,
                    bottom: 145,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      decoration: BoxDecoration(
                        color: Colors.white.withValues(alpha: .1),
                        borderRadius: BorderRadius.circular(18),
                      ),
                      child: Text(
                        _assistantReply!,
                        maxLines: 4,
                        overflow: TextOverflow.ellipsis,
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: Colors.white, fontSize: 14),
                      ),
                    ),
                  ),
                SafeArea(
                  child: Align(
                    alignment: Alignment.bottomCenter,
                    child: Padding(
                      padding: const EdgeInsets.fromLTRB(20, 0, 20, 18),
                      child: _controls(),
                    ),
                  ),
                ),
              ],
            );
          },
        ),
      ),
    );
  }

  Widget _controls() {
    if (_starting || _transcribing || _sendingToAssistant) {
      return const SizedBox(
        width: 32,
        height: 32,
        child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2.5),
      );
    }

    final canSend = _transcript != null && _transcript!.isNotEmpty;
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        if (canSend) ...[
          Container(
            width: double.infinity,
            margin: const EdgeInsets.only(bottom: 18),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: .1),
              borderRadius: BorderRadius.circular(18),
            ),
            child: Text(
              _transcript!,
              textAlign: TextAlign.center,
              maxLines: 3,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(color: Colors.white, fontSize: 15),
            ),
          ),
        ],
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
          decoration: BoxDecoration(
            color: const Color(0xFF292B30),
            borderRadius: BorderRadius.circular(48),
            border: Border.all(color: Colors.white.withValues(alpha: .14)),
          ),
          child: Row(
            children: [
              _roundControl(
                icon: Icons.close_rounded,
                tooltip: 'Anile',
                onPressed: _cancel,
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Center(
                  child: _recording ? _waveform() : _stateLabel(canSend),
                ),
              ),
              const SizedBox(width: 12),
              if (_recording)
                _roundControl(
                  icon: Icons.stop_rounded,
                  tooltip: 'Sispann pale',
                  onPressed: _stopAndTranscribe,
                  filled: true,
                  background: Colors.white.withValues(alpha: .13),
                ),
              if (_recording || canSend) ...[
                if (_recording) const SizedBox(width: 10),
                _roundControl(
                  icon: Icons.arrow_upward_rounded,
                  tooltip: 'Voye vwa a',
                  onPressed: _send,
                  filled: true,
                  background: const Color(0xFF3167F5),
                ),
              ],
              if (!canSend && !_recording)
                _roundControl(
                  icon: Icons.mic_rounded,
                  tooltip: 'Pale ankò',
                  onPressed: _retryRecording,
                  filled: true,
                  background: const Color(0xFF3167F5),
                ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _roundControl({
    required IconData icon,
    required String tooltip,
    required VoidCallback onPressed,
    bool filled = false,
    Color? background,
  }) {
    return IconButton(
      tooltip: tooltip,
      onPressed: onPressed,
      icon: Icon(icon, size: 26),
      color: Colors.white,
      style: IconButton.styleFrom(
        backgroundColor: filled ? background : Colors.transparent,
        minimumSize: const Size(48, 48),
        maximumSize: const Size(48, 48),
      ),
    );
  }

  Widget _waveform() {
    return ValueListenableBuilder<double>(
      valueListenable: _waveformLevel,
      builder: (context, level, _) => LayoutBuilder(
        builder: (context, constraints) => SizedBox(
          width: constraints.maxWidth,
          height: 68,
          child: RepaintBoundary(
            child: CustomPaint(
              painter: _VoiceWaveformPainter(level),
              child: const SizedBox.expand(),
            ),
          ),
        ),
      ),
    );
  }

  Widget _stateLabel(bool canSend) {
    return Text(
      canSend
          ? 'Vwa anrejistre'
          : _assistantReply != null
          ? 'Pale ank\u00f2'
          : 'Mikwo pa aktive',
      style: const TextStyle(color: Colors.white70, fontSize: 14),
    );
  }
}

class _VoiceWaveformPainter extends CustomPainter {
  const _VoiceWaveformPainter(this.level);

  final double level;

  @override
  void paint(Canvas canvas, Size size) {
    if (size.width <= 0 || size.height <= 0) return;

    const barWidth = 3.5;
    final count = math.min(33, (size.width / 6).floor()).toInt();
    if (count <= 0) return;
    final gap = count == 1 ? 0.0 : (size.width - count * barWidth) / (count - 1);
    final paint = Paint()
      ..color = Colors.white.withValues(alpha: .86)
      ..isAntiAlias = true;

    for (var i = 0; i < count; i++) {
      final profile = .28 + .72 * ((math.sin(i * 1.73 + .4) + 1) / 2);
      final barHeight = level < .035
          ? 3.0
          : (4 + 56 * math.pow(level, .72) * profile).toDouble();
      final rect = RRect.fromRectAndRadius(
        Rect.fromLTWH(
          i * (barWidth + gap),
          (size.height - barHeight) / 2,
          barWidth,
          barHeight,
        ),
        const Radius.circular(2),
      );
      canvas.drawRRect(rect, paint);
    }
  }

  @override
  bool shouldRepaint(covariant _VoiceWaveformPainter oldDelegate) =>
      oldDelegate.level != level;
}

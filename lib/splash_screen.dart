import 'dart:math' as math;
import 'dart:ui';

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'theme.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({required this.onFinished, super.key});

  final VoidCallback onFinished;

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin, WidgetsBindingObserver {
  late final AnimationController _controller;
  AudioPlayer? _blingPlayer;
  Uint8List? _blingBytes;
  bool _blingPlayed = false;
  bool _audioBlocked = false;
  bool _finished = false;
  bool _started = false;
  bool _appInForeground = true;

  static const Color _kreyoBlue = KreyolaColors.blue;
  static const Color _laRed = Color(0xFFE61E1E);

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 3400),
    )..addListener(_onTick);
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    _appInForeground = state == AppLifecycleState.resumed;
    if (!_appInForeground) _blingPlayer?.stop();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_started) {
      _started = true;
      _startAfterImageReady();
    }
  }

  Future<void> _startAfterImageReady() async {
    try {
      await Future.wait([
        precacheImage(
          const AssetImage('assets/images/coccinelle.png'),
          context,
        ),
      ]);
    } catch (_) {}
    if (!mounted) return;
    _controller.forward();
    await _initAudio();
    Future.delayed(const Duration(milliseconds: 4800), _finish);
  }

  void _finish() {
    if (!mounted || _finished) return;
    _finished = true;
    widget.onFinished();
  }

  Future<void> _initAudio() async {
    try {
      _blingBytes ??= (await rootBundle.load(
        'assets/audio/bling.wav',
      )).buffer.asUint8List();

      _blingPlayer ??= AudioPlayer();
      await _blingPlayer?.setVolume(1.0);
    } catch (_) {}
  }

  Future<void> _unlockAndReplay() async {
    setState(() {
      _audioBlocked = false;
      _blingPlayed = false;
    });
    _controller
      ..reset()
      ..forward();
    // Play a tiny silent/immediate unlock so Chrome allows _playBling() at t=0.68.
    await _initAudio();
    if (_blingBytes != null) {
      try {
        await _blingPlayer?.setVolume(0.01);
        await _blingPlayer?.play(BytesSource(_blingBytes!));
        await _blingPlayer?.stop();
        await _blingPlayer?.setVolume(1.0);
      } catch (_) {}
    }
  }

  void _onTick() {
    if (_controller.value >= 0.68 && !_blingPlayed) {
      _blingPlayed = true;
      _playBling();
    }
  }

  Future<void> _playBling() async {
    if (!_appInForeground || _blingBytes == null) return;
    try {
      await _blingPlayer?.play(BytesSource(_blingBytes!));
    } catch (_) {
      if (mounted && kIsWeb) {
        setState(() => _audioBlocked = true);
      }
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    _controller.removeListener(_onTick);
    _controller.dispose();
    _blingPlayer?.dispose();
    super.dispose();
  }

  /// Natural, graceful S-wave glide from the left down onto (0, 0) on 'l'.
  Path _buildFlightPath() {
    return Path()
      ..moveTo(-210, -42)
      ..cubicTo(-155, -108, -95, -96, -58, -58)
      ..cubicTo(-28, -28, -14, -36, 0, 0);
  }

  @override
  Widget build(BuildContext context) {
    const wordStyle = TextStyle(
      fontFamily: 'Nunito',
      fontSize: 76,
      fontWeight: FontWeight.w900,
      letterSpacing: -1.8,
      height: 1.0,
    );

    final flightPath = _buildFlightPath();
    final metric = flightPath.computeMetrics().first;

    return Scaffold(
      backgroundColor: Colors.white,
      body: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: _unlockAndReplay,
        child: SafeArea(
          child: LayoutBuilder(
            builder: (context, constraints) => SingleChildScrollView(
              child: ConstrainedBox(
                constraints: BoxConstraints(minHeight: constraints.maxHeight),
                child: Center(
                  child: AnimatedBuilder(
                    animation: _controller,
                    builder: (context, _) {
                      final t = _controller.value;

                      // Phase 1 (0.0 -> 0.68): Graceful natural glide with gentle deceleration on landing.
                      final flyT = (t / 0.68).clamp(0.0, 1.0);
                      final easeFly = Curves.easeInOutSine.transform(flyT);

                      final tangent = metric.getTangentForOffset(
                        metric.length * easeFly,
                      );
                      final pos = tangent?.position ?? Offset.zero;

                      // Natural forward lean during flight, straightening to 0 on touchdown.
                      final leanEnvelope = math.sin(flyT * math.pi);
                      final bankAngle = leanEnvelope * 0.16;

                      // Gentle alive hovering scale.
                      final flightScale = 0.92 + (easeFly * 0.08);

                      // Phase 2 (0.68 -> 0.80): Gentle landing cushion on 'l'.
                      final landT = ((t - 0.68) / 0.12).clamp(0.0, 1.0);
                      final squash = landT > 0.0 && landT < 1.0
                          ? 1.0 - math.sin(landT * math.pi) * 0.08
                          : 1.0;

                      // Fast, subtle wing flutter during flight that tucks away at touchdown.
                      final flapEnvelope =
                          1.0 - ((flyT - 0.88) / 0.12).clamp(0.0, 1.0);
                      final flapWave = math.sin(t * math.pi * 84);
                      final wingAngle = flapEnvelope * (0.36 + flapWave * 0.40);
                      final flapHoverY = flapEnvelope * flapWave * -1.0;

                      // Contact shadow appears right before touchdown.
                      final shadowOpacity =
                          ((t - 0.56) / 0.14).clamp(0.0, 1.0) * 0.18;

                      // Phase 3 (0.68 -> 0.86): 'la' illuminates from blue to red on touch.
                      final colorT = Curves.easeOutCubic.transform(
                        ((t - 0.68) / 0.18).clamp(0.0, 1.0),
                      );
                      final laColor = Color.lerp(_kreyoBlue, _laRed, colorT)!;

                      // Subtle touchdown ripple on 'l'.
                      final rippleT = ((t - 0.68) / 0.24).clamp(0.0, 1.0);
                      final rippleOpacity = rippleT > 0.0 && rippleT < 1.0
                          ? (1.0 - rippleT) * 0.35
                          : 0.0;

                      // Tagline smooth entrance.
                      final tagT = Curves.easeOut.transform(
                        ((t - 0.52) / 0.30).clamp(0.0, 1.0),
                      );

                      return Column(
                        mainAxisSize: MainAxisSize.min,
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          const SizedBox(height: 54),
                          FittedBox(
                            fit: BoxFit.scaleDown,
                            child: Row(
                              mainAxisSize: MainAxisSize.min,
                              crossAxisAlignment: CrossAxisAlignment.baseline,
                              textBaseline: TextBaseline.alphabetic,
                              children: [
                                Text(
                                  'Kreyo',
                                  style: wordStyle.copyWith(color: _kreyoBlue),
                                ),
                                Stack(
                                  clipBehavior: Clip.none,
                                  alignment: Alignment.topCenter,
                                  children: [
                                    Text(
                                      'l',
                                      style: wordStyle.copyWith(color: laColor),
                                    ),
                                    // Short fading wind-trail dots behind the ladybug (never a permanent pencil line)
                                    Positioned(
                                      top: -14,
                                      left: 12,
                                      child: CustomPaint(
                                        painter: _FadingTrailPainter(
                                          metric: metric,
                                          progress: easeFly,
                                          fadeAfterLand: t > 0.68
                                              ? (1.0 -
                                                    ((t - 0.68) / 0.20).clamp(
                                                      0.0,
                                                      1.0,
                                                    ))
                                              : 1.0,
                                        ),
                                      ),
                                    ),
                                    if (rippleOpacity > 0)
                                      Positioned(
                                        top: -10 - (rippleT * 12),
                                        child: Container(
                                          width: 18 + (rippleT * 24),
                                          height: 8 + (rippleT * 10),
                                          decoration: BoxDecoration(
                                            borderRadius: BorderRadius.circular(
                                              20,
                                            ),
                                            border: Border.all(
                                              color: _laRed.withValues(
                                                alpha: rippleOpacity,
                                              ),
                                              width: 2,
                                            ),
                                          ),
                                        ),
                                      ),
                                    if (shadowOpacity > 0)
                                      Positioned(
                                        top: -1,
                                        child: Container(
                                          width: 16 * (1.25 - easeFly * 0.25),
                                          height: 4,
                                          decoration: BoxDecoration(
                                            color: Colors.black.withValues(
                                              alpha: shadowOpacity,
                                            ),
                                            borderRadius: BorderRadius.circular(
                                              10,
                                            ),
                                          ),
                                        ),
                                      ),
                                    Positioned(
                                      top: -27 + pos.dy + flapHoverY,
                                      left: -3 + pos.dx,
                                      child: Transform.rotate(
                                        angle: bankAngle,
                                        child: Transform.scale(
                                          scaleX: flightScale * (2.0 - squash),
                                          scaleY: flightScale * squash,
                                          alignment: Alignment.bottomCenter,
                                          child: SizedBox(
                                            width: 30,
                                            height: 30,
                                            child: Stack(
                                              clipBehavior: Clip.none,
                                              children: [
                                                if (flapEnvelope > 0.01)
                                                  Positioned(
                                                    right: 16,
                                                    top: 9,
                                                    child: Transform.rotate(
                                                      angle: -wingAngle,
                                                      alignment:
                                                          Alignment.bottomRight,
                                                      child: _SoftInsectWing(
                                                        isLeft: true,
                                                        opacity:
                                                            0.60 * flapEnvelope,
                                                      ),
                                                    ),
                                                  ),
                                                if (flapEnvelope > 0.01)
                                                  Positioned(
                                                    left: 16,
                                                    top: 9,
                                                    child: Transform.rotate(
                                                      angle: wingAngle,
                                                      alignment:
                                                          Alignment.bottomLeft,
                                                      child: _SoftInsectWing(
                                                        isLeft: false,
                                                        opacity:
                                                            0.60 * flapEnvelope,
                                                      ),
                                                    ),
                                                  ),
                                                Image.asset(
                                                  'assets/images/coccinelle.png',
                                                  width: 30,
                                                  height: 30,
                                                  fit: BoxFit.contain,
                                                  gaplessPlayback: true,
                                                ),
                                              ],
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                Text(
                                  'a',
                                  style: wordStyle.copyWith(color: laColor),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 16),
                          Opacity(
                            opacity: tagT,
                            child: Transform.translate(
                              offset: Offset(0, (1.0 - tagT) * 10),
                              child: Padding(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 12,
                                ),
                                child: Text(
                                  'Aprann kreyòl ayisyen ak entèlijans atifisyèl',
                                  textAlign: TextAlign.center,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: AppText.body(
                                    14,
                                    color: KreyolaColors.muted,
                                    weight: FontWeight.w600,
                                  ),
                                ),
                              ),
                            ),
                          ),
                          if (_audioBlocked) ...[
                            const SizedBox(height: 20),
                            ActionChip(
                              avatar: const Icon(
                                Icons.volume_up_rounded,
                                size: 16,
                                color: KreyolaColors.blue,
                              ),
                              label: Text(
                                'Klike pou tande son an',
                                style: AppText.body(
                                  12,
                                  color: KreyolaColors.blue,
                                  weight: FontWeight.w700,
                                ),
                              ),
                              backgroundColor: KreyolaColors.blueLight,
                              shape: kreyolaSquircle(
                                14,
                                borderColor: KreyolaColors.border,
                              ),
                              onPressed: _unlockAndReplay,
                            ),
                          ],
                        ],
                      );
                    },
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _SoftInsectWing extends StatelessWidget {
  const _SoftInsectWing({required this.isLeft, required this.opacity});

  final bool isLeft;
  final double opacity;

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      size: const Size(14, 7),
      painter: _SoftInsectWingPainter(isLeft: isLeft, opacity: opacity),
    );
  }
}

class _SoftInsectWingPainter extends CustomPainter {
  const _SoftInsectWingPainter({required this.isLeft, required this.opacity});

  final bool isLeft;
  final double opacity;

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;

    final path = Path();
    if (isLeft) {
      path.moveTo(w, h * 0.85);
      path.cubicTo(w * 0.65, -h * 0.15, w * 0.05, h * 0.05, 0, h * 0.52);
      path.cubicTo(w * 0.12, h * 1.05, w * 0.68, h * 1.0, w, h * 0.85);
    } else {
      path.moveTo(0, h * 0.85);
      path.cubicTo(w * 0.35, -h * 0.15, w * 0.95, h * 0.05, w, h * 0.52);
      path.cubicTo(w * 0.88, h * 1.05, w * 0.32, h * 1.0, 0, h * 0.85);
    }
    path.close();

    final fillPaint = Paint()
      ..color = const Color(0xFFF3F6FB).withValues(alpha: opacity)
      ..style = PaintingStyle.fill;
    final borderPaint = Paint()
      ..color = const Color(0xFFBAC7DC).withValues(alpha: opacity * 0.65)
      ..strokeWidth = 0.75
      ..style = PaintingStyle.stroke;

    canvas.drawPath(path, fillPaint);
    canvas.drawPath(path, borderPaint);
  }

  @override
  bool shouldRepaint(_SoftInsectWingPainter oldDelegate) =>
      oldDelegate.opacity != opacity || oldDelegate.isLeft != isLeft;
}

/// Draws a soft, fading trail of air dots behind the ladybug (fades out naturally).
class _FadingTrailPainter extends CustomPainter {
  const _FadingTrailPainter({
    required this.metric,
    required this.progress,
    required this.fadeAfterLand,
  });

  final PathMetric metric;
  final double progress;
  final double fadeAfterLand;

  @override
  void paint(Canvas canvas, Size size) {
    if (fadeAfterLand <= 0.01) return;
    final head = metric.length * progress;
    if (head <= 4) return;

    const tailLength = 105.0;
    final tailStart = math.max(0.0, head - tailLength);
    const step = 10.0;

    for (double d = tailStart; d < head - 4; d += step) {
      final tangent = metric.getTangentForOffset(d);
      if (tangent == null) continue;
      final t = ((d - tailStart) / tailLength).clamp(0.0, 1.0);
      final alpha = t * 0.48 * fadeAfterLand;
      final dotRadius = 1.2 + t * 1.3;
      final paint = Paint()
        ..color = KreyolaColors.blue.withValues(alpha: alpha)
        ..style = PaintingStyle.fill;
      canvas.drawCircle(tangent.position, dotRadius, paint);
    }
  }

  @override
  bool shouldRepaint(_FadingTrailPainter oldDelegate) =>
      oldDelegate.progress != progress ||
      oldDelegate.fadeAfterLand != fadeAfterLand;
}

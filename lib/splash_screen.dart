import 'dart:math' as math;
import 'dart:ui';

import 'package:flutter/material.dart';
import 'theme.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({required this.onFinished, super.key});

  final VoidCallback onFinished;

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  static const Color _kreyoBlue = KreyolaColors.blue;
  static const Color _laRed = Color(0xFFE61E1E);

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 4200),
    )..forward();

    Future.delayed(const Duration(milliseconds: 5400), () {
      if (mounted) widget.onFinished();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  /// Builds a looping flight path starting on the left and landing at (0, 0),
  /// where (0, 0) is the center-top of the letter 'l' in "Kreyola".
  Path _buildFlightPath() {
    return Path()
      ..moveTo(-215, -35)
      ..cubicTo(-185, -135, -105, -140, -105, -68)
      ..cubicTo(-105, -12, -165, -24, -135, -82)
      ..cubicTo(-102, -135, -35, -92, 0, 0);
  }

  @override
  Widget build(BuildContext context) {
    const wordStyle = TextStyle(
      fontFamily: 'Nunito',
      fontSize: 58,
      fontWeight: FontWeight.w800,
      letterSpacing: -1.4,
      height: 1.0,
    );

    final flightPath = _buildFlightPath();
    final metric = flightPath.computeMetrics().first;

    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Center(
          child: AnimatedBuilder(
            animation: _controller,
            builder: (context, _) {
              final t = _controller.value;

              // Phase 1 (0.0 -> 0.68): Ladybug flies from the left along the loop to 'l'.
              final flyT = (t / 0.68).clamp(0.0, 1.0);
              final easeFly = Curves.easeInOutCubic.transform(flyT);

              final tangent =
                  metric.getTangentForOffset(metric.length * easeFly);
              final pos = tangent?.position ?? Offset.zero;

              // Gentle tilt during flight that levels smoothly to 0 on landing.
              final rawAngle = tangent != null ? -tangent.angle : 0.0;
              final bankAngle = (1.0 - easeFly) * (rawAngle * 0.25);

              // Scale: approaches smoothly and settles to 1.0.
              final flightScale = flyT < 0.75
                  ? 0.78 + (flyT / 0.75) * 0.28
                  : 1.06 - ((flyT - 0.75) / 0.25) * 0.06;

              // Phase 2 (0.68 -> 0.82): Landing cushion on the 'l'.
              final landT = ((t - 0.68) / 0.14).clamp(0.0, 1.0);
              final squash = landT > 0.0 && landT < 1.0
                  ? 1.0 - math.sin(landT * math.pi) * 0.09
                  : 1.0;

              // Wing-flapping during flight (fades out right at touchdown).
              final flapEnvelope = (1.0 - ((flyT - 0.88) / 0.12).clamp(0.0, 1.0));
              final flapWave = math.sin(t * math.pi * 44) * flapEnvelope;
              final flapSpread = flapWave.abs();
              final wingScaleX = 1.0 + flapWave * 0.12;
              final wingScaleY = 1.0 - flapWave * 0.08;
              final flapHoverY = flapWave * -1.8;

              // Contact shadow appears right before touchdown.
              final shadowOpacity = ((t - 0.56) / 0.14).clamp(0.0, 1.0) * 0.18;

              // Phase 3 (0.68 -> 0.88): 'la' shifts smoothly from blue to red on contact.
              final colorT = Curves.easeOutCubic.transform(
                ((t - 0.68) / 0.20).clamp(0.0, 1.0),
              );
              final laColor = Color.lerp(_kreyoBlue, _laRed, colorT)!;

              // Subtle touchdown ripple on 'l'.
              final rippleT = ((t - 0.68) / 0.24).clamp(0.0, 1.0);
              final rippleOpacity =
                  rippleT > 0.0 && rippleT < 1.0 ? (1.0 - rippleT) * 0.35 : 0.0;

              // Trail gently softens after landing.
              final trailOpacity = t > 0.78
                  ? (1.0 - ((t - 0.78) / 0.22).clamp(0.0, 1.0) * 0.55)
                  : 1.0;

              // Tagline smooth entrance.
              final tagT = Curves.easeOut.transform(
                ((t - 0.58) / 0.28).clamp(0.0, 1.0),
              );

              return Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const SizedBox(height: 54),
                  Row(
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
                          Text('l', style: wordStyle.copyWith(color: laColor)),
                          // Dotted flight trail behind the ladybug, anchored to 'l'
                          Positioned(
                            top: -18,
                            left: 9,
                            child: CustomPaint(
                              painter: _FlightTrailPainter(
                                metric: metric,
                                progress: easeFly,
                                opacity: trailOpacity,
                              ),
                            ),
                          ),
                          // Subtle touchdown ripple on top of 'l'
                          if (rippleOpacity > 0)
                            Positioned(
                              top: -12 - (rippleT * 14),
                              child: Container(
                                width: 22 + (rippleT * 28),
                                height: 10 + (rippleT * 12),
                                decoration: BoxDecoration(
                                  borderRadius: BorderRadius.circular(20),
                                  border: Border.all(
                                    color: _laRed.withValues(
                                      alpha: rippleOpacity,
                                    ),
                                    width: 2,
                                  ),
                                ),
                              ),
                            ),
                          // Soft physical contact shadow on top of 'l'
                          if (shadowOpacity > 0)
                            Positioned(
                              top: -1,
                              child: Container(
                                width: 22 * (1.25 - easeFly * 0.25),
                                height: 5,
                                decoration: BoxDecoration(
                                  color: Colors.black.withValues(
                                    alpha: shadowOpacity,
                                  ),
                                  borderRadius: BorderRadius.circular(10),
                                ),
                              ),
                            ),
                          // Flying ladybug centered on the path endpoint (0, 0)
                          Positioned(
                            top: -32 + pos.dy + flapHoverY,
                            left: -8 + pos.dx,
                            child: Opacity(
                              opacity: (t / 0.10).clamp(0.0, 1.0),
                              child: Transform.rotate(
                                angle: bankAngle,
                                child: Transform.scale(
                                  scaleX:
                                      flightScale * wingScaleX * (2.0 - squash),
                                  scaleY: flightScale * wingScaleY * squash,
                                  alignment: Alignment.bottomCenter,
                                  child: Stack(
                                    clipBehavior: Clip.none,
                                    alignment: Alignment.center,
                                    children: [
                                      if (flapEnvelope > 0.02) ...[
                                        Positioned(
                                          left: -9 - (flapSpread * 5),
                                          top: 5,
                                          child: Transform.rotate(
                                            angle: -0.45 - (flapWave * 0.35),
                                            child: _WingFlutter(
                                              opacity: 0.48 * flapEnvelope,
                                            ),
                                          ),
                                        ),
                                        Positioned(
                                          right: -9 - (flapSpread * 5),
                                          top: 5,
                                          child: Transform.rotate(
                                            angle: 0.45 + (flapWave * 0.35),
                                            child: _WingFlutter(
                                              opacity: 0.48 * flapEnvelope,
                                            ),
                                          ),
                                        ),
                                      ],
                                      Image.asset(
                                        'assets/images/coccinelle.png',
                                        width: 34,
                                        height: 34,
                                        fit: BoxFit.contain,
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                      Text('a', style: wordStyle.copyWith(color: laColor)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Opacity(
                    opacity: tagT,
                    child: Transform.translate(
                      offset: Offset(0, (1.0 - tagT) * 10),
                      child: Text(
                        'Aprann kreyòl ayisyen ak entèlijans atifisyèl',
                        textAlign: TextAlign.center,
                        style: AppText.body(
                          14,
                          color: KreyolaColors.muted,
                          weight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ),
                ],
              );
            },
          ),
        ),
      ),
    );
  }
}

class _WingFlutter extends StatelessWidget {
  const _WingFlutter({required this.opacity});

  final double opacity;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 16,
      height: 9,
      decoration: BoxDecoration(
        color: KreyolaColors.blueLight.withValues(alpha: opacity),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(
          color: KreyolaColors.blue.withValues(alpha: opacity * 0.65),
          width: 1,
        ),
      ),
    );
  }
}

class _FlightTrailPainter extends CustomPainter {
  const _FlightTrailPainter({
    required this.metric,
    required this.progress,
    required this.opacity,
  });

  final PathMetric metric;
  final double progress;
  final double opacity;

  @override
  void paint(Canvas canvas, Size size) {
    final drawLength = metric.length * progress;
    if (drawLength <= 1) return;

    final paint = Paint()
      ..color = KreyolaColors.blue.withValues(alpha: 0.45 * opacity)
      ..strokeWidth = 2.4
      ..strokeCap = StrokeCap.round
      ..style = PaintingStyle.stroke;

    const dashLength = 6.0;
    const gapLength = 6.0;
    double distance = 0;

    while (distance < drawLength) {
      final end = math.min(distance + dashLength, drawLength);
      final segment = metric.extractPath(distance, end);
      canvas.drawPath(segment, paint);
      distance += dashLength + gapLength;
    }
  }

  @override
  bool shouldRepaint(_FlightTrailPainter oldDelegate) =>
      oldDelegate.progress != progress || oldDelegate.opacity != opacity;
}

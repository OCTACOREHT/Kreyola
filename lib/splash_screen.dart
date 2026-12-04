import 'dart:math' as math;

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
      duration: const Duration(milliseconds: 2400),
    )..forward();

    Future.delayed(const Duration(milliseconds: 3200), () {
      if (mounted) widget.onFinished();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final wordStyle = const TextStyle(
      fontFamily: 'Nunito',
      fontSize: 58,
      fontWeight: FontWeight.w800,
      letterSpacing: -1.4,
      height: 1.0,
    );

    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Center(
          child: AnimatedBuilder(
            animation: _controller,
            builder: (context, _) {
              final t = _controller.value;

              // Phase 1 (0.0 -> 0.62): Smooth curved flight onto the top of 'l'.
              final flyT = (t / 0.62).clamp(0.0, 1.0);
              final easeFly = Curves.easeOutCubic.transform(flyT);

              // Quadratic Bezier curve from (-175, -135) -> control (-60, -165) -> (0, 0).
              final u = 1.0 - easeFly;
              final offsetX = (u * u * -175.0) + (2 * u * easeFly * -60.0);
              final offsetY = (u * u * -135.0) + (2 * u * easeFly * -165.0);

              // Scale: approaches from afar (0.68 -> 1.08 -> 1.0).
              final flightScale = flyT < 0.7
                  ? 0.68 + (flyT / 0.7) * 0.40
                  : 1.08 - ((flyT - 0.7) / 0.3) * 0.08;

              // Banking tilt during flight, leveling to 0 at touchdown.
              final bankAngle =
                  (1.0 - easeFly) *
                  (-0.28 + math.sin(flyT * math.pi * 4) * 0.10);

              // Phase 2 (0.62 -> 0.78): Physical landing cushion on the 'l'.
              final landT = ((t - 0.62) / 0.16).clamp(0.0, 1.0);
              final squash = landT > 0.0 && landT < 1.0
                  ? 1.0 - math.sin(landT * math.pi) * 0.09
                  : 1.0;

              // Contact shadow tightens & appears right as it touches down.
              final shadowOpacity = ((t - 0.48) / 0.16).clamp(0.0, 1.0) * 0.18;

              // Phase 3 (0.62 -> 0.84): 'la' shifts smoothly from blue to red on contact.
              final colorT = Curves.easeOutCubic.transform(
                ((t - 0.62) / 0.22).clamp(0.0, 1.0),
              );
              final laColor = Color.lerp(_kreyoBlue, _laRed, colorT)!;

              // Subtle contact ripple ring at touchdown.
              final rippleT = ((t - 0.62) / 0.28).clamp(0.0, 1.0);
              final rippleOpacity =
                  rippleT > 0.0 && rippleT < 1.0 ? (1.0 - rippleT) * 0.35 : 0.0;

              // Tagline smooth entrance.
              final tagT = Curves.easeOut.transform(
                ((t - 0.55) / 0.30).clamp(0.0, 1.0),
              );

              return Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const SizedBox(height: 36),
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
                          Text(
                            'l',
                            style: wordStyle.copyWith(color: laColor),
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
                          // Flying ladybug landing directly on the top of 'l'
                          Positioned(
                            top: -46 + offsetY,
                            left: -17 + offsetX,
                            child: Opacity(
                              opacity: (t / 0.12).clamp(0.0, 1.0),
                              child: Transform.rotate(
                                angle: bankAngle,
                                child: Transform.scale(
                                  scaleX: flightScale * (2.0 - squash),
                                  scaleY: flightScale * squash,
                                  alignment: Alignment.bottomCenter,
                                  child: Image.asset(
                                    'assets/images/coccinelle.png',
                                    width: 52,
                                    height: 52,
                                    fit: BoxFit.contain,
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
                  const SizedBox(height: 14),
                  Opacity(
                    opacity: tagT,
                    child: Transform.translate(
                      offset: Offset(0, (1.0 - tagT) * 10),
                      child: Text(
                        'Aprann kreyòl ayisyen ak entèlijans atifisyèl',
                        textAlign: TextAlign.center,
                        style: AppText.body(
                          15,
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

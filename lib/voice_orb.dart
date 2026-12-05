import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'theme.dart';

/// An animated visual identity for KREYOLA's voice assistant.
class VoiceOrb extends StatefulWidget {
  const VoiceOrb({this.size = 196, this.isSpeaking = false, super.key});

  final double size;
  final bool isSpeaking;

  @override
  State<VoiceOrb> createState() => _VoiceOrbState();
}

class _VoiceOrbState extends State<VoiceOrb>
    with SingleTickerProviderStateMixin {
  late final AnimationController _motion = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 650),
  );

  @override
  void initState() {
    super.initState();
    _syncMotion();
  }

  @override
  void didUpdateWidget(covariant VoiceOrb oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.isSpeaking != widget.isSpeaking) _syncMotion();
  }

  void _syncMotion() {
    if (widget.isSpeaking) {
      _motion.repeat(reverse: true);
    } else {
      _motion
        ..stop()
        ..value = 0;
    }
  }

  @override
  void dispose() {
    _motion.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: 'Asistan vwa KREYOLA',
      child: SizedBox.square(
        dimension: widget.size,
        child: AnimatedBuilder(
          animation: _motion,
          builder: (context, child) {
            final phase = _motion.value * math.pi;
            final pulse = 1 + (math.sin(phase) * 0.035);

            return Transform.scale(
              scale: pulse,
              child: Transform.rotate(
                angle: math.sin(phase) * 0.035,
                child: DecoratedBox(
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: const SweepGradient(
                      colors: [
                        KreyolaColors.blue,
                        Color(0xFF35C7F2),
                        KreyolaColors.red,
                        Color(0xFF8A55F7),
                        KreyolaColors.blue,
                      ],
                      stops: [0, 0.28, 0.52, 0.76, 1],
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: KreyolaColors.blue.withValues(alpha: 0.2),
                        blurRadius: 30,
                        spreadRadius: 2,
                      ),
                      BoxShadow(
                        color: KreyolaColors.red.withValues(alpha: 0.12),
                        blurRadius: 26,
                        spreadRadius: 1,
                      ),
                    ],
                  ),
                  child: Padding(
                    padding: const EdgeInsets.all(7),
                    child: DecoratedBox(
                      decoration: const BoxDecoration(
                        shape: BoxShape.circle,
                        color: KreyolaColors.background,
                      ),
                      child: Center(
                        child: Container(
                          width: widget.size * 0.64,
                          height: widget.size * 0.64,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            gradient: const RadialGradient(
                              colors: [
                                Color(0xFF2869D2),
                                KreyolaColors.blueDark,
                              ],
                            ),
                            boxShadow: [
                              BoxShadow(
                                color: KreyolaColors.blue.withValues(
                                  alpha: 0.3,
                                ),
                                blurRadius: 24,
                                spreadRadius: 2,
                              ),
                            ],
                          ),
                          child: const Icon(
                            Icons.graphic_eq_rounded,
                            color: Colors.white,
                            size: 56,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}

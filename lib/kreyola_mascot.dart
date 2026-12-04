import 'package:flutter/material.dart';
import 'theme.dart';

/// Affiche uniquement la coccinelle (sans le texte "Kreyola").
class KreyolaMascot extends StatelessWidget {
  const KreyolaMascot({
    this.size = 48,
    this.backgroundColor = Colors.white,
    this.borderRadius,
    this.circular = false,
    super.key,
  });

  final double size;
  final Color backgroundColor;
  final BorderRadius? borderRadius;
  final bool circular;

  @override
  Widget build(BuildContext context) {
    final image = Image.asset(
      'assets/images/coccinelle.png',
      fit: BoxFit.contain,
    );

    if (circular) {
      return Container(
        width: size,
        height: size,
        padding: EdgeInsets.all(size * 0.06),
        decoration: BoxDecoration(
          color: backgroundColor,
          shape: BoxShape.circle,
          border: Border.all(color: KreyolaColors.border, width: 1.5),
        ),
        child: ClipOval(child: image),
      );
    }

    final radius = borderRadius ?? BorderRadius.circular(size * 0.28);
    return Container(
      width: size,
      height: size,
      padding: EdgeInsets.all(size * 0.06),
      decoration: BoxDecoration(
        color: backgroundColor,
        borderRadius: radius,
        border: Border.all(color: KreyolaColors.border, width: 1.5),
      ),
      child: ClipRRect(borderRadius: radius, child: image),
    );
  }
}

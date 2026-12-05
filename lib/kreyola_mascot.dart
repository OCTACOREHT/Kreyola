import 'package:flutter/material.dart';
import 'theme.dart';

/// Affiche uniquement la coccinelle (sans le texte "Kreyola") dans un squircle.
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
          border: Border.all(color: KreyolaColors.border, width: 1.4),
        ),
        child: ClipOval(child: image),
      );
    }

    final shape = kreyolaSquircle(
      size * 0.30,
      borderColor: KreyolaColors.border,
    );
    return Container(
      width: size,
      height: size,
      padding: EdgeInsets.all(size * 0.06),
      decoration: ShapeDecoration(color: backgroundColor, shape: shape),
      child: ClipPath(
        clipper: ShapeBorderClipper(shape: shape),
        child: image,
      ),
    );
  }
}

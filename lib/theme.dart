import 'package:flutter/material.dart';

class KreyolaColors {
  static const background = Color(0xFFF7FAFF);
  static const surface = Colors.white;
  static const text = Color(0xFF0F1E36);
  static const muted = Color(0xFF5A6B84);
  static const softMuted = Color(0xFF8FA0B8);
  static const border = Color(0xFFDDE6F2);

  static const blue = Color(0xFF0047AB);
  static const blueDark = Color(0xFF00317A);
  static const blueLight = Color(0xFFEAF2FF);
  static const blueAccent = Color(0xFF1D6FE8);

  static const green = Color(0xFF16A34A);
  static const red = Color(0xFFE11D48);
}

/// Squircle (superellipse) border used consistently across cards, buttons & badges.
ContinuousRectangleBorder kreyolaSquircle(
  double radius, {
  Color? borderColor,
  double width = 1.4,
}) {
  return ContinuousRectangleBorder(
    borderRadius: BorderRadius.circular(radius * 1.45),
    side: borderColor == null
        ? BorderSide.none
        : BorderSide(color: borderColor, width: width),
  );
}

class AppText {
  static TextStyle heading(double size, {Color color = KreyolaColors.text}) =>
      TextStyle(
        fontFamily: 'Nunito',
        fontSize: size,
        color: color,
        fontWeight: FontWeight.w700,
        height: 1.18,
        letterSpacing: -0.25,
      );

  static TextStyle body(
    double size, {
    Color color = KreyolaColors.text,
    FontWeight weight = FontWeight.w500,
    double height = 1.32,
    double letterSpacing = 0,
  }) =>
      TextStyle(
        fontFamily: 'Nunito',
        fontSize: size,
        color: color,
        fontWeight: weight,
        height: height,
        letterSpacing: letterSpacing,
      );
}

import 'package:flutter/widgets.dart';

/// Placeholder for platforms that use the native WebView implementation.
class ReactOrbFrame extends StatelessWidget {
  const ReactOrbFrame({required this.size, required this.isSpeaking, super.key});

  final double size;
  final bool isSpeaking;

  @override
  Widget build(BuildContext context) => SizedBox.square(dimension: size);
}

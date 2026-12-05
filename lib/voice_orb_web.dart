import 'dart:html' as html;
import 'dart:ui_web' as ui_web;

import 'package:flutter/material.dart';

/// Embeds the locally bundled React orb on Flutter Web.
class ReactOrbFrame extends StatefulWidget {
  const ReactOrbFrame({required this.size, required this.isSpeaking, super.key});

  final double size;
  final bool isSpeaking;

  @override
  State<ReactOrbFrame> createState() => _ReactOrbFrameState();
}

class _ReactOrbFrameState extends State<ReactOrbFrame> {
  late final String _viewType;
  late final html.IFrameElement _frame;
  String get _frameUrl => Uri.parse(html.document.baseUri!)
      .resolve('assets/assets/orb_ui/index.html')
      .replace(fragment: widget.isSpeaking ? 'speaking' : 'idle')
      .toString();

  @override
  void initState() {
    super.initState();
    _viewType = 'kreyola-react-orb-${identityHashCode(this)}';
    _frame = html.IFrameElement()
      ..src = _frameUrl
      ..title = 'Asistan vwa KREYOLA'
      ..setAttribute('allow', 'autoplay')
      ..style.border = '0'
      ..style.width = '100%'
      ..style.height = '100%'
      ..style.backgroundColor = 'transparent';

    ui_web.platformViewRegistry.registerViewFactory(
      _viewType,
      (int viewId) => _frame,
    );
  }

  @override
  void didUpdateWidget(covariant ReactOrbFrame oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.isSpeaking != widget.isSpeaking) _frame.src = _frameUrl;
  }

  @override
  Widget build(BuildContext context) => Semantics(
        label: 'Asistan vwa KREYOLA',
        child: SizedBox.square(
          dimension: widget.size,
          child: HtmlElementView(viewType: _viewType),
        ),
      );
}

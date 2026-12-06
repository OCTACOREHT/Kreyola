import 'dart:convert';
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
  String _frameUrlFor(bool isSpeaking) => Uri.parse(html.document.baseUri!)
      .resolve('assets/assets/orb_ui/index.html')
      .replace(fragment: isSpeaking ? 'speaking' : 'idle')
      .toString();

  void _sendSignal() {
    _frame.contentWindow?.postMessage(
      jsonEncode(<String, Object>{
        'type': 'kreyola-orb-signal',
        'state': widget.isSpeaking ? 'speaking' : 'idle',
        'volume': widget.isSpeaking ? 0.72 : 0,
      }),
      '*',
    );
  }

  @override
  void initState() {
    super.initState();
    _viewType = 'kreyola-react-orb-${identityHashCode(this)}';
    _frame = html.IFrameElement()
      ..title = 'Asistan vwa KREYOLA'
      ..setAttribute('allow', 'autoplay')
      ..style.border = '0'
      ..style.width = '100%'
      ..style.height = '100%'
      ..style.pointerEvents = 'none'
      ..style.backgroundColor = 'transparent';
    _frame.onLoad.listen((_) => _sendSignal());
    _frame.src = _frameUrlFor(widget.isSpeaking);

    ui_web.platformViewRegistry.registerViewFactory(
      _viewType,
      (int viewId) => _frame,
    );
  }

  @override
  void didUpdateWidget(covariant ReactOrbFrame oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.isSpeaking != widget.isSpeaking) _sendSignal();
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

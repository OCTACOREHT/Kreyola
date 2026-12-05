import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

import 'voice_orb_web_stub.dart'
    if (dart.library.html) 'voice_orb_web.dart' as web_orb;

/// Displays the bundled React orb-ui component inside a transparent WebView.
/// The React component is bundled with the app so it works offline.
class VoiceOrb extends StatefulWidget {
  const VoiceOrb({this.size = 196, this.isSpeaking = false, super.key});

  final double size;
  final bool isSpeaking;

  @override
  State<VoiceOrb> createState() => _VoiceOrbState();
}

class _VoiceOrbState extends State<VoiceOrb> {
  WebViewController? _controller;
  bool _reactReady = false;
  bool _failed = false;

  bool get _supportsWebView => !kIsWeb &&
      defaultTargetPlatform != TargetPlatform.windows &&
      defaultTargetPlatform != TargetPlatform.linux;

  @override
  void initState() {
    super.initState();
    if (_supportsWebView) {
      _controller = WebViewController()
        ..setJavaScriptMode(JavaScriptMode.unrestricted)
        ..setBackgroundColor(Colors.transparent)
        ..setNavigationDelegate(
          NavigationDelegate(
            onPageFinished: (_) async {
              await Future<void>.delayed(const Duration(milliseconds: 80));
              if (!mounted) return;
              setState(() => _reactReady = true);
              _sendSignal();
            },
            onWebResourceError: (error) {
              if (error.isForMainFrame == true && mounted) {
                setState(() => _failed = true);
              }
            },
          ),
        )
        ..loadFlutterAsset('assets/orb_ui/index.html');
    }
  }

  @override
  void didUpdateWidget(covariant VoiceOrb oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.isSpeaking != widget.isSpeaking) _sendSignal();
  }

  void _sendSignal() {
    if (!_reactReady) return;
    final state = widget.isSpeaking ? 'speaking' : 'idle';
    final volume = widget.isSpeaking ? 0.72 : 0;
    unawaited(
      _controller?.runJavaScript(
            'window.setOrbSignal?.("$state", $volume);',
          ) ??
          Future<void>.value(),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (kIsWeb) {
      return web_orb.ReactOrbFrame(
        size: widget.size,
        isSpeaking: widget.isSpeaking,
      );
    }
    final controller = _controller;
    return Semantics(
      label: 'Asistan vwa KREYOLA',
      child: SizedBox.square(
        dimension: widget.size,
        child: controller == null || _failed
            ? const SizedBox.expand()
            : ClipRect(
                child: WebViewWidget(controller: controller),
              ),
      ),
    );
  }
}

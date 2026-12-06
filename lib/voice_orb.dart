import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

import 'voice_orb_web_stub.dart'
    if (dart.library.html) 'voice_orb_web.dart' as web_orb;

/// Displays the bundled Three.js orb inside a transparent WebView.
/// The scene is bundled with the app so it works offline.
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
            ? _FallbackOrb(isSpeaking: widget.isSpeaking)
            : ClipRect(
                child: WebViewWidget(controller: controller),
              ),
      ),
    );
  }
}

/// Keeps the assistant visible on desktop and when a WebView cannot load.
class _FallbackOrb extends StatefulWidget {
  const _FallbackOrb({required this.isSpeaking});

  final bool isSpeaking;

  @override
  State<_FallbackOrb> createState() => _FallbackOrbState();
}

class _FallbackOrbState extends State<_FallbackOrb>
    with SingleTickerProviderStateMixin {
  late final AnimationController _breath = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 2800),
  );

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (MediaQuery.disableAnimationsOf(context)) {
      _breath.stop();
    } else if (!_breath.isAnimating) {
      _breath.repeat(reverse: true);
    }
  }

  @override
  void dispose() {
    _breath.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reduceMotion = MediaQuery.disableAnimationsOf(context);
    return AnimatedBuilder(
      animation: _breath,
      builder: (context, child) {
        final breath = reduceMotion ? 0.5 : _breath.value;
        final scale = 0.95 + breath * 0.04 + (widget.isSpeaking ? 0.04 : 0);
        return Center(
          child: FractionallySizedBox(
            widthFactor: 0.7,
            heightFactor: 0.7,
            child: Transform.scale(scale: scale, child: child),
          ),
        );
      },
      child: DecoratedBox(
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          gradient: const RadialGradient(
            center: Alignment(-0.35, -0.4),
            radius: 0.9,
            colors: [
              Color(0xFFBDF6FF),
              Color(0xFF91D6F8),
              Color(0xFF62B2E9),
              Color(0xFF438CCF),
            ],
            stops: [0, 0.3, 0.68, 1],
          ),
        ),
      ),
    );
  }
}

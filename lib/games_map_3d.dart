import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;

import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

import 'games_map_web_stub.dart' show GameMapNode;
import 'games_map_web_stub.dart'
    if (dart.library.js_interop) 'games_map_web.dart' as web_map;
import 'sound_service.dart';
import 'theme.dart';

export 'games_map_web_stub.dart' show GameMapNode;

/// Interactive Three.js 3D progression board for KREYOLA practice games.
/// Shows an instant Flutter tabletop path immediately while Three.js warms up,
/// and falls back gracefully if WebGL/WebView is unavailable.
class KreyolaGamesMap3D extends StatefulWidget {
  const KreyolaGamesMap3D({
    required this.title,
    required this.nodes,
    required this.onSelectNode,
    this.onLockedNode,
    super.key,
  });

  final String title;
  final List<GameMapNode> nodes;
  final ValueChanged<int> onSelectNode;
  final ValueChanged<int>? onLockedNode;

  @override
  State<KreyolaGamesMap3D> createState() => _KreyolaGamesMap3DState();
}

class _KreyolaGamesMap3DState extends State<KreyolaGamesMap3D> {
  static final Set<Factory<OneSequenceGestureRecognizer>> _mapGestures = {
    const Factory<OneSequenceGestureRecognizer>(EagerGestureRecognizer.new),
  };

  WebViewController? _controller;
  Timer? _mobileWatchdog;
  bool _threeReady = false;
  bool _failed = false;
  String? _lastSentPayload;

  bool get _supportsWebView =>
      !kIsWeb &&
      defaultTargetPlatform != TargetPlatform.windows &&
      defaultTargetPlatform != TargetPlatform.linux;

  @override
  void initState() {
    super.initState();
    if (_supportsWebView) {
      _initWebView();
    }
  }

  void _initWebView() {
    try {
      final controller = WebViewController()
        ..setJavaScriptMode(JavaScriptMode.unrestricted)
        ..setBackgroundColor(KreyolaColors.background)
        ..addJavaScriptChannel(
          'KreyolaMapBridge',
          onMessageReceived: _handleJsMessage,
        )
        ..setNavigationDelegate(
          NavigationDelegate(
            onPageFinished: (_) {
              _pushDataToWebView(force: true);
            },
            onWebResourceError: (error) {
              if (error.isForMainFrame == true && mounted) {
                setState(() => _failed = true);
              }
            },
          ),
        )
        ..loadFlutterAsset('assets/games_map/index.html');
      _controller = controller;
      _mobileWatchdog = Timer(const Duration(milliseconds: 3500), () {
        if (mounted && !_threeReady) {
          setState(() => _failed = true);
        }
      });
    } catch (_) {
      _failed = true;
    }
  }

  @override
  void didUpdateWidget(covariant KreyolaGamesMap3D oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.nodes != widget.nodes || oldWidget.title != widget.title) {
      _pushDataToWebView();
    }
  }

  @override
  void dispose() {
    _mobileWatchdog?.cancel();
    super.dispose();
  }

  void _pushDataToWebView({bool force = false}) {
    final controller = _controller;
    if (controller == null || _failed) return;
    final payload = jsonEncode(<String, Object>{
      'title': widget.title,
      'nodes': [for (final n in widget.nodes) n.toJson()],
    });
    if (!force && payload == _lastSentPayload) return;
    _lastSentPayload = payload;
    unawaited(
      controller.runJavaScript('window.setKreyolaMapData?.($payload);'),
    );
  }

  void _handleJsMessage(JavaScriptMessage message) {
    try {
      final decoded = jsonDecode(message.message);
      if (decoded is! Map) return;
      final type = decoded['type'];
      if (type == 'ready') {
        _mobileWatchdog?.cancel();
        _pushDataToWebView(force: true);
        if (mounted && !_threeReady) {
          setState(() => _threeReady = true);
        }
      } else if (type == 'select') {
        final id = (decoded['id'] as num?)?.toInt();
        if (id != null) widget.onSelectNode(id);
      } else if (type == 'locked') {
        final id = (decoded['id'] as num?)?.toInt();
        if (id != null) widget.onLockedNode?.call(id);
      } else if (type == 'error' && mounted) {
        _mobileWatchdog?.cancel();
        setState(() => _failed = true);
      }
    } catch (_) {}
  }

  @override
  Widget build(BuildContext context) {
    final fallback = _FallbackTabletopMap(
      nodes: widget.nodes,
      onSelectNode: widget.onSelectNode,
      onLockedNode: widget.onLockedNode,
    );

    if (kIsWeb && !_failed) {
      return Stack(
        fit: StackFit.expand,
        children: [
          if (!_threeReady) fallback,
          web_map.GamesMapWebFrame(
            title: widget.title,
            nodes: widget.nodes,
            onSelectNode: widget.onSelectNode,
            onLockedNode: widget.onLockedNode,
            onReady: () {
              if (mounted && !_threeReady) setState(() => _threeReady = true);
            },
            onUnavailable: () {
              if (mounted) setState(() => _failed = true);
            },
          ),
        ],
      );
    }

    final controller = _controller;
    if (controller == null || _failed) {
      return fallback;
    }

    return Semantics(
      label: 'Kat 3D ${widget.title}',
      child: ClipRRect(
        borderRadius: BorderRadius.circular(22),
        child: Stack(
          fit: StackFit.expand,
          children: [
            WebViewWidget(
              controller: controller,
              gestureRecognizers: _mapGestures,
            ),
            if (!_threeReady) fallback,
          ],
        ),
      ),
    );
  }
}

/// Clean Kreyola tabletop fallback rendered immediately while 3D warms up or on desktop/tests.
class _FallbackTabletopMap extends StatelessWidget {
  const _FallbackTabletopMap({
    required this.nodes,
    required this.onSelectNode,
    this.onLockedNode,
  });

  final List<GameMapNode> nodes;
  final ValueChanged<int> onSelectNode;
  final ValueChanged<int>? onLockedNode;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: KreyolaColors.background,
        borderRadius: BorderRadius.circular(22),
        border: Border.all(color: KreyolaColors.border, width: 1.4),
      ),
      child: ListView.builder(
        padding: const EdgeInsets.symmetric(vertical: 20, horizontal: 16),
        itemCount: nodes.length,
        itemBuilder: (context, index) {
          final node = nodes[index];
          final wave = math.sin(index * 0.92) * 58;
          return Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: Center(
              child: Transform.translate(
                offset: Offset(wave, 0),
                child: _FallbackNodePedestal(
                  node: node,
                  onTap: () {
                    if (node.isLocked) {
                      KreyolaSound.wrong();
                      onLockedNode?.call(node.id);
                    } else {
                      KreyolaSound.tap();
                      onSelectNode(node.id);
                    }
                  },
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}

class _FallbackNodePedestal extends StatelessWidget {
  const _FallbackNodePedestal({required this.node, required this.onTap});

  final GameMapNode node;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final Color fill = node.isCompleted
        ? KreyolaColors.green
        : node.isCurrent
        ? KreyolaColors.blue
        : node.isLocked
        ? const Color(0xFFE2E8F0)
        : KreyolaColors.blueLight;
    final Color shadowColor = node.isCompleted
        ? const Color(0xFF15803D)
        : node.isCurrent
        ? KreyolaColors.blueDark
        : node.isLocked
        ? const Color(0xFFCBD5E1)
        : KreyolaColors.blue;
    final Color fg = node.isCompleted || node.isCurrent
        ? Colors.white
        : node.isLocked
        ? KreyolaColors.muted
        : KreyolaColors.blue;

    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(22),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 12),
        decoration: BoxDecoration(
          color: fill,
          borderRadius: BorderRadius.circular(22),
          boxShadow: [
            BoxShadow(
              color: shadowColor,
              offset: const Offset(0, 5),
              blurRadius: 0,
            ),
          ],
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              node.isCompleted
                  ? Icons.check_circle_rounded
                  : node.isLocked
                  ? Icons.lock_rounded
                  : Icons.play_circle_fill_rounded,
              color: fg,
              size: 20,
            ),
            const SizedBox(width: 8),
            Text(
              node.label,
              style: AppText.heading(15, color: fg),
            ),
            if (node.isCurrent) ...[
              const SizedBox(width: 8),
              Container(
                width: 8,
                height: 8,
                decoration: const BoxDecoration(
                  color: KreyolaColors.red,
                  shape: BoxShape.circle,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

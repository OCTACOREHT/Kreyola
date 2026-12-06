import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'dart:ui_web' as ui_web;

import 'package:flutter/material.dart';
import 'package:web/web.dart' as web;

import 'games_map_web_stub.dart' show GameMapNode;

export 'games_map_web_stub.dart' show GameMapNode;

/// Embeds the locally bundled Three.js 3D games map on Flutter Web.
class GamesMapWebFrame extends StatefulWidget {
  const GamesMapWebFrame({
    required this.title,
    required this.nodes,
    required this.onSelectNode,
    this.onLockedNode,
    this.onReady,
    this.onUnavailable,
    super.key,
  });

  final String title;
  final List<GameMapNode> nodes;
  final ValueChanged<int> onSelectNode;
  final ValueChanged<int>? onLockedNode;
  final VoidCallback? onReady;
  final VoidCallback? onUnavailable;

  @override
  State<GamesMapWebFrame> createState() => _GamesMapWebFrameState();
}

class _GamesMapWebFrameState extends State<GamesMapWebFrame> {
  late final String _viewType;
  late final web.HTMLIFrameElement _frame;
  StreamSubscription<web.MessageEvent>? _messageSub;
  Timer? _readyWatchdog;
  bool _receivedReady = false;
  String? _lastSentPayload;

  String _encodedPayload({String type = 'kreyola-map-data'}) => jsonEncode(
    <String, Object>{
      'type': type,
      'title': widget.title,
      'nodes': [for (final n in widget.nodes) n.toJson()],
    },
  );

  String _buildInitialUrl() {
    final initial = _encodedPayload();
    _lastSentPayload = initial;
    final base = Uri.parse(web.document.baseURI)
        .resolve('assets/assets/games_map/index.html');
    final dataFragment = 'data=${Uri.encodeComponent(initial)}';
    return base.replace(fragment: dataFragment).toString();
  }

  void _sendMapData({bool force = false}) {
    final payload = _encodedPayload();
    if (!force && payload == _lastSentPayload) return;
    _lastSentPayload = payload;
    _frame.contentWindow?.postMessage(payload.toJS, '*'.toJS);
  }

  void _handleWindowMessage(web.MessageEvent event) {
    if (event.source != _frame.contentWindow) return;
    final raw = event.data?.dartify();
    dynamic data = raw;
    if (raw is String) {
      try {
        data = jsonDecode(raw);
      } catch (_) {
        return;
      }
    }
    if (data is! Map) return;
    if (data['source'] != 'kreyola-games-map') return;

    final type = data['type'];
    if (type == 'ready') {
      _receivedReady = true;
      _readyWatchdog?.cancel();
      _frame.style.opacity = '1';
      _frame.style.pointerEvents = 'auto';
      widget.onReady?.call();
      _sendMapData();
    } else if (type == 'select') {
      final id = (data['id'] as num?)?.toInt();
      if (id != null) widget.onSelectNode(id);
    } else if (type == 'locked') {
      final id = (data['id'] as num?)?.toInt();
      if (id != null) widget.onLockedNode?.call(id);
    } else if (type == 'error') {
      _readyWatchdog?.cancel();
      widget.onUnavailable?.call();
    }
  }

  @override
  void initState() {
    super.initState();
    _viewType = 'kreyola-games-map-${identityHashCode(this)}';
    _frame = web.HTMLIFrameElement()
      ..title = widget.title
      ..style.border = '1px solid #dde6f2'
      ..style.borderRadius = '22px'
      ..style.overflow = 'hidden'
      ..style.display = 'block'
      ..style.width = '100%'
      ..style.height = '100%'
      ..style.opacity = '0'
      ..style.pointerEvents = 'none'
      ..style.transition = 'opacity 180ms ease-out'
      ..style.backgroundColor = '#f7faff';
    _frame.onLoad.listen((_) => _sendMapData());
    _frame.src = _buildInitialUrl();

    _messageSub = web.window.onMessage.listen(_handleWindowMessage);
    _readyWatchdog = Timer(const Duration(milliseconds: 3000), () {
      if (mounted && !_receivedReady) {
        widget.onUnavailable?.call();
      }
    });

    ui_web.platformViewRegistry.registerViewFactory(
      _viewType,
      (int viewId) => _frame,
    );
  }

  @override
  void didUpdateWidget(covariant GamesMapWebFrame oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.nodes != widget.nodes || oldWidget.title != widget.title) {
      _sendMapData();
    }
  }

  @override
  void dispose() {
    _readyWatchdog?.cancel();
    _messageSub?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Semantics(
    label: 'Kat 3D ${widget.title}',
    child: SizedBox.expand(
      child: HtmlElementView(viewType: _viewType),
    ),
  );
}

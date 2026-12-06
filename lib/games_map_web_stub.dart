import 'package:flutter/widgets.dart';

/// Node descriptor sent between Flutter and the Three.js games map.
class GameMapNode {
  const GameMapNode({
    required this.id,
    required this.label,
    required this.status,
    this.xp = 20,
  });

  final int id;
  final String label;

  /// One of: `'completed'`, `'current'`, `'unlocked'`, `'locked'`.
  final String status;
  final int xp;

  bool get isLocked => status == 'locked';
  bool get isCompleted => status == 'completed';
  bool get isCurrent => status == 'current';

  Map<String, Object> toJson() => <String, Object>{
    'id': id,
    'label': label,
    'status': status,
    'xp': xp,
  };
}

/// Placeholder for non-web platforms that use the native WebView implementation.
class GamesMapWebFrame extends StatelessWidget {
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
  Widget build(BuildContext context) => const SizedBox.shrink();
}

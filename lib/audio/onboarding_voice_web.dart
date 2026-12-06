import 'dart:async';
import 'dart:html' as html;
import 'dart:typed_data';

/// A single media element keeps its playback permission across prompt changes.
class OnboardingVoicePlayer {
  OnboardingVoicePlayer({required this.onPlayingChanged, this.onError}) {
    _player
      ..preload = 'auto'
      ..setAttribute('playsinline', '')
      ..setAttribute('webkit-playsinline', '');
    _subscriptions.addAll([
      _player.onPlaying.listen((_) => _notifyPlaying(true)),
      _player.onPause.listen((_) => _notifyPlaying(false)),
      _player.onEnded.listen((_) => _notifyPlaying(false)),
      _player.onError.listen((_) {
        if (!_disposed) onError?.call();
      }),
    ]);
  }

  final void Function(bool) onPlayingChanged;
  final void Function()? onError;
  final html.AudioElement _player = html.AudioElement();
  final List<StreamSubscription<html.Event>> _subscriptions = [];
  String? _objectUrl;
  bool _disposed = false;

  void _notifyPlaying(bool playing) {
    if (!_disposed) onPlayingChanged(playing);
  }

  /// Prepares a prompt while retaining the same HTML audio element.
  void setSource(Uint8List bytes) {
    if (_disposed) throw StateError('Voice player has been disposed.');
    if (bytes.isEmpty) throw const FormatException('Fichye odyo vid.');

    stop();
    final previousUrl = _objectUrl;
    _objectUrl = html.Url.createObjectUrlFromBlob(html.Blob([bytes], 'audio/wav'));
    _player.src = _objectUrl!;
    _player.load();
    if (previousUrl != null) html.Url.revokeObjectUrl(previousUrl);
  }

  /// Calls the browser's play() immediately, before any async boundary.
  /// The caller must invoke this directly inside the user gesture handler.
  Future<void> playFromGesture() {
    if (_disposed || _objectUrl == null) {
      return Future<void>.error(StateError('Voice prompt is not ready.'));
    }
    try {
      final result = _player.play();
      return result.then<void>((_) {});
    } catch (error, stackTrace) {
      return Future<void>.error(error, stackTrace);
    }
  }

  Future<void> play() => playFromGesture();

  void stop() {
    if (_disposed) return;
    _player.pause();
    try {
      if (_objectUrl != null) _player.currentTime = 0;
    } catch (_) {
      // A media source that is still loading may not be seekable yet.
    }
    _notifyPlaying(false);
  }

  void dispose() {
    if (_disposed) return;
    _disposed = true;
    _player.pause();
    for (final subscription in _subscriptions) {
      unawaited(subscription.cancel());
    }
    _player.removeAttribute('src');
    _player.load();
    final url = _objectUrl;
    if (url != null) html.Url.revokeObjectUrl(url);
    _objectUrl = null;
  }
}

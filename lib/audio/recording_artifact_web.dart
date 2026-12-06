import 'dart:js_interop';
import 'dart:typed_data';

import 'package:web/web.dart' as web;

Future<void> deleteRecordingArtifact(String path) async {
  if (path.startsWith('blob:')) web.URL.revokeObjectURL(path);
}

Future<Uint8List> readRecordingArtifact(String path) async {
  final response = await web.window.fetch(path.toJS).toDart;
  if (!response.ok) throw StateError('Could not read browser recording.');
  return (await response.bytes().toDart).toDart;
}

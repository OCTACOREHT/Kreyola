import 'package:flutter_test/flutter_test.dart';

import 'package:kreyola_app/dictionary_repository.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  testWidgets('loads reviewed corpus words from the bundled offline asset', (
    tester,
  ) async {
    final catalog = await tester.runAsync(() => DictionaryRepository().load());

    expect(catalog, isNotNull);
    expect(catalog!.words.length, greaterThan(500));

    final goche = catalog.words.firstWhere((word) => word.term == 'goche');
    expect(goche.definitions, contains('gaucher / gauchère'));
    expect(goche.frenchDefinitionStatus, 'reviewed');
    expect(
      goche.translations.any(
        (translation) =>
            translation.language == 'Anglè' &&
            translation.text == 'left-handed',
      ),
      isTrue,
    );
    expect(
      goche.sources.any(
        (source) => source.url?.contains('wiktionary.org/wiki/goche') ?? false,
      ),
      isTrue,
    );

    final pa = catalog.words.firstWhere((word) => word.term == 'pa');
    expect(pa.definitions.take(2), ['ne… pas', 'pas / étape']);
    expect(pa.definitions.skip(2), containsAll(['not', 'step']));

    final oubyen = catalog.words.firstWhere((word) => word.term == 'oubyen');
    expect(oubyen.frenchDefinitionStatus, 'reviewed');
  });
}

import 'dart:async';

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/material.dart';

import 'assistant_api.dart';
import 'dictionary_models.dart';
import 'dictionary_repository.dart';
import 'theme.dart';

/// Local dictionary access reached from the existing vocabulary entry point.
class DictionaryPage extends StatefulWidget {
  const DictionaryPage({super.key, this.repository});

  final DictionaryRepository? repository;

  @override
  State<DictionaryPage> createState() => _DictionaryPageState();
}

class _DictionaryPageState extends State<DictionaryPage> {
  static const _creoleAlphabet = [
    'A',
    'B',
    'CH',
    'D',
    'E',
    'È',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'Ò',
    'P',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'Y',
    'Z',
  ];

  final _searchController = TextEditingController();
  final _wordsScrollController = ScrollController();
  final _listViewportKey = GlobalKey();
  final Map<String, GlobalKey> _letterHeaderKeys = {};
  late Future<DictionaryCatalog> _catalogFuture;
  int _selectedSection = 0;
  String? _selectedLetter;
  String? _filteredLetter;
  bool _activeLetterUpdateScheduled = false;

  @override
  void initState() {
    super.initState();
    _catalogFuture = _loadCatalog();
    _wordsScrollController.addListener(_scheduleActiveLetterUpdate);
  }

  Future<DictionaryCatalog> _loadCatalog() =>
      (widget.repository ?? DictionaryRepository()).load();

  void _retry() {
    setState(() => _catalogFuture = _loadCatalog());
  }

  void _scheduleActiveLetterUpdate() {
    if (_activeLetterUpdateScheduled) return;
    _activeLetterUpdateScheduled = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _activeLetterUpdateScheduled = false;
      if (!mounted ||
          _selectedSection != 0 ||
          _searchController.text.isNotEmpty) {
        return;
      }

      final viewportContext = _listViewportKey.currentContext;
      final viewport = viewportContext?.findRenderObject();
      if (viewport is! RenderBox || !viewport.hasSize) return;
      final viewportTop = viewport.localToGlobal(Offset.zero).dy;
      String? visibleLetter;
      var nearestTop = double.negativeInfinity;

      for (final entry in _letterHeaderKeys.entries) {
        final headerContext = entry.value.currentContext;
        final renderObject = headerContext?.findRenderObject();
        if (renderObject is! RenderBox || !renderObject.hasSize) continue;
        final headerTop = renderObject.localToGlobal(Offset.zero).dy;
        if (headerTop <= viewportTop + 28 && headerTop > nearestTop) {
          nearestTop = headerTop;
          visibleLetter = entry.key;
        }
      }

      if (visibleLetter != null && visibleLetter != _selectedLetter) {
        setState(() => _selectedLetter = visibleLetter);
      }
    });
  }

  void _jumpToLetter(String letter) {
    if (_filteredLetter == letter) {
      setState(() {
        _filteredLetter = null;
        _selectedLetter = null;
      });
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (_wordsScrollController.hasClients) {
          _wordsScrollController.jumpTo(0);
        }
      });
      return;
    }

    setState(() {
      _selectedSection = 0;
      _selectedLetter = letter;
      _filteredLetter = letter;
    });
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_wordsScrollController.hasClients) {
        _wordsScrollController.jumpTo(0);
      }
      final targetContext = _letterHeaderKeys[letter]?.currentContext;
      if (targetContext != null) {
        Scrollable.ensureVisible(
          targetContext,
          duration: const Duration(milliseconds: 250),
          curve: Curves.easeOut,
          alignment: 0,
          alignmentPolicy: ScrollPositionAlignmentPolicy.explicit,
        );
      }
    });
  }

  @override
  void dispose() {
    _searchController.dispose();
    _wordsScrollController
      ..removeListener(_scheduleActiveLetterUpdate)
      ..dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.white,
        foregroundColor: KreyolaColors.text,
        elevation: 0,
        title: Text('Diksyonè', style: AppText.heading(18)),
      ),
      body: FutureBuilder<DictionaryCatalog>(
        future: _catalogFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState != ConnectionState.done) {
            return const Center(
              child: CircularProgressIndicator(color: KreyolaColors.blue),
            );
          }
          if (snapshot.hasError) {
            return _DictionaryStatus(
              title: 'Nou pa rive chaje diksyonè a.',
              subtitle: 'Verifye fichye lokal yo epi eseye ankò.',
              actionLabel: 'Eseye ankò',
              onAction: _retry,
            );
          }

          final catalog = snapshot.data;
          if (catalog == null || catalog.isEmpty) {
            return const _DictionaryStatus(
              title: 'Diksyonè a vid pou kounye a.',
              subtitle: 'Pa gen done lengwistik pou montre.',
            );
          }

          return _buildDictionary(context, catalog);
        },
      ),
    );
  }

  Widget _buildDictionary(BuildContext context, DictionaryCatalog catalog) {
    final results = catalog.search(_searchController.text);
    final items = _buildItems(catalog, results);

    return SafeArea(
      top: false,
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 10),
            child: TextField(
              controller: _searchController,
              onChanged: (_) {
                setState(() {});
                if (_wordsScrollController.hasClients) {
                  _wordsScrollController.jumpTo(0);
                }
              },
              decoration: InputDecoration(
                hintText: 'Chèche yon mo, sans oswa egzanp',
                hintStyle: AppText.body(14, color: KreyolaColors.softMuted),
                prefixIcon: const Icon(
                  Icons.search_rounded,
                  color: KreyolaColors.blue,
                ),
                suffixIcon: _searchController.text.isEmpty
                    ? null
                    : IconButton(
                        tooltip: 'Efase rechèch la',
                        icon: const Icon(Icons.close_rounded),
                        color: KreyolaColors.muted,
                        onPressed: () {
                          _searchController.clear();
                          setState(() {});
                          if (_wordsScrollController.hasClients) {
                            _wordsScrollController.jumpTo(0);
                          }
                        },
                      ),
                filled: true,
                fillColor: Colors.white,
                contentPadding: const EdgeInsets.symmetric(vertical: 14),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(16),
                  borderSide: const BorderSide(
                    color: KreyolaColors.border,
                    width: 1.5,
                  ),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(16),
                  borderSide: const BorderSide(
                    color: KreyolaColors.blue,
                    width: 1.8,
                  ),
                ),
              ),
              style: AppText.body(15),
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 12),
            child: Row(
              children: [
                _DictionarySectionTab(
                  label: 'Mo',
                  active: _selectedSection == 0,
                  onTap: () => setState(() {
                    _selectedSection = 0;
                    _selectedLetter = null;
                    _filteredLetter = null;
                  }),
                ),
                const SizedBox(width: 8),
                _DictionarySectionTab(
                  label: 'Pwovèb',
                  active: _selectedSection == 1,
                  onTap: () => setState(() => _selectedSection = 1),
                ),
                const SizedBox(width: 8),
                _DictionarySectionTab(
                  label: 'Gramè',
                  active: _selectedSection == 2,
                  onTap: () => setState(() => _selectedSection = 2),
                ),
              ],
            ),
          ),
          Expanded(
            child: results.hasQuery && results.isEmpty
                ? const _DictionaryStatus(
                    title: 'Pa gen rezilta pou rechèch sa a.',
                    subtitle: 'Eseye ekri mo a yon lòt jan.',
                  )
                : Row(
                    children: [
                      Expanded(
                        child: ListView.builder(
                          key: _listViewportKey,
                          controller: _wordsScrollController,
                          padding: const EdgeInsets.fromLTRB(20, 4, 8, 28),
                          itemCount: items.length,
                          itemBuilder: (context, index) =>
                              _buildListItem(items[index]),
                        ),
                      ),
                      if (_selectedSection == 0 && !results.hasQuery)
                        _AlphabetIndex(
                          letters: _creoleAlphabet,
                          activeLetters: catalog.words
                              .map((word) => _letterForTerm(word.term))
                              .toSet(),
                          selectedLetter: _selectedLetter,
                          onSelect: _jumpToLetter,
                        ),
                    ],
                  ),
          ),
        ],
      ),
    );
  }

  List<_DictionaryListItem> _buildItems(
    DictionaryCatalog catalog,
    DictionarySearchResult results,
  ) {
    final items = <_DictionaryListItem>[];

    void addWords(
      Iterable<DictionaryWord> words, {
      String? sectionTitle,
      bool groupByLetter = true,
    }) {
      if (sectionTitle != null) {
        items.add(_DictionaryListItem.section(sectionTitle));
      }
      if (!groupByLetter) {
        items.addAll(words.map(_DictionaryListItem.word));
        return;
      }
      for (final entry in catalog.groupWords(words).entries) {
        items.add(_DictionaryListItem.alphabet(entry.key));
        items.addAll(entry.value.map(_DictionaryListItem.word));
      }
    }

    void addProverbs(
      Iterable<DictionaryProverb> proverbs, {
      String? sectionTitle,
    }) {
      if (sectionTitle != null) {
        items.add(_DictionaryListItem.section(sectionTitle));
      }
      items.addAll(proverbs.map(_DictionaryListItem.proverb));
    }

    void addRules(Iterable<GrammarRule> rules, {String? sectionTitle}) {
      if (sectionTitle != null) {
        items.add(_DictionaryListItem.section(sectionTitle));
      }
      items.addAll(rules.map(_DictionaryListItem.rule));
    }

    if (results.hasQuery) {
      void addWordResults() {
        if (results.words.isNotEmpty) {
          addWords(
            results.words,
            sectionTitle: 'Mo',
            groupByLetter: false,
          );
        }
      }

      void addProverbResults() {
        if (results.proverbs.isNotEmpty) {
          addProverbs(results.proverbs, sectionTitle: 'Pwovèb');
        }
      }

      void addRuleResults() {
        if (results.grammarRules.isNotEmpty) {
          addRules(results.grammarRules, sectionTitle: 'Règ gramè');
        }
      }

      if (_selectedSection == 1) {
        addProverbResults();
        addWordResults();
        addRuleResults();
      } else if (_selectedSection == 2) {
        addRuleResults();
        addWordResults();
        addProverbResults();
      } else {
        addWordResults();
        addProverbResults();
        addRuleResults();
      }
      return items;
    }

    switch (_selectedSection) {
      case 0:
        final letter = _filteredLetter;
        addWords(
          letter == null
              ? catalog.words
              : catalog.words.where(
                  (word) => _letterForTerm(word.term) == letter,
                ),
          sectionTitle: letter == null ? 'Mo pa lèt' : 'Mo pa lèt $letter',
        );
        break;
      case 1:
        addProverbs(catalog.proverbs, sectionTitle: 'Pwovèb');
        break;
      case 2:
        addRules(catalog.grammarRules, sectionTitle: 'Règ gramè');
        break;
    }
    return items;
  }

  String _letterForTerm(String term) {
    final lowerTerm = term.trim().toLowerCase();
    if (lowerTerm.startsWith('ch')) return 'CH';
    if (lowerTerm.startsWith('è')) return 'È';
    if (lowerTerm.startsWith('ò')) return 'Ò';
    return lowerTerm.isEmpty ? '#' : lowerTerm[0].toUpperCase();
  }

  Widget _buildListItem(_DictionaryListItem item) {
    switch (item.type) {
      case _DictionaryListItemType.section:
        return Padding(
          padding: const EdgeInsets.only(top: 8, bottom: 10),
          child: Text(item.label!, style: AppText.heading(18)),
        );
      case _DictionaryListItemType.alphabet:
        return Padding(
          key: _letterHeaderKeys.putIfAbsent(item.label!, GlobalKey.new),
          padding: const EdgeInsets.only(top: 6, bottom: 8),
          child: Text(
            item.label!,
            style: AppText.heading(16, color: KreyolaColors.blue),
          ),
        );
      case _DictionaryListItemType.word:
        return _WordCard(word: item.word!);
      case _DictionaryListItemType.proverb:
        return _ProverbCard(proverb: item.proverb!);
      case _DictionaryListItemType.rule:
        return _GrammarRuleCard(rule: item.rule!);
    }
  }
}

class _AlphabetIndex extends StatelessWidget {
  const _AlphabetIndex({
    required this.letters,
    required this.activeLetters,
    required this.selectedLetter,
    required this.onSelect,
  });

  final List<String> letters;
  final Set<String> activeLetters;
  final String? selectedLetter;
  final ValueChanged<String> onSelect;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 32,
      child: ListView.builder(
        padding: const EdgeInsets.only(top: 4, bottom: 28),
        itemExtent: 19,
        itemCount: letters.length,
        itemBuilder: (context, index) {
          final letter = letters[index];
          final available = activeLetters.contains(letter);
          final selected = selectedLetter == letter;
          return Semantics(
            button: available,
            label: 'Chwazi lèt $letter',
            child: InkWell(
              onTap: available ? () => onSelect(letter) : null,
              borderRadius: BorderRadius.circular(12),
              child: Center(
                child: Container(
                  width: 27,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: !available
                        ? Colors.transparent
                        : selected
                        ? KreyolaColors.blue
                        : KreyolaColors.blueLight.withValues(alpha: 0.42),
                    borderRadius: const BorderRadiusDirectional.only(
                      topStart: Radius.circular(12),
                      topEnd: Radius.circular(5),
                      bottomEnd: Radius.circular(12),
                      bottomStart: Radius.circular(5),
                    ),
                  ),
                  child: Text(
                    letter,
                    style: AppText.body(
                      letter == 'CH' ? 9 : 11,
                      color: selected
                          ? Colors.white
                          : available
                          ? KreyolaColors.blue
                          : KreyolaColors.softMuted.withValues(alpha: 0.55),
                      weight: selected || available
                          ? FontWeight.w800
                          : FontWeight.w500,
                    ),
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}

class _DictionarySectionTab extends StatelessWidget {
  const _DictionarySectionTab({
    required this.label,
    required this.active,
    required this.onTap,
  });

  final String label;
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 10),
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: active ? KreyolaColors.blue : KreyolaColors.blueLight,
            borderRadius: BorderRadius.circular(12),
          ),
          child: Text(
            label,
            style: AppText.body(
              13,
              color: active ? Colors.white : KreyolaColors.blue,
              weight: FontWeight.w800,
            ),
          ),
        ),
      ),
    );
  }
}

class _WordCard extends StatelessWidget {
  const _WordCard({required this.word});

  final DictionaryWord word;

  @override
  Widget build(BuildContext context) {
    return _DictionaryCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(
                  word.term,
                  style: AppText.heading(19, color: KreyolaColors.blue),
                ),
              ),
              if (word.partsOfSpeech.isNotEmpty) ...[
                const SizedBox(width: 10),
                _CategoryLabel(label: word.partsOfSpeech.join(' • ')),
              ],
            ],
          ),
          if (word.definitions.isNotEmpty)
            _ContentBlock(
              label: word.frenchDefinitionStatus == 'machine_generated'
                  ? 'Definisyon (tradiksyon otomatik - pou verifye)'
                  : 'Definisyon',
              values: word.definitions,
            ),
          if (word.translations.isNotEmpty) ...[
            const SizedBox(height: 10),
            _TranslationBlock(translations: word.translations),
          ],
          if (word.examples.isNotEmpty)
            _ContentBlock(
              label: 'Egzanp',
              values: word.examples,
              quotation: true,
            ),
        ],
      ),
    );
  }
}

class _ProverbCard extends StatefulWidget {
  const _ProverbCard({required this.proverb});

  final DictionaryProverb proverb;

  @override
  State<_ProverbCard> createState() => _ProverbCardState();
}

class _ProverbCardState extends State<_ProverbCard>
    with WidgetsBindingObserver {
  final AudioPlayer _player = AudioPlayer();
  late final StreamSubscription<PlayerState> _playerStateSubscription;
  bool _loadingAudio = false;
  bool _playingAudio = false;
  int _audioRequestId = 0;

  DictionaryProverb get proverb => widget.proverb;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _playerStateSubscription = _player.onPlayerStateChanged.listen((state) {
      if (!mounted) return;
      setState(() => _playingAudio = state == PlayerState.playing);
    });
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state != AppLifecycleState.inactive &&
        state != AppLifecycleState.paused &&
        state != AppLifecycleState.detached &&
        state != AppLifecycleState.hidden) {
      return;
    }
    _audioRequestId++;
    unawaited(_player.stop());
    if (mounted) {
      setState(() {
        _loadingAudio = false;
        _playingAudio = false;
      });
    }
  }

  Future<void> _playProverb() async {
    if (_loadingAudio) return;
    if (_playingAudio) {
      await _player.stop();
      return;
    }

    final requestId = ++_audioRequestId;
    setState(() => _loadingAudio = true);
    try {
      final audio = await AssistantApi.fetchSpeechAudio(proverb.proverb);
      if (!mounted || requestId != _audioRequestId) return;
      await _player.play(BytesSource(audio));
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Vwa a pa disponib kounye a.')),
      );
    } finally {
      if (mounted) setState(() => _loadingAudio = false);
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    unawaited(_playerStateSubscription.cancel());
    unawaited(_player.dispose());
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return _DictionaryCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              IconButton(
                tooltip: _playingAudio ? 'Kanpe lekti a' : 'Koute pwovèb la',
                onPressed: _loadingAudio ? null : _playProverb,
                visualDensity: VisualDensity.compact,
                icon: Icon(
                  _loadingAudio
                      ? Icons.hourglass_top_rounded
                      : _playingAudio
                      ? Icons.stop_circle_outlined
                      : Icons.volume_up_rounded,
                  color: KreyolaColors.blue,
                ),
              ),
              Expanded(
                child: Text(
                  proverb.proverb,
                  style: AppText.heading(18, color: KreyolaColors.blue),
                ),
              ),
            ],
          ),
          if (proverb.explanation != null)
            _ContentBlock(
              label: 'Eksplikasyon',
              values: [proverb.explanation!],
            ),
          if (proverb.examples.isNotEmpty)
            _ContentBlock(
              label: 'Egzanp',
              values: proverb.examples,
              quotation: true,
            ),
        ],
      ),
    );
  }
}

class _GrammarRuleCard extends StatelessWidget {
  const _GrammarRuleCard({required this.rule});

  final GrammarRule rule;

  @override
  Widget build(BuildContext context) {
    return _DictionaryCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            rule.title,
            style: AppText.heading(18, color: KreyolaColors.blue),
          ),
          if (rule.content != null)
            _ContentBlock(label: 'Kontni', values: [rule.content!]),
          if (rule.examples.isNotEmpty)
            _ContentBlock(
              label: 'Egzanp',
              values: rule.examples,
              quotation: true,
            ),
        ],
      ),
    );
  }
}

class _DictionaryCard extends StatelessWidget {
  const _DictionaryCard({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: KreyolaColors.border, width: 1.5),
      ),
      child: child,
    );
  }
}

class _CategoryLabel extends StatelessWidget {
  const _CategoryLabel({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      constraints: const BoxConstraints(maxWidth: 128),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: KreyolaColors.blueLight,
        borderRadius: BorderRadius.circular(10),
      ),
      child: Text(
        label,
        textAlign: TextAlign.right,
        style: AppText.body(
          12,
          color: KreyolaColors.blue,
          weight: FontWeight.w700,
        ),
      ),
    );
  }
}

class _TranslationBlock extends StatelessWidget {
  const _TranslationBlock({required this.translations});

  final List<DictionaryTranslation> translations;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Tradiksyon',
          style: AppText.body(
            12,
            color: KreyolaColors.muted,
            weight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 4),
        ...translations.map(
          (translation) => Padding(
            padding: const EdgeInsets.only(bottom: 3),
            child: Text.rich(
              TextSpan(
                style: AppText.body(14, color: KreyolaColors.text),
                children: [
                  TextSpan(
                    text: '${translation.language} : ',
                    style: AppText.body(
                      14,
                      color: KreyolaColors.muted,
                      weight: FontWeight.w800,
                    ),
                  ),
                  TextSpan(text: translation.text),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _ContentBlock extends StatelessWidget {
  const _ContentBlock({
    required this.label,
    required this.values,
    this.quotation = false,
  });

  final String label;
  final List<String> values;
  final bool quotation;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            label,
            style: AppText.body(
              12,
              color: KreyolaColors.muted,
              weight: FontWeight.w800,
            ),
          ),
          const SizedBox(height: 4),
          ...values.map(
            (value) => Padding(
              padding: const EdgeInsets.only(bottom: 3),
              child: Text(
                quotation ? '« $value »' : value,
                style: AppText.body(
                  14,
                  color: KreyolaColors.text,
                  weight: quotation ? FontWeight.w700 : FontWeight.w500,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _DictionaryStatus extends StatelessWidget {
  const _DictionaryStatus({
    required this.title,
    required this.subtitle,
    this.actionLabel,
    this.onAction,
  });

  final String title;
  final String subtitle;
  final String? actionLabel;
  final VoidCallback? onAction;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(
              Icons.menu_book_outlined,
              size: 42,
              color: KreyolaColors.blue,
            ),
            const SizedBox(height: 12),
            Text(
              title,
              textAlign: TextAlign.center,
              style: AppText.heading(18),
            ),
            const SizedBox(height: 6),
            Text(
              subtitle,
              textAlign: TextAlign.center,
              style: AppText.body(14, color: KreyolaColors.muted),
            ),
            if (actionLabel != null && onAction != null) ...[
              const SizedBox(height: 18),
              OutlinedButton(
                onPressed: onAction,
                style: OutlinedButton.styleFrom(
                  foregroundColor: KreyolaColors.blue,
                  side: const BorderSide(color: KreyolaColors.blue),
                ),
                child: Text(actionLabel!, style: AppText.heading(14)),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

enum _DictionaryListItemType { section, alphabet, word, proverb, rule }

class _DictionaryListItem {
  const _DictionaryListItem.section(String this.label)
    : type = _DictionaryListItemType.section,
      word = null,
      proverb = null,
      rule = null;

  const _DictionaryListItem.alphabet(String this.label)
    : type = _DictionaryListItemType.alphabet,
      word = null,
      proverb = null,
      rule = null;

  const _DictionaryListItem.word(DictionaryWord this.word)
    : type = _DictionaryListItemType.word,
      label = null,
      proverb = null,
      rule = null;

  const _DictionaryListItem.proverb(DictionaryProverb this.proverb)
    : type = _DictionaryListItemType.proverb,
      label = null,
      word = null,
      rule = null;

  const _DictionaryListItem.rule(GrammarRule this.rule)
    : type = _DictionaryListItemType.rule,
      label = null,
      word = null,
      proverb = null;

  final _DictionaryListItemType type;
  final String? label;
  final DictionaryWord? word;
  final DictionaryProverb? proverb;
  final GrammarRule? rule;
}

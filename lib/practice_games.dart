import 'dart:math';

import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'games_map_3d.dart';
import 'sound_service.dart';
import 'theme.dart';

class PracticeGamesPage extends StatefulWidget {
  const PracticeGamesPage({
    required this.onEarnXp,
    this.initialGame,
    super.key,
  });

  final ValueChanged<int> onEarnXp;
  final String? initialGame;

  @override
  State<PracticeGamesPage> createState() => _PracticeGamesPageState();
}

class _PracticeGamesPageState extends State<PracticeGamesPage> {
  late String? _selectedGame;
  bool _tutorialConfirmed = false;

  @override
  void initState() {
    super.initState();
    _selectedGame = widget.initialGame;
  }

  @override
  Widget build(BuildContext context) {
    final game = _selectedGame;
    return Scaffold(
      backgroundColor: KreyolaColors.background,
      appBar: AppBar(
        backgroundColor: KreyolaColors.background,
        title: Text(
          game == null
              ? 'Jwèt pou pratike'
              : game == 'search'
              ? 'Chèche mo yo'
              : 'Mete mo yo nan lòd',
          style: AppText.heading(19),
        ),
        leading: IconButton(
          tooltip: game == null ? 'Retounen' : 'Tout jwèt yo',
          icon: Icon(game == null ? Icons.arrow_back_rounded : Icons.close),
          onPressed: () {
            if (game != null) {
              setState(() {
                _selectedGame = null;
                _tutorialConfirmed = false;
              });
            } else {
              Navigator.of(context).pop();
            }
          },
        ),
      ),
      body: game == null
          ? _GamePicker(
              onSelect: (id) => setState(() {
                _selectedGame = id;
                _tutorialConfirmed = false;
              }),
            )
          : !_tutorialConfirmed
          ? _GameTutorial(
              game: game,
              onStart: () => setState(() => _tutorialConfirmed = true),
            )
          : game == 'search'
          ? _WordSearchGame(onEarnXp: widget.onEarnXp)
          : _WordOrderGame(onEarnXp: widget.onEarnXp),
    );
  }
}

class _GameTutorial extends StatelessWidget {
  const _GameTutorial({required this.game, required this.onStart});

  final String game;
  final VoidCallback onStart;

  @override
  Widget build(BuildContext context) {
    final isSearch = game == 'search';
    return ListView(
      padding: const EdgeInsets.all(20),
      children: [
        Text(
          isSearch ? 'Kijan pou chèche mo yo' : 'Kijan pou ranje mo yo',
          style: AppText.heading(21),
        ),
        const SizedBox(height: 8),
        Text(
          isSearch
              ? 'Chèche mo ki nan lis la. Nan egzanp sa a, n ap chèche BON.'
              : 'Tape mo yo nan lòd pou fòme fraz la: “Bonjou zanmi mwen”.',
          style: AppText.body(15, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 20),
        if (isSearch) const _WordSearchExample() else const _WordOrderExample(),
        const SizedBox(height: 20),
        _TutorialStep(
          number: '1',
          text: isSearch
              ? 'Tape premye lèt mo a.'
              : 'Tape premye mo ki dwe nan fraz la.',
        ),
        const SizedBox(height: 8),
        _TutorialStep(
          number: '2',
          text: isSearch
              ? 'Tape dènye lèt la. Mo a ka ale sou kote, anlè-desann oswa an dyagonal.'
              : 'Kontinye tape lòt mo yo jiskaske fraz la fin fòme.',
        ),
        const SizedBox(height: 8),
        _TutorialStep(
          number: '3',
          text: isSearch
              ? 'Jwenn tout mo ki nan lis la pou ouvri pwochen tablo a.'
              : 'Si w fè erè, tape yon mo nan fraz la pou retire l epi eseye ankò.',
        ),
        const SizedBox(height: 22),
        FilledButton.icon(
          onPressed: () {
            KreyolaSound.tap();
            onStart();
          },
          icon: const Icon(Icons.play_arrow_rounded),
          label: const Text('Mwen konprann, ann jwe'),
        ),
      ],
    );
  }
}

class _WordSearchExample extends StatelessWidget {
  const _WordSearchExample();

  static const _rows = [
    ['B', 'O', 'N', 'X'],
    ['A', 'M', 'I', 'Z'],
    ['L', 'E', 'K', 'O'],
    ['D', 'W', 'A', 'P'],
  ];

  @override
  Widget build(BuildContext context) => Center(
    child: Container(
      padding: const EdgeInsets.all(10),
      decoration: ShapeDecoration(
        color: Colors.white,
        shape: kreyolaSquircle(14, borderColor: KreyolaColors.border),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (var row = 0; row < _rows.length; row++)
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                for (var col = 0; col < _rows[row].length; col++)
                  Container(
                    width: 42,
                    height: 42,
                    margin: const EdgeInsets.all(2),
                    decoration: BoxDecoration(
                      color: row == 0 && col < 3
                          ? KreyolaColors.green.withValues(alpha: 0.2)
                          : KreyolaColors.background,
                      borderRadius: BorderRadius.circular(6),
                    ),
                    alignment: Alignment.center,
                    child: Text(_rows[row][col], style: AppText.heading(17)),
                  ),
              ],
            ),
          const SizedBox(height: 8),
          Text('Tape B, apre sa tape N pou jwenn BON.', style: AppText.body(13)),
        ],
      ),
    ),
  );
}

class _WordOrderExample extends StatelessWidget {
  const _WordOrderExample();

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(16),
    decoration: ShapeDecoration(
      color: Colors.white,
      shape: kreyolaSquircle(14, borderColor: KreyolaColors.border),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Mo melanje', style: AppText.body(13, color: KreyolaColors.muted)),
        const SizedBox(height: 8),
        const Wrap(
          spacing: 8,
          children: [
            Chip(label: Text('mwen')),
            Chip(label: Text('zanmi')),
            Chip(label: Text('Bonjou')),
          ],
        ),
        const SizedBox(height: 10),
        const Icon(Icons.arrow_downward_rounded, color: KreyolaColors.blue),
        const SizedBox(height: 8),
        Text('Bonjou zanmi mwen', style: AppText.heading(17, color: KreyolaColors.blue)),
      ],
    ),
  );
}

class _TutorialStep extends StatelessWidget {
  const _TutorialStep({required this.number, required this.text});

  final String number;
  final String text;

  @override
  Widget build(BuildContext context) => Row(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      CircleAvatar(
        radius: 13,
        backgroundColor: KreyolaColors.blueLight,
        child: Text(number, style: AppText.body(13, color: KreyolaColors.blue, weight: FontWeight.w700)),
      ),
      const SizedBox(width: 10),
      Expanded(child: Text(text, style: AppText.body(14))),
    ],
  );
}

class _GamePicker extends StatelessWidget {
  const _GamePicker({required this.onSelect});

  final ValueChanged<String> onSelect;

  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.all(20),
    children: [
      Text(
        'Chwazi yon jwèt pou pratike kreyòl ou.',
        style: AppText.body(15, color: KreyolaColors.muted),
      ),
      const SizedBox(height: 18),
      _GameChoiceCard(
        title: 'Chèche mo yo',
        subtitle: 'Jwenn mo kreyòl yo nan griy la.',
        icon: Icons.grid_on_rounded,
        onTap: () => onSelect('search'),
      ),
      const SizedBox(height: 12),
      _GameChoiceCard(
        title: 'Mete mo yo nan lòd',
        subtitle: 'Ranje mo yo pou fòme yon fraz.',
        icon: Icons.sort_by_alpha_rounded,
        onTap: () => onSelect('order'),
      ),
    ],
  );
}

class _GameChoiceCard extends StatelessWidget {
  const _GameChoiceCard({
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.onTap,
  });

  final String title;
  final String subtitle;
  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final shape = kreyolaSquircle(18, borderColor: KreyolaColors.border);
    return Material(
      color: Colors.white,
      shape: shape,
      child: InkWell(
        customBorder: shape,
        onTap: () {
          KreyolaSound.tap();
          onTap();
        },
        child: Padding(
          padding: const EdgeInsets.all(18),
          child: Row(
            children: [
              Icon(icon, color: KreyolaColors.blue, size: 30),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: AppText.heading(16)),
                    const SizedBox(height: 4),
                    Text(subtitle, style: AppText.body(13, color: KreyolaColors.muted)),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right_rounded, color: KreyolaColors.blue),
            ],
          ),
        ),
      ),
    );
  }
}

const _wordSets = <List<String>>[
  ['BONJOU', 'ZANMI', 'LEKOL', 'MANJE', 'DLO'],
  ['KREYOL', 'LAKAY', 'FANMI', 'PAPA', 'MANMAN'],
  ['MANGO', 'PEN', 'PWASON', 'LEGIM', 'DIRI'],
  ['BONSWA', 'MACHE', 'ALE', 'VINI', 'KOURI'],
  ['TIMOUN', 'PWOFES', 'LIV', 'EKRI', 'LI'],
  ['SOLE', 'LAPLI', 'VAN', 'NWA', 'BLAN'],
  ['KAY', 'POT', 'FENET', 'CHANM', 'PATIO'],
  ['MIZIK', 'DANSE', 'CHANTE', 'CHITA', 'LEVE'],
  ['VWAYAJ', 'OTEL', 'BIS', 'MACHIN', 'WOUT'],
  ['CHEN', 'CHAT', 'ZWAZO', 'CHWAL', 'KABRIT'],
];

class _WordSearchGame extends StatefulWidget {
  const _WordSearchGame({required this.onEarnXp});

  final ValueChanged<int> onEarnXp;

  @override
  State<_WordSearchGame> createState() => _WordSearchGameState();
}

class _WordSearchGameState extends State<_WordSearchGame> {
  static const _progressKey = 'kreyola_word_search_completed';
  static const _size = 10;
  int _completed = 0;
  int? _activeLevel;
  int? _firstCell;
  Set<String> _foundWords = {};
  Set<int> _foundCells = {};
  List<String> _grid = const [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _loadProgress();
  }

  Future<void> _loadProgress() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      if (!mounted) return;
      setState(() {
        _completed = prefs.getInt(_progressKey) ?? 0;
        _loading = false;
      });
    } catch (_) {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _openLevel(int level) {
    if (level > min(_completed + 1, _wordSets.length)) return;
    setState(() {
      _activeLevel = level;
      _firstCell = null;
      _foundWords = {};
      _foundCells = {};
      _grid = _makeGrid(level);
    });
  }

  List<String> _makeGrid(int level) {
    final random = Random(level * 941 + 27);
    final cells = List.generate(_size * _size, (_) => '');
    const directions = [(0, 1), (1, 0), (1, 1), (-1, 1)];
    final words = _wordSets[level - 1];
    for (final word in [...words]..sort((a, b) => b.length.compareTo(a.length))) {
      var placed = false;
      for (var attempt = 0; attempt < 200 && !placed; attempt++) {
        final direction = directions[random.nextInt(directions.length)];
        final row = random.nextInt(_size);
        final col = random.nextInt(_size);
        final endRow = row + direction.$1 * (word.length - 1);
        final endCol = col + direction.$2 * (word.length - 1);
        if (endRow < 0 || endRow >= _size || endCol < 0 || endCol >= _size) {
          continue;
        }
        var fits = true;
        for (var i = 0; i < word.length; i++) {
          final index = (row + direction.$1 * i) * _size + col + direction.$2 * i;
          if (cells[index].isNotEmpty && cells[index] != word[i]) fits = false;
        }
        if (!fits) continue;
        for (var i = 0; i < word.length; i++) {
          final index = (row + direction.$1 * i) * _size + col + direction.$2 * i;
          cells[index] = word[i];
        }
        placed = true;
      }
    }
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (var i = 0; i < cells.length; i++) {
      if (cells[i].isEmpty) cells[i] = letters[random.nextInt(letters.length)];
    }
    return cells;
  }

  void _tapCell(int index) {
    if (_firstCell == null) {
      setState(() => _firstCell = index);
      return;
    }
    final start = _firstCell!;
    setState(() => _firstCell = null);
    if (start == index) return;
    final startRow = start ~/ _size;
    final startCol = start % _size;
    final endRow = index ~/ _size;
    final endCol = index % _size;
    final rowDiff = endRow - startRow;
    final colDiff = endCol - startCol;
    if (rowDiff != 0 && colDiff != 0 && rowDiff.abs() != colDiff.abs()) return;
    final steps = max(rowDiff.abs(), colDiff.abs()).toInt();
    final rowStep = rowDiff == 0 ? 0 : rowDiff ~/ rowDiff.abs();
    final colStep = colDiff == 0 ? 0 : colDiff ~/ colDiff.abs();
    final path = List.generate(
      steps + 1,
      (i) => (startRow + rowStep * i) * _size + startCol + colStep * i,
    );
    final selected = path.map((cell) => _grid[cell]).join();
    final words = _wordSets[_activeLevel! - 1];
    final found = words.where((word) =>
      (word == selected || word == selected.split('').reversed.join()) &&
          !_foundWords.contains(word),
    ).toList();
    if (found.isEmpty) return;
    final word = found.first;
    setState(() {
      _foundWords = {..._foundWords, word};
      _foundCells = {..._foundCells, ...path};
    });
    KreyolaSound.correct();
    if (_foundWords.length == words.length) _finishLevel();
  }

  Future<void> _finishLevel() async {
    final level = _activeLevel!;
    final nextCompleted = max(_completed, level).toInt();
    setState(() => _completed = nextCompleted);
    widget.onEarnXp(20);
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt(_progressKey, nextCompleted);
    } catch (_) {}
    if (!mounted) return;
    await showDialog<void>(
      context: context,
      barrierDismissible: false,
      builder: (context) => AlertDialog(
        title: const Text('Trè byen!'),
        content: Text(
          level < _wordSets.length
              ? 'Ou jwenn tout mo yo. Tablo ${level + 1} pare pou ou.'
              : 'Ou fini tout 10 tablo yo. Felisitasyon!',
        ),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.of(context).pop();
              setState(() => _activeLevel = null);
            },
            child: const Text('Kontinye'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) return const Center(child: CircularProgressIndicator());
    final level = _activeLevel;
    if (level == null) {
      final currentBoard = min(_completed + 1, _wordSets.length);
      final nodes = [
        for (var board = 1; board <= _wordSets.length; board++)
          GameMapNode(
            id: board,
            label: 'Tablo $board',
            status: board <= _completed
                ? 'completed'
                : board == currentBoard
                ? 'current'
                : 'locked',
            xp: 20,
          ),
      ];
      return _GamesMapView(
        title: 'Chèche mo yo',
        subtitle: 'Dis tablo disponib. Tape yon tablo sou kat 3D a pou jwe.',
        completedCount: _completed,
        totalCount: _wordSets.length,
        primaryActionLabel: _completed >= _wordSets.length
            ? 'Rejwe Tablo $currentBoard'
            : 'Jwe Tablo $currentBoard',
        nodes: nodes,
        onSelectNode: _openLevel,
        onLockedNode: (_) => _showLockedNotice('Fini tablo anvan an dabò.'),
        onPrimaryAction: () => _openLevel(currentBoard),
      );
    }
    final words = _wordSets[level - 1];
    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
      children: [
        Row(
          children: [
            Expanded(child: Text('Tablo $level', style: AppText.heading(20))),
            TextButton.icon(
              onPressed: () {
                KreyolaSound.tap();
                setState(() => _activeLevel = null);
              },
              icon: const Icon(Icons.map_rounded, size: 18),
              label: const Text('Kat 3D'),
            ),
          ],
        ),
        const SizedBox(height: 4),
        Text('Chwazi premye lèt la, apre sa dènye lèt mo a.', style: AppText.body(14, color: KreyolaColors.muted)),
        const SizedBox(height: 14),
        Text('Mo pou chèche (5)', style: AppText.heading(16)),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final word in words)
              Chip(
                avatar: Icon(
                  _foundWords.contains(word) ? Icons.check_circle : Icons.search,
                  size: 17,
                  color: _foundWords.contains(word)
                      ? KreyolaColors.green
                      : KreyolaColors.blue,
                ),
                label: Text(word),
                backgroundColor: Colors.white,
              ),
          ],
        ),
        const SizedBox(height: 12),
        AspectRatio(
          aspectRatio: 1,
          child: GridView.builder(
            physics: const NeverScrollableScrollPhysics(),
            itemCount: _size * _size,
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: _size,
              crossAxisSpacing: 2,
              mainAxisSpacing: 2,
            ),
            itemBuilder: (context, index) {
              final selected = _firstCell == index;
              final found = _foundCells.contains(index);
              return Material(
                color: found
                    ? KreyolaColors.green.withValues(alpha: 0.18)
                    : selected
                    ? KreyolaColors.blueLight
                    : Colors.white,
                child: InkWell(
                  onTap: () => _tapCell(index),
                  child: Center(
                    child: FittedBox(
                      child: Text(
                        _grid[index],
                        style: AppText.heading(15, color: KreyolaColors.text),
                      ),
                    ),
                  ),
                ),
              );
            },
          ),
        ),
      ],
    );
  }
  void _showLockedNotice(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(SnackBar(content: Text(message)));
  }
}

class _GamesMapView extends StatelessWidget {
  const _GamesMapView({
    required this.title,
    required this.subtitle,
    required this.completedCount,
    required this.totalCount,
    required this.primaryActionLabel,
    required this.nodes,
    required this.onSelectNode,
    required this.onLockedNode,
    required this.onPrimaryAction,
  });

  final String title;
  final String subtitle;
  final int completedCount;
  final int totalCount;
  final String primaryActionLabel;
  final List<GameMapNode> nodes;
  final ValueChanged<int> onSelectNode;
  final ValueChanged<int> onLockedNode;
  final VoidCallback onPrimaryAction;

  @override
  Widget build(BuildContext context) {
    final clampedDone = min(completedCount, totalCount);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 8, 20, 12),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(
                  subtitle,
                  style: AppText.body(14, color: KreyolaColors.muted),
                ),
              ),
              const SizedBox(width: 12),
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 10,
                  vertical: 5,
                ),
                decoration: ShapeDecoration(
                  color: KreyolaColors.blueLight,
                  shape: kreyolaSquircle(
                    12,
                    borderColor: KreyolaColors.border,
                  ),
                ),
                child: Text(
                  '$clampedDone / $totalCount',
                  style: AppText.heading(13, color: KreyolaColors.blue),
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: KreyolaGamesMap3D(
              title: title,
              nodes: nodes,
              onSelectNode: onSelectNode,
              onLockedNode: onLockedNode,
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 20),
          child: FilledButton.icon(
            onPressed: () {
              KreyolaSound.tap();
              onPrimaryAction();
            },
            style: FilledButton.styleFrom(
              backgroundColor: KreyolaColors.blue,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 14),
            ),
            icon: const Icon(Icons.play_arrow_rounded),
            label: Text(primaryActionLabel),
          ),
        ),
      ],
    );
  }
}

const _sentences = <List<String>>[
  ['Bonjou', 'zanmi', 'mwen'],
  ['Mwen', 'renmen', 'aprann', 'kreyòl'],
  ['Nou', 'ap', 'pale', 'ansanm'],
  ['Li', 'manje', 'yon', 'bon', 'mango'],
  ['Timoun', 'yo', 'ap', 'li', 'yon', 'liv'],
];

class _WordOrderGame extends StatefulWidget {
  const _WordOrderGame({required this.onEarnXp});

  final ValueChanged<int> onEarnXp;

  @override
  State<_WordOrderGame> createState() => _WordOrderGameState();
}

class _WordOrderGameState extends State<_WordOrderGame> {
  static const _progressKey = 'kreyola_word_order_completed';
  int _completed = 0;
  int? _activeExercise;
  List<String> _answer = [];
  bool? _answerCorrect;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _loadProgress();
  }

  Future<void> _loadProgress() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      if (!mounted) return;
      setState(() {
        _completed = prefs.getInt(_progressKey) ?? 0;
        _loading = false;
      });
    } catch (_) {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _openExercise(int exercise) {
    if (exercise > min(_completed + 1, _sentences.length)) return;
    setState(() {
      _activeExercise = exercise;
      _answer = [];
      _answerCorrect = null;
    });
  }

  int get _roundIndex => ((_activeExercise ?? 1) - 1) % _sentences.length;

  List<String> get _correct => _sentences[_roundIndex];

  List<String> get _shuffled {
    final words = [..._correct];
    words.shuffle(Random(_roundIndex + 23));
    if (words.join(' ') == _correct.join(' ')) words.insert(0, words.removeLast());
    return words;
  }

  Future<void> _checkAnswer() async {
    if (_answer.length != _correct.length || _answerCorrect == true) return;
    final isCorrect =
        _answer.map((word) => word.toLowerCase()).join(' ') ==
        _correct.map((word) => word.toLowerCase()).join(' ');
    if (!isCorrect) {
      KreyolaSound.wrong();
      setState(() => _answerCorrect = false);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Eseye anko. Ranje mo yo nan bon lod la.')),
      );
      return;
    }

    KreyolaSound.correct();
    final nextCompleted = max(_completed, _activeExercise ?? 1).toInt();
    setState(() {
      _answerCorrect = true;
      _completed = nextCompleted;
    });
    widget.onEarnXp(10);
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt(_progressKey, nextCompleted);
    } catch (_) {}
  }

  void _nextRound() {
    if (_answerCorrect != true) return;
    final current = _activeExercise ?? 1;
    setState(() {
      _activeExercise = current < _sentences.length ? current + 1 : null;
      _answer = [];
      _answerCorrect = null;
    });
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) return const Center(child: CircularProgressIndicator());
    final exercise = _activeExercise;
    if (exercise == null) {
      final currentExercise = min(_completed + 1, _sentences.length);
      final nodes = [
        for (var idx = 1; idx <= _sentences.length; idx++)
          GameMapNode(
            id: idx,
            label: 'Egzèsis $idx',
            status: idx <= _completed
                ? 'completed'
                : idx == currentExercise
                ? 'current'
                : 'locked',
            xp: 10,
          ),
      ];
      return _GamesMapView(
        title: 'Mete mo yo nan lòd',
        subtitle: 'Senk egzèsis fraz kreyòl. Tape yon etap sou kat 3D a.',
        completedCount: _completed,
        totalCount: _sentences.length,
        primaryActionLabel: _completed >= _sentences.length
            ? 'Rejwe Egzèsis $currentExercise'
            : 'Jwe Egzèsis $currentExercise',
        nodes: nodes,
        onSelectNode: _openExercise,
        onLockedNode: (_) {
          if (!mounted) return;
          ScaffoldMessenger.of(context)
            ..hideCurrentSnackBar()
            ..showSnackBar(
              const SnackBar(content: Text('Fini egzèsis anvan an dabò.')),
            );
        },
        onPrimaryAction: () => _openExercise(currentExercise),
      );
    }
    final remaining = [..._shuffled];
    for (final word in _answer) {
      remaining.remove(word);
    }
    return ListView(
      padding: const EdgeInsets.all(20),
      children: [
        Row(
          children: [
            Expanded(
              child: Text('Egzèsis $exercise', style: AppText.heading(20)),
            ),
            TextButton.icon(
              onPressed: () {
                KreyolaSound.tap();
                setState(() => _activeExercise = null);
              },
              icon: const Icon(Icons.map_rounded, size: 18),
              label: const Text('Kat 3D'),
            ),
          ],
        ),
        const SizedBox(height: 6),
        Text('Tape mo yo pou fòme yon fraz kreyòl.', style: AppText.body(14, color: KreyolaColors.muted)),
        const SizedBox(height: 22),
        Container(
          constraints: const BoxConstraints(minHeight: 92),
          padding: const EdgeInsets.all(14),
          decoration: ShapeDecoration(
            color: Colors.white,
            shape: kreyolaSquircle(16, borderColor: KreyolaColors.border),
          ),
          child: Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (var i = 0; i < _answer.length; i++)
                ActionChip(
                  label: Text(_answer[i]),
                  onPressed: _answerCorrect == true
                      ? null
                      : () => setState(() {
                          _answer.removeAt(i);
                          _answerCorrect = null;
                        }),
                ),
              if (_answer.isEmpty)
                Text('Fraz la ap parèt la...', style: AppText.body(14, color: KreyolaColors.softMuted)),
            ],
          ),
        ),
        const SizedBox(height: 18),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final word in remaining)
              ActionChip(
                label: Text(word),
                onPressed: _answerCorrect == true
                    ? null
                    : () => setState(() {
                        _answer.add(word);
                        _answerCorrect = null;
                      }),
                backgroundColor: KreyolaColors.blueLight,
              ),
          ],
        ),
        const SizedBox(height: 24),
        FilledButton.icon(
          onPressed: _answerCorrect == true
              ? _nextRound
              : _answer.length == _correct.length
              ? _checkAnswer
              : null,
          style: FilledButton.styleFrom(
            backgroundColor: _answerCorrect == null
                ? KreyolaColors.blue
                : _answerCorrect!
                ? KreyolaColors.green
                : KreyolaColors.red,
            foregroundColor: Colors.white,
          ),
          icon: Icon(
            _answerCorrect == null
                ? Icons.check_rounded
                : _answerCorrect!
                ? Icons.check_circle_rounded
                : Icons.close_rounded,
          ),
          label: Text(
            _answerCorrect == null
                ? 'Verifye fraz la'
                : _answerCorrect!
                ? 'Bon repons! Kontinye'
                : 'Move repons - eseye anko',
          ),
        ),
      ],
    );
  }
}

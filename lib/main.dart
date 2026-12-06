import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'chat_page.dart';
import 'dictionary_page.dart';
import 'kreyola_mascot.dart';
import 'lesson_flow_page.dart';
import 'onboarding.dart';
import 'practice_games.dart';
import 'sound_service.dart';
import 'splash_screen.dart';
import 'theme.dart';

void main() {
  GoogleFonts.config.allowRuntimeFetching = false;
  runApp(const KreyolaApp());
}

class KreyolaApp extends StatelessWidget {
  const KreyolaApp({
    super.key,
    this.showSplash = true,
    this.welcomeTextLoader,
    this.autoPlayWelcomeVoice = true,
  });

  final bool showSplash;
  final WelcomeTextLoader? welcomeTextLoader;
  final bool autoPlayWelcomeVoice;

  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    title: 'KREYOLA',
    theme: ThemeData(
      useMaterial3: true,
      fontFamily: 'Nunito',
      scaffoldBackgroundColor: KreyolaColors.background,
      colorScheme: ColorScheme.fromSeed(
        seedColor: KreyolaColors.blue,
        primary: KreyolaColors.blue,
        surface: KreyolaColors.background,
      ),
    ),
    home: KreyolaRoot(
      showSplash: showSplash,
      welcomeTextLoader: welcomeTextLoader,
      autoPlayWelcomeVoice: autoPlayWelcomeVoice,
    ),
  );
}

class KreyolaRoot extends StatefulWidget {
  const KreyolaRoot({
    required this.showSplash,
    this.welcomeTextLoader,
    this.autoPlayWelcomeVoice = true,
    super.key,
  });

  final bool showSplash;
  final WelcomeTextLoader? welcomeTextLoader;
  final bool autoPlayWelcomeVoice;

  @override
  State<KreyolaRoot> createState() => _KreyolaRootState();
}

class _KreyolaRootState extends State<KreyolaRoot>
    with WidgetsBindingObserver {
  late bool _showingSplash = widget.showSplash;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.inactive ||
        state == AppLifecycleState.paused ||
        state == AppLifecycleState.detached ||
        state == AppLifecycleState.hidden) {
      KreyolaSound.stop();
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_showingSplash) {
      return SplashScreen(
        onFinished: () {
          if (mounted) setState(() => _showingSplash = false);
        },
      );
    }
    return KreyolaEntry(
      welcomeTextLoader: widget.welcomeTextLoader,
      autoPlayWelcomeVoice: widget.autoPlayWelcomeVoice,
    );
  }
}

class KreyolaEntry extends StatefulWidget {
  const KreyolaEntry({
    this.welcomeTextLoader,
    this.autoPlayWelcomeVoice = true,
    super.key,
  });

  final WelcomeTextLoader? welcomeTextLoader;
  final bool autoPlayWelcomeVoice;

  @override
  State<KreyolaEntry> createState() => _KreyolaEntryState();
}

class _KreyolaEntryState extends State<KreyolaEntry> {
  bool _loading = true;
  String? _name;
  int _age = 18;
  String _goal = 'Pou pale chak jou';
  String _level = 'Debitan';

  @override
  void initState() {
    super.initState();
    _loadProfile();
  }

  Future<void> _loadProfile() async {
    try {
      final preferences = await SharedPreferences.getInstance();
      final name = preferences.getString('kreyola_name');
      final age = preferences.getInt('kreyola_age');
      final language = preferences.getString('kreyola_language');
      final goal = preferences.getString('kreyola_goal');
      final level = preferences.getString('kreyola_level');
      if (!mounted) return;
      setState(() {
        if (name != null &&
            name.trim().isNotEmpty &&
            age != null &&
            language == 'ht') {
          _name = name;
          _age = age;
          if (goal != null && goal.isNotEmpty) _goal = goal;
          if (level != null && level.isNotEmpty) _level = level;
        }
        _loading = false;
      });
    } catch (_) {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _complete(
    String name,
    int age,
    String goal,
    String level,
  ) async {
    try {
      final preferences = await SharedPreferences.getInstance();
      await preferences.setString('kreyola_name', name);
      await preferences.setInt('kreyola_age', age);
      await preferences.setString('kreyola_language', 'ht');
      await preferences.setString('kreyola_goal', goal);
      await preferences.setString('kreyola_level', level);
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Nou pa t ka anrejistre pwofil ou sou aparèy sa a.'),
          ),
        );
      }
    }
    if (mounted) {
      setState(() {
        _name = name;
        _age = age;
        _goal = goal;
        _level = level;
      });
    }
  }

  Future<void> _logout() async {
    try {
      final preferences = await SharedPreferences.getInstance();
      await preferences.clear();
    } catch (_) {}
    if (mounted) {
      setState(() {
        _name = null;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) {
      return const Scaffold(
        body: Center(
          child: CircularProgressIndicator(color: KreyolaColors.blue),
        ),
      );
    }
    final name = _name;
    return name == null
        ? WelcomeOnboarding(
            onComplete: _complete,
            welcomeTextLoader: widget.welcomeTextLoader,
            autoPlayWelcomeVoice: widget.autoPlayWelcomeVoice,
          )
        : HomeShell(
            name: name,
            age: _age,
            goal: _goal,
            level: _level,
            onLogout: _logout,
          );
  }
}

class HomeShell extends StatefulWidget {
  const HomeShell({
    required this.name,
    required this.age,
    required this.goal,
    required this.level,
    required this.onLogout,
    super.key,
  });

  final String name;
  final int age;
  final String goal;
  final String level;
  final VoidCallback onLogout;

  @override
  State<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends State<HomeShell> {
  int _selectedIndex = 0;
  bool _dictionaryVisited = false;
  int _xp = 0;
  int _chatCount = 0;
  Set<String> _completedIds = {};
  List<Map<String, dynamic>> _lessons = const [];
  bool _showGuide = true;

  static const Map<String, dynamic> _fallbackLesson = {
    'id': 'lesson_01_salitasyon',
    'order': 1,
    'title_ht': 'Salitasyon',
    'title_fr': 'Salutations',
    'xp_reward': 50,
    'vocabulary': [
      {
        'word': 'Bonjou',
        'translation_fr': 'Bonjour (matin)',
        'example_ht': 'Bonjou manman, kòman ou dòmi?',
        'example_fr': 'Bonjour maman, comment as-tu dormi ?',
      },
      {
        'word': 'Bonswa',
        'translation_fr': 'Bonsoir (après-midi / soir)',
        'example_ht': 'Bonswa pwofesè, mwen kontan wè ou.',
        'example_fr': 'Bonsoir professeur, je suis content de vous voir.',
      },
    ],
    'dialogue': [
      {
        'speaker': 'KREYOLA',
        'text_ht': 'Bonjou! Kòman ou ye maten an?',
        'text_fr': 'Bonjour ! Comment vas-tu ce matin ?',
      },
      {
        'speaker': 'Elèv',
        'text_ht': 'Mwen byen, mèsi! E ou menm?',
        'text_fr': 'Je vais bien, merci ! Et toi ?',
      },
    ],
    'quiz': [
      {
        'question_ht': 'Ki mo nou di lè nou rankontre yon moun le maten?',
        'options': ['Bonswa', 'Bonjou', 'N a wè pita', 'Bòn nwit'],
        'correct_index': 1,
        'explanation_ht':
            'Nou di « Bonjou » le maten, epi « Bonswa » nan aprèmidi ak leswa.',
      },
    ],
  };

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final savedXp = prefs.getInt('kreyola_xp') ?? 0;
      final savedChat = prefs.getInt('kreyola_chat_count') ?? 0;
      final savedIds = prefs.getStringList('kreyola_completed_lessons') ?? [];
      final raw = await rootBundle.loadString('assets/data/lessons.json');
      final decoded = jsonDecode(raw) as Map<String, dynamic>;
      final ageGroup = widget.age < 13
          ? 'children'
          : widget.age < 18
          ? 'teens'
          : 'adults';
      final list = (decoded['lessons'] as List<dynamic>)
          .cast<Map<String, dynamic>>()
          .where((lesson) => lesson['age_group'] == ageGroup)
          .toList();
      if (!mounted) return;
      setState(() {
        _xp = savedXp;
        _chatCount = savedChat;
        _completedIds = savedIds.toSet();
        _lessons = list;
      });
    } catch (_) {}
  }

  Future<void> _addXp(int delta) async {
    final updatedXp = _xp + delta;
    setState(() => _xp = updatedXp);
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt('kreyola_xp', updatedXp);
    } catch (_) {}
  }

  Future<void> _onChatMessageSent() async {
    final updatedChat = _chatCount + 1;
    final updatedXp = _xp + 5;
    setState(() {
      _chatCount = updatedChat;
      _xp = updatedXp;
    });
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt('kreyola_chat_count', updatedChat);
      await prefs.setInt('kreyola_xp', updatedXp);
    } catch (_) {}
  }

  Future<void> _markLessonCompleted(String lessonId, int earnedXp) async {
    final alreadyDone = _completedIds.contains(lessonId);
    final updatedIds = {..._completedIds, lessonId};
    final updatedXp = _xp + (alreadyDone ? 15 : earnedXp);

    setState(() {
      _completedIds = updatedIds;
      _xp = updatedXp;
    });

    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt('kreyola_xp', updatedXp);
      await prefs.setStringList(
        'kreyola_completed_lessons',
        updatedIds.toList(),
      );
    } catch (_) {}
  }

  Map<String, dynamic> get _currentLesson {
    if (_lessons.isEmpty) return _fallbackLesson;
    for (final lesson in _lessons) {
      final id = lesson['id'] as String? ?? '';
      if (!_completedIds.contains(id)) return lesson;
    }
    return _lessons.first;
  }

  void _openLesson(Map<String, dynamic> lesson, {int initialTab = 0}) {
    final id = lesson['id'] as String? ?? 'lesson_01_salitasyon';
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => LessonFlowPage(
          lesson: lesson,
          learnerName: widget.name,
          initialTab: initialTab,
          onQuizCorrect: () => _addXp(10),
          onCompleted: (earnedXp) => _markLessonCompleted(id, earnedXp),
        ),
      ),
    );
  }

  void _openPracticeGames(String initialGame) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => PracticeGamesPage(
          initialGame: initialGame,
          onEarnXp: _addXp,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final current = _currentLesson;
    final pages = [
      PlayPage(
        name: widget.name,
        level: widget.level,
        xp: _xp,
        currentLesson: current,
        completedCount: _completedIds.length,
        totalLessons: _lessons.isEmpty ? 10 : _lessons.length,
        showGuide: _showGuide,
        onDismissGuide: () => setState(() => _showGuide = false),
        onStart: () => _openLesson(current),
        onOpenVocab: () => _openLesson(current, initialTab: 0),
        onOpenDialogue: () => _openLesson(current, initialTab: 1),
        onOpenQuiz: () => _openLesson(current, initialTab: 2),
        onOpenChat: () => setState(() => _selectedIndex = 1),
        onOpenWordSearch: () => _openPracticeGames('search'),
        onOpenWordOrder: () => _openPracticeGames('order'),
      ),
      ChatPage(
        name: widget.name,
        age: widget.age,
        goal: widget.goal,
        level: widget.level,
        onMessageSent: _onChatMessageSent,
      ),
      ProgressPage(
        lessons: _lessons,
        completedIds: _completedIds,
        xp: _xp,
        chatCount: _chatCount,
        name: widget.name,
        onOpenLesson: (lesson) => _openLesson(lesson),
      ),
      _dictionaryVisited ? const DictionaryPage() : const SizedBox.shrink(),
      SettingsPage(
        name: widget.name,
        age: widget.age,
        goal: widget.goal,
        level: widget.level,
        xp: _xp,
        onLogout: widget.onLogout,
      ),
    ];

    return Scaffold(
      body: SafeArea(
        child: IndexedStack(index: _selectedIndex, children: pages),
      ),
      bottomNavigationBar: KreyolaBottomNav(
        selectedIndex: _selectedIndex,
        onTap: (index) {
          KreyolaSound.tap();
          setState(() {
            _selectedIndex = index;
            if (index == 3) _dictionaryVisited = true;
          });
        },
      ),
    );
  }
}

class KreyolaBottomNav extends StatelessWidget {
  const KreyolaBottomNav({
    required this.selectedIndex,
    required this.onTap,
    super.key,
  });

  final int selectedIndex;
  final ValueChanged<int> onTap;

  @override
  Widget build(BuildContext context) {
    const items = [
      (Icons.home_rounded, 'Akèy'),
      (Icons.chat_bubble_rounded, 'KREYOLA'),
      (Icons.trending_up_rounded, 'Pwogrè'),
      (Icons.menu_book_rounded, 'Diksyonè'),
      (Icons.settings_rounded, 'Paramèt'),
    ];

    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(
          top: BorderSide(color: KreyolaColors.border, width: 1.5),
        ),
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: 68,
          child: Row(
            children: List.generate(items.length, (index) {
              final selected = index == selectedIndex;
              final color = selected
                  ? KreyolaColors.blue
                  : KreyolaColors.softMuted;
              return Expanded(
                child: InkWell(
                  onTap: () => onTap(index),
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      if (index == 1)
                        _KreyolaNavIcon(color: color)
                      else
                        Icon(items[index].$1, color: color, size: 26),
                      const SizedBox(height: 4),
                      Text(
                        items[index].$2,
                        overflow: TextOverflow.ellipsis,
                        style: AppText.body(
                          12,
                          color: color,
                          weight: selected ? FontWeight.w800 : FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
              );
            }),
          ),
        ),
      ),
    );
  }
}

class _KreyolaNavIcon extends StatelessWidget {
  const _KreyolaNavIcon({required this.color});

  final Color color;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 26,
      height: 26,
      child: CustomPaint(painter: _KreyolaChatBubblePainter(color)),
    );
  }
}

class _KreyolaChatBubblePainter extends CustomPainter {
  const _KreyolaChatBubblePainter(this.color);

  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final fill = Paint()..color = color;
    final bubble = Path()
      ..moveTo(size.width * 0.5, size.height * 0.08)
      ..cubicTo(size.width * 0.22, size.height * 0.08, size.width * 0.05,
          size.height * 0.28, size.width * 0.05, size.height * 0.53)
      ..cubicTo(size.width * 0.05, size.height * 0.7, size.width * 0.14,
          size.height * 0.83, size.width * 0.29, size.height * 0.9)
      ..lineTo(size.width * 0.24, size.height * 0.99)
      ..cubicTo(size.width * 0.4, size.height * 0.98, size.width * 0.48,
          size.height * 0.91, size.width * 0.55, size.height * 0.91)
      ..cubicTo(size.width * 0.8, size.height * 0.91, size.width * 0.96,
          size.height * 0.73, size.width * 0.96, size.height * 0.5)
      ..cubicTo(size.width * 0.96, size.height * 0.25, size.width * 0.77,
          size.height * 0.08, size.width * 0.5, size.height * 0.08)
      ..close();
    canvas.drawPath(bubble, fill);

    final dots = Paint()..color = Colors.white;
    for (final x in [0.32, 0.5, 0.68]) {
      canvas.drawCircle(
        Offset(size.width * x, size.height * 0.5),
        size.width * 0.07,
        dots,
      );
    }
  }

  @override
  bool shouldRepaint(_KreyolaChatBubblePainter oldDelegate) =>
      oldDelegate.color != color;
}

class PlayPage extends StatelessWidget {
  const PlayPage({
    required this.name,
    required this.level,
    required this.xp,
    required this.currentLesson,
    required this.completedCount,
    required this.totalLessons,
    required this.showGuide,
    required this.onDismissGuide,
    required this.onStart,
    required this.onOpenVocab,
    required this.onOpenDialogue,
    required this.onOpenQuiz,
    required this.onOpenChat,
    required this.onOpenWordSearch,
    required this.onOpenWordOrder,
    super.key,
  });

  final String name;
  final String level;
  final int xp;
  final Map<String, dynamic> currentLesson;
  final int completedCount;
  final int totalLessons;
  final bool showGuide;
  final VoidCallback onDismissGuide;
  final VoidCallback onStart;
  final VoidCallback onOpenVocab;
  final VoidCallback onOpenDialogue;
  final VoidCallback onOpenQuiz;
  final VoidCallback onOpenChat;
  final VoidCallback onOpenWordSearch;
  final VoidCallback onOpenWordOrder;

  @override
  Widget build(BuildContext context) {
    final lessonOrder = currentLesson['order'] as int? ?? 1;
    final lessonTitle = currentLesson['title_ht'] as String? ?? 'Salitasyon';
    final lessonSubtitle =
        currentLesson['title_fr'] as String? ?? 'Aprann baz yo an kreyòl';

    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 18, 20, 28),
      children: [
        _GreetingHeader(name: name, level: level, xp: xp),
        const SizedBox(height: 18),
        _WeekPicker(hasProgress: completedCount > 0),
        const SizedBox(height: 20),
        SessionCard(
          order: lessonOrder,
          title: lessonTitle,
          subtitle: lessonSubtitle,
          completedCount: completedCount,
          totalLessons: totalLessons,
          onTap: onStart,
        ),
        const SizedBox(height: 16),
        _AiAssistantBanner(onTap: onOpenChat),
        const SizedBox(height: 20),
        Text('Pratike yon konpetans', style: AppText.heading(18)),
        const SizedBox(height: 12),
        SkillGrid(
          onVocab: onOpenVocab,
          onChat: onOpenChat,
          onDialogue: onOpenDialogue,
          onQuiz: onOpenQuiz,
          onWordSearch: onOpenWordSearch,
          onWordOrder: onOpenWordOrder,
        ),
      ],
    );
  }
}

class _GreetingHeader extends StatelessWidget {
  const _GreetingHeader({
    required this.name,
    required this.level,
    required this.xp,
  });

  final String name;
  final String level;
  final int xp;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        const KreyolaMascot(size: 44, backgroundColor: Colors.white),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Bonjou, $name!', style: AppText.heading(20)),
              const SizedBox(height: 2),
              Text(
                'Ou pare pou w aprann kreyòl\u00A0? • $level',
                style: AppText.body(
                  13,
                  color: KreyolaColors.muted,
                  weight: FontWeight.w500,
                ),
              ),
            ],
          ),
        ),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          decoration: ShapeDecoration(
            color: KreyolaColors.blueLight,
            shape: kreyolaSquircle(13, borderColor: KreyolaColors.border),
          ),
          child: Row(
            children: [
              const Icon(
                Icons.bolt_rounded,
                color: KreyolaColors.blue,
                size: 17,
              ),
              const SizedBox(width: 4),
              Text(
                '$xp XP',
                style: AppText.heading(13, color: KreyolaColors.blue),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _WeekPicker extends StatelessWidget {
  const _WeekPicker({required this.hasProgress});

  final bool hasProgress;

  @override
  Widget build(BuildContext context) {
    const days = ['L', 'Ma', 'Mè', 'J', 'V', 'S', 'D'];
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 12),
      decoration: ShapeDecoration(
        color: Colors.white,
        shape: kreyolaSquircle(18, borderColor: KreyolaColors.border),
      ),
      child: Row(
        children: List.generate(days.length, (i) {
          final active = i == 0;
          final completed = active && hasProgress;
          return Expanded(
            child: Column(
              children: [
                Text(
                  days[i],
                  style: AppText.body(
                    12,
                    color: active ? KreyolaColors.blue : KreyolaColors.muted,
                    weight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 6),
                Container(
                  width: 28,
                  height: 28,
                  decoration: BoxDecoration(
                    color: completed
                        ? KreyolaColors.green
                        : active
                        ? KreyolaColors.blueLight
                        : KreyolaColors.background,
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: active ? KreyolaColors.blue : KreyolaColors.border,
                      width: active ? 2 : 1,
                    ),
                  ),
                  child: Icon(
                    completed ? Icons.check_rounded : Icons.star_rounded,
                    size: 16,
                    color: completed
                        ? Colors.white
                        : active
                        ? KreyolaColors.blue
                        : KreyolaColors.softMuted,
                  ),
                ),
              ],
            ),
          );
        }),
      ),
    );
  }
}

class SessionCard extends StatelessWidget {
  const SessionCard({
    required this.order,
    required this.title,
    required this.subtitle,
    required this.completedCount,
    required this.totalLessons,
    required this.onTap,
    super.key,
  });

  final int order;
  final String title;
  final String subtitle;
  final int completedCount;
  final int totalLessons;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: ShapeDecoration(
        color: KreyolaColors.blue,
        shape: kreyolaSquircle(22),
        shadows: [
          BoxShadow(
            color: KreyolaColors.blue.withValues(alpha: 0.20),
            blurRadius: 16,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Flexible(
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 10,
                    vertical: 5,
                  ),
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.18),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    'LESON $order SOU $totalLessons',
                    overflow: TextOverflow.ellipsis,
                    style: AppText.body(
                      11,
                      color: Colors.white,
                      weight: FontWeight.w800,
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Text(
                '$completedCount/$totalLessons fini',
                style: AppText.body(
                  12,
                  color: Colors.white.withValues(alpha: 0.9),
                  weight: FontWeight.w700,
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Text(title, style: AppText.heading(20, color: Colors.white)),
          const SizedBox(height: 4),
          Text(
            'Vokabilè, dyalòg ak kwiz • $subtitle',
            style: AppText.body(
              13,
              color: Colors.white.withValues(alpha: 0.9),
              weight: FontWeight.w500,
            ),
          ),
          const SizedBox(height: 18),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: () {
                KreyolaSound.tap();
                onTap();
              },
              style: FilledButton.styleFrom(
                backgroundColor: Colors.white,
                foregroundColor: KreyolaColors.blue,
                minimumSize: const Size.fromHeight(50),
                shape: kreyolaSquircle(15),
              ),
              child: Text(
                completedCount == 0
                    ? 'Kòmanse premye leson ou'
                    : 'Kontinye pakou a',
                style: AppText.heading(15, color: KreyolaColors.blue),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _AiAssistantBanner extends StatelessWidget {
  const _AiAssistantBanner({required this.onTap});

  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final shape = kreyolaSquircle(18, borderColor: KreyolaColors.border);
    return Material(
      color: Colors.white,
      shape: shape,
      child: InkWell(
        onTap: () {
          KreyolaSound.tap();
          onTap();
        },
        customBorder: shape,
        child: Padding(
          padding: const EdgeInsets.all(15),
          child: Row(
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: ShapeDecoration(
                  color: KreyolaColors.blueLight,
                  shape: kreyolaSquircle(13),
                ),
                child: const Icon(
                  Icons.mic_rounded,
                  color: KreyolaColors.blue,
                  size: 22,
                ),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Pale ak KREYOLA IA', style: AppText.heading(15)),
                    const SizedBox(height: 2),
                    Text(
                      'Poze kesyon an kreyòl, pratike epi resevwa koreksyon.',
                      style: AppText.body(12, color: KreyolaColors.muted),
                    ),
                  ],
                ),
              ),
              const Icon(
                Icons.arrow_forward_ios_rounded,
                size: 15,
                color: KreyolaColors.blue,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class SkillGrid extends StatelessWidget {
  const SkillGrid({
    required this.onVocab,
    required this.onChat,
    required this.onDialogue,
    required this.onQuiz,
    required this.onWordSearch,
    required this.onWordOrder,
    super.key,
  });

  final VoidCallback onVocab;
  final VoidCallback onChat;
  final VoidCallback onDialogue;
  final VoidCallback onQuiz;
  final VoidCallback onWordSearch;
  final VoidCallback onWordOrder;

  @override
  Widget build(BuildContext context) {
    final skills = [
      ('Vokabilè', 'Mo chak jou', Icons.translate_rounded, onVocab),
      ('Konvèsasyon', 'Pale ak IA', Icons.forum_rounded, onChat),
      ('Dyalòg & Vwa', 'Pratik reyèl', Icons.graphic_eq_rounded, onDialogue),
      ('Kwiz & Òtograf', 'Teste tèt ou', Icons.edit_note_rounded, onQuiz),
      ('Cheche mo yo', 'Jwet mo kache', Icons.grid_on_rounded, onWordSearch),
      ('Ranje mo yo', 'Fome fraz an kreyol', Icons.sort_by_alpha_rounded, onWordOrder),
    ];

    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: skills.length,
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        mainAxisSpacing: 12,
        crossAxisSpacing: 12,
        childAspectRatio: 1.15,
      ),
      itemBuilder: (context, i) {
        final s = skills[i];
        final shape = kreyolaSquircle(18, borderColor: KreyolaColors.border);
        return Material(
          color: Colors.white,
          shape: shape,
          child: InkWell(
            onTap: () {
              KreyolaSound.tap();
              s.$4();
            },
            customBorder: shape,
            child: Padding(
              padding: const EdgeInsets.all(15),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Container(
                    width: 42,
                    height: 42,
                    decoration: ShapeDecoration(
                      color: KreyolaColors.blueLight,
                      shape: kreyolaSquircle(12),
                    ),
                    child: Icon(s.$3, color: KreyolaColors.blue, size: 22),
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(s.$1, style: AppText.heading(15)),
                      const SizedBox(height: 2),
                      Text(
                        s.$2,
                        style: AppText.body(12, color: KreyolaColors.muted),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class ProgressPage extends StatelessWidget {
  const ProgressPage({
    required this.lessons,
    required this.completedIds,
    required this.xp,
    required this.chatCount,
    required this.name,
    required this.onOpenLesson,
    super.key,
  });

  final List<Map<String, dynamic>> lessons;
  final Set<String> completedIds;
  final int xp;
  final int chatCount;
  final String name;
  final ValueChanged<Map<String, dynamic>> onOpenLesson;

  @override
  Widget build(BuildContext context) {
    final total = lessons.length;
    final completedCount = completedIds.length;
    final percent = total == 0 ? 0.0 : completedCount / total;
    final percentText = '${(percent * 100).round()}%';

    final badges = [
      ('Premye Pa', 'Fini 1 leson', Icons.flag_rounded, completedCount >= 1),
      ('Pale Kreyòl', '3 mesaj ak IA', Icons.chat_rounded, chatCount >= 3),
      ('Chasè Pwen', 'Atann 100 XP', Icons.bolt_rounded, xp >= 100),
      (
        'Mèt Kreyòl',
        'Fini tout leson yo',
        Icons.workspace_premium_rounded,
        total > 0 && completedCount >= total,
      ),
    ];
    final unlockedBadges = badges.where((b) => b.$4).length;

    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 20, 20, 28),
      children: [
        Text('Pwogrè mwen', style: AppText.heading(24)),
        const SizedBox(height: 4),
        Text(
          'Swiv pwen XP ou, badj ou yo ak nivo ki debloke yo.',
          style: AppText.body(13, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 16),
        Row(
          children: [
            _StatCard(icon: Icons.bolt_rounded, value: '$xp', label: 'Pwen XP'),
            const SizedBox(width: 10),
            const _StatCard(
              icon: Icons.local_fire_department_rounded,
              value: '1 jou',
              label: 'Seri jou',
            ),
            const SizedBox(width: 10),
            _StatCard(
              icon: Icons.military_tech_rounded,
              value: '$unlockedBadges/4',
              label: 'Badj',
            ),
          ],
        ),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: ShapeDecoration(
            color: Colors.white,
            shape: kreyolaSquircle(18, borderColor: KreyolaColors.border),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    '$completedCount / $total leson fini',
                    style: AppText.heading(16),
                  ),
                  Text(
                    percentText,
                    style: AppText.heading(16, color: KreyolaColors.blue),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: LinearProgressIndicator(
                  value: percent,
                  minHeight: 11,
                  backgroundColor: KreyolaColors.blueLight,
                  color: KreyolaColors.blue,
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 20),
        Text('Badj ou yo', style: AppText.heading(18)),
        const SizedBox(height: 10),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: badges.length,
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 1.85,
          ),
          itemBuilder: (context, i) {
            final b = badges[i];
            final unlocked = b.$4;
            return Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
              decoration: ShapeDecoration(
                color: unlocked ? KreyolaColors.blueLight : Colors.white,
                shape: kreyolaSquircle(
                  15,
                  borderColor: unlocked
                      ? KreyolaColors.blue
                      : KreyolaColors.border,
                  width: unlocked ? 1.5 : 1.2,
                ),
              ),
              child: Row(
                children: [
                  Container(
                    width: 34,
                    height: 34,
                    decoration: ShapeDecoration(
                      color: unlocked
                          ? KreyolaColors.blue
                          : KreyolaColors.background,
                      shape: kreyolaSquircle(10),
                    ),
                    child: Icon(
                      b.$3,
                      size: 18,
                      color: unlocked ? Colors.white : KreyolaColors.softMuted,
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          b.$1,
                          overflow: TextOverflow.ellipsis,
                          style: AppText.heading(
                            13,
                            color: unlocked
                                ? KreyolaColors.text
                                : KreyolaColors.muted,
                          ),
                        ),
                        Text(
                          b.$2,
                          overflow: TextOverflow.ellipsis,
                          style: AppText.body(
                            11,
                            color: unlocked
                                ? KreyolaColors.blue
                                : KreyolaColors.softMuted,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            );
          },
        ),
        const SizedBox(height: 20),
        Text('Pakou leson yo', style: AppText.heading(18)),
        const SizedBox(height: 10),
        ...List.generate(lessons.length, (i) {
          final lesson = lessons[i];
          final id = lesson['id'] as String? ?? '';
          final title = lesson['title_ht'] as String? ?? 'Leson';
          final reward = (lesson['xp_reward'] as int?) ?? 50;
          final isDone = completedIds.contains(id);
          final prevDone =
              i == 0 || completedIds.contains(lessons[i - 1]['id'] as String?);
          final unlocked = isDone || prevDone;

          final tileShape = kreyolaSquircle(
            16,
            borderColor: unlocked ? KreyolaColors.blue : KreyolaColors.border,
            width: unlocked ? 1.5 : 1.2,
          );
          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            decoration: ShapeDecoration(color: Colors.white, shape: tileShape),
            child: Material(
              color: Colors.transparent,
              shape: tileShape,
              child: ListTile(
                shape: tileShape,
                onTap: unlocked
                    ? () {
                        KreyolaSound.tap();
                        onOpenLesson(lesson);
                      }
                    : () {
                        KreyolaSound.wrong();
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(
                            content: Text(
                              'Fini leson anvan an pou debloke nivo sa a!',
                            ),
                            duration: Duration(seconds: 2),
                          ),
                        );
                      },
                leading: CircleAvatar(
                  backgroundColor: isDone
                      ? KreyolaColors.green
                      : unlocked
                      ? KreyolaColors.blueLight
                      : KreyolaColors.background,
                  child: Icon(
                    isDone
                        ? Icons.check_rounded
                        : unlocked
                        ? Icons.play_arrow_rounded
                        : Icons.lock_rounded,
                    color: isDone
                        ? Colors.white
                        : unlocked
                        ? KreyolaColors.blue
                        : KreyolaColors.softMuted,
                  ),
                ),
                title: Text(
                  '${i + 1}. $title',
                  style: AppText.heading(
                    15,
                    color: unlocked ? KreyolaColors.text : KreyolaColors.muted,
                  ),
                ),
                subtitle: Text(
                  isDone
                      ? 'Fini • Bravo!'
                      : unlocked
                      ? 'Pare pou kòmanse'
                      : 'Fèmen • Fini leson anvan an',
                  style: AppText.body(
                    12,
                    color: isDone ? KreyolaColors.green : KreyolaColors.muted,
                  ),
                ),
                trailing: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 4,
                  ),
                  decoration: ShapeDecoration(
                    color: isDone
                        ? KreyolaColors.green.withValues(alpha: 0.12)
                        : KreyolaColors.blueLight,
                    shape: kreyolaSquircle(10),
                  ),
                  child: Text(
                    '+$reward XP',
                    style: AppText.body(
                      11,
                      color: isDone ? KreyolaColors.green : KreyolaColors.blue,
                      weight: FontWeight.w700,
                    ),
                  ),
                ),
              ),
            ),
          );
        }),
        const SizedBox(height: 18),
        Text('Klasman', style: AppText.heading(20)),
        const SizedBox(height: 4),
        Text(
          'Gwoup aprann Kreyòl • Semèn sa a',
          style: AppText.body(13, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 12),
        ..._leaderboard(name, xp).asMap().entries.map((ranked) {
          final index = ranked.key;
          final entry = ranked.value;
          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            decoration: ShapeDecoration(
              color: entry.$3 ? KreyolaColors.blueLight : Colors.white,
              shape: kreyolaSquircle(
                16,
                borderColor: entry.$3
                    ? KreyolaColors.blue
                    : KreyolaColors.border,
                width: entry.$3 ? 1.8 : 1.2,
              ),
            ),
            child: Row(
              children: [
                CircleAvatar(
                  backgroundColor: index == 0
                      ? KreyolaColors.blue
                      : KreyolaColors.background,
                  child: Text(
                    '${index + 1}',
                    style: AppText.heading(
                      15,
                      color: index == 0 ? Colors.white : KreyolaColors.text,
                    ),
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(child: Text(entry.$1, style: AppText.heading(15))),
                Text(
                  '${entry.$2} XP',
                  style: AppText.heading(15, color: KreyolaColors.blue),
                ),
              ],
            ),
          );
        }),
      ],
    );
  }
}

class _StatCard extends StatelessWidget {
  const _StatCard({
    required this.icon,
    required this.value,
    required this.label,
  });

  final IconData icon;
  final String value;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 12),
        decoration: ShapeDecoration(
          color: Colors.white,
          shape: kreyolaSquircle(16, borderColor: KreyolaColors.border),
        ),
        child: Column(
          children: [
            Icon(icon, color: KreyolaColors.blue, size: 20),
            const SizedBox(height: 4),
            Text(value, style: AppText.heading(16, color: KreyolaColors.text)),
            Text(label, style: AppText.body(11, color: KreyolaColors.muted)),
          ],
        ),
      ),
    );
  }
}

class RanksPage extends StatelessWidget {
  const RanksPage({required this.name, required this.xp, super.key});

  final String name;
  final int xp;

  @override
  Widget build(BuildContext context) {
    final leaderboard = _leaderboard(name, xp);

    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 20, 20, 28),
      children: [
        Text('Klasman', style: AppText.heading(24)),
        const SizedBox(height: 4),
        Text(
          'Gwoup aprann Kreyòl • Semèn sa a',
          style: AppText.body(13, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 20),
        ...List.generate(leaderboard.length, (i) {
          final entry = leaderboard[i];
          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            decoration: ShapeDecoration(
              color: entry.$3 ? KreyolaColors.blueLight : Colors.white,
              shape: kreyolaSquircle(
                16,
                borderColor: entry.$3
                    ? KreyolaColors.blue
                    : KreyolaColors.border,
                width: entry.$3 ? 1.8 : 1.2,
              ),
            ),
            child: Row(
              children: [
                CircleAvatar(
                  backgroundColor: i == 0
                      ? KreyolaColors.blue
                      : KreyolaColors.background,
                  child: Text(
                    '${i + 1}',
                    style: AppText.heading(
                      16,
                      color: i == 0 ? Colors.white : KreyolaColors.text,
                    ),
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(child: Text(entry.$1, style: AppText.heading(17))),
                Text(
                  '${entry.$2} XP',
                  style: AppText.heading(16, color: KreyolaColors.blue),
                ),
              ],
            ),
          );
        }),
      ],
    );
  }
}

List<(String, int, bool)> _leaderboard(String name, int xp) => [
  (name, xp, true),
  ('Kensly', 110, false),
  ('Piton', 90, false),
  ('Mireille', 45, false),
]..sort((a, b) => b.$2.compareTo(a.$2));

class SettingsPage extends StatefulWidget {
  const SettingsPage({
    required this.name,
    required this.age,
    required this.goal,
    required this.level,
    required this.xp,
    required this.onLogout,
    super.key,
  });

  final String name;
  final int age;
  final String goal;
  final String level;
  final int xp;
  final VoidCallback onLogout;

  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  bool _offlineMode = true;
  bool _autoCorrect = true;
  bool _voiceReading = true;
  bool _answerHints = true;
  bool _notifications = true;
  String _voiceStyle = 'Kreyòl ayisyen';
  String _aiEngine = 'Lokal (GGUF)';
  late String _currentLevel = widget.level;

  @override
  void initState() {
    super.initState();
    _loadPrefs();
  }

  Future<void> _loadPrefs() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      if (!mounted) return;
      setState(() {
        _offlineMode = prefs.getBool('pref_offline') ?? true;
        _autoCorrect = prefs.getBool('pref_autocorrect') ?? true;
        _voiceReading = prefs.getBool('pref_voice_reading') ?? true;
        KreyolaSound.enabled = _voiceReading;
        _answerHints = prefs.getBool('pref_answer_hints') ?? true;
        _notifications = prefs.getBool('pref_notifications') ?? true;
        _voiceStyle = prefs.getString('pref_voice_style') ?? 'Kreyòl ayisyen';
        _aiEngine = prefs.getString('pref_ai_engine') ?? 'Lokal (GGUF)';
        _currentLevel = prefs.getString('kreyola_level') ?? widget.level;
      });
    } catch (_) {}
  }

  Future<void> _saveBool(String key, bool value) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(key, value);
    } catch (_) {}
  }

  Future<void> _saveString(String key, String value) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(key, value);
    } catch (_) {}
  }

  void _showInfo(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message), duration: const Duration(seconds: 2)),
    );
  }

  Future<void> _pickOption({
    required String title,
    required List<(String, String)> options,
    required String current,
    required ValueChanged<String> onSelected,
  }) async {
    await showDialog<void>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: Colors.white,
        shape: kreyolaSquircle(20, borderColor: KreyolaColors.border),
        title: Text(title, style: AppText.heading(18)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: options.map((opt) {
            final selected = opt.$1 == current;
            final itemShape = kreyolaSquircle(
              14,
              borderColor: selected ? KreyolaColors.blue : KreyolaColors.border,
              width: selected ? 1.6 : 1.2,
            );
            return Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Material(
                color: selected ? KreyolaColors.blueLight : Colors.white,
                shape: itemShape,
                child: InkWell(
                  customBorder: itemShape,
                  onTap: () {
                    onSelected(opt.$1);
                    Navigator.of(ctx).pop();
                  },
                  child: Padding(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 14,
                      vertical: 12,
                    ),
                    child: Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(opt.$1, style: AppText.heading(14)),
                              const SizedBox(height: 2),
                              Text(
                                opt.$2,
                                style: AppText.body(
                                  12,
                                  color: KreyolaColors.muted,
                                ),
                              ),
                            ],
                          ),
                        ),
                        Icon(
                          selected
                              ? Icons.check_circle_rounded
                              : Icons.circle_outlined,
                          color: selected
                              ? KreyolaColors.blue
                              : KreyolaColors.softMuted,
                          size: 20,
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            );
          }).toList(),
        ),
      ),
    );
  }

  void _showHowItWorks() {
    showDialog<void>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: Colors.white,
        shape: kreyolaSquircle(20, borderColor: KreyolaColors.border),
        title: Text('Kòman KREYOLA mache', style: AppText.heading(18)),
        content: Text(
          '1. Chwazi nivo ou nan kòmansman an (Debitan, Entèmedyè oswa Avanse).\n\n'
          '2. Swiv tout 10 leson yo ak vokabilè, dyalòg ak kwiz pou debloke chak nouvo nivo.\n\n'
          '3. Pale ak KREYOLA IA nenpòt lè pou pratike fraz ou yo epi resevwa koreksyon.\n\n'
          '4. Konsilte Diksyonè a ak pwovèb yo menm san entènèt.',
          style: AppText.body(14, color: KreyolaColors.text, height: 1.45),
        ),
        actions: [
          FilledButton(
            onPressed: () => Navigator.of(ctx).pop(),
            style: FilledButton.styleFrom(
              backgroundColor: KreyolaColors.blue,
              shape: kreyolaSquircle(12),
            ),
            child: const Text('Konprann'),
          ),
        ],
      ),
    );
  }

  void _showFeedbackDialog() {
    final ctrl = TextEditingController();
    showDialog<void>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: Colors.white,
        shape: kreyolaSquircle(20, borderColor: KreyolaColors.border),
        title: Text('Tablo ide ak sijesyon', style: AppText.heading(18)),
        content: TextField(
          controller: ctrl,
          maxLines: 3,
          decoration: InputDecoration(
            hintText: 'Ekri ide ou la a pou amelyore KREYOLA...',
            hintStyle: AppText.body(13, color: KreyolaColors.softMuted),
            filled: true,
            fillColor: KreyolaColors.background,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(14),
              borderSide: const BorderSide(color: KreyolaColors.border),
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(),
            child: const Text('Anile'),
          ),
          FilledButton(
            onPressed: () async {
              final text = ctrl.text.trim();
              if (text.isNotEmpty) {
                await _saveString('kreyola_last_feedback', text);
              }
              if (ctx.mounted) Navigator.of(ctx).pop();
              if (mounted) _showInfo('Mèsi! Sijesyon ou anrejistre.');
            },
            style: FilledButton.styleFrom(
              backgroundColor: KreyolaColors.blue,
              shape: kreyolaSquircle(12),
            ),
            child: const Text('Voye'),
          ),
        ],
      ),
    );
  }

  void _showCreditsDialog() {
    showDialog<void>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: Colors.white,
        shape: kreyolaSquircle(20, borderColor: KreyolaColors.border),
        title: Text('KREYOLA • Vèsyon 1.0.0', style: AppText.heading(18)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Aplikasyon aprantisaj kreyòl ayisyen (Ayiti AI Hackathon • OCTACOREHT).',
              style: AppText.body(13, color: KreyolaColors.muted),
            ),
            const SizedBox(height: 14),
            Text('Ekip kreyatè v1.0 :', style: AppText.heading(14)),
            const SizedBox(height: 8),
            const _CreditRow(
              name: 'OCTACORE',
              role: 'Ekip ki kreye aplikasyon an',
            ),
          ],
        ),
        actions: [
          FilledButton(
            onPressed: () => Navigator.of(ctx).pop(),
            style: FilledButton.styleFrom(
              backgroundColor: KreyolaColors.blue,
              shape: kreyolaSquircle(12),
            ),
            child: const Text('Fèmen'),
          ),
        ],
      ),
    );
  }

  void _confirmLogout({required bool deleteAccount}) {
    showDialog<void>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: Colors.white,
        shape: kreyolaSquircle(20, borderColor: KreyolaColors.border),
        title: Text(
          deleteAccount ? 'Efase kont lan?' : 'Dekonekte?',
          style: AppText.heading(18),
        ),
        content: Text(
          deleteAccount
              ? 'Tout pwogrè ou, pwen XP ou ak pwofil ou ap efase sou aparèy sa a.'
              : 'Ou ap retounen nan ekran kòmansman an.',
          style: AppText.body(14, color: KreyolaColors.muted),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(),
            child: const Text('Anile'),
          ),
          FilledButton(
            onPressed: () {
              Navigator.of(ctx).pop();
              widget.onLogout();
            },
            style: FilledButton.styleFrom(
              backgroundColor: deleteAccount
                  ? KreyolaColors.red
                  : KreyolaColors.blue,
              shape: kreyolaSquircle(12),
            ),
            child: Text(deleteAccount ? 'Wi, efase' : 'Dekonekte'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(22, 24, 22, 28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Paramèt', style: AppText.heading(24)),
          const SizedBox(height: 18),
          _SettingsProfile(
            name: widget.name,
            age: widget.age,
            level: _currentLevel,
            goal: widget.goal,
            xp: widget.xp,
            onTap: _showCreditsDialog,
          ),
          const SizedBox(height: 26),
          _sectionLabel('VWA AK MODÈL IA'),
          const SizedBox(height: 10),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.volume_up_outlined,
                title: 'Vwa KREYOLA',
                trailing: _voiceStyle,
                chevron: true,
                onTap: () => _pickOption(
                  title: 'Chwazi vwa KREYOLA',
                  current: _voiceStyle,
                  options: const [
                    ('Kreyòl ayisyen', 'Vwa natirèl klè'),
                    ('Kreyòl dous', 'Ritm pi dous pou debutan'),
                    ('Kreyòl rapid', 'Ritm natif natal'),
                  ],
                  onSelected: (v) {
                    setState(() => _voiceStyle = v);
                    _saveString('pref_voice_style', v);
                  },
                ),
              ),
              _SettingsRow(
                icon: Icons.memory_rounded,
                title: 'Motè IA',
                trailing: _aiEngine,
                chevron: true,
                onTap: () => _pickOption(
                  title: 'Chwazi motè IA',
                  current: _aiEngine,
                  options: const [
                    ('Lokal (GGUF)', 'Fonksyone san entènèt'),
                    ('Otomatik', 'Lokal + sèvè lè entènèt la la'),
                    ('An liy (FastAPI)', 'Repons pi avanse ak entènèt'),
                  ],
                  onSelected: (v) {
                    setState(() => _aiEngine = v);
                    _saveString('pref_ai_engine', v);
                  },
                ),
              ),
              _SettingsRow(
                icon: Icons.school_outlined,
                title: 'Nivo aprantisaj',
                subtitle: widget.goal,
                trailing: _currentLevel,
                chevron: true,
                onTap: () => _pickOption(
                  title: 'Chanje nivo aprantisaj',
                  current: _currentLevel,
                  options: const [
                    ('Debitan', 'Mwen fèk ap kòmanse'),
                    ('Entèmedyè', 'Mwen konprann, mwen vle pale pi byen'),
                    ('Avanse', 'Mwen pale deja, mwen vle pèfeksyone l'),
                  ],
                  onSelected: (v) {
                    setState(() => _currentLevel = v);
                    _saveString('kreyola_level', v);
                  },
                ),
              ),
            ],
          ),
          const SizedBox(height: 26),
          _sectionLabel('APRANTISAJ'),
          const SizedBox(height: 10),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.wifi_off_rounded,
                title: 'Mòd san entènèt',
                subtitle: 'Leson yo ak pwofil ou anrejistre lokalman',
                toggle: _offlineMode,
                onTap: () {
                  final next = !_offlineMode;
                  setState(() => _offlineMode = next);
                  _saveBool('pref_offline', next);
                },
              ),
              _SettingsRow(
                icon: Icons.spellcheck_rounded,
                title: 'Koreksyon otomatik',
                subtitle: 'Korije fraz ou yo ak dousè nan chat la',
                toggle: _autoCorrect,
                onTap: () {
                  final next = !_autoCorrect;
                  setState(() => _autoCorrect = next);
                  _saveBool('pref_autocorrect', next);
                },
              ),
              _SettingsRow(
                icon: Icons.record_voice_over_outlined,
                title: 'Lekti odyo',
                subtitle: 'Li mo ak egzanp yo awotvwa',
                toggle: _voiceReading,
                onTap: () {
                  final next = !_voiceReading;
                  setState(() => _voiceReading = next);
                  KreyolaSound.enabled = next;
                  if (next) KreyolaSound.tap();
                  _saveBool('pref_voice_reading', next);
                },
              ),
              _SettingsRow(
                icon: Icons.lightbulb_outline_rounded,
                title: 'Endis repons',
                subtitle: 'Konpare chwa ou ak bon repons lan apre yon erè',
                toggle: _answerHints,
                onTap: () {
                  final next = !_answerHints;
                  setState(() => _answerHints = next);
                  _saveBool('pref_answer_hints', next);
                },
              ),
              _SettingsRow(
                icon: Icons.notifications_none_rounded,
                title: 'Notifikasyon',
                toggle: _notifications,
                onTap: () {
                  final next = !_notifications;
                  setState(() => _notifications = next);
                  _saveBool('pref_notifications', next);
                },
              ),
            ],
          ),
          const SizedBox(height: 26),
          _sectionLabel('ÈD AK SIPÒ'),
          const SizedBox(height: 10),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.help_outline_rounded,
                title: 'Kòman KREYOLA mache',
                chevron: true,
                onTap: _showHowItWorks,
              ),
              _SettingsRow(
                icon: Icons.forum_outlined,
                title: 'Tablo ide ak sijesyon',
                subtitle: 'Pataje ide ou pou amelyore aplikasyon an',
                chevron: true,
                onTap: _showFeedbackDialog,
              ),
              _SettingsRow(
                icon: Icons.groups_outlined,
                title: 'Ekip KREYOLA • Vèsyon 1.0',
                subtitle: 'OCTACORE',
                chevron: true,
                onTap: _showCreditsDialog,
              ),
            ],
          ),
          const SizedBox(height: 26),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.logout_rounded,
                title: 'Dekonekte',
                chevron: true,
                onTap: () => _confirmLogout(deleteAccount: false),
              ),
              _SettingsRow(
                icon: Icons.delete_outline_rounded,
                title: 'Efase kont lan',
                danger: true,
                chevron: true,
                onTap: () => _confirmLogout(deleteAccount: true),
              ),
            ],
          ),
          const SizedBox(height: 24),
          Center(
            child: InkWell(
              onTap: _showCreditsDialog,
              borderRadius: BorderRadius.circular(12),
              child: Padding(
                padding: const EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 8,
                ),
                child: Column(
                  children: [
                    Text(
                      'Konfidansyalite  •  Kondisyon  •  Kredi',
                      textAlign: TextAlign.center,
                      style: AppText.body(
                        13,
                        color: KreyolaColors.blue,
                        weight: FontWeight.w600,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      'Version 1.0.0 - OCTACORE',
                      textAlign: TextAlign.center,
                      style: AppText.body(
                        12,
                        color: KreyolaColors.muted,
                        height: 1.5,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _sectionLabel(String label) => Text(
    label,
    style: AppText.body(
      12,
      color: KreyolaColors.muted,
      weight: FontWeight.w700,
      letterSpacing: 1.1,
    ),
  );
}

class _CreditRow extends StatelessWidget {
  const _CreditRow({required this.name, required this.role});

  final String name;
  final String role;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: ShapeDecoration(
        color: KreyolaColors.background,
        shape: kreyolaSquircle(12, borderColor: KreyolaColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(name, style: AppText.heading(14)),
          const SizedBox(height: 2),
          Text(role, style: AppText.body(12, color: KreyolaColors.muted)),
        ],
      ),
    );
  }
}

class _SettingsProfile extends StatelessWidget {
  const _SettingsProfile({
    required this.name,
    required this.age,
    required this.level,
    required this.goal,
    required this.xp,
    required this.onTap,
  });

  final String name;
  final int age;
  final String level;
  final String goal;
  final int xp;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final shape = kreyolaSquircle(20, borderColor: KreyolaColors.border);
    return Material(
      color: Colors.white,
      shape: shape,
      child: InkWell(
        onTap: () {
          KreyolaSound.tap();
          onTap();
        },
        customBorder: shape,
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              const KreyolaMascot(size: 58, circular: true),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(name, style: AppText.heading(18)),
                    const SizedBox(height: 3),
                    Text(
                      '$age an • $level • $xp XP',
                      style: AppText.body(13, color: KreyolaColors.muted),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      goal,
                      style: AppText.body(
                        12,
                        color: KreyolaColors.blue,
                        weight: FontWeight.w600,
                      ),
                    ),
                  ],
                ),
              ),
              const Icon(
                Icons.chevron_right_rounded,
                color: KreyolaColors.softMuted,
                size: 26,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _SettingsGroup extends StatelessWidget {
  const _SettingsGroup({required this.children});

  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    final shape = kreyolaSquircle(20, borderColor: KreyolaColors.border);
    return Container(
      decoration: ShapeDecoration(
        color: Colors.white,
        shape: shape,
        shadows: const [
          BoxShadow(
            color: Color(0xFFDDE6F2),
            offset: Offset(0, 2),
            blurRadius: 0,
          ),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: List.generate(
          children.length,
          (index) => Container(
            decoration: BoxDecoration(
              border: index == children.length - 1
                  ? null
                  : const Border(bottom: BorderSide(color: Color(0xFFEEF2F7))),
            ),
            child: children[index],
          ),
        ),
      ),
    );
  }
}

class _SettingsRow extends StatelessWidget {
  const _SettingsRow({
    required this.icon,
    required this.title,
    this.subtitle,
    this.trailing,
    this.chevron = false,
    this.toggle,
    this.danger = false,
    this.onTap,
  });

  final IconData icon;
  final String title;
  final String? subtitle;
  final String? trailing;
  final bool chevron;
  final bool? toggle;
  final bool danger;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) => Material(
    color: Colors.transparent,
    child: InkWell(
      onTap: onTap == null
          ? null
          : () {
              KreyolaSound.tap();
              onTap!();
            },
      child: ConstrainedBox(
        constraints: BoxConstraints(minHeight: subtitle == null ? 60 : 72),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
          child: Row(
            children: [
              Container(
                width: 40,
                height: 40,
                alignment: Alignment.center,
                decoration: ShapeDecoration(
                  color: danger
                      ? KreyolaColors.red.withValues(alpha: 0.12)
                      : KreyolaColors.blueLight,
                  shape: kreyolaSquircle(12),
                ),
                child: Icon(
                  icon,
                  color: danger ? KreyolaColors.red : KreyolaColors.blue,
                  size: 20,
                ),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      style: AppText.heading(
                        15,
                        color: danger ? KreyolaColors.red : KreyolaColors.text,
                      ),
                    ),
                    if (subtitle != null) ...[
                      const SizedBox(height: 2),
                      Text(
                        subtitle!,
                        style: AppText.body(
                          12,
                          color: KreyolaColors.muted,
                          height: 1.25,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
              if (trailing != null) ...[
                const SizedBox(width: 8),
                Text(
                  trailing!,
                  style: AppText.body(
                    14,
                    color: KreyolaColors.blue,
                    weight: FontWeight.w700,
                  ),
                ),
              ],
              if (chevron)
                const Icon(
                  Icons.chevron_right_rounded,
                  color: KreyolaColors.softMuted,
                  size: 24,
                ),
              if (toggle != null) _SettingsToggle(on: toggle!),
            ],
          ),
        ),
      ),
    ),
  );
}

class _SettingsToggle extends StatelessWidget {
  const _SettingsToggle({required this.on});

  final bool on;

  @override
  Widget build(BuildContext context) => AnimatedContainer(
    duration: const Duration(milliseconds: 180),
    width: 46,
    height: 28,
    padding: const EdgeInsets.all(2),
    decoration: BoxDecoration(
      color: on ? KreyolaColors.blue : const Color(0xFFD8DEE7),
      borderRadius: BorderRadius.circular(20),
    ),
    child: Align(
      alignment: on ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        width: 24,
        height: 24,
        decoration: const BoxDecoration(
          color: Colors.white,
          shape: BoxShape.circle,
          boxShadow: [BoxShadow(color: Color(0x22000000), blurRadius: 2)],
        ),
      ),
    ),
  );
}

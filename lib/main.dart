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
import 'splash_screen.dart';
import 'theme.dart';

void main() {
  GoogleFonts.config.allowRuntimeFetching = false;
  runApp(const KreyolaApp());
}

class KreyolaApp extends StatelessWidget {
  const KreyolaApp({super.key, this.showSplash = true});

  final bool showSplash;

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
    home: KreyolaRoot(showSplash: showSplash),
  );
}

class KreyolaRoot extends StatefulWidget {
  const KreyolaRoot({required this.showSplash, super.key});

  final bool showSplash;

  @override
  State<KreyolaRoot> createState() => _KreyolaRootState();
}

class _KreyolaRootState extends State<KreyolaRoot> {
  late bool _showingSplash = widget.showSplash;

  @override
  Widget build(BuildContext context) {
    if (_showingSplash) {
      return SplashScreen(
        onFinished: () {
          if (mounted) setState(() => _showingSplash = false);
        },
      );
    }
    return const KreyolaEntry();
  }
}

class KreyolaEntry extends StatefulWidget {
  const KreyolaEntry({super.key});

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
        ? WelcomeOnboarding(onComplete: _complete)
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
  int _xp = 0;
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
      final savedIds = prefs.getStringList('kreyola_completed_lessons') ?? [];
      final raw = await rootBundle.loadString('assets/data/lessons.json');
      final decoded = jsonDecode(raw) as Map<String, dynamic>;
      final list = (decoded['lessons'] as List<dynamic>)
          .cast<Map<String, dynamic>>();
      if (!mounted) return;
      setState(() {
        _xp = savedXp;
        _completedIds = savedIds.toSet();
        _lessons = list;
      });
    } catch (_) {}
  }

  Future<void> _markLessonCompleted(String lessonId, int earnedXp) async {
    final alreadyDone = _completedIds.contains(lessonId);
    final updatedIds = {..._completedIds, lessonId};
    final updatedXp = alreadyDone ? _xp : _xp + earnedXp;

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
          onCompleted: (earnedXp) => _markLessonCompleted(id, earnedXp),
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
      ),
      ChatPage(
        name: widget.name,
        age: widget.age,
        goal: widget.goal,
        level: widget.level,
      ),
      ProgressPage(
        lessons: _lessons,
        completedIds: _completedIds,
        xp: _xp,
        name: widget.name,
        onOpenLesson: (lesson) => _openLesson(lesson),
      ),
      const DictionaryPage(),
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
        onTap: (index) => setState(() => _selectedIndex = index),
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
      (Icons.person_rounded, 'Paramèt'),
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
        if (showGuide) ...[
          const SizedBox(height: 16),
          _InteractiveGuideBanner(onDismiss: onDismissGuide),
        ],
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
                'Pare pou aprann kreyòl? • $level',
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
          decoration: BoxDecoration(
            color: KreyolaColors.blueLight,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: KreyolaColors.border),
          ),
          child: Row(
            children: [
              const Icon(
                Icons.bolt_rounded,
                color: KreyolaColors.blue,
                size: 18,
              ),
              const SizedBox(width: 4),
              Text(
                '$xp XP',
                style: AppText.heading(14, color: KreyolaColors.blue),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _InteractiveGuideBanner extends StatelessWidget {
  const _InteractiveGuideBanner({required this.onDismiss});

  final VoidCallback onDismiss;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(14, 12, 10, 12),
      decoration: BoxDecoration(
        color: KreyolaColors.blueLight,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(
          color: KreyolaColors.blue.withValues(alpha: 0.35),
          width: 1.5,
        ),
      ),
      child: Row(
        children: [
          const KreyolaMascot(size: 38, circular: true),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              'Konsèy KREYOLA : Klike sou leson ble a pou kòmanse, oswa pale ak mwen nan onglet KREYOLA!',
              style: AppText.body(
                13,
                color: KreyolaColors.text,
                weight: FontWeight.w700,
              ),
            ),
          ),
          IconButton(
            onPressed: onDismiss,
            icon: const Icon(Icons.close_rounded, size: 18),
            color: KreyolaColors.muted,
            tooltip: 'Fèmen',
          ),
        ],
      ),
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
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: KreyolaColors.border, width: 1.5),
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
      decoration: BoxDecoration(
        color: KreyolaColors.blue,
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: KreyolaColors.blue.withValues(alpha: 0.22),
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
              onPressed: onTap,
              style: FilledButton.styleFrom(
                backgroundColor: Colors.white,
                foregroundColor: KreyolaColors.blue,
                minimumSize: const Size.fromHeight(52),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                ),
              ),
              child: Text(
                completedCount == 0
                    ? 'Kòmanse premye leson ou'
                    : 'Kontinye pakou a',
                style: AppText.heading(16, color: KreyolaColors.blue),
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
    return Material(
      color: Colors.white,
      borderRadius: BorderRadius.circular(20),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(20),
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: KreyolaColors.border, width: 1.5),
          ),
          child: Row(
            children: [
              const KreyolaMascot(size: 48),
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
                size: 16,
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
    super.key,
  });

  final VoidCallback onVocab;
  final VoidCallback onChat;
  final VoidCallback onDialogue;
  final VoidCallback onQuiz;

  @override
  Widget build(BuildContext context) {
    final skills = [
      ('Vokabilè', 'Mo chak jou', Icons.translate_rounded, onVocab),
      ('Konvèsasyon', 'Pale ak IA', Icons.forum_rounded, onChat),
      ('Dyalòg & Vwa', 'Pratik reyèl', Icons.graphic_eq_rounded, onDialogue),
      ('Kwiz & Òtograf', 'Teste tèt ou', Icons.edit_note_rounded, onQuiz),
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
        return Material(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          child: InkWell(
            onTap: s.$4,
            borderRadius: BorderRadius.circular(20),
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: KreyolaColors.border, width: 1.5),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Container(
                    width: 44,
                    height: 44,
                    decoration: BoxDecoration(
                      color: KreyolaColors.blueLight,
                      borderRadius: BorderRadius.circular(14),
                    ),
                    child: Icon(s.$3, color: KreyolaColors.blue, size: 24),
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
    required this.name,
    required this.onOpenLesson,
    super.key,
  });

  final List<Map<String, dynamic>> lessons;
  final Set<String> completedIds;
  final int xp;
  final String name;
  final ValueChanged<Map<String, dynamic>> onOpenLesson;

  @override
  Widget build(BuildContext context) {
    final total = lessons.length;
    final completedCount = completedIds.length;
    final percent = total == 0 ? 0.0 : completedCount / total;

    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 20, 20, 28),
      children: [
        Text('Pwogrè mwen', style: AppText.heading(24)),
        const SizedBox(height: 4),
        Text(
          'Debloke chak nivo lè ou reyisi leson anvan an.',
          style: AppText.body(13, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 18),
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: KreyolaColors.border, width: 1.5),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    '$completedCount / $total leson fini',
                    style: AppText.heading(17),
                  ),
                  Text(
                    '$xp XP',
                    style: AppText.heading(17, color: KreyolaColors.blue),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: LinearProgressIndicator(
                  value: percent,
                  minHeight: 12,
                  backgroundColor: KreyolaColors.blueLight,
                  color: KreyolaColors.blue,
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 20),
        ...List.generate(lessons.length, (i) {
          final lesson = lessons[i];
          final id = lesson['id'] as String? ?? '';
          final title = lesson['title_ht'] as String? ?? 'Leson';
          final isDone = completedIds.contains(id);
          final prevDone =
              i == 0 || completedIds.contains(lessons[i - 1]['id'] as String?);
          final unlocked = isDone || prevDone;

          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(
                color: unlocked ? KreyolaColors.blue : KreyolaColors.border,
                width: unlocked ? 1.8 : 1.2,
              ),
            ),
            child: Material(
              color: Colors.transparent,
              borderRadius: BorderRadius.circular(18),
              child: ListTile(
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(18),
                ),
                onTap: unlocked
                    ? () => onOpenLesson(lesson)
                    : () {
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
              ),
            ),
          );
        }),
        const SizedBox(height: 18),
        Text('Klasman', style: AppText.heading(24)),
        const SizedBox(height: 4),
        Text(
          'Gwoup aprann Kreyòl • Semèn sa a',
          style: AppText.body(13, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 16),
        ..._leaderboard(name, xp).asMap().entries.map((ranked) {
          final index = ranked.key;
          final entry = ranked.value;
          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            decoration: BoxDecoration(
              color: entry.$3 ? KreyolaColors.blueLight : Colors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(
                color: entry.$3 ? KreyolaColors.blue : KreyolaColors.border,
                width: entry.$3 ? 2 : 1.2,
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
                      16,
                      color: index == 0 ? Colors.white : KreyolaColors.text,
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
            decoration: BoxDecoration(
              color: entry.$3 ? KreyolaColors.blueLight : Colors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(
                color: entry.$3 ? KreyolaColors.blue : KreyolaColors.border,
                width: entry.$3 ? 2 : 1.2,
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
  (name, xp + 120, true),
  ('Kensly', 110, false),
  ('Piton', 90, false),
  ('Mireille', 75, false),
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

  void _showInfo(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message), duration: const Duration(seconds: 2)),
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
            level: widget.level,
            goal: widget.goal,
            xp: widget.xp,
          ),
          const SizedBox(height: 28),
          _sectionLabel('VWA AK MODÈL IA'),
          const SizedBox(height: 12),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.volume_up_outlined,
                title: 'Vwa KREYOLA',
                trailing: 'Kreyòl ayisyen',
                chevron: true,
                onTap: () => _showInfo('Vwa kreyòl ayisyen aktive.'),
              ),
              _SettingsRow(
                icon: Icons.memory_rounded,
                title: 'Motè IA',
                trailing: 'Lokal (GGUF)',
                chevron: true,
                onTap: () => _showInfo('Mòd lokal san entènèt aktive.'),
              ),
              _SettingsRow(
                icon: Icons.school_outlined,
                title: 'Nivo aprantisaj',
                subtitle: widget.goal,
                trailing: widget.level,
                chevron: true,
                onTap: () => _showInfo('Nivo aktyèl : ${widget.level}.'),
              ),
            ],
          ),
          const SizedBox(height: 28),
          _sectionLabel('APRANTISAJ'),
          const SizedBox(height: 12),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.wifi_off_rounded,
                title: 'Mòd san entènèt',
                subtitle: 'Leson yo ak pwofil ou anrejistre lokalman',
                toggle: _offlineMode,
                onTap: () => setState(() => _offlineMode = !_offlineMode),
              ),
              _SettingsRow(
                icon: Icons.spellcheck_rounded,
                title: 'Koreksyon otomatik',
                subtitle: 'Korije fraz ou yo ak dousè nan chat la',
                toggle: _autoCorrect,
                onTap: () => setState(() => _autoCorrect = !_autoCorrect),
              ),
              _SettingsRow(
                icon: Icons.record_voice_over_outlined,
                title: 'Lekti odyo',
                subtitle: 'Li mo ak egzanp yo awotvwa',
                toggle: _voiceReading,
                onTap: () => setState(() => _voiceReading = !_voiceReading),
              ),
              _SettingsRow(
                icon: Icons.lightbulb_outline_rounded,
                title: 'Endis repons',
                subtitle: 'Konpare chwa ou ak bon repons lan apre yon erè',
                toggle: _answerHints,
                onTap: () => setState(() => _answerHints = !_answerHints),
              ),
              _SettingsRow(
                icon: Icons.notifications_none_rounded,
                title: 'Notifikasyon',
                toggle: _notifications,
                onTap: () => setState(() => _notifications = !_notifications),
              ),
            ],
          ),
          const SizedBox(height: 28),
          _sectionLabel('ÈD AK SIPÒ'),
          const SizedBox(height: 12),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.help_outline_rounded,
                title: 'Kòman KREYOLA mache',
                chevron: true,
                onTap: () => _showInfo(
                  'Fini chak leson pou debloke pwochen nivo a epi pratike ak KREYOLA IA.',
                ),
              ),
              _SettingsRow(
                icon: Icons.forum_outlined,
                title: 'Tablo ide ak sijesyon',
                subtitle: 'Pataje ide ou pou amelyore aplikasyon an',
                chevron: true,
                onTap: () =>
                    _showInfo('Mèsi! Sijesyon ou anrejistre lokalman.'),
              ),
              _SettingsRow(
                icon: Icons.support_outlined,
                title: 'Kontakte ekip la',
                chevron: true,
                onTap: () => _showInfo('Ekip KREYOLA • Ayiti AI Hackathon'),
              ),
            ],
          ),
          const SizedBox(height: 28),
          _SettingsGroup(
            children: [
              _SettingsRow(
                icon: Icons.logout_rounded,
                title: 'Dekonekte',
                chevron: true,
                onTap: widget.onLogout,
              ),
              _SettingsRow(
                icon: Icons.delete_outline_rounded,
                title: 'Efase kont lan',
                danger: true,
                chevron: true,
                onTap: widget.onLogout,
              ),
            ],
          ),
          const SizedBox(height: 26),
          Center(
            child: Text(
              'Konfidansyalite   Kondisyon   Kredi\nVèsyon 1.0.0',
              textAlign: TextAlign.center,
              style: AppText.body(14, color: KreyolaColors.muted, height: 1.8),
            ),
          ),
        ],
      ),
    );
  }

  Widget _sectionLabel(String label) => Text(
    label,
    style: AppText.body(
      13,
      color: KreyolaColors.muted,
      weight: FontWeight.w800,
      letterSpacing: 1.2,
    ),
  );
}

class _SettingsProfile extends StatelessWidget {
  const _SettingsProfile({
    required this.name,
    required this.age,
    required this.level,
    required this.goal,
    required this.xp,
  });

  final String name;
  final int age;
  final String level;
  final String goal;
  final int xp;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(18),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(24),
      border: Border.all(color: KreyolaColors.border, width: 1.5),
      boxShadow: const [
        BoxShadow(
          color: Color(0xFFDDE6F2),
          offset: Offset(0, 2),
          blurRadius: 0,
        ),
      ],
    ),
    child: Row(
      children: [
        const KreyolaMascot(size: 62, circular: true),
        const SizedBox(width: 16),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(name, style: AppText.heading(20)),
              const SizedBox(height: 3),
              Text(
                '$age an • $level • $xp XP',
                style: AppText.body(14, color: KreyolaColors.muted),
              ),
              const SizedBox(height: 2),
              Text(
                goal,
                style: AppText.body(
                  13,
                  color: KreyolaColors.blue,
                  weight: FontWeight.w700,
                ),
              ),
            ],
          ),
        ),
        const Icon(
          Icons.chevron_right_rounded,
          color: KreyolaColors.softMuted,
          size: 28,
        ),
      ],
    ),
  );
}

class _SettingsGroup extends StatelessWidget {
  const _SettingsGroup({required this.children});

  final List<Widget> children;

  @override
  Widget build(BuildContext context) => Container(
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(24),
      border: Border.all(color: KreyolaColors.border, width: 1.5),
      boxShadow: const [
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
      onTap: onTap,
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
                decoration: BoxDecoration(
                  color: danger
                      ? KreyolaColors.red.withValues(alpha: 0.12)
                      : KreyolaColors.blueLight,
                  borderRadius: BorderRadius.circular(12),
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

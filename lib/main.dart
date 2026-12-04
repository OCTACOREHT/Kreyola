<<<<<<< HEAD
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'onboarding.dart';

void main() {
  GoogleFonts.config.allowRuntimeFetching = false;
  runApp(const KreyolaApp());
}

class KreyolaColors {
  static const background = Color(0xFFF8FAFC);
  static const text = Color(0xFF172238);
  static const muted = Color(0xFF667085);
  static const softMuted = Color(0xFF93A1B4);
  static const border = Color(0xFFE0E6ED);
  static const orange = Color(0xFFFF9800);
  static const orangeDark = Color(0xFFD87D00);
  static const green = Color(0xFF23C568);
  static const red = Color(0xFFF0444A);
}

class KreyolaApp extends StatelessWidget {
  const KreyolaApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    title: 'Kreyola',
    theme: ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: KreyolaColors.background,
      colorScheme: ColorScheme.fromSeed(
        seedColor: KreyolaColors.orange,
        surface: KreyolaColors.background,
      ),
      textTheme: GoogleFonts.nunitoTextTheme(),
    ),
    home: const KreyolaEntry(),
  );
}

class KreyolaEntry extends StatefulWidget {
  const KreyolaEntry({super.key});

  @override
  State<KreyolaEntry> createState() => _KreyolaEntryState();
}

class _KreyolaEntryState extends State<KreyolaEntry> {
  bool _loading = true;
  String? _name;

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
      if (!mounted) return;
      setState(() {
        if (name != null &&
            name.trim().isNotEmpty &&
            age != null &&
            language == 'ht') {
          _name = name;
        }
        _loading = false;
      });
    } catch (_) {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _complete(String name, int age) async {
    try {
      final preferences = await SharedPreferences.getInstance();
      await preferences.setString('kreyola_name', name);
      await preferences.setInt('kreyola_age', age);
      await preferences.setString('kreyola_language', 'ht');
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Nou pa t ka anrejistre pwofil ou sou aparèy sa a.'),
          ),
        );
      }
    }
    if (mounted) setState(() => _name = name);
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    final name = _name;
    return name == null
        ? WelcomeOnboarding(onComplete: _complete)
        : HomeShell(name: name);
  }
}

class HomeShell extends StatefulWidget {
  const HomeShell({required this.name, super.key});
  final String name;
  @override
  State<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends State<HomeShell> {
  int _selectedIndex = 0;
  bool _sessionDone = false;

  Future<void> _startSession() async {
    final completed = await Navigator.of(
      context,
    ).push<bool>(MaterialPageRoute(builder: (_) => const LessonQuestionPage()));
    if (completed == true && mounted) setState(() => _sessionDone = true);
  }

  @override
  Widget build(BuildContext context) {
    final pages = <Widget>[
      PlayPage(
        name: widget.name,
        sessionDone: _sessionDone,
        onStart: _startSession,
      ),
      const ProgressPage(),
      const RanksPage(),
      SettingsPage(name: widget.name),
    ];
    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: IndexedStack(index: _selectedIndex, children: pages),
      ),
      bottomNavigationBar: KreyolaBottomNav(
        selectedIndex: _selectedIndex,
        onSelected: (index) => setState(() => _selectedIndex = index),
      ),
=======
import 'package:material_ui/material_ui.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  // This widget is the root of your application.
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      theme: ThemeData(
        // This is the theme of your application.
        //
        // TRY THIS: Try running your application with "flutter run". You'll see
        // the application has a purple toolbar. Then, without quitting the app,
        // try changing the seedColor in the colorScheme below to Colors.green
        // and then invoke "hot reload" (save your changes or press the "hot
        // reload" button in a Flutter-supported IDE, or press "r" if you used
        // the command line to start the app).
        //
        // Notice that the counter didn't reset back to zero; the application
        // state is not lost during the reload. To reset the state, use hot
        // restart instead.
        //
        // This works for code too, not just values: Most code changes can be
        // tested with just a hot reload.
        colorScheme: .fromSeed(seedColor: Colors.deepPurple),
      ),
      home: const MyHomePage(title: 'Flutter Demo Home Page'),
>>>>>>> origin/main
    );
  }
}

<<<<<<< HEAD
class KreyolaBottomNav extends StatelessWidget {
  const KreyolaBottomNav({
    required this.selectedIndex,
    required this.onSelected,
    super.key,
  });
  final int selectedIndex;
  final ValueChanged<int> onSelected;
  static const items = <(IconData, String)>[
    (Icons.play_arrow_rounded, 'Play'),
    (Icons.bar_chart_rounded, 'Progress'),
    (Icons.emoji_events_rounded, 'Ranks'),
    (Icons.settings_rounded, 'Settings'),
  ];
  @override
  Widget build(BuildContext context) => Container(
    decoration: const BoxDecoration(
      color: Colors.white,
      border: Border(top: BorderSide(color: Color(0xFFE9EDF2))),
    ),
    child: SafeArea(
      top: false,
      child: SizedBox(
        height: 78,
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceAround,
          children: List.generate(items.length, (index) {
            final active = index == selectedIndex;
            final color = active
                ? KreyolaColors.orange
                : KreyolaColors.softMuted;
            return Expanded(
              child: Semantics(
                button: true,
                label: items[index].$2,
                selected: active,
                child: InkWell(
                  onTap: () => onSelected(index),
                  child: SizedBox(
                    height: 72,
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(items[index].$1, color: color, size: 28),
                        const SizedBox(height: 4),
                        Text(
                          items[index].$2,
                          style: TextStyle(
                            color: active
                                ? KreyolaColors.orangeDark
                                : KreyolaColors.muted,
                            fontSize: 13,
                            fontWeight: active
                                ? FontWeight.w700
                                : FontWeight.w400,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            );
          }),
        ),
      ),
    ),
  );
}

class PlayPage extends StatelessWidget {
  const PlayPage({
    required this.name,
    required this.sessionDone,
    required this.onStart,
    super.key,
  });
  final String name;
  final bool sessionDone;
  final VoidCallback onStart;
  @override
  Widget build(BuildContext context) => SingleChildScrollView(
    padding: const EdgeInsets.fromLTRB(26, 31, 26, 28),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _GreetingHeader(name: name),
        const SizedBox(height: 21),
        const _WeekPicker(),
        const SizedBox(height: 55),
        SessionCard(done: sessionDone, onTap: onStart),
        const SizedBox(height: 36),
        Text('Train a skill', style: AppText.heading(26)),
        const SizedBox(height: 15),
        SkillGrid(onTap: onStart),
      ],
    ),
  );
}

class _GreetingHeader extends StatelessWidget {
  const _GreetingHeader({required this.name});
  final String name;
  @override
  Widget build(BuildContext context) => Row(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Expanded(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Bonjou, $name',
              style: AppText.body(18, color: KreyolaColors.muted),
            ),
            const SizedBox(height: 3),
            Text('Ready to train?', style: AppText.heading(40)),
          ],
        ),
      ),
      Container(
        margin: const EdgeInsets.only(top: 8),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
        decoration: BoxDecoration(
          color: const Color(0xFFFFF1DC),
          borderRadius: BorderRadius.circular(30),
        ),
        child: Row(
          children: [
            const Icon(
              Icons.local_fire_department_rounded,
              color: KreyolaColors.orange,
              size: 23,
            ),
            const SizedBox(width: 4),
            Text(
              '0',
              style: AppText.heading(18, color: KreyolaColors.orangeDark),
            ),
          ],
        ),
      ),
    ],
  );
}

class _WeekPicker extends StatelessWidget {
  const _WeekPicker();
  @override
  Widget build(BuildContext context) {
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const dates = ['16', '17', '18', '19', '20', '21', '22'];
    return LayoutBuilder(
      builder: (context, constraints) {
        final daySize = (constraints.maxWidth / days.length)
            .clamp(0.0, 42.0)
            .toDouble();
        return Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: List.generate(days.length, (index) {
            final selected = index == 6;
            return Column(
              children: [
                Container(
                  width: daySize,
                  height: daySize,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: selected ? KreyolaColors.orange : Colors.transparent,
                    border: Border.all(
                      color: selected
                          ? KreyolaColors.orange
                          : const Color(0xFFD6DEE8),
                      width: 2,
                    ),
                  ),
                  child: Text(
                    days[index],
                    style: AppText.heading(
                      17,
                      color: selected ? Colors.white : KreyolaColors.muted,
                    ),
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  dates[index],
                  style: AppText.body(
                    14,
                    color: selected
                        ? KreyolaColors.orangeDark
                        : KreyolaColors.muted,
                    weight: selected ? FontWeight.w700 : FontWeight.w400,
                  ),
                ),
              ],
            );
          }),
        );
      },
    );
  }
}

class SessionCard extends StatelessWidget {
  const SessionCard({required this.done, required this.onTap, super.key});
  final bool done;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    padding: const EdgeInsets.fromLTRB(26, 27, 26, 21),
    decoration: BoxDecoration(
      color: KreyolaColors.orange,
      borderRadius: BorderRadius.circular(29),
      boxShadow: const [
        BoxShadow(
          color: Color(0xFFCC7800),
          offset: Offset(0, 6),
          blurRadius: 0,
        ),
      ],
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(
                "TODAY'S SESSION",
                style: AppText.body(
                  16,
                  color: Colors.white,
                  weight: FontWeight.w700,
                  letterSpacing: 1.4,
                ),
              ),
            ),
            const SizedBox(width: 8),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 8),
              decoration: BoxDecoration(
                color: Colors.white.withValues(alpha: .19),
                borderRadius: BorderRadius.circular(25),
              ),
              child: Row(
                children: [
                  Icon(
                    done ? Icons.check_rounded : Icons.schedule_rounded,
                    color: Colors.white,
                    size: 17,
                  ),
                  const SizedBox(width: 5),
                  Text(
                    done ? 'Done' : '~5 min',
                    style: AppText.body(
                      15,
                      color: Colors.white,
                      weight: FontWeight.w700,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 15),
        Text(
          done ? 'All done for today' : 'Your first session',
          style: AppText.heading(31, color: Colors.white),
        ),
        const SizedBox(height: 4),
        Text(
          done
              ? 'Nothing left on your review list. Get ahead of tomorrow by exploring a new trainer.'
              : 'Learn your first sounds today. Every session after builds on how you do.',
          style: AppText.body(18, color: Colors.white, height: 1.45),
        ),
        const SizedBox(height: 22),
        if (!done)
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 8),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: .18),
              borderRadius: BorderRadius.circular(24),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.add, color: Colors.white, size: 19),
                const SizedBox(width: 6),
                Text(
                  '10 new',
                  style: AppText.body(
                    15,
                    color: Colors.white,
                    weight: FontWeight.w700,
                  ),
                ),
              ],
            ),
          ),
        if (!done) const SizedBox(height: 25),
        _OrangeCardButton(
          label: done ? 'Explore a trainer' : 'Start your first session',
          icon: done ? Icons.explore_outlined : Icons.play_arrow_rounded,
          onTap: onTap,
        ),
      ],
    ),
  );
}

class _OrangeCardButton extends StatelessWidget {
  const _OrangeCardButton({
    required this.label,
    required this.icon,
    required this.onTap,
  });
  final String label;
  final IconData icon;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Material(
    color: Colors.white,
    borderRadius: BorderRadius.circular(22),
    child: InkWell(
      borderRadius: BorderRadius.circular(22),
      onTap: onTap,
      child: Container(
        height: 59,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(22),
          boxShadow: const [
            BoxShadow(
              color: KreyolaColors.orangeDark,
              offset: Offset(0, 5),
              blurRadius: 0,
            ),
          ],
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: KreyolaColors.orange, size: 26),
            const SizedBox(width: 8),
            Flexible(
              child: FittedBox(
                fit: BoxFit.scaleDown,
                child: Text(
                  label,
                  style: AppText.heading(19, color: KreyolaColors.orangeDark),
                ),
              ),
            ),
          ],
        ),
      ),
    ),
  );
}

class SkillGrid extends StatelessWidget {
  const SkillGrid({required this.onTap, super.key});
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) {
    const skills = [
      (
        'Pitch',
        'Name a note',
        Icons.music_note_rounded,
        Color(0xFFFFEED6),
        KreyolaColors.orange,
      ),
      (
        'Intervals',
        'Note distance',
        Icons.library_music_rounded,
        Color(0xFFDFF4FF),
        Color(0xFF20A4E7),
      ),
      (
        'Chords',
        'Identify quality',
        Icons.graphic_eq_rounded,
        Color(0xFFF1E1FF),
        Color(0xFFA647E8),
      ),
      (
        'Scales',
        'Find the key',
        Icons.multitrack_audio_rounded,
        Color(0xFFFFF7BC),
        Color(0xFFE2AD00),
      ),
      (
        'Progressions',
        'Song patterns by ear',
        Icons.equalizer_rounded,
        Color(0xFFD8FBF3),
        Color(0xFF16B69D),
      ),
    ];
    return LayoutBuilder(
      builder: (context, constraints) {
        final singleColumn = constraints.maxWidth < 300;
        final width = singleColumn
            ? constraints.maxWidth
            : (constraints.maxWidth - 16) / 2;
        return Wrap(
          spacing: 16,
          runSpacing: 18,
          children: List.generate(skills.length, (index) {
            final skill = skills[index];
            return SizedBox(
              width: index == 4 || singleColumn ? constraints.maxWidth : width,
              child: _SkillCard(
                skill: skill,
                full: index == 4 && !singleColumn,
                onTap: onTap,
              ),
            );
          }),
        );
      },
    );
  }
}

class _SkillCard extends StatelessWidget {
  const _SkillCard({
    required this.skill,
    required this.full,
    required this.onTap,
  });
  final (String, String, IconData, Color, Color) skill;
  final bool full;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Material(
    color: Colors.white,
    borderRadius: BorderRadius.circular(26),
    child: InkWell(
      borderRadius: BorderRadius.circular(26),
      onTap: onTap,
      child: Container(
        constraints: BoxConstraints(minHeight: full ? 143 : 214),
        padding: const EdgeInsets.all(22),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(26),
          border: Border.all(color: KreyolaColors.border, width: 2),
          boxShadow: const [
            BoxShadow(
              color: Color(0xFFDDE4EC),
              offset: Offset(0, 7),
              blurRadius: 0,
            ),
          ],
        ),
        child: full
            ? Row(
                children: [
                  _SkillIcon(skill: skill),
                  const SizedBox(width: 19),
                  Expanded(child: _SkillCopy(skill: skill)),
                ],
              )
            : Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _SkillIcon(skill: skill),
                  const SizedBox(height: 20),
                  _SkillCopy(skill: skill),
                ],
              ),
      ),
    ),
  );
}

class _SkillIcon extends StatelessWidget {
  const _SkillIcon({required this.skill});
  final (String, String, IconData, Color, Color) skill;
  @override
  Widget build(BuildContext context) => Container(
    width: 59,
    height: 59,
    alignment: Alignment.center,
    decoration: BoxDecoration(
      color: skill.$4,
      borderRadius: BorderRadius.circular(17),
    ),
    child: Icon(skill.$3, color: skill.$5, size: 31),
  );
}

class _SkillCopy extends StatelessWidget {
  const _SkillCopy({required this.skill});
  final (String, String, IconData, Color, Color) skill;
  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(skill.$1, style: AppText.heading(20)),
      const SizedBox(height: 3),
      Text(skill.$2, style: AppText.body(16, color: KreyolaColors.muted)),
      const SizedBox(height: 15),
      ClipRRect(
        borderRadius: BorderRadius.circular(8),
        child: const LinearProgressIndicator(
          value: 0,
          minHeight: 9,
          backgroundColor: Color(0xFFF0F3F7),
          color: KreyolaColors.orange,
        ),
      ),
      const SizedBox(height: 9),
      Text(
        skill.$1 == 'Intervals'
            ? '2 of 42 lessons'
            : '0 of ${skill.$1 == 'Pitch'
                  ? '32'
                  : skill.$1 == 'Chords'
                  ? '26'
                  : skill.$1 == 'Scales'
                  ? '25'
                  : '24'} lessons',
        style: AppText.body(15, color: KreyolaColors.muted),
      ),
    ],
  );
}

class ProgressPage extends StatelessWidget {
  const ProgressPage({super.key});
  @override
  Widget build(BuildContext context) => SingleChildScrollView(
    padding: const EdgeInsets.fromLTRB(26, 29, 26, 30),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Progress', style: AppText.heading(40)),
        const SizedBox(height: 7),
        Text(
          'Unlock your progress in 3 steps',
          style: AppText.body(20, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 39),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'First steps',
              style: AppText.body(
                20,
                color: KreyolaColors.muted,
                weight: FontWeight.w700,
              ),
            ),
            Text(
              '1 of 3 done',
              style: AppText.body(
                20,
                color: KreyolaColors.orangeDark,
                weight: FontWeight.w700,
              ),
            ),
          ],
        ),
        const SizedBox(height: 14),
        _ProgressChecklist(),
      ],
    ),
  );
}

class _ProgressChecklist extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final rows = [
      (
        Icons.check_rounded,
        'Learn how it works',
        'Finish the intro slides',
        true,
        false,
      ),
      (
        Icons.circle_outlined,
        'Complete an activity',
        'A daily mix, practice, or a lesson',
        false,
        true,
      ),
      (
        Icons.lock_outline_rounded,
        'Practice 2 days in a row',
        'Start a streak',
        false,
        false,
      ),
    ];
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(26),
        border: Border.all(color: KreyolaColors.border),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: List.generate(rows.length, (index) {
          final row = rows[index];
          return Container(
            height: 93,
            padding: const EdgeInsets.symmetric(horizontal: 21),
            decoration: BoxDecoration(
              border: index == rows.length - 1
                  ? null
                  : const Border(bottom: BorderSide(color: Color(0xFFEEF1F4))),
            ),
            child: Row(
              children: [
                Container(
                  width: 38,
                  height: 38,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: row.$4
                        ? KreyolaColors.orange
                        : row.$5
                        ? Colors.white
                        : const Color(0xFFF1F4F8),
                    border: row.$5
                        ? Border.all(color: KreyolaColors.orange, width: 2)
                        : null,
                  ),
                  child: Icon(
                    row.$1,
                    color: row.$4
                        ? Colors.white
                        : row.$5
                        ? KreyolaColors.orange
                        : KreyolaColors.softMuted,
                    size: 24,
                  ),
                ),
                const SizedBox(width: 17),
                Expanded(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        row.$2,
                        style: AppText.heading(
                          20,
                          color: row.$4 || row.$5
                              ? KreyolaColors.text
                              : KreyolaColors.softMuted,
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        row.$3,
                        style: AppText.body(
                          17,
                          color: row.$4 || row.$5
                              ? KreyolaColors.muted
                              : KreyolaColors.softMuted,
                        ),
                      ),
                    ],
                  ),
                ),
                if (row.$5)
                  const Icon(
                    Icons.chevron_right_rounded,
                    color: KreyolaColors.softMuted,
                    size: 29,
                  ),
              ],
            ),
          );
        }),
      ),
    );
  }
}

class RanksPage extends StatelessWidget {
  const RanksPage({super.key});
  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(26, 29, 26, 28),
    child: Column(
      children: [
        Row(
          children: [
            Expanded(child: Text('Ranks', style: AppText.heading(40))),
            IconButton(
              onPressed: () {},
              icon: const Icon(
                Icons.help_outline_rounded,
                size: 31,
                color: KreyolaColors.softMuted,
              ),
            ),
          ],
        ),
        const Spacer(),
        const _Podium(),
        const SizedBox(height: 25),
        Text(
          'Join a league',
          style: AppText.heading(36, color: KreyolaColors.orangeDark),
        ),
        const SizedBox(height: 8),
        Text(
          'Race 29 players at your level. A fresh\nleague every Monday, and your XP is\nalready counting.',
          textAlign: TextAlign.center,
          style: AppText.body(20, color: KreyolaColors.muted, height: 1.45),
        ),
        const Spacer(),
        SizedBox(
          width: double.infinity,
          child: ElevatedButton(
            onPressed: () {},
            style: ElevatedButton.styleFrom(
              backgroundColor: KreyolaColors.orange,
              foregroundColor: Colors.white,
              elevation: 0,
              padding: const EdgeInsets.symmetric(vertical: 18),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(21),
              ),
            ),
            child: Text(
              'Join this week',
              style: AppText.heading(20, color: Colors.white),
            ),
          ),
        ),
        const SizedBox(height: 14),
        TextButton(
          onPressed: () {},
          child: Text(
            'Not now',
            style: AppText.body(18, color: KreyolaColors.muted),
          ),
        ),
      ],
    ),
  );
}

class _Podium extends StatelessWidget {
  const _Podium();
  @override
  Widget build(BuildContext context) => SizedBox(
    height: 220,
    width: 310,
    child: Stack(
      alignment: Alignment.bottomCenter,
      children: [
        Positioned(
          bottom: 0,
          left: 0,
          right: 0,
          child: Container(
            height: 10,
            decoration: BoxDecoration(
              color: const Color(0xFFE2E9F1),
              borderRadius: BorderRadius.circular(8),
            ),
          ),
        ),
        Positioned(
          bottom: 10,
          left: 17,
          child: Container(
            width: 83,
            height: 67,
            decoration: BoxDecoration(
              color: const Color(0xFFE3EAF3),
              borderRadius: BorderRadius.circular(13),
            ),
          ),
        ),
        Positioned(
          bottom: 10,
          right: 17,
          child: Container(
            width: 83,
            height: 53,
            decoration: BoxDecoration(
              color: const Color(0xFFFFD8A9),
              borderRadius: BorderRadius.circular(13),
            ),
          ),
        ),
        Positioned(
          bottom: 10,
          child: Container(
            width: 83,
            height: 95,
            decoration: BoxDecoration(
              color: KreyolaColors.orange,
              borderRadius: BorderRadius.circular(13),
            ),
          ),
        ),
        Positioned(
          top: 17,
          left: 44,
          child: _PlaceBubble(
            label: '2',
            color: const Color(0xFFE2EAF3),
            textColor: KreyolaColors.muted,
          ),
        ),
        Positioned(
          top: 69,
          right: 43,
          child: _PlaceBubble(
            label: '3',
            color: const Color(0xFFFFBB76),
            textColor: KreyolaColors.orangeDark,
          ),
        ),
        Positioned(
          top: 0,
          child: _PlaceBubble(
            label: '1',
            color: KreyolaColors.orange,
            textColor: Colors.white,
            large: true,
          ),
        ),
      ],
    ),
  );
}

class _PlaceBubble extends StatelessWidget {
  const _PlaceBubble({
    required this.label,
    required this.color,
    required this.textColor,
    this.large = false,
  });
  final String label;
  final Color color;
  final Color textColor;
  final bool large;
  @override
  Widget build(BuildContext context) => Container(
    width: large ? 72 : 54,
    height: large ? 72 : 54,
    alignment: Alignment.center,
    decoration: BoxDecoration(
      shape: BoxShape.circle,
      color: color,
      border: large ? Border.all(color: Colors.white, width: 5) : null,
      boxShadow: large
          ? const [
              BoxShadow(
                color: Color(0xFFE0E6ED),
                blurRadius: 0,
                spreadRadius: 3,
              ),
            ]
          : null,
    ),
    child: Text(
      label,
      style: AppText.heading(large ? 27 : 20, color: textColor),
    ),
  );
}

class SettingsPage extends StatelessWidget {
  const SettingsPage({required this.name, super.key});
  final String name;
  @override
  Widget build(BuildContext context) => SingleChildScrollView(
    padding: const EdgeInsets.fromLTRB(26, 29, 26, 24),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Settings', style: AppText.heading(40)),
        const SizedBox(height: 40),
        _SettingsProfile(name: name),
        const SizedBox(height: 31),
        Text(
          'SOUND',
          style: AppText.body(
            14,
            color: KreyolaColors.muted,
            weight: FontWeight.w700,
            letterSpacing: 1.2,
          ),
        ),
        const SizedBox(height: 12),
        _SettingsGroup(
          children: const [
            _SettingsRow(
              icon: Icons.volume_up_outlined,
              title: 'Instrument',
              trailing: 'Piano',
              chevron: true,
            ),
            _SettingsRow(
              icon: Icons.music_note_outlined,
              title: 'Note names',
              trailing: 'Solfège (♭)',
              chevron: true,
            ),
            _SettingsRow(
              icon: Icons.swap_horiz_rounded,
              title: 'Transposition',
              subtitle: 'Practice mode only',
              trailing: 'Do',
              chevron: true,
            ),
          ],
        ),
        const SizedBox(height: 31),
        Text(
          'PRACTICE',
          style: AppText.body(
            14,
            color: KreyolaColors.muted,
            weight: FontWeight.w700,
            letterSpacing: 1.2,
          ),
        ),
        const SizedBox(height: 12),
        _SettingsGroup(
          children: const [
            _SettingsRow(
              icon: Icons.keyboard_alt_outlined,
              title: 'Keyboard',
              subtitle: 'Pitch trainer only',
              toggle: true,
            ),
            _SettingsRow(
              icon: Icons.title_rounded,
              title: 'Label the keys',
              toggle: false,
            ),
            _SettingsRow(
              icon: Icons.lightbulb_outline_rounded,
              title: 'Answer hints',
              subtitle: 'Compare your pick with the answer after a miss',
              toggle: true,
            ),
            _SettingsRow(
              icon: Icons.restart_alt_rounded,
              title: 'Reset your ear',
              subtitle: 'Short chords before each question',
              toggle: true,
            ),
            _SettingsRow(
              icon: Icons.notifications_none_rounded,
              title: 'Notifications',
              toggle: true,
            ),
          ],
        ),
        const SizedBox(height: 31),
        Text(
          'HELP',
          style: AppText.body(
            14,
            color: KreyolaColors.muted,
            weight: FontWeight.w700,
            letterSpacing: 1.2,
          ),
        ),
        const SizedBox(height: 12),
        _SettingsGroup(
          children: const [
            _SettingsRow(
              icon: Icons.help_outline_rounded,
              title: 'How it works',
              chevron: true,
            ),
            _SettingsRow(
              icon: Icons.forum_outlined,
              title: 'Feedback board',
              subtitle: "Share ideas and vote on what's next",
              chevron: true,
            ),
            _SettingsRow(
              icon: Icons.support_outlined,
              title: 'Contact us',
              chevron: true,
            ),
          ],
        ),
        const SizedBox(height: 31),
        _SettingsGroup(
          children: const [
            _SettingsRow(
              icon: Icons.logout_rounded,
              title: 'Log out',
              chevron: true,
            ),
            _SettingsRow(
              icon: Icons.delete_outline_rounded,
              title: 'Delete account',
              danger: true,
              chevron: true,
            ),
          ],
        ),
        const SizedBox(height: 29),
        Center(
          child: Text(
            'Privacy   Terms   Acknowledgements   Update log\n                         Version 6.7.2',
            textAlign: TextAlign.center,
            style: AppText.body(15, color: KreyolaColors.muted, height: 1.9),
          ),
        ),
      ],
    ),
  );
}

class _SettingsProfile extends StatelessWidget {
  const _SettingsProfile({required this.name});
  final String name;
  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(20),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(26),
      border: Border.all(color: KreyolaColors.border),
      boxShadow: const [
        BoxShadow(
          color: Color(0xFFDDE4EC),
          offset: Offset(0, 2),
          blurRadius: 0,
        ),
      ],
    ),
    child: Row(
      children: [
        Container(
          width: 66,
          height: 66,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: const Color(0xFFFFEED6),
            borderRadius: BorderRadius.circular(19),
          ),
          child: const Icon(
            Icons.person_outline_rounded,
            color: KreyolaColors.orange,
            size: 36,
          ),
        ),
        const SizedBox(width: 19),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(name, style: AppText.heading(20)),
              const SizedBox(height: 3),
              Text(
                'Kreyòl ayisyen',
                style: AppText.body(16, color: KreyolaColors.muted),
              ),
            ],
          ),
        ),
        const Icon(
          Icons.chevron_right_rounded,
          color: KreyolaColors.softMuted,
          size: 30,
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
      borderRadius: BorderRadius.circular(25),
      border: Border.all(color: KreyolaColors.border),
      boxShadow: const [
        BoxShadow(
          color: Color(0xFFDDE4EC),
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
                : const Border(bottom: BorderSide(color: Color(0xFFEEF1F4))),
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
  });
  final IconData icon;
  final String title;
  final String? subtitle;
  final String? trailing;
  final bool chevron;
  final bool? toggle;
  final bool danger;
  @override
  Widget build(BuildContext context) => ConstrainedBox(
    constraints: BoxConstraints(minHeight: subtitle == null ? 76 : 92),
    child: Padding(
      padding: const EdgeInsets.symmetric(horizontal: 19, vertical: 12),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: danger ? const Color(0xFFFFE4E4) : const Color(0xFFF2F5F9),
              borderRadius: BorderRadius.circular(14),
            ),
            child: Icon(
              icon,
              color: danger ? KreyolaColors.red : KreyolaColors.muted,
              size: 25,
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: AppText.heading(
                    19,
                    color: danger ? KreyolaColors.muted : KreyolaColors.text,
                  ),
                ),
                if (subtitle != null) ...[
                  const SizedBox(height: 2),
                  Text(
                    subtitle!,
                    style: AppText.body(
                      15,
                      color: KreyolaColors.muted,
                      height: 1.25,
                    ),
                  ),
                ],
              ],
            ),
          ),
          if (trailing != null)
            Text(
              trailing!,
              style: AppText.body(17, color: KreyolaColors.muted),
            ),
          if (chevron)
            const Icon(
              Icons.unfold_more_rounded,
              color: KreyolaColors.softMuted,
              size: 24,
            ),
          if (toggle != null) _FakeToggle(on: toggle!),
        ],
      ),
    ),
  );
}

class _FakeToggle extends StatelessWidget {
  const _FakeToggle({required this.on});
  final bool on;
  @override
  Widget build(BuildContext context) => Container(
    width: 45,
    height: 27,
    padding: const EdgeInsets.all(2),
    decoration: BoxDecoration(
      color: on ? const Color(0xFF23AEE7) : const Color(0xFFD8DEE7),
      borderRadius: BorderRadius.circular(20),
    ),
    child: Align(
      alignment: on ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        width: 23,
        height: 23,
        decoration: const BoxDecoration(
          color: Colors.white,
          shape: BoxShape.circle,
          boxShadow: [BoxShadow(color: Color(0x22000000), blurRadius: 2)],
        ),
      ),
    ),
  );
}

class LessonQuestionPage extends StatelessWidget {
  const LessonQuestionPage({super.key});
  @override
  Widget build(BuildContext context) => Scaffold(
    backgroundColor: Colors.white,
    body: SafeArea(
      child: LayoutBuilder(
        builder: (context, constraints) => SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(26, 19, 26, 26),
          child: ConstrainedBox(
            constraints: BoxConstraints(
              minHeight: (constraints.maxHeight - 45).clamp(
                0.0,
                double.infinity,
              ),
            ),
            child: IntrinsicHeight(
              child: Column(
                children: [
                  Row(
                    children: [
                      IconButton(
                        onPressed: () => Navigator.pop(context),
                        style: IconButton.styleFrom(
                          backgroundColor: const Color(0xFFF3F6FA),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(14),
                          ),
                        ),
                        icon: const Icon(
                          Icons.chevron_left_rounded,
                          color: KreyolaColors.muted,
                          size: 30,
                        ),
                      ),
                      const SizedBox(width: 15),
                      Expanded(
                        child: Row(
                          children: [
                            Expanded(child: _ProgressBar(value: .62)),
                            const SizedBox(width: 9),
                            Expanded(child: _ProgressBar(value: .74)),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 55),
                  RichText(
                    textAlign: TextAlign.center,
                    text: TextSpan(
                      style: AppText.heading(36),
                      children: const [
                        TextSpan(text: 'Is this '),
                        TextSpan(
                          text: 'Octave',
                          style: TextStyle(color: KreyolaColors.orange),
                        ),
                        TextSpan(text: ' interval?'),
                      ],
                    ),
                  ),
                  const Spacer(),
                  const SizedBox(
                    height: 120,
                    width: double.infinity,
                    child: CustomPaint(painter: WavePainter()),
                  ),
                  const Spacer(),
                  Text(
                    'Yes or no?',
                    style: AppText.body(20, color: KreyolaColors.text),
                  ),
                  const SizedBox(height: 34),
                  Row(
                    children: [
                      Expanded(
                        child: _AnswerButton(
                          label: 'Yes',
                          icon: Icons.check_rounded,
                          color: KreyolaColors.green,
                          onTap: () => _complete(context),
                        ),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: _AnswerButton(
                          label: 'No',
                          icon: Icons.close_rounded,
                          color: KreyolaColors.red,
                          onTap: () => _complete(context),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    ),
  );
  void _complete(BuildContext context) => Navigator.of(context).pushReplacement(
    MaterialPageRoute(builder: (_) => const LessonCompletePage()),
  );
}

class _ProgressBar extends StatelessWidget {
  const _ProgressBar({required this.value});
  final double value;
  @override
  Widget build(BuildContext context) => ClipRRect(
    borderRadius: BorderRadius.circular(9),
    child: SizedBox(
      height: 16,
      child: LinearProgressIndicator(
        value: value,
        backgroundColor: const Color(0xFFF1F4F8),
        color: KreyolaColors.orange,
      ),
    ),
  );
}

class _AnswerButton extends StatelessWidget {
  const _AnswerButton({
    required this.label,
    required this.icon,
    required this.color,
    required this.onTap,
  });
  final String label;
  final IconData icon;
  final Color color;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Material(
    color: color,
    borderRadius: BorderRadius.circular(25),
    child: InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(25),
      child: Container(
        height: 108,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(25),
          boxShadow: [
            BoxShadow(
              color: Color.lerp(color, Colors.black, .16)!,
              offset: const Offset(0, 6),
              blurRadius: 0,
            ),
          ],
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: Colors.white, size: 34),
            const SizedBox(width: 10),
            Text(label, style: AppText.heading(22, color: Colors.white)),
          ],
        ),
      ),
    ),
  );
}

class WavePainter extends CustomPainter {
  const WavePainter();
  @override
  void paint(Canvas canvas, Size size) {
    final center = size.height * .54;
    for (var i = 0; i < 5; i++) {
      final path = Path();
      for (var x = 0.0; x <= size.width; x += 3) {
        final y =
            center +
            (i == 2 ? 22 : 9) *
                (i.isEven ? 1 : .7) *
                (0.55 * (i + 1)) *
                _sin((x / size.width) * 6.28 + i * .6);
        if (x == 0) {
          path.moveTo(x, y);
        } else {
          path.lineTo(x, y);
        }
      }
      final paint = Paint()
        ..color = i == 2 ? KreyolaColors.orange : const Color(0xFFFFDDAA)
        ..style = PaintingStyle.stroke
        ..strokeWidth = i == 2 ? 4 : 1.5;
      canvas.drawPath(path, paint);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

double _sin(double value) {
  var x = value;
  while (x > 3.141592653589793) {
    x -= 6.283185307179586;
  }
  while (x < -3.141592653589793) {
    x += 6.283185307179586;
  }
  final x2 = x * x;
  return x * (1 - x2 / 6 + x2 * x2 / 120 - x2 * x2 * x2 / 5040);
}

class LessonCompletePage extends StatelessWidget {
  const LessonCompletePage({super.key});
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: LayoutBuilder(
          builder: (context, constraints) => SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(24, 30, 24, 24),
            child: ConstrainedBox(
              constraints: BoxConstraints(
                minHeight: (constraints.maxHeight - 54).clamp(
                  0.0,
                  double.infinity,
                ),
              ),
              child: IntrinsicHeight(
                child: Column(
                  children: [
                    Text(
                      'Lesson complete!',
                      style: AppText.heading(
                        38,
                        color: KreyolaColors.orangeDark,
                      ),
                    ),
                    const Spacer(),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(
                          Icons.star_rounded,
                          color: KreyolaColors.orange,
                          size: 77,
                        ),
                        const SizedBox(width: 8),
                        const Icon(
                          Icons.star_rounded,
                          color: KreyolaColors.orange,
                          size: 77,
                        ),
                        const SizedBox(width: 8),
                        const Icon(
                          Icons.star_rounded,
                          color: Color(0xFFDDE5EE),
                          size: 77,
                        ),
                      ],
                    ),
                    const Spacer(),
                    const _ResultRow(
                      label: 'New lesson',
                      value: '1. The Octave (P8)',
                    ),
                    const SizedBox(height: 17),
                    const _ResultRow(label: 'Right in practice', value: '80%'),
                    const SizedBox(height: 31),
                    SizedBox(
                      width: double.infinity,
                      child: ElevatedButton(
                        onPressed: () => Navigator.of(context).pop(true),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: KreyolaColors.orange,
                          foregroundColor: Colors.white,
                          elevation: 0,
                          padding: const EdgeInsets.symmetric(vertical: 19),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(22),
                          ),
                        ),
                        child: Text(
                          'Continue',
                          style: AppText.heading(21, color: Colors.white),
                        ),
                      ),
                    ),
                    const SizedBox(height: 5),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _ResultRow extends StatelessWidget {
  const _ResultRow({required this.label, required this.value});
  final String label;
  final String value;
  @override
  Widget build(BuildContext context) => Container(
    constraints: const BoxConstraints(minHeight: 83),
    padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(23),
      border: Border.all(color: KreyolaColors.border, width: 2),
    ),
    child: Row(
      children: [
        Expanded(
          child: Text(
            label,
            style: AppText.heading(19, color: KreyolaColors.muted),
          ),
        ),
        const SizedBox(width: 8),
        Flexible(
          child: Text(
            value,
            textAlign: TextAlign.right,
            style: AppText.heading(18, color: KreyolaColors.text),
          ),
        ),
      ],
    ),
  );
}

class AppText {
  static TextStyle heading(double size, {Color color = KreyolaColors.text}) =>
      GoogleFonts.nunito(
        fontSize: size,
        color: color,
        fontWeight: FontWeight.w800,
        height: 1.1,
        letterSpacing: -.35,
      );
  static TextStyle body(
    double size, {
    Color color = KreyolaColors.text,
    FontWeight weight = FontWeight.w400,
    double height = 1.2,
    double letterSpacing = 0,
  }) => TextStyle(
    fontSize: size,
    color: color,
    fontWeight: weight,
    height: height,
    letterSpacing: letterSpacing,
  );
}
=======
class MyHomePage extends StatefulWidget {
  const MyHomePage({super.key, required this.title});

  // This widget is the home page of your application. It is stateful, meaning
  // that it has a State object (defined below) that contains fields that affect
  // how it looks.

  // This class is the configuration for the state. It holds the values (in this
  // case the title) provided by the parent (in this case the App widget) and
  // used by the build method of the State. Fields in a Widget subclass are
  // always marked "final".

  final String title;

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  int _counter = 0;

  void _incrementCounter() {
    setState(() {
      // This call to setState tells the Flutter framework that something has
      // changed in this State, which causes it to rerun the build method below
      // so that the display can reflect the updated values. If we changed
      // _counter without calling setState(), then the build method would not be
      // called again, and so nothing would appear to happen.
      _counter++;
    });
  }

  @override
  Widget build(BuildContext context) {
    // This method is rerun every time setState is called, for instance as done
    // by the _incrementCounter method above.
    //
    // The Flutter framework has been optimized to make rerunning build methods
    // fast, so that you can just rebuild anything that needs updating rather
    // than having to individually change instances of widgets.
    return Scaffold(
      appBar: AppBar(
        // TRY THIS: Try changing the color here to a specific color (to
        // Colors.amber, perhaps?) and trigger a hot reload to see the AppBar
        // change color while the other colors stay the same.
        backgroundColor: Theme.of(context).colorScheme.inversePrimary,
        // Here we take the value from the MyHomePage object that was created by
        // the App.build method, and use it to set our appbar title.
        title: Text(widget.title),
      ),
      body: Center(
        // Center is a layout widget. It takes a single child and positions it
        // in the middle of the parent.
        child: Column(
          // Column is also a layout widget. It takes a list of children and
          // arranges them vertically. By default, it sizes itself to fit its
          // children horizontally, and tries to be as tall as its parent.
          //
          // Column has various properties to control how it sizes itself and
          // how it positions its children. Here we use mainAxisAlignment to
          // center the children vertically; the main axis here is the vertical
          // axis because Columns are vertical (the cross axis would be
          // horizontal).
          //
          // TRY THIS: Invoke "debug painting" (choose the "Toggle Debug Paint"
          // action in the IDE, or press "p" in the console), to see the
          // wireframe for each widget.
          mainAxisAlignment: .center,
          children: [
            const Text('You have pushed the button this many times:'),
            Text(
              '$_counter',
              style: Theme.of(context).textTheme.headlineMedium,
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _incrementCounter,
        tooltip: 'Increment',
        child: const Icon(Icons.add),
      ),
    );
  }
}
>>>>>>> origin/main

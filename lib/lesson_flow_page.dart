import 'package:flutter/material.dart';

import 'audio/voice_practice_panel.dart';
import 'dictionary_page.dart';
import 'kreyola_mascot.dart';
import 'sound_service.dart';
import 'theme.dart';

class LessonFlowPage extends StatefulWidget {
  const LessonFlowPage({
    required this.lesson,
    required this.learnerName,
    required this.onCompleted,
    this.onQuizCorrect,
    this.initialTab = 0,
    super.key,
  });

  final Map<String, dynamic> lesson;
  final String learnerName;
  final void Function(int earnedXp) onCompleted;
  final VoidCallback? onQuizCorrect;
  final int initialTab;

  @override
  State<LessonFlowPage> createState() => _LessonFlowPageState();
}

class _LessonFlowPageState extends State<LessonFlowPage> {
  late int _stage = widget.initialTab.clamp(0, 2);
  int _quizIndex = 0;
  int _correctCount = 0;
  int? _pickedOption;

  List<Map<String, dynamic>> get _vocabulary =>
      (widget.lesson['vocabulary'] as List<dynamic>? ?? const [])
          .cast<Map<String, dynamic>>();

  List<Map<String, dynamic>> get _dialogue =>
      (widget.lesson['dialogue'] as List<dynamic>? ?? const [])
          .cast<Map<String, dynamic>>();

  List<Map<String, dynamic>> get _quiz =>
      (widget.lesson['quiz'] as List<dynamic>? ?? const [])
          .cast<Map<String, dynamic>>();

  int get _xpReward => (widget.lesson['xp_reward'] as int?) ?? 50;

  void _finishLesson() {
    KreyolaSound.complete();
    final total = _quiz.isEmpty ? 1 : _quiz.length;
    final percent = _quiz.isEmpty
        ? 100
        : ((_correctCount / total) * 100).round();
    widget.onCompleted(_xpReward);
    Navigator.of(context).pushReplacement(
      MaterialPageRoute<void>(
        builder: (_) => LessonCompletePage(
          learnerName: widget.learnerName,
          lessonTitle: widget.lesson['title_ht'] as String? ?? 'Leson',
          scorePercent: percent,
          xpEarned: _xpReward,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final title = widget.lesson['title_ht'] as String? ?? 'Leson';
    final order = widget.lesson['order'] as int? ?? 1;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.white,
        foregroundColor: KreyolaColors.text,
        elevation: 0,
        title: Text('Leson $order : $title', style: AppText.heading(18)),
      ),
      body: SafeArea(
        child: Column(
          children: [
            Container(
              color: Colors.white,
              padding: const EdgeInsets.fromLTRB(16, 4, 16, 12),
              child: Row(
                children: [
                  _StageChip(
                    label: '1. Vokabilè',
                    active: _stage == 0,
                    onTap: () => setState(() => _stage = 0),
                  ),
                  const SizedBox(width: 8),
                  _StageChip(
                    label: '2. Dyalòg',
                    active: _stage == 1,
                    onTap: () => setState(() => _stage = 1),
                  ),
                  const SizedBox(width: 8),
                  _StageChip(
                    label: '3. Kwiz',
                    active: _stage == 2,
                    onTap: () => setState(() => _stage = 2),
                  ),
                ],
              ),
            ),
            Expanded(
              child: _stage == 0
                  ? _buildVocabulary()
                  : _stage == 1
                  ? _buildDialogue()
                  : _buildQuiz(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildVocabulary() {
    return ListView(
      padding: const EdgeInsets.all(20),
      children: [
        Text('Mo kle nan leson an', style: AppText.heading(18)),
        const SizedBox(height: 4),
        Text(
          'Li chak mo ak egzanp li anvan ou pase nan dyalòg la.',
          style: AppText.body(13, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 12),
        OutlinedButton(
          onPressed: () => Navigator.of(context).push(
            MaterialPageRoute<void>(builder: (_) => const DictionaryPage()),
          ),
          child: Text('Louvri diksyonè a', style: AppText.heading(15)),
        ),
        const SizedBox(height: 16),
        ..._vocabulary.map((item) {
          return Container(
            margin: const EdgeInsets.only(bottom: 12),
            padding: const EdgeInsets.all(16),
            decoration: ShapeDecoration(
              color: Colors.white,
              shape: kreyolaSquircle(16, borderColor: KreyolaColors.border),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        item['word'] as String? ?? '',
                        style: AppText.heading(19, color: KreyolaColors.blue),
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 10,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: KreyolaColors.blueLight,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Text(
                        item['translation_fr'] as String? ?? '',
                        style: AppText.body(
                          12,
                          color: KreyolaColors.blue,
                          weight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  '« ${item['example_ht'] ?? ''} »',
                  style: AppText.body(
                    15,
                    color: KreyolaColors.text,
                    weight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  item['example_fr'] as String? ?? '',
                  style: AppText.body(13, color: KreyolaColors.muted),
                ),
              ],
            ),
          );
        }),
        const SizedBox(height: 12),
        FilledButton(
          onPressed: () => setState(() => _stage = 1),
          style: FilledButton.styleFrom(
            backgroundColor: KreyolaColors.blue,
            foregroundColor: Colors.white,
            minimumSize: const Size.fromHeight(54),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
            ),
          ),
          child: Text(
            'Pase nan dyalòg la',
            style: AppText.heading(17, color: Colors.white),
          ),
        ),
      ],
    );
  }

  Widget _buildDialogue() {
    return ListView(
      padding: const EdgeInsets.all(20),
      children: [
        Text('Dyalòg pratik', style: AppText.heading(18)),
        const SizedBox(height: 4),
        Text(
          'Gade kijan mo sa yo itilize nan yon konvèsasyon reyèl.',
          style: AppText.body(13, color: KreyolaColors.muted),
        ),
        const SizedBox(height: 18),
        ..._dialogue.map((line) {
          final isKreyola = (line['speaker'] as String? ?? '') == 'KREYOLA';
          return Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: isKreyola
                      ? MainAxisAlignment.start
                      : MainAxisAlignment.end,
                  children: [
                    if (isKreyola) ...[
                      const KreyolaMascot(size: 38, circular: true),
                      const SizedBox(width: 10),
                    ],
                    Flexible(
                      child: Container(
                        padding: const EdgeInsets.all(14),
                        decoration: ShapeDecoration(
                          color: isKreyola ? Colors.white : KreyolaColors.blue,
                          shape: kreyolaSquircle(
                            16,
                            borderColor: isKreyola
                                ? KreyolaColors.border
                                : null,
                          ),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              line['text_ht'] as String? ?? '',
                              style: AppText.body(
                                15,
                                color: isKreyola
                                    ? KreyolaColors.text
                                    : Colors.white,
                                weight: FontWeight.w700,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              line['text_fr'] as String? ?? '',
                              style: AppText.body(
                                13,
                                color: isKreyola
                                    ? KreyolaColors.muted
                                    : Colors.white.withValues(alpha: 0.85),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
                if (!isKreyola)
                  VoicePracticePanel(
                    referenceText: line['text_ht'] as String? ?? '',
                  ),
              ],
            ),
          );
        }),
        const SizedBox(height: 16),
        FilledButton(
          onPressed: () => setState(() => _stage = 2),
          style: FilledButton.styleFrom(
            backgroundColor: KreyolaColors.blue,
            foregroundColor: Colors.white,
            minimumSize: const Size.fromHeight(54),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
            ),
          ),
          child: Text(
            'Kòmanse kwiz la',
            style: AppText.heading(17, color: Colors.white),
          ),
        ),
      ],
    );
  }

  Widget _buildQuiz() {
    if (_quiz.isEmpty) {
      return Center(
        child: FilledButton(
          onPressed: _finishLesson,
          child: const Text('Fini leson an'),
        ),
      );
    }

    final q = _quiz[_quizIndex];
    final options = (q['options'] as List<dynamic>).cast<String>();
    final correctIndex = q['correct_index'] as int? ?? 0;
    final explanation = q['explanation_ht'] as String? ?? '';
    final isAnswered = _pickedOption != null;
    final isCorrect = _pickedOption == correctIndex;

    return Padding(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: LinearProgressIndicator(
              value: (_quizIndex + 1) / _quiz.length,
              minHeight: 10,
              backgroundColor: KreyolaColors.blueLight,
              color: KreyolaColors.blue,
            ),
          ),
          const SizedBox(height: 22),
          Text(q['question_ht'] as String? ?? '', style: AppText.heading(19)),
          const SizedBox(height: 20),
          ...List.generate(options.length, (i) {
            final chosen = _pickedOption == i;
            final right = i == correctIndex;
            Color borderColor = KreyolaColors.border;
            Color bgColor = Colors.white;
            if (isAnswered && right) {
              borderColor = KreyolaColors.green;
              bgColor = KreyolaColors.green.withValues(alpha: 0.08);
            } else if (isAnswered && chosen && !right) {
              borderColor = KreyolaColors.red;
              bgColor = KreyolaColors.red.withValues(alpha: 0.08);
            }
            final optShape = kreyolaSquircle(
              16,
              borderColor: borderColor,
              width: 1.8,
            );
            return Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Material(
                color: bgColor,
                shape: optShape,
                child: InkWell(
                  onTap: isAnswered
                      ? null
                      : () {
                          setState(() {
                            _pickedOption = i;
                            if (i == correctIndex) {
                              _correctCount++;
                              KreyolaSound.correct();
                              widget.onQuizCorrect?.call();
                            } else {
                              KreyolaSound.wrong();
                            }
                          });
                        },
                  customBorder: optShape,
                  child: Padding(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 18,
                      vertical: 16,
                    ),
                    child: Text(options[i], style: AppText.heading(15)),
                  ),
                ),
              ),
            );
          }),
          const Spacer(),
          if (isAnswered) ...[
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: isCorrect
                    ? KreyolaColors.green.withValues(alpha: 0.1)
                    : KreyolaColors.blueLight,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Text(
                '${isCorrect ? 'Bravo!' : 'Prèske!'} $explanation',
                style: AppText.body(
                  14,
                  color: KreyolaColors.text,
                  weight: FontWeight.w700,
                ),
              ),
            ),
            const SizedBox(height: 14),
            FilledButton(
              onPressed: () {
                if (_quizIndex + 1 < _quiz.length) {
                  setState(() {
                    _quizIndex++;
                    _pickedOption = null;
                  });
                } else {
                  _finishLesson();
                }
              },
              style: FilledButton.styleFrom(
                backgroundColor: KreyolaColors.blue,
                foregroundColor: Colors.white,
                minimumSize: const Size.fromHeight(54),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                ),
              ),
              child: Text(
                _quizIndex + 1 < _quiz.length
                    ? 'Kesyon swivan'
                    : 'Fini leson an',
                style: AppText.heading(17, color: Colors.white),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

class _StageChip extends StatelessWidget {
  const _StageChip({
    required this.label,
    required this.active,
    required this.onTap,
  });

  final String label;
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final shape = kreyolaSquircle(12);
    return Expanded(
      child: InkWell(
        onTap: onTap,
        customBorder: shape,
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 10),
          alignment: Alignment.center,
          decoration: ShapeDecoration(
            color: active ? KreyolaColors.blue : KreyolaColors.blueLight,
            shape: shape,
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

class LessonCompletePage extends StatelessWidget {
  const LessonCompletePage({
    required this.learnerName,
    required this.lessonTitle,
    required this.scorePercent,
    required this.xpEarned,
    super.key,
  });

  final String learnerName;
  final String lessonTitle;
  final int scorePercent;
  final int xpEarned;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Center(
                child: KreyolaMascot(
                  size: 120,
                  backgroundColor: KreyolaColors.blueLight,
                  circular: true,
                ),
              ),
              const SizedBox(height: 24),
              Text(
                'Bravo, $learnerName!',
                textAlign: TextAlign.center,
                style: AppText.heading(24, color: KreyolaColors.blue),
              ),
              const SizedBox(height: 6),
              Text(
                'Ou fini leson « $lessonTitle » ak siksè.',
                textAlign: TextAlign.center,
                style: AppText.body(14, color: KreyolaColors.muted),
              ),
              const SizedBox(height: 28),
              _ResultRow(label: 'Nòt ou', value: '$scorePercent%'),
              const SizedBox(height: 12),
              _ResultRow(label: 'Pwen eksperyans', value: '+$xpEarned XP'),
              const SizedBox(height: 32),
              FilledButton(
                onPressed: () => Navigator.of(context).pop(),
                style: FilledButton.styleFrom(
                  backgroundColor: KreyolaColors.blue,
                  foregroundColor: Colors.white,
                  minimumSize: const Size.fromHeight(56),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(18),
                  ),
                ),
                child: Text(
                  'Kontinye',
                  style: AppText.heading(18, color: Colors.white),
                ),
              ),
            ],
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
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
      decoration: ShapeDecoration(
        color: KreyolaColors.background,
        shape: kreyolaSquircle(16, borderColor: KreyolaColors.border),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: AppText.heading(17, color: KreyolaColors.muted)),
          Text(value, style: AppText.heading(19, color: KreyolaColors.blue)),
        ],
      ),
    );
  }
}

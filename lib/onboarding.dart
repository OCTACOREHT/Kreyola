import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'theme.dart';

/// Premye eksperyans itilizatè a (Onboarding KREYOLA).
class WelcomeOnboarding extends StatefulWidget {
  const WelcomeOnboarding({required this.onComplete, super.key});

  final void Function(String name, int age, String goal, String level)
  onComplete;

  @override
  State<WelcomeOnboarding> createState() => _WelcomeOnboardingState();
}

class _WelcomeOnboardingState extends State<WelcomeOnboarding> {
  final _ageController = TextEditingController();
  final _nameController = TextEditingController();
  int _step = 0;
  String _selectedGoal = 'Pou pale chak jou';
  String _selectedLevel = 'Debitan';
  String? _error;

  static const _goals = [
    'Pou lekòl ak etid',
    'Pou pale chak jou',
    'Pou travay ak pwofesyon',
    'Pou dekouvri kilti ayisyèn',
  ];

  static const _levels = [
    ('Debitan', 'Mwen fèk ap kòmanse'),
    ('Entèmedyè', 'Mwen konprann, mwen vle pale pi byen'),
    ('Avanse', 'Mwen pale deja, mwen vle pèfeksyone l'),
  ];

  @override
  void dispose() {
    _ageController.dispose();
    _nameController.dispose();
    super.dispose();
  }

  void _back() {
    if (_step == 0) return;
    FocusScope.of(context).unfocus();
    setState(() {
      _step--;
      _error = null;
    });
  }

  void _next() {
    if (_step == 1) {
      final age = int.tryParse(_ageController.text.trim());
      if (age == null || age < 3 || age > 120) {
        setState(() => _error = 'Mete yon laj ant 3 ak 120 an.');
        return;
      }
    }
    if (_step == 2) {
      final name = _nameController.text.trim().replaceAll(RegExp(r'\s+'), ' ');
      if (name.isEmpty) {
        setState(() => _error = 'Ekri prenon ou pou kontinye.');
        return;
      }
    }
    if (_step == 3) {
      final name = _nameController.text.trim().replaceAll(RegExp(r'\s+'), ' ');
      final age = int.parse(_ageController.text.trim());
      FocusScope.of(context).unfocus();
      widget.onComplete(name, age, _selectedGoal, _selectedLevel);
      return;
    }
    FocusScope.of(context).unfocus();
    setState(() {
      _step++;
      _error = null;
    });
  }

  @override
  Widget build(BuildContext context) {
    final isWelcome = _step == 0;
    return Scaffold(
      backgroundColor: KreyolaColors.background,
      resizeToAvoidBottomInset: true,
      body: SafeArea(
        child: LayoutBuilder(
          builder: (context, viewport) => SingleChildScrollView(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 20),
            child: Center(
              child: ConstrainedBox(
                constraints: BoxConstraints(
                  maxWidth: 520,
                  minHeight: (viewport.maxHeight - 40).clamp(
                    0,
                    double.infinity,
                  ),
                ),
                child: IntrinsicHeight(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      if (!isWelcome) _progressHeader(),
                      SizedBox(height: isWelcome ? 16 : 28),
                      Expanded(child: _stepContent()),
                      if (_error != null) ...[
                        const SizedBox(height: 12),
                        Semantics(
                          liveRegion: true,
                          child: Text(
                            _error!,
                            style: const TextStyle(
                              color: KreyolaColors.red,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                      const SizedBox(height: 24),
                      _primaryButton(),
                      const SizedBox(height: 8),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _progressHeader() => Row(
    children: [
      IconButton(
        onPressed: _back,
        tooltip: 'Retounen',
        icon: const Icon(Icons.arrow_back_rounded),
        style: IconButton.styleFrom(
          backgroundColor: Colors.white,
          foregroundColor: KreyolaColors.text,
        ),
      ),
      const SizedBox(width: 14),
      Expanded(
        child: Semantics(
          label: 'Etap $_step sou 3',
          child: ClipRRect(
            borderRadius: BorderRadius.circular(12),
            child: LinearProgressIndicator(
              value: _step / 3,
              minHeight: 12,
              backgroundColor: KreyolaColors.border,
              color: KreyolaColors.blue,
            ),
          ),
        ),
      ),
      const SizedBox(width: 12),
      Text(
        '$_step/3',
        style: const TextStyle(
          color: KreyolaColors.muted,
          fontWeight: FontWeight.w800,
        ),
      ),
    ],
  );

  Widget _stepContent() {
    if (_step == 0) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Center(
            child: Image.asset(
              'assets/images/coccinelle.png',
              width: 150,
              height: 150,
              fit: BoxFit.contain,
            ),
          ),
          const SizedBox(height: 28),
          Text(
            'Bonjou! Byenvini nan KREYOLA.',
            style: AppText.heading(24, color: KreyolaColors.text),
          ),
          const SizedBox(height: 10),
          Text(
            'Mwen se asistan IA ou pou aprann ak pratike kreyòl ayisyen chak jou, menm san entènèt.',
            style: AppText.body(
              14,
              color: KreyolaColors.muted,
              weight: FontWeight.w500,
              height: 1.45,
            ),
          ),
          const SizedBox(height: 18),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: KreyolaColors.border, width: 1.2),
            ),
            child: Text(
              'Ann kreye pakou pèsonalize ou a nan 3 ti etap senp.',
              style: AppText.body(
                13,
                color: KreyolaColors.text,
                weight: FontWeight.w600,
              ),
            ),
          ),
        ],
      );
    }

    if (_step == 1 || _step == 2) {
      final isAge = _step == 1;
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _stepTitle(
            isAge ? 'Ki laj ou?' : 'Kòman ou rele?',
            isAge
                ? 'Sa ede KREYOLA adapte egzanp ak leson yo pou ou.'
                : 'Ekri prenon ou jan ou ta renmen KREYOLA rele ou.',
          ),
          const SizedBox(height: 28),
          TextField(
            controller: isAge ? _ageController : _nameController,
            keyboardType: isAge ? TextInputType.number : TextInputType.name,
            textCapitalization: isAge
                ? TextCapitalization.none
                : TextCapitalization.words,
            textInputAction: TextInputAction.done,
            inputFormatters: isAge
                ? [
                    FilteringTextInputFormatter.digitsOnly,
                    LengthLimitingTextInputFormatter(3),
                  ]
                : [LengthLimitingTextInputFormatter(100)],
            onChanged: (_) {
              if (_error != null) setState(() => _error = null);
            },
            onSubmitted: (_) => _next(),
            style: const TextStyle(
              color: KreyolaColors.text,
              fontSize: 20,
              fontWeight: FontWeight.w700,
            ),
            decoration: InputDecoration(
              labelText: isAge ? 'Laj ou' : 'Prenon ou',
              hintText: isAge ? 'Egzanp: 17' : 'Egzanp: Wanguy',
              filled: true,
              fillColor: Colors.white,
              contentPadding: const EdgeInsets.symmetric(
                horizontal: 20,
                vertical: 19,
              ),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(20),
                borderSide: const BorderSide(color: KreyolaColors.border),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(20),
                borderSide: const BorderSide(
                  color: KreyolaColors.border,
                  width: 2,
                ),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(20),
                borderSide: const BorderSide(
                  color: KreyolaColors.blue,
                  width: 2,
                ),
              ),
            ),
          ),
        ],
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _stepTitle(
          'Objektif ak nivo ou',
          'Chwazi sa ki pi byen koresponn ak ou.',
        ),
        const SizedBox(height: 20),
        Text(
          'Ki objektif ou?',
          style: AppText.heading(17, color: KreyolaColors.text),
        ),
        const SizedBox(height: 10),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: _goals.map((goal) {
            final selected = _selectedGoal == goal;
            return ChoiceChip(
              label: Text(
                goal,
                style: AppText.body(
                  14,
                  color: selected ? Colors.white : KreyolaColors.text,
                  weight: FontWeight.w700,
                ),
              ),
              selected: selected,
              selectedColor: KreyolaColors.blue,
              backgroundColor: Colors.white,
              side: BorderSide(
                color: selected ? KreyolaColors.blue : KreyolaColors.border,
                width: 1.5,
              ),
              onSelected: (_) => setState(() => _selectedGoal = goal),
            );
          }).toList(),
        ),
        const SizedBox(height: 22),
        Text(
          'Ki nivo ou nan kreyòl?',
          style: AppText.heading(17, color: KreyolaColors.text),
        ),
        const SizedBox(height: 10),
        ..._levels.map((entry) {
          final selected = _selectedLevel == entry.$1;
          return Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: Material(
              color: Colors.white,
              borderRadius: BorderRadius.circular(18),
              child: InkWell(
                borderRadius: BorderRadius.circular(18),
                onTap: () => setState(() => _selectedLevel = entry.$1),
                child: Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(18),
                    color: selected ? KreyolaColors.blueLight : Colors.white,
                    border: Border.all(
                      color: selected
                          ? KreyolaColors.blue
                          : KreyolaColors.border,
                      width: 2,
                    ),
                  ),
                  child: Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              entry.$1,
                              style: AppText.heading(
                                17,
                                color: KreyolaColors.text,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              entry.$2,
                              style: AppText.body(
                                14,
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
                      ),
                    ],
                  ),
                ),
              ),
            ),
          );
        }),
      ],
    );
  }

  Widget _stepTitle(String title, String subtitle) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(title, style: AppText.heading(23, color: KreyolaColors.text)),
      const SizedBox(height: 8),
      Text(
        subtitle,
        style: AppText.body(
          14,
          color: KreyolaColors.muted,
          weight: FontWeight.w500,
          height: 1.4,
        ),
      ),
    ],
  );

  Widget _primaryButton() => Padding(
    padding: const EdgeInsets.only(bottom: 5),
    child: DecoratedBox(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        boxShadow: const [
          BoxShadow(color: KreyolaColors.blueDark, offset: Offset(0, 5)),
        ],
      ),
      child: FilledButton(
        onPressed: _next,
        style: FilledButton.styleFrom(
          backgroundColor: KreyolaColors.blue,
          foregroundColor: Colors.white,
          minimumSize: const Size.fromHeight(58),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(20),
          ),
        ),
        child: Text(
          _step == 0
              ? 'Ann kòmanse'
              : _step == 3
              ? 'Kòmanse aprann'
              : 'Kontinye',
          style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
        ),
      ),
    ),
  );
}

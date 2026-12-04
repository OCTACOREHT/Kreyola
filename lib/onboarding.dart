import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// First-run introduction. Persistence is owned by the caller.
class WelcomeOnboarding extends StatefulWidget {
  const WelcomeOnboarding({required this.onComplete, super.key});

  final void Function(String name, int age) onComplete;

  @override
  State<WelcomeOnboarding> createState() => _WelcomeOnboardingState();
}

class _WelcomeOnboardingState extends State<WelcomeOnboarding> {
  static const _orange = Color(0xFFFF9800);
  static const _orangeDark = Color(0xFFD87D00);
  static const _ink = Color(0xFF172238);
  static const _muted = Color(0xFF667085);
  static const _border = Color(0xFFE0E6ED);

  final _ageController = TextEditingController();
  final _nameController = TextEditingController();
  int _step = 0;
  bool _languageSelected = false;
  String? _error;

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
    if (_step == 1 && !_languageSelected) {
      setState(() => _error = 'Chwazi kreyòl ayisyen pou kontinye.');
      return;
    }
    if (_step == 2) {
      final age = int.tryParse(_ageController.text.trim());
      if (age == null || age < 3 || age > 120) {
        setState(() => _error = 'Mete yon laj ant 3 ak 120 an.');
        return;
      }
    }
    if (_step == 3) {
      final name = _nameController.text.trim().replaceAll(RegExp(r'\s+'), ' ');
      if (name.isEmpty) {
        setState(() => _error = 'Ekri non ou pou kontinye.');
        return;
      }
      FocusScope.of(context).unfocus();
      widget.onComplete(name, int.parse(_ageController.text.trim()));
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
      backgroundColor: const Color(0xFFF8FAFC),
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
                      if (!isWelcome) _progressHeader() else _brand(),
                      SizedBox(height: isWelcome ? 42 : 36),
                      Expanded(child: _stepContent()),
                      if (_error != null) ...[
                        const SizedBox(height: 12),
                        Semantics(
                          liveRegion: true,
                          child: Text(
                            _error!,
                            style: const TextStyle(
                              color: Color(0xFFB42318),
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

  Widget _brand() => Row(
    children: [
      Container(
        width: 42,
        height: 42,
        decoration: BoxDecoration(
          color: _orange,
          borderRadius: BorderRadius.circular(14),
        ),
        child: const Icon(
          Icons.auto_stories_rounded,
          color: Colors.white,
          size: 25,
        ),
      ),
      const SizedBox(width: 10),
      const Text(
        'Kreyola',
        style: TextStyle(
          color: _ink,
          fontSize: 23,
          fontWeight: FontWeight.w900,
        ),
      ),
    ],
  );

  Widget _progressHeader() => Row(
    children: [
      IconButton(
        onPressed: _back,
        tooltip: 'Retounen',
        icon: const Icon(Icons.arrow_back_rounded),
        style: IconButton.styleFrom(
          backgroundColor: Colors.white,
          foregroundColor: _ink,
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
              backgroundColor: const Color(0xFFE8EDF3),
              color: _orange,
            ),
          ),
        ),
      ),
      const SizedBox(width: 12),
      Text(
        '$_step/3',
        style: const TextStyle(color: _muted, fontWeight: FontWeight.w800),
      ),
    ],
  );

  Widget _stepContent() {
    if (_step == 0) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Center(
            child: Container(
              width: 132,
              height: 132,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: const Color(0xFFFFEED6),
                borderRadius: BorderRadius.circular(38),
              ),
              child: const Icon(
                Icons.waving_hand_rounded,
                size: 66,
                color: _orange,
              ),
            ),
          ),
          const SizedBox(height: 40),
          const Text(
            'Byenvini nan Kreyola!',
            style: TextStyle(
              color: _ink,
              fontSize: 32,
              height: 1.15,
              fontWeight: FontWeight.w900,
            ),
          ),
          const SizedBox(height: 14),
          const Text(
            'Ann aprann ansanm, yon ti pa chak jou.',
            style: TextStyle(
              color: _muted,
              fontSize: 18,
              height: 1.5,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 22),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: _border),
            ),
            child: const Row(
              children: [
                Icon(Icons.bolt_rounded, color: _orange),
                SizedBox(width: 10),
                Expanded(
                  child: Text(
                    'Kèk ti kesyon pou nou konnen w pi byen.',
                    style: TextStyle(
                      color: _ink,
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      );
    }

    if (_step == 1) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _stepTitle(
            'Ki lang ou vle aprann?',
            'Pou kounye a, chwazi kreyòl ayisyen.',
          ),
          const SizedBox(height: 28),
          Material(
            color: Colors.white,
            borderRadius: BorderRadius.circular(22),
            child: InkWell(
              borderRadius: BorderRadius.circular(22),
              onTap: () => setState(() {
                _languageSelected = true;
                _error = null;
              }),
              child: Container(
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(22),
                  border: Border.all(
                    color: _languageSelected ? _orange : _border,
                    width: 2,
                  ),
                ),
                child: Row(
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(
                        color: const Color(0xFFFFEED6),
                        borderRadius: BorderRadius.circular(15),
                      ),
                      child: const Icon(Icons.language_rounded, color: _orange),
                    ),
                    const SizedBox(width: 14),
                    const Expanded(
                      child: Text(
                        'Kreyòl ayisyen',
                        style: TextStyle(
                          color: _ink,
                          fontSize: 18,
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                    ),
                    Icon(
                      _languageSelected
                          ? Icons.check_circle_rounded
                          : Icons.circle_outlined,
                      color: _languageSelected ? _orange : _muted,
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      );
    }

    final isAge = _step == 2;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _stepTitle(
          isAge ? 'Ki laj ou?' : 'Kijan ou rele?',
          isAge
              ? 'Sa ede nou pi byen akeyi ou.'
              : 'Ekri non ou jan ou ta renmen nou rele w.',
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
            color: _ink,
            fontSize: 20,
            fontWeight: FontWeight.w700,
          ),
          decoration: InputDecoration(
            labelText: isAge ? 'Laj ou' : 'Non konplè ou',
            hintText: isAge ? 'Egzanp: 18' : 'Egzanp: Marie Pierre',
            filled: true,
            fillColor: Colors.white,
            contentPadding: const EdgeInsets.symmetric(
              horizontal: 20,
              vertical: 19,
            ),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(20),
              borderSide: const BorderSide(color: _border),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(20),
              borderSide: const BorderSide(color: _border, width: 2),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(20),
              borderSide: const BorderSide(color: _orange, width: 2),
            ),
          ),
        ),
      ],
    );
  }

  Widget _stepTitle(String title, String subtitle) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(
        title,
        style: const TextStyle(
          color: _ink,
          fontSize: 30,
          height: 1.15,
          fontWeight: FontWeight.w900,
        ),
      ),
      const SizedBox(height: 12),
      Text(
        subtitle,
        style: const TextStyle(
          color: _muted,
          fontSize: 17,
          height: 1.45,
          fontWeight: FontWeight.w600,
        ),
      ),
    ],
  );

  Widget _primaryButton() => Padding(
    padding: const EdgeInsets.only(bottom: 5),
    child: DecoratedBox(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        boxShadow: const [BoxShadow(color: _orangeDark, offset: Offset(0, 5))],
      ),
      child: FilledButton(
        onPressed: _next,
        style: FilledButton.styleFrom(
          backgroundColor: _orange,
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
          style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800),
        ),
      ),
    ),
  );
}

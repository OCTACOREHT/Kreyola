import 'dart:async';

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'audio/onboarding_voice_stub.dart'
    if (dart.library.html) 'audio/onboarding_voice_web.dart' as web_voice;
import 'sound_service.dart';
import 'theme.dart';
import 'voice_orb.dart';

typedef WelcomeTextLoader = Future<String> Function();
typedef WelcomeAudioLoader = Future<Uint8List> Function(String text);

/// Premye eksperyans itilizatè a (Onboarding KREYOLA).
class WelcomeOnboarding extends StatefulWidget {
  const WelcomeOnboarding({
    required this.onComplete,
    this.welcomeTextLoader,
    this.welcomeAudioLoader,
    this.autoPlayWelcomeVoice = true,
    super.key,
  });

  final void Function(String name, int age, String goal, String level)
  onComplete;
  final WelcomeTextLoader? welcomeTextLoader;
  final WelcomeAudioLoader? welcomeAudioLoader;
  final bool autoPlayWelcomeVoice;

  @override
  State<WelcomeOnboarding> createState() => _WelcomeOnboardingState();
}

class _WelcomeOnboardingState extends State<WelcomeOnboarding>
    with WidgetsBindingObserver {
  static const _defaultWelcomeText = 'Bonjou! Byenvini nan KREYOLA.';
  static const _promptAudioAssets = <int, String>{
    0: 'assets/audio/welcome_ht.wav',
    1: 'assets/audio/onboarding_age_ht.wav',
    2: 'assets/audio/onboarding_name_ht.wav',
    3: 'assets/audio/onboarding_goals_levels_ht.wav',
  };
  static const _validationAudioAssets = <String, String>{
    'age_required': 'assets/audio/reminder_age_required_ht.wav',
    'age_invalid': 'assets/audio/reminder_age_invalid_ht.wav',
    'name_required': 'assets/audio/reminder_name_required_ht.wav',
  };

  final _ageController = TextEditingController();
  final _nameController = TextEditingController();
  final AudioPlayer _welcomePlayer = AudioPlayer();
  web_voice.OnboardingVoicePlayer? _webVoice;
  Uint8List? _retryVoiceBytes;
  late final StreamSubscription<PlayerState> _playerStateSubscription;
  int _step = 0;
  String _selectedGoal = 'Pou pale chak jou';
  String _selectedLevel = 'Debitan';
  String? _error;
  String? _welcomeText = _defaultWelcomeText;
  bool _audioLoading = false;
  bool _audioFailed = false;
  bool _audioPlaying = false;
  final Map<int, Uint8List> _promptAudioBytes = {};
  final Map<String, Uint8List> _validationAudioBytes = {};
  int _promptRequestId = 0;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    if (kIsWeb) {
      _webVoice = web_voice.OnboardingVoicePlayer(
        onPlayingChanged: (playing) {
          if (mounted) setState(() => _audioPlaying = playing);
        },
        onError: () {
          if (mounted && _retryVoiceBytes != null) {
            setState(() => _audioFailed = true);
          }
        },
      );
    }
    _playerStateSubscription = _welcomePlayer.onPlayerStateChanged.listen((
      state,
    ) {
      if (!mounted) return;
      setState(() {
        _audioPlaying = state == PlayerState.playing;
      });
    });
    if (widget.welcomeTextLoader != null) {
      _loadWelcomeText();
    } else if (widget.autoPlayWelcomeVoice) {
      unawaited(_playWelcomeVoice());
    }
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state != AppLifecycleState.inactive &&
        state != AppLifecycleState.paused &&
        state != AppLifecycleState.detached &&
        state != AppLifecycleState.hidden) {
      return;
    }

    // Invalidate pending audio loads so they cannot start playback in background.
    _promptRequestId++;
    unawaited(_stopVoice());
    if (mounted) {
      setState(() {
        _audioLoading = false;
        _audioPlaying = false;
      });
    }
  }

  Future<void> _loadWelcomeText() async {
    try {
      final loader = widget.welcomeTextLoader;
      final text = loader == null ? _defaultWelcomeText : await loader();
      if (!mounted) return;
      setState(() => _welcomeText = text);
      if (widget.autoPlayWelcomeVoice && _step == 0) {
        unawaited(_playWelcomeVoice());
      }
    } catch (_) {
      if (!mounted) return;
      if (widget.autoPlayWelcomeVoice && _step == 0) {
        unawaited(_playWelcomeVoice());
      }
    }
  }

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
    WidgetsBinding.instance.removeObserver(this);
    unawaited(_playerStateSubscription.cancel());
    _webVoice?.dispose();
    unawaited(_welcomePlayer.dispose());
    _ageController.dispose();
    _nameController.dispose();
    super.dispose();
  }

  void _back() {
    if (_step == 0) return;
    KreyolaSound.tap();
    FocusScope.of(context).unfocus();
    _promptRequestId++;
    setState(() {
      _step--;
      _error = null;
      _audioLoading = false;
    });
    if (widget.autoPlayWelcomeVoice) {
      unawaited(_playPrompt(_step));
    } else {
      unawaited(_stopVoice());
    }
  }

  void _next() {
    KreyolaSound.tap();
    if (_step == 1) {
      final age = int.tryParse(_ageController.text.trim());
      if (_ageController.text.trim().isEmpty) {
        _showVoiceReminder(
          'Tanpri ekri laj ou pou n kontinye.',
          _validationAudioAssets['age_required']!,
        );
        return;
      }
      if (age == null || age < 3 || age > 120) {
        _showVoiceReminder(
          'Tanpri antre yon laj ant 3 ak 120 an.',
          _validationAudioAssets['age_invalid']!,
        );
        return;
      }
    }
    if (_step == 2) {
      final name = _nameController.text.trim().replaceAll(RegExp(r'\s+'), ' ');
      if (name.isEmpty) {
        _showVoiceReminder(
          'Tanpri ekri non ou anvan n kontinye.',
          _validationAudioAssets['name_required']!,
        );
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
    _promptRequestId++;
    setState(() {
      _step++;
      _error = null;
      _audioLoading = false;
    });
    if (widget.autoPlayWelcomeVoice) {
      unawaited(_playPrompt(_step));
    } else {
      unawaited(_stopVoice());
    }
  }

  void _showVoiceReminder(String message, String assetPath) {
    setState(() => _error = message);
    if (widget.autoPlayWelcomeVoice) unawaited(_playReminder(assetPath));
  }

  Future<void> _playReminder(String assetPath) async {
    final requestId = ++_promptRequestId;
    setState(() {
      _audioLoading = true;
      _audioFailed = false;
    });
    try {
      await _stopVoice();
      var bytes = _validationAudioBytes[assetPath];
      if (bytes == null) {
        bytes = (await rootBundle.load(assetPath)).buffer.asUint8List();
        _validationAudioBytes[assetPath] = bytes;
      }
      if (!mounted || requestId != _promptRequestId) return;
      await _playVoiceBytes(bytes);
    } catch (_) {
      if (!mounted || requestId != _promptRequestId) return;
      setState(() => _audioFailed = true);
    } finally {
      if (mounted && requestId == _promptRequestId) {
        setState(() => _audioLoading = false);
      }
    }
  }

  Future<void> _playWelcomeVoice() async {
    final text = _welcomeText;
    if (text == null) return;
    await _playPrompt(0, welcomeText: text);
  }

  Future<void> _playPrompt(int step, {String? welcomeText}) async {
    if (_audioLoading) return;
    final requestId = ++_promptRequestId;
    setState(() {
      _audioLoading = true;
      _audioFailed = false;
    });
    try {
      await _stopVoice();
      final cachedBytes = _promptAudioBytes[step];
      final bytes =
          cachedBytes ??
          (step == 0 && widget.welcomeAudioLoader != null
              ? await widget.welcomeAudioLoader!(
                  welcomeText ?? _defaultWelcomeText,
                )
              : (await rootBundle.load(
                  _promptAudioAssets[step]!,
                )).buffer.asUint8List());
      if (!mounted) return;
      if (requestId != _promptRequestId) return;
      if (bytes.isEmpty) throw const FormatException('Fichye odyo vid.');
      _promptAudioBytes[step] = bytes;
      await _playVoiceBytes(bytes);
    } catch (_) {
      if (!mounted || requestId != _promptRequestId) return;
      setState(() => _audioFailed = true);
    } finally {
      if (mounted && requestId == _promptRequestId) {
        setState(() => _audioLoading = false);
      }
    }
  }

  Future<void> _stopVoice() async {
    _retryVoiceBytes = null;
    if (kIsWeb) {
      _webVoice?.stop();
    } else {
      await _welcomePlayer.stop();
    }
  }

  Future<void> _playVoiceBytes(Uint8List bytes) {
    if (kIsWeb) {
      final player = _webVoice!;
      player.setSource(bytes);
      _retryVoiceBytes = bytes;
      return player.play().timeout(const Duration(seconds: 8));
    }
    _retryVoiceBytes = bytes;
    return _welcomePlayer
        .play(BytesSource(bytes))
        .timeout(const Duration(seconds: 8));
  }

  void _retryVoiceFromGesture() {
    final bytes = _retryVoiceBytes;
    if (!_audioFailed || bytes == null) return;
    final requestId = _promptRequestId;
    // Invoke play directly in the tap handler to preserve browser activation.
    final playback = kIsWeb
        ? _webVoice!.playFromGesture()
        : _welcomePlayer.play(BytesSource(bytes));
    setState(() => _audioFailed = false);
    unawaited(_finishGesturePlayback(playback, requestId));
  }

  Future<void> _finishGesturePlayback(Future<void> playback, int requestId) async {
    try {
      await playback.timeout(const Duration(seconds: 8));
    } catch (_) {
      if (mounted && requestId == _promptRequestId) {
        setState(() => _audioFailed = true);
      }
    }
  }

  Widget _promptOrb(double size) {
    final orb = VoiceOrb(size: size, isSpeaking: _audioPlaying);
    if (!_audioFailed || _retryVoiceBytes == null) return orb;
    return Semantics(
      button: true,
      label: 'Manyen pou tande vwa a',
      child: GestureDetector(onTap: _retryVoiceFromGesture, child: orb),
    );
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
                      if (_audioFailed) ...[
                        const SizedBox(height: 12),
                        Semantics(
                          liveRegion: true,
                          child: Text(
                            _retryVoiceBytes != null
                                ? 'Manyen boul la pou tande vwa a.'
                                : 'Vwa a pa disponib pou kounye a.',
                            textAlign: TextAlign.center,
                            style: const TextStyle(color: KreyolaColors.muted),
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
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Expanded(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _promptOrb(
                  (MediaQuery.sizeOf(context).width - 48).clamp(0.0, 252.0).toDouble(),
                ),
              ],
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
          const SizedBox(height: 14),
          Center(child: _promptOrb(144)),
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
        const SizedBox(height: 2),
        Center(child: _promptOrb(112)),
        const SizedBox(height: 8),
        Text('Objektif', style: AppText.heading(17, color: KreyolaColors.text)),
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
          'Nivo kreyòl',
          style: AppText.heading(17, color: KreyolaColors.text),
        ),
        const SizedBox(height: 10),
        ..._levels.map((entry) {
          final selected = _selectedLevel == entry.$1;
          final levelShape = kreyolaSquircle(
            16,
            borderColor: selected ? KreyolaColors.blue : KreyolaColors.border,
            width: selected ? 1.8 : 1.4,
          );
          return Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: Material(
              color: selected ? KreyolaColors.blueLight : Colors.white,
              shape: levelShape,
              child: InkWell(
                customBorder: levelShape,
                onTap: () => setState(() => _selectedLevel = entry.$1),
                child: Padding(
                  padding: const EdgeInsets.all(14),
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

  Widget _primaryButton() => Padding(
    padding: const EdgeInsets.only(bottom: 5),
    child: DecoratedBox(
      decoration: ShapeDecoration(
        shape: kreyolaSquircle(18),
        shadows: const [
          BoxShadow(color: KreyolaColors.blueDark, offset: Offset(0, 5)),
        ],
      ),
      child: FilledButton(
        onPressed: _next,
        style: FilledButton.styleFrom(
          backgroundColor: KreyolaColors.blue,
          foregroundColor: Colors.white,
          minimumSize: const Size.fromHeight(54),
          shape: kreyolaSquircle(18),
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

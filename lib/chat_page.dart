import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'assistant_api.dart';
import 'dictionary_models.dart';
import 'dictionary_repository.dart';
import 'dictionary_text.dart';
import 'audio/voice_recording_service.dart';
import 'audio/speech_transcription_api.dart';
import 'kreyola_mascot.dart';
import 'sound_service.dart';
import 'theme.dart';

typedef ChatSender =
    Future<AssistantChatResult> Function({
      required String messageHt,
      required String name,
      required int age,
      required String goal,
      required String level,
      List<String> history,
    });

typedef AssistantStatusChecker = Future<AssistantConnectionStatus> Function();

class ChatMessage {
  const ChatMessage({
    required this.text,
    required this.isUser,
    this.correction,
    this.isLocalFallback = false,
  });

  final String text;
  final bool isUser;
  final String? correction;
  final bool isLocalFallback;

  ChatMessage asLocalFallback() => ChatMessage(
    text: text,
    isUser: isUser,
    correction: correction,
    isLocalFallback: true,
  );
}

class ChatPage extends StatefulWidget {
  const ChatPage({
    required this.name,
    required this.age,
    required this.goal,
    required this.level,
    this.onMessageSent,
    this.chatSender,
    this.statusChecker,
    this.voiceRecorder,
    this.speechTranscriber,
    super.key,
  });

  final String name;
  final int age;
  final String goal;
  final String level;
  final VoidCallback? onMessageSent;
  final ChatSender? chatSender;
  final AssistantStatusChecker? statusChecker;
  final VoicePracticeRecorder? voiceRecorder;
  final SpeechTranscriber? speechTranscriber;

  @override
  State<ChatPage> createState() => _ChatPageState();
}

class _ChatPageState extends State<ChatPage> {
  final _controller = TextEditingController();
  final _scrollController = ScrollController();
  late final List<ChatMessage> _messages;
  bool _listening = false;
  late final VoicePracticeRecorder _voiceRecorder;
  String? _recordedTake;
  String? _transcriptionError;
  String? _draftBeforeRecording;
  bool _transcribing = false;
  bool _hasInternet = false;
  bool _apiReachable = false;
  bool _isOnline = false;
  Timer? _connectionTimer;
  bool _sending = false;
  DictionaryCatalog? _catalog;
  List<Map<String, dynamic>> _lessons = const [];

  static const _quickReplies = [
    'Bonjou KREYOLA!',
    'Kòman ou ye?',
    'Ki diferans ant bonjou ak bonswa?',
    'Ban m yon egzanp fraz',
  ];

  @override
  void initState() {
    super.initState();
    _voiceRecorder = widget.voiceRecorder ?? VoiceRecordingService();
    _checkConnection();
    _connectionTimer = Timer.periodic(
      const Duration(seconds: 10),
      (_) => _checkConnection(),
    );
    _messages = [
      ChatMessage(
        isUser: false,
        text:
            'Bonjou ${widget.name}! Mwen se KREYOLA. Mwen kontan anpil pou m ede ou aprann kreyòl ayisyen (nivo ${widget.level}). Ki mo oswa fraz ou vle pratike jodi a?',
      ),
    ];
    _loadOfflineKnowledge();
  }

  Future<void> _loadOfflineKnowledge() async {
    try {
      final catalog = await DictionaryRepository().load();
      final rawLessons = await rootBundle.loadString(
        'assets/data/lessons.json',
      );
      final decoded = jsonDecode(rawLessons) as Map<String, dynamic>;
      final lessonsList = (decoded['lessons'] as List<dynamic>? ?? const [])
          .whereType<Map<String, dynamic>>()
          .toList();
      if (!mounted) return;
      setState(() {
        _catalog = catalog;
        _lessons = lessonsList;
      });
    } catch (_) {
      // Keep baseline rule-based fallback if assets cannot be read in a test.
    }
  }

  @override
  void dispose() {
    _connectionTimer?.cancel();
    unawaited(_disposeVoiceRecorder());
    _controller.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  Future<void> _checkConnection() async {
    final status = await (widget.statusChecker ?? AssistantApi.checkStatus)();
    if (!mounted) return;
    // Internet access belongs to the device; Gemini availability is separate.
    // Keep trying the reachable backend even when its last answer used RAG.
    final aiOnline = status.backendReachable && status.deviceHasInternet;
    if (aiOnline != _isOnline ||
        status.deviceHasInternet != _hasInternet ||
        status.backendReachable != _apiReachable) {
      setState(() {
        _isOnline = aiOnline;
        _hasInternet = status.deviceHasInternet;
        _apiReachable = status.backendReachable;
      });
    }
  }

  String get _modeLabel {
    return _hasInternet
        ? 'Ak entènèt • Pare pou pale kreyòl'
        : 'San entènèt • Pare pou pale kreyòl';
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 250),
          curve: Curves.easeOut,
        );
      }
    });
  }

  Future<void> _sendMessage([String? preset]) async {
    final text = (preset ?? _controller.text).trim();
    if (text.isEmpty || _sending) return;
    KreyolaSound.tap();

    if (preset == null) _controller.clear();
    widget.onMessageSent?.call();

    final historySnapshot = _messages
        .skip(_messages.length > 6 ? _messages.length - 6 : 0)
        .map((m) => '${m.isUser ? "Elèv" : "KREYOLA"}: ${m.text}')
        .toList();

    setState(() {
      _messages.add(ChatMessage(text: text, isUser: true));
      _sending = true;
    });
    _scrollToBottom();

    // In offline mode, answer from the bundled local rules and content
    // immediately. Do not wait for an unreachable backend request to time out.
    if (!_isOnline) {
      setState(() {
        _messages.add(_buildSmartOfflineReply(text).asLocalFallback());
        _sending = false;
      });
      _scrollToBottom();
      return;
    }

    try {
      final remote = await (widget.chatSender ?? AssistantApi.sendChat)(
        messageHt: text,
        name: widget.name,
        age: widget.age,
        goal: widget.goal,
        level: widget.level,
        history: historySnapshot,
      );
      if (!mounted) return;
      setState(() {
        _isOnline = _hasInternet;
        _apiReachable = true;
        final reply = ChatMessage(isUser: false, text: remote.textHt);
        _messages.add(remote.mode == 'gemini' ? reply : reply.asLocalFallback());
        _sending = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _isOnline = false;
        _apiReachable = false;
        _messages.add(_buildSmartOfflineReply(text).asLocalFallback());
        _sending = false;
      });
    }
    _scrollToBottom();
  }

  ChatMessage _buildSmartOfflineReply(String input) {
    final normalized = DictionaryText.searchKey(input);
    final lower = input.toLowerCase();
    final previousAssistant = _previousAssistantText();

    if (_isCorrectionOrClarification(normalized)) {
      return ChatMessage(
        isUser: false,
        text:
            'Ou gen rezon, ${widget.name}. Padon, mwen pa t suiv sa ou t ap di a. Kisa ou te vle pale oswa pratike egzakteman? Ou ka eksplike l ak pwòp mo pa w.',
      );
    }

    if (normalized.contains('mwen konprann') &&
        !normalized.contains('mwen pa konprann')) {
      return ChatMessage(
        isUser: false,
        text:
            'Mwen kontan sa vin pi klè, ${widget.name}. Ou vle kontinye sou menm sijè a oswa pratike yon fraz?',
      );
    }

    if (normalized.contains('mwen byen') &&
        !normalized.contains('pa byen') &&
        previousAssistant.contains('koman ou ye')) {
      return ChatMessage(
        isUser: false,
        text:
            'Trè byen, ${widget.name}! Mèsi paske ou reponn. Ki lòt fraz ou ta renmen pratike?',
      );
    }

    if ((previousAssistant.contains('kisa ou te vle pale') ||
            previousAssistant.contains('eksplike l ak pwop mo')) &&
        normalized.length >= 8) {
      return ChatMessage(
        isUser: false,
        text:
            'Mèsi paske ou presize sa, ${widget.name}. Mwen konprann ou vle pale de « $input ». Ki pati ou ta renmen pratike an premye?',
      );
    }

    if (lower.contains('bonjou') && lower.contains('bonswa')) {
      return const ChatMessage(
        isUser: false,
        text:
            'Trè bon kesyon! Nou di « Bonjou » le maten jiska midi, epi nou di « Bonswa » nan aprèmidi ak leswa. Eseye ekri yon fraz ak « bonswa »!',
      );
    }

    if (lower.contains('comment tu vas') ||
        lower.contains('comment vas') ||
        lower.contains('ça va') ||
        lower.contains('ca va') ||
        lower.contains('how are you')) {
      return ChatMessage(
        isUser: false,
        correction: 'An kreyòl ayisyen, nou di « Kòman ou ye? ».',
        text:
            'Mwen byen anpil, mèsi ${widget.name}! E ou menm, kòman ou ye jodi a? Reponn mwen : « Mwen byen, mèsi ».',
      );
    }

    // A French answer such as "je vais bien, merci" is valid French input,
    // not a Creole spelling error. Teach its Haitian Creole equivalent.
    if (lower.contains('je vais bien') ||
        lower.contains('je va bien') ||
        lower.contains('vais bien') ||
        lower.contains('va bien')) {
      return ChatMessage(
        isUser: false,
        text:
            'Ou di « Je vais bien, merci. Et toi ? » an franse. An kreyòl, ou ka di : « Mwen byen, mèsi. E ou menm? » Kounye a, eseye reponn : « Mwen byen, mèsi ». ',
      );
    }

    if (lower.contains('bonjour') || lower.contains('salut')) {
      return ChatMessage(
        isUser: false,
        correction: 'An kreyòl ayisyen, nou ekri « Bonjou » (san lèt r).',
        text:
            'Bravo ${widget.name}! Kòman ou ye jodi a? Reponn mwen ak « Mwen byen, mèsi ».',
      );
    }

    if (lower.contains('merci') || lower.contains('thank')) {
      return ChatMessage(
        isUser: false,
        text:
            'Pa gen pwobl\u00e8m, ${widget.name}! An krey\u00f2l, \u00ab merci \u00bb se \u00ab m\u00e8si \u00bb. Ou ka di tou \u00ab m\u00e8si anpil \u00bb.',
      );
    }

    if (lower.contains('mwen rele ') ||
        lower.contains('je m\'appelle') ||
        lower.contains('je mappelle')) {
      final isFrench = lower.contains('appelle');
      return ChatMessage(
        isUser: false,
        correction: isFrench ? 'An kreyòl, nou di « Mwen rele... ».' : null,
        text:
            'Anchanté, ${widget.name}! Ou fè yon bèl fraz prezantasyon. Kounye a, eseye di ki kote ou soti : « Mwen soti nan... ».',
      );
    }

    if (lower.contains('bonjou')) {
      return ChatMessage(
        isUser: false,
        text: 'Bonjou ${widget.name}! Ou byen ekri l. Kòman ou ye jodi a?',
      );
    }

    if (lower.contains('kòman ou ye') || lower.contains('koman ou ye')) {
      return ChatMessage(
        isUser: false,
        text:
            'Mwen byen anpil, mèsi ${widget.name}! E ou menm, èske ou kontan aprann kreyòl pou objektif ou a (${widget.goal})?',
      );
    }

    if (lower.contains('kòman ou') || lower.contains('koman ou')) {
      return ChatMessage(
        isUser: false,
        correction:
            'An kreyòl ayisyen, nou ekri « Kòman ou ye? » (ak « ò » epi « ye »).',
        text:
            'Mwen byen anpil, mèsi ${widget.name}! E ou menm, kòman ou ye jodi a?',
      );
    }

    if (lower.contains('egzanp') || lower.contains('exemple')) {
      return ChatMessage(
        isUser: false,
        text:
            'Men yon egzanp pou ou, ${widget.name} : « Bonjou pwofesè, mwen rele ${widget.name} e mwen kontan aprann kreyòl. » Kounye a, ekri pa w la!',
      );
    }

    if (lower.contains('mwen pa konn') ||
        lower.contains('pa konnen') ||
        lower.contains('pa konin') ||
        lower.contains('je ne sais pas') ||
        lower.contains('i don\'t know')) {
      final hasTypo = lower.contains('konin');
      final lastBotText = _messages
          .lastWhere(
            (m) => !m.isUser,
            orElse: () => const ChatMessage(isUser: false, text: ''),
          )
          .text
          .toLowerCase();

      if (lastBotText.contains('au revoir') ||
          lastBotText.contains('à plus tard')) {
        return ChatMessage(
          isUser: false,
          correction: hasTypo
              ? 'Nou ekri « Mwen pa konnen » (ak « en », pa « in »).'
              : null,
          text:
              'Pa gen pwoblèm, ${widget.name}! An kreyòl nou di « N a wè pita » (À plus tard) oswa « Babay ». Eseye ekri « N a wè pita » kounye a!',
        );
      }

      return ChatMessage(
        isUser: false,
        correction: hasTypo
            ? 'Nou ekri « Mwen pa konnen » (ak « en », pa « in »).'
            : null,
        text:
            'Pa gen pwoblèm ditou, ${widget.name}! Sa rive lè w ap aprann. Eseye di m yon mo ou konnen deja (tankou « Bonjou », « Mèsi » oswa « Manje »).',
      );
    }

    if (lower.contains('mwen pa konprann') ||
        lower.contains('pa konprann') ||
        lower.contains('je ne comprends pas') ||
        lower.contains('pas compris')) {
      return ChatMessage(
        isUser: false,
        text:
            'Pa gen pwoblèm, ${widget.name}! Ann ale pi dousman : di m sa ou ta renmen aprann an kreyòl (pa egzanp : salitasyon, manje, fanmi oswa chif).',
      );
    }

    if (lower.contains('mwen byen') || lower.contains('anfòm')) {
      return ChatMessage(
        isUser: false,
        text:
            'Sa fè m plezi tande sa, ${widget.name}! Ann pratike : kòman ou di « Au revoir / À plus tard » an kreyòl?',
      );
    }

    // Look up a dictionary word only when the learner asks for a meaning or
    // sends one word. Never turn an arbitrary sentence into a random gloss.
    final lookupTerm = _offlineDictionaryTerm(input);
    final lessonHit = lookupTerm == null
        ? null
        : _findLessonVocabularyHit(lookupTerm);
    if (lessonHit != null) {
      return ChatMessage(
        isUser: false,
        text:
            'Bon mo, ${widget.name}! « ${lessonHit['word']} » vle di « ${lessonHit['translation_fr']} ». Pa egzanp : « ${lessonHit['example_ht']} ». Eseye itilize l nan yon ti fraz!',
      );
    }

    final dictHit = lookupTerm == null ? null : _findDictionaryHit(lookupTerm);
    if (dictHit != null) {
      final meaning = dictHit.translations
          .where(
            (translation) =>
                DictionaryText.searchKey(translation.language) == 'franse',
          )
          .firstOrNull
          ?.text;
      if (meaning == null) {
        return ChatMessage(
          isUser: false,
          text:
              'Mwen jwenn « ${dictHit.term} » nan diksyonè a, men tradiksyon franse li a poko disponib. Mwen pa vle ba ou yon sans ki ka pa kòrèk.',
        );
      }
      final example = dictHit.examples.firstOrNull;
      final examplePart = example != null ? ' Egzanp : « $example ».' : '';
      return ChatMessage(
        isUser: false,
        text: '« ${dictHit.term} » vle di « $meaning ».$examplePart',
      );
    }

    const prompts = [
      'Eseye prezante tèt ou ak « Mwen rele... » oswa « Mwen gen... an ».',
      'Di m sa w renmen fè ak « Mwen renmen... ».',
      'Poze m yon kesyon sou yon mo kreyòl (pa egzanp : manje, lekòl, dlo, zanmi).',
    ];
    final nextPrompt = prompts[_messages.length % prompts.length];
    return ChatMessage(
      isUser: false,
      text: 'Mwen tande ou, ${widget.name}! Ou ekri : « $input ». $nextPrompt',
    );
  }

  String _previousAssistantText() {
    for (final message in _messages.reversed) {
      if (!message.isUser) return DictionaryText.searchKey(message.text);
    }
    return '';
  }

  bool _isCorrectionOrClarification(String normalized) {
    return normalized.contains('se pa de sa mwen tap pale') ||
        normalized.contains('se pa sa mwen tap pale') ||
        normalized.contains('mwen pa t ap pale de sa') ||
        normalized.contains('ou pa konprann sa mwen vle di') ||
        normalized.contains('ce pas de ca que je parle') ||
        normalized.contains('ce nest pas ca que je voulais dire');
  }

  String _displayChatText(String text) => text
      .replaceAllMapped(
        RegExp(r'\*\*(.*?)\*\*'),
        (match) => match.group(1) ?? '',
      )
      .replaceAllMapped(RegExp(r'__(.*?)__'), (match) => match.group(1) ?? '')
      .replaceAllMapped(
        RegExp(r'(?<!\*)\*([^*]+)\*(?!\*)'),
        (match) => match.group(1) ?? '',
      )
      .replaceAllMapped(RegExp(r'`([^`]+)`'), (match) => match.group(1) ?? '')
      .replaceAll(RegExp(r'^\s{0,3}#{1,6}\s*', multiLine: true), '')
      .replaceAllMapped(
        RegExp(r'\[([^\]]+)\]\([^)]+\)'),
        (match) => match.group(1) ?? '',
      );

  String? _offlineDictionaryTerm(String input) {
    final normalized = DictionaryText.searchKey(input);
    final words = normalized
        .split(' ')
        .where((word) => word.isNotEmpty)
        .toList();
    if (words.length == 1) return words.single;

    final asksForMeaning =
        normalized.contains('vle di') ||
        normalized.contains('ki sans') ||
        normalized.contains('que veut dire') ||
        normalized.contains('what does') ||
        normalized.contains('definition');
    if (!asksForMeaning) return null;

    final candidates = words
        .where((word) => word.length >= 3 && !_stopWords.contains(word))
        .toList();
    return candidates.isEmpty ? null : candidates.last;
  }

  static const _stopWords = {
    'mwen',
    'ou',
    'li',
    'nou',
    'yo',
    'nan',
    'pou',
    'ak',
    'yon',
    'gen',
    'fè',
    'ale',
    'vle',
    'konn',
    'konnen',
    'konin',
    'konprann',
    'byen',
    'pa',
    'se',
    'sa',
    'ki',
    'ke',
    'kisa',
    'kijan',
    'kòman',
    'koman',
    'men',
    'epi',
    'oswa',
    'je',
    'tu',
    'il',
    'elle',
    'nous',
    'vous',
    'pas',
    'que',
    'les',
    'des',
    'une',
    'est',
    'sont',
    'pour',
    'avec',
    'dans',
    'comment',
    'quoi',
    'bien',
    'vas',
  };

  Map<String, String>? _findLessonVocabularyHit(String lowerInput) {
    final tokens = lowerInput
        .split(RegExp(r'[^\p{L}0-9]+', unicode: true))
        .where((t) => t.length >= 3 && !_stopWords.contains(t))
        .toList();
    if (tokens.isEmpty) return null;
    for (final lesson in _lessons) {
      final title = (lesson['title_ht'] as String? ?? '').trim();
      final vocab = lesson['vocabulary'] as List<dynamic>? ?? const [];
      for (final rawItem in vocab) {
        if (rawItem is! Map<String, dynamic>) continue;
        final word = (rawItem['word'] as String? ?? '').trim();
        final transFr = (rawItem['translation_fr'] as String? ?? '').trim();
        final exampleHt = (rawItem['example_ht'] as String? ?? '').trim();
        final wordLower = word.toLowerCase();
        final transLower = transFr.toLowerCase();
        if (tokens.any(
          (tok) =>
              RegExp('\\b${RegExp.escape(tok)}\\b').hasMatch(wordLower) ||
              RegExp('\\b${RegExp.escape(tok)}\\b').hasMatch(transLower),
        )) {
          return {
            'lesson': title,
            'word': word,
            'translation_fr': transFr,
            'example_ht': exampleHt,
          };
        }
      }
    }
    return null;
  }

  DictionaryWord? _findDictionaryHit(String input) {
    final catalog = _catalog;
    if (catalog == null) return null;
    final query = DictionaryText.searchKey(input);
    return catalog.words
        .where((word) => DictionaryText.searchKey(word.term) == query)
        .firstOrNull;
  }

  Future<void> _toggleMic() async {
    KreyolaSound.tap();
    if (_listening) {
      try {
        final take = await _voiceRecorder.stop();
        if (!mounted) return;
        final previousTake = _recordedTake;
        setState(() {
          _listening = false;
          _recordedTake = take;
          _transcriptionError = null;
        });
        if (previousTake != null) {
          unawaited(_voiceRecorder.delete(previousTake));
        }
        unawaited(_transcribeRecording());
      } catch (error) {
        if (!mounted) return;
        setState(() => _listening = false);
        _showVoiceError(error);
      }
      return;
    }

    try {
      final oldTake = _recordedTake;
      if (oldTake != null) {
        await _voiceRecorder.delete(oldTake);
        if (mounted) setState(() => _recordedTake = null);
      }
      _draftBeforeRecording = _controller.text.trim();
      await _voiceRecorder.start();
      if (!mounted) {
        final abandonedTake = await _voiceRecorder.stop();
        await _voiceRecorder.delete(abandonedTake);
        return;
      }
      setState(() => _listening = true);
    } catch (error) {
      if (mounted) {
        _showVoiceError(error);
      }
    }
  }

  Future<void> _transcribeRecording() async {
    final take = _recordedTake;
    if (take == null || _transcribing) return;
    setState(() {
      _transcribing = true;
      _transcriptionError = null;
    });
    try {
      final bytes = await _voiceRecorder.readBytes(take);
      final result =
          await (widget.speechTranscriber ?? SpeechTranscriptionApi())
              .transcribe(bytes);
      if (!mounted) return;
      final draft = _draftBeforeRecording?.trim() ?? '';
      final text = draft.isEmpty ? result.text : '$draft ${result.text}';
      _controller.value = TextEditingValue(
        text: text,
        selection: TextSelection.collapsed(offset: text.length),
      );
      setState(() => _transcriptionError = null);
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _transcriptionError = error is SpeechTranscriptionException
            ? error.message
            : 'Pa t kapab transkri anrejistreman an. Eseye ankò.';
      });
    } finally {
      if (mounted) setState(() => _transcribing = false);
    }
  }

  Future<void> _disposeVoiceRecorder() async {
    final take = _recordedTake;
    if (take != null) await _voiceRecorder.delete(take);
    await _voiceRecorder.dispose();
  }

  void _showVoiceError(Object error) {
    final message = error is VoiceRecordingException
        ? error.message
        : 'Pa t kapab kòmanse mikwo a. Verifye pèmisyon mikwo a epi eseye ankò.';
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(message)));
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          padding: const EdgeInsets.fromLTRB(20, 14, 20, 14),
          decoration: const BoxDecoration(
            color: Colors.white,
            border: Border(
              bottom: BorderSide(color: KreyolaColors.border, width: 1.5),
            ),
          ),
          child: Row(
            children: [
              const KreyolaMascot(size: 46, circular: true),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('KREYOLA IA', style: AppText.heading(17)),
                    const SizedBox(height: 2),
                    Row(
                      children: [
                        Container(
                          width: 7,
                          height: 7,
                          decoration: BoxDecoration(
                            color: _hasInternet
                                ? (_apiReachable
                                      ? KreyolaColors.green
                                      : Colors.amber)
                                : KreyolaColors.softMuted,
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 6),
                        Expanded(
                          child: Text(
                            _modeLabel,
                            overflow: TextOverflow.ellipsis,
                            style: AppText.body(
                              12,
                              color: KreyolaColors.muted,
                              weight: FontWeight.w500,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: ListView.builder(
            controller: _scrollController,
            padding: const EdgeInsets.all(16),
            itemCount: _messages.length + (_sending ? 1 : 0),
            itemBuilder: (context, index) {
              if (_sending && index == _messages.length) {
                return const Align(
                  alignment: Alignment.centerLeft,
                  child: _TypingBubble(),
                );
              }
              final msg = _messages[index];
              return Align(
                alignment: msg.isUser
                    ? Alignment.centerRight
                    : Alignment.centerLeft,
                child: Container(
                  margin: const EdgeInsets.only(bottom: 12),
                  constraints: const BoxConstraints(maxWidth: 340),
                  padding: const EdgeInsets.all(14),
                  decoration: ShapeDecoration(
                    color: msg.isUser ? KreyolaColors.blue : Colors.white,
                    shape: kreyolaSquircle(
                      16,
                      borderColor: msg.isUser ? null : KreyolaColors.border,
                    ),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (msg.isLocalFallback) ...[
                        Padding(
                          padding: const EdgeInsets.only(bottom: 7),
                          child: Text(
                            'Repons lokal',
                            style: AppText.body(
                              11,
                              color: KreyolaColors.muted,
                              weight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                      if (msg.correction != null) ...[
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 10,
                            vertical: 6,
                          ),
                          margin: const EdgeInsets.only(bottom: 8),
                          decoration: ShapeDecoration(
                            color: KreyolaColors.blueLight,
                            shape: kreyolaSquircle(10),
                          ),
                          child: Text(
                            'Koreksyon : ${_displayChatText(msg.correction!)}',
                            style: AppText.body(
                              13,
                              color: KreyolaColors.blue,
                              weight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                      Text(
                        _displayChatText(msg.text),
                        style: AppText.body(
                          14,
                          color: msg.isUser ? Colors.white : KreyolaColors.text,
                          weight: FontWeight.w500,
                        ),
                      ),
                    ],
                  ),
                ),
              );
            },
          ),
        ),
        SizedBox(
          height: 42,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            itemCount: _quickReplies.length,
            separatorBuilder: (_, _) => const SizedBox(width: 8),
            itemBuilder: (context, index) => ActionChip(
              label: Text(
                _quickReplies[index],
                style: AppText.body(
                  13,
                  color: KreyolaColors.blue,
                  weight: FontWeight.w700,
                ),
              ),
              backgroundColor: KreyolaColors.blueLight,
              shape: kreyolaSquircle(12, borderColor: KreyolaColors.border),
              onPressed: () => _sendMessage(_quickReplies[index]),
            ),
          ),
        ),
        const SizedBox(height: 8),
        if (_transcribing || _transcriptionError != null)
          Container(
            width: double.infinity,
            margin: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            padding: const EdgeInsets.all(12),
            decoration: ShapeDecoration(
              color: Colors.white,
              shape: kreyolaSquircle(12, borderColor: KreyolaColors.border),
            ),
            child: _transcribing
                ? const Row(
                    children: [
                      SizedBox(
                        width: 18,
                        height: 18,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      ),
                      SizedBox(width: 10),
                      Text('M ap transkri vwa a...'),
                    ],
                  )
                : Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: Text(
                          _transcriptionError!,
                          style: AppText.body(13, color: KreyolaColors.red),
                        ),
                      ),
                      TextButton.icon(
                        onPressed: _transcribing ? null : _transcribeRecording,
                        icon: const Icon(Icons.refresh_rounded),
                        label: const Text('Eseye ankò'),
                      ),
                    ],
                  ),
          ),
        Container(
          padding: const EdgeInsets.fromLTRB(12, 8, 12, 12),
          decoration: const BoxDecoration(
            color: Colors.white,
            border: Border(top: BorderSide(color: KreyolaColors.border)),
          ),
          child: Row(
            children: [
              IconButton(
                onPressed: _toggleMic,
                tooltip: _listening
                    ? 'Sispann anrejistreman'
                    : 'Anrejistre vwa ou',
                icon: Icon(
                  _listening ? Icons.mic_rounded : Icons.mic_none_rounded,
                ),
                style: IconButton.styleFrom(
                  backgroundColor: _listening
                      ? KreyolaColors.red.withValues(alpha: 0.12)
                      : KreyolaColors.blueLight,
                  foregroundColor: _listening
                      ? KreyolaColors.red
                      : KreyolaColors.blue,
                ),
              ),
              if (_recordedTake != null) ...[
                const SizedBox(width: 4),
                IconButton(
                  tooltip: 'Koute anrejistreman an',
                  onPressed: () async {
                    try {
                      await _voiceRecorder.play(_recordedTake!);
                    } catch (error) {
                      if (mounted) _showVoiceError(error);
                    }
                  },
                  icon: const Icon(Icons.play_arrow_rounded),
                  style: IconButton.styleFrom(
                    backgroundColor: KreyolaColors.blueLight,
                    foregroundColor: KreyolaColors.blue,
                  ),
                ),
                IconButton(
                  tooltip: 'Efase anrejistreman an',
                  onPressed: () async {
                    final take = _recordedTake;
                    if (take == null) return;
                    await _voiceRecorder.delete(take);
                    if (mounted) {
                      setState(() {
                        _recordedTake = null;
                        _transcriptionError = null;
                      });
                    }
                  },
                  icon: const Icon(Icons.delete_outline_rounded),
                  style: IconButton.styleFrom(
                    foregroundColor: KreyolaColors.muted,
                  ),
                ),
              ],
              const SizedBox(width: 8),
              Expanded(
                child: TextField(
                  controller: _controller,
                  enabled: !_transcribing,
                  textInputAction: TextInputAction.send,
                  onSubmitted: (_) => _sendMessage(),
                  decoration: InputDecoration(
                    hintText: 'Ekri yon mesaj an kreyòl...',
                    hintStyle: AppText.body(14, color: KreyolaColors.softMuted),
                    filled: true,
                    fillColor: KreyolaColors.background,
                    contentPadding: const EdgeInsets.symmetric(
                      horizontal: 16,
                      vertical: 12,
                    ),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(24),
                      borderSide: const BorderSide(color: KreyolaColors.border),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(24),
                      borderSide: const BorderSide(color: KreyolaColors.border),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(24),
                      borderSide: const BorderSide(
                        color: KreyolaColors.blue,
                        width: 1.8,
                      ),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              FilledButton(
                onPressed: () => _sendMessage(),
                style: FilledButton.styleFrom(
                  backgroundColor: KreyolaColors.blue,
                  foregroundColor: Colors.white,
                  shape: const CircleBorder(),
                  padding: const EdgeInsets.all(14),
                ),
                child: const Icon(Icons.send_rounded, size: 20),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _TypingBubble extends StatefulWidget {
  const _TypingBubble();

  @override
  State<_TypingBubble> createState() => _TypingBubbleState();
}

class _TypingBubbleState extends State<_TypingBubble>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1100),
  )..repeat();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      decoration: ShapeDecoration(
        color: Colors.white,
        shape: kreyolaSquircle(16, borderColor: KreyolaColors.border),
      ),
      child: AnimatedBuilder(
        animation: _controller,
        builder: (context, _) {
          return Row(
            mainAxisSize: MainAxisSize.min,
            children: List.generate(3, (index) {
              final phase = (_controller.value * 2 * math.pi) - (index * 0.9);
              final lift = (math.sin(phase) + 1) / 2;
              return Padding(
                padding: EdgeInsets.only(right: index == 2 ? 0 : 6),
                child: Transform.translate(
                  offset: Offset(0, -4 * lift),
                  child: Opacity(
                    opacity: 0.4 + (0.6 * lift),
                    child: Container(
                      width: 8,
                      height: 8,
                      decoration: const BoxDecoration(
                        color: KreyolaColors.blue,
                        shape: BoxShape.circle,
                      ),
                    ),
                  ),
                ),
              );
            }),
          );
        },
      ),
    );
  }
}

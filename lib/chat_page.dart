import 'dart:async';

import 'package:flutter/material.dart';
import 'assistant_api.dart';
import 'kreyola_mascot.dart';
import 'sound_service.dart';
import 'theme.dart';

class ChatMessage {
  const ChatMessage({
    required this.text,
    required this.isUser,
    this.correction,
  });

  final String text;
  final bool isUser;
  final String? correction;
}

class ChatPage extends StatefulWidget {
  const ChatPage({
    required this.name,
    required this.age,
    required this.goal,
    required this.level,
    this.onMessageSent,
    super.key,
  });

  final String name;
  final int age;
  final String goal;
  final String level;
  final VoidCallback? onMessageSent;

  @override
  State<ChatPage> createState() => _ChatPageState();
}

class _ChatPageState extends State<ChatPage> {
  final _controller = TextEditingController();
  final _scrollController = ScrollController();
  late final List<ChatMessage> _messages;
  bool _listening = false;
  bool _isOnline = false;
  Timer? _connectionTimer;

  static const _quickReplies = [
    'Bonjou KREYOLA!',
    'Kòman ou ye?',
    'Ki diferans ant bonjou ak bonswa?',
    'Ban m yon egzanp fraz',
  ];

  @override
  void initState() {
    super.initState();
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
  }

  @override
  void dispose() {
    _connectionTimer?.cancel();
    _controller.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  Future<void> _checkConnection() async {
    final online = await AssistantApi.isOnline();
    if (mounted && online != _isOnline) {
      setState(() => _isOnline = online);
    }
  }

  void _sendMessage([String? preset]) {
    final text = (preset ?? _controller.text).trim();
    if (text.isEmpty) return;
    KreyolaSound.tap();

    if (preset == null) _controller.clear();
    widget.onMessageSent?.call();

    setState(() {
      _messages.add(ChatMessage(text: text, isUser: true));
      _messages.add(_buildContextualReply(text));
    });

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

  ChatMessage _buildContextualReply(String input) {
    final lower = input.toLowerCase();

    if (lower.contains('bonjou') && lower.contains('bonswa')) {
      return const ChatMessage(
        isUser: false,
        text:
            'Trè bon kesyon! Nou di « Bonjou » le maten jiska midi, epi nou di « Bonswa » nan aprèmidi ak leswa. Eseye ekri yon fraz ak « bonswa »!',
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

    if (lower.contains('bonjou')) {
      return ChatMessage(
        isUser: false,
        text:
            'Bonjou ${widget.name}! Ou byen ekri l. Kòman ou ye jodi a?',
      );
    }

    if (lower.contains('kòman ou ye') || lower.contains('koman ou ye')) {
      return const ChatMessage(
        isUser: false,
        text:
            'Mwen byen anpil, mèsi! E ou menm, èske ou kontan aprann kreyòl pou objektif ou a?',
      );
    }

    if (lower.contains('egzanp') || lower.contains('exemple')) {
      return ChatMessage(
        isUser: false,
        text:
            'Men yon egzanp pou ou, ${widget.name} : « Bonjou pwofesè, mwen rele ${widget.name} e mwen kontan aprann kreyòl. » Kounye a, ekri pa w la!',
      );
    }

    if (lower.contains('mwen byen') || lower.contains('anfòm')) {
      return ChatMessage(
        isUser: false,
        text:
            'Sa fè m plezi tande sa, ${widget.name}! Ann pratike : kòman ou di « Je m’appelle » an kreyòl?',
      );
    }

    return ChatMessage(
      isUser: false,
      text:
          'Mwen konprann, ${widget.name}! Ou ekri : « $input ». Kontinye pratike an kreyòl — eseye fè yon ti fraz ak « Mwen rele... » oswa « Mwen renmen... ».',
    );
  }

  void _toggleMic() {
    KreyolaSound.tap();
    setState(() => _listening = !_listening);
    if (_listening) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text(
            'Mikwo aktive (mòd lokal) — ekri oswa chwazi yon repons rapid.',
          ),
          duration: Duration(seconds: 2),
        ),
      );
    }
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
                            color: _isOnline
                                ? KreyolaColors.green
                                : KreyolaColors.softMuted,
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 6),
                        Expanded(
                          child: Text(
                            '${_isOnline ? 'Ak entènèt' : 'San entènèt'} • Pare pou pale kreyòl',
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
            itemCount: _messages.length,
            itemBuilder: (context, index) {
              final msg = _messages[index];
              return Align(
                alignment:
                    msg.isUser ? Alignment.centerRight : Alignment.centerLeft,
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
                            'Koreksyon : ${msg.correction}',
                            style: AppText.body(
                              13,
                              color: KreyolaColors.blue,
                              weight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                      Text(
                        msg.text,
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
                tooltip: 'Pale nan mikwo a',
                icon: Icon(
                  _listening ? Icons.mic_rounded : Icons.mic_none_rounded,
                ),
                style: IconButton.styleFrom(
                  backgroundColor: _listening
                      ? KreyolaColors.red.withValues(alpha: 0.12)
                      : KreyolaColors.blueLight,
                  foregroundColor:
                      _listening ? KreyolaColors.red : KreyolaColors.blue,
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: TextField(
                  controller: _controller,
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

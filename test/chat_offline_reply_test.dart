import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:kreyola_app/assistant_api.dart';
import 'package:kreyola_app/chat_page.dart';

void main() {
  testWidgets('internet status is independent from backend availability', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChatPage(
            name: 'Rodjensky',
            age: 20,
            goal: 'pale chak jou',
            level: 'Debitan',
            statusChecker: () async => const AssistantConnectionStatus(
              backendReachable: false,
              hasInternet: false,
              deviceHasInternet: true,
              mode: 'flutter_offline',
            ),
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();

    expect(find.text('Ak entènèt • Pare pou pale kreyòl'), findsOneWidget);

    await tester.enterText(find.byType(TextField), 'Ah mwen konprann');
    await tester.tap(find.byIcon(Icons.send_rounded));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Repons lokal'), findsOneWidget);
  });

  testWidgets('no internet shows the original offline status text', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChatPage(
            name: 'Rodjensky',
            age: 20,
            goal: 'pale chak jou',
            level: 'Debitan',
            statusChecker: () async => const AssistantConnectionStatus(
              backendReachable: false,
              hasInternet: false,
              deviceHasInternet: false,
              mode: 'flutter_offline',
            ),
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();

    expect(find.text('San entènèt • Pare pou pale kreyòl'), findsOneWidget);
  });

  testWidgets('RAG fallback does not stop later online API requests', (
    tester,
  ) async {
    var chatCalls = 0;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChatPage(
            name: 'Rodjensky',
            age: 20,
            goal: 'pale chak jou',
            level: 'Debitan',
            statusChecker: () async => const AssistantConnectionStatus(
              backendReachable: true,
              hasInternet: false,
              deviceHasInternet: true,
              mode: 'rag_offline',
            ),
            chatSender:
                ({
                  required messageHt,
                  required name,
                  required age,
                  required goal,
                  required level,
                  history = const [],
                }) async {
                  chatCalls++;
                  return const AssistantChatResult(
                    textHt: 'Repons soti nan RAG lokal.',
                    mode: 'rag_offline',
                  );
                },
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    expect(find.textContaining('Ak ent'), findsOneWidget);

    Future<void> send(String message) async {
      await tester.enterText(find.byType(TextField), message);
      await tester.tap(find.byIcon(Icons.send_rounded));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      await tester.drag(find.byType(ListView).first, const Offset(0, -1000));
      await tester.pumpAndSettle();
    }

    await send('First message');
    await send('Second message');

    expect(chatCalls, 2);
    expect(find.text('Repons lokal'), findsWidgets);
  });

  testWidgets('French well-being answer is translated instead of corrected', (
    tester,
  ) async {
    var backendCalled = false;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChatPage(
            name: 'Rodjensky',
            age: 20,
            goal: 'pale chak jou',
            level: 'Debitan',
            statusChecker: () async => const AssistantConnectionStatus(
              backendReachable: false,
              hasInternet: false,
              mode: 'flutter_offline',
            ),
            chatSender:
                ({
                  required messageHt,
                  required name,
                  required age,
                  required goal,
                  required level,
                  history = const [],
                }) async {
                  backendCalled = true;
                  throw Exception('offline mode must not call backend');
                },
          ),
        ),
      ),
    );
    await tester.pump();

    await tester.enterText(
      find.byType(TextField),
      'je vais bien merci et toi ?',
    );
    await tester.tap(find.byIcon(Icons.send_rounded));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));

    expect(find.textContaining('Mwen byen, mèsi. E ou menm?'), findsOneWidget);
    expect(find.textContaining('Koreksyon :'), findsNothing);
    expect(backendCalled, isFalse);
  });

  testWidgets('offline chat follows acknowledgements and user corrections', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChatPage(
            name: 'Rodjensky',
            age: 20,
            goal: 'pale chak jou',
            level: 'Debitan',
            statusChecker: () async => const AssistantConnectionStatus(
              backendReachable: false,
              hasInternet: false,
              mode: 'flutter_offline',
            ),
          ),
        ),
      ),
    );
    await tester.pump();

    Future<void> send(String message) async {
      await tester.enterText(find.byType(TextField), message);
      await tester.tap(find.byIcon(Icons.send_rounded));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 350));
      await tester.drag(find.byType(ListView).first, const Offset(0, -1000));
      await tester.pumpAndSettle();
    }

    await send('Ah mwen konprann');
    expect(find.textContaining('Mwen kontan sa vin pi'), findsOneWidget);
    expect(find.textContaining('Bon mo'), findsNothing);

    await send('Se pa de sa mwen tap pale');
    expect(
      find.textContaining('Ou gen rezon, Rodjensky'),
      findsOneWidget,
      reason: tester
          .widgetList<Text>(find.byType(Text))
          .map((t) => t.data)
          .join(' | '),
    );

    await send('Mwen vle pale de fraz pou vwayaje');
    expect(find.textContaining('Mwen konprann ou vle pale de'), findsOneWidget);
  });

  testWidgets('chat messages do not display raw Markdown markers', (
    tester,
  ) async {
    var chatSent = false;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChatPage(
            name: 'Rodjensky',
            age: 20,
            goal: 'pale chak jou',
            level: 'Debitan',
            statusChecker: () async => const AssistantConnectionStatus(
              backendReachable: true,
              hasInternet: true,
              mode: 'gemini',
            ),
            chatSender:
                ({
                  required messageHt,
                  required name,
                  required age,
                  required goal,
                  required level,
                  history = const [],
                }) async {
                  chatSent = true;
                  return const AssistantChatResult(
                    textHt: '**Mwen kontan**. *Bonjou* `Kreyola`',
                    mode: 'gemini',
                  );
                },
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    await tester.enterText(find.byType(TextField), 'test markdown');
    await tester.tap(find.byIcon(Icons.send_rounded));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 350));
    await tester.drag(find.byType(ListView).first, const Offset(0, -1000));
    await tester.pumpAndSettle();

    expect(chatSent, isTrue);
    expect(
      find.textContaining('Mwen kontan. Bonjou Kreyola'),
      findsOneWidget,
      reason: tester
          .widgetList<Text>(find.byType(Text))
          .map((t) => t.data)
          .join(' | '),
    );
    expect(find.textContaining('**'), findsNothing);
  });
}

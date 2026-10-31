import 'package:flutter_test/flutter_test.dart';
import 'package:darzi_web/features/cms/presentation/cms_provider.dart';
import 'package:darzi_web/main.dart';

void main() {
  testWidgets('Darzi web smoke test', (WidgetTester tester) async {
    final provider = CmsProvider();
    await tester.pumpWidget(
      CmsProviderScope(
        provider: provider,
        child: const DarziWebApp(),
      ),
    );
    await tester.pump(const Duration(milliseconds: 200));

    expect(find.textContaining('DARZI', findRichText: true), findsWidgets);
  });
}

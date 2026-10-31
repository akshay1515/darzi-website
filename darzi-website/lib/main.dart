import 'package:flutter/material.dart';
import 'core/router/app_router.dart';
import 'core/theme/app_theme.dart';
import 'features/cms/presentation/cms_provider.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final cmsProvider = CmsProvider();

  runApp(
    CmsProviderScope(
      provider: cmsProvider,
      child: const DarziWebApp(),
    ),
  );
}

class DarziWebApp extends StatelessWidget {
  const DarziWebApp({super.key});

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);

    return MaterialApp.router(
      title: '${cms.content.settings.siteName} | Bespoke Atelier & Tailor Shop Management Platform',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: cms.themeMode,
      routerConfig: AppRouter.router,
    );
  }
}

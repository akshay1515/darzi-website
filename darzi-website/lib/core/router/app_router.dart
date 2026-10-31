import 'package:go_router/go_router.dart';
import '../../features/admin/presentation/pages/admin_about_page.dart';
import '../../features/admin/presentation/pages/admin_contact_page.dart';
import '../../features/admin/presentation/pages/admin_dashboard_page.dart';
import '../../features/admin/presentation/pages/admin_hero_page.dart';
import '../../features/admin/presentation/pages/admin_inquiries_page.dart';
import '../../features/admin/presentation/pages/admin_legal_page.dart';
import '../../features/admin/presentation/pages/admin_login_page.dart';
import '../../features/admin/presentation/pages/admin_product_page.dart';
import '../../features/admin/presentation/pages/admin_settings_page.dart';
import '../../features/admin/presentation/pages/admin_shell_page.dart';
import '../../features/website/presentation/pages/about_page.dart';
import '../../features/website/presentation/pages/contact_page.dart';
import '../../features/website/presentation/pages/home_page.dart';
import '../../features/website/presentation/pages/privacy_page.dart';
import '../../features/website/presentation/pages/product_page.dart';
import '../../features/website/presentation/pages/terms_page.dart';
import '../../features/website/presentation/pages/website_shell_page.dart';

class AppRouter {
  AppRouter._();

  static final router = GoRouter(
    initialLocation: '/',
    routes: [
      // -----------------------------------------------------------------------
      // Public Website Shell
      // -----------------------------------------------------------------------
      ShellRoute(
        builder: (context, state, child) => WebsiteShellPage(child: child),
        routes: [
          GoRoute(
            path: '/',
            builder: (context, state) => const HomePage(),
          ),
          GoRoute(
            path: '/about',
            builder: (context, state) => const AboutPage(),
          ),
          GoRoute(
            path: '/product',
            builder: (context, state) => const ProductPage(),
          ),
          GoRoute(
            path: '/contact',
            builder: (context, state) => const ContactPage(),
          ),
          GoRoute(
            path: '/terms',
            builder: (context, state) => const TermsPage(),
          ),
          GoRoute(
            path: '/privacy',
            builder: (context, state) => const PrivacyPage(),
          ),
        ],
      ),

      // -----------------------------------------------------------------------
      // Admin Authentication Gate
      // -----------------------------------------------------------------------
      GoRoute(
        path: '/admin/login',
        builder: (context, state) => const AdminLoginPage(),
      ),

      // -----------------------------------------------------------------------
      // Admin Portal Shell
      // -----------------------------------------------------------------------
      ShellRoute(
        builder: (context, state, child) => AdminShellPage(child: child),
        routes: [
          GoRoute(
            path: '/admin',
            builder: (context, state) => const AdminDashboardPage(),
          ),
          GoRoute(
            path: '/admin/dashboard',
            builder: (context, state) => const AdminDashboardPage(),
          ),
          GoRoute(
            path: '/admin/inquiries',
            builder: (context, state) => const AdminInquiriesPage(),
          ),
          GoRoute(
            path: '/admin/hero',
            builder: (context, state) => const AdminHeroPage(),
          ),
          GoRoute(
            path: '/admin/about',
            builder: (context, state) => const AdminAboutPage(),
          ),
          GoRoute(
            path: '/admin/product',
            builder: (context, state) => const AdminProductPage(),
          ),
          GoRoute(
            path: '/admin/contact',
            builder: (context, state) => const AdminContactPage(),
          ),
          GoRoute(
            path: '/admin/legal',
            builder: (context, state) => const AdminLegalPage(),
          ),
          GoRoute(
            path: '/admin/settings',
            builder: (context, state) => const AdminSettingsPage(),
          ),
        ],
      ),
    ],
  );
}


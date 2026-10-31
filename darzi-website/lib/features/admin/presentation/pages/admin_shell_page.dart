import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/responsive_layout.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminShellPage extends StatelessWidget {
  final Widget child;

  const AdminShellPage({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final currentRoute = GoRouterState.of(context).matchedLocation;

    // Security Gate enforcement:
    if (!cms.isAdminAuthenticated && currentRoute != '/admin/login') {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        context.go('/admin/login');
      });
      return const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      backgroundColor: isDark ? AppColors.darkBackground : const Color(0xFFF1F5F9),
      drawer: Responsive.isDesktop(context) ? null : _buildSidebar(context, cms, isDark, currentRoute),
      appBar: AppBar(
        backgroundColor: isDark ? AppColors.darkSurface : Colors.white,
        elevation: 0,
        titleSpacing: 0,
        title: Row(
          children: [
            const SizedBox(width: 16),
            const Icon(Icons.admin_panel_settings, color: AppColors.primaryCyan, size: 24),
            const SizedBox(width: 10),
            Flexible(
              child: Text(
                '${cms.content.settings.siteName} CMS Admin Portal',
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.bold,
                  color: isDark ? Colors.white : AppColors.textMainLight,
                ),
              ),
            ),
          ],
        ),
        actions: [
          // Live Preview Button
          OutlinedButton.icon(
            onPressed: () => context.go('/'),
            icon: const Icon(Icons.open_in_new, size: 16),
            label: const Text('View Live Website'),
            style: OutlinedButton.styleFrom(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
              side: const BorderSide(color: AppColors.primaryCyan),
            ),
          ),
          const SizedBox(width: 10),

          // Theme Toggle
          IconButton(
            onPressed: cms.toggleTheme,
            icon: Icon(
              isDark ? Icons.light_mode_outlined : Icons.dark_mode_outlined,
              size: 20,
            ),
            tooltip: 'Toggle Theme',
          ),
          const SizedBox(width: 6),

          // Logout
          IconButton(
            onPressed: () {
              cms.logoutAdmin();
              context.go('/admin/login');
            },
            icon: const Icon(Icons.logout, size: 20),
            tooltip: 'Lock Admin Console',
          ),
          const SizedBox(width: 16),
        ],
      ),
      body: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Desktop Fixed Sidebar
          if (Responsive.isDesktop(context))
            SizedBox(
              width: 260,
              child: _buildSidebar(context, cms, isDark, currentRoute),
            ),

          // Main View Content
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(28),
              child: child,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSidebar(
    BuildContext context,
    CmsProvider cms,
    bool isDark,
    String currentRoute,
  ) {
    return Container(
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkSurface : Colors.white,
        border: Border(
          right: BorderSide(
            color: isDark ? AppColors.borderDark : AppColors.borderLight,
            width: 1,
          ),
        ),
      ),
      child: Column(
        children: [
          const SizedBox(height: 16),
          _AdminNavTile(
            icon: Icons.dashboard_outlined,
            title: 'Overview',
            route: '/admin/dashboard',
            active: currentRoute == '/admin' || currentRoute == '/admin/dashboard',
          ),
          _AdminNavTile(
            icon: Icons.inbox_outlined,
            title: 'Inquiries CRM',
            route: '/admin/inquiries',
            active: currentRoute == '/admin/inquiries',
            badge: cms.newInquiriesCount > 0 ? '${cms.newInquiriesCount}' : null,
          ),
          const Divider(height: 24),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 6),
            child: Align(
              alignment: Alignment.centerLeft,
              child: Text(
                'DYNAMIC CMS SECTIONS',
                style: TextStyle(
                  fontSize: 10,
                  fontWeight: FontWeight.w800,
                  letterSpacing: 1.1,
                  color: isDark ? AppColors.textMutedDark : AppColors.textSecondaryLight,
                ),
              ),
            ),
          ),
          _AdminNavTile(
            icon: Icons.home_filled,
            title: 'Hero & Homepage',
            route: '/admin/hero',
            active: currentRoute == '/admin/hero',
          ),
          _AdminNavTile(
            icon: Icons.info_outline,
            title: 'About Us Content',
            route: '/admin/about',
            active: currentRoute == '/admin/about',
          ),
          _AdminNavTile(
            icon: Icons.inventory_2_outlined,
            title: 'Product & Pricing',
            route: '/admin/product',
            active: currentRoute == '/admin/product',
          ),
          _AdminNavTile(
            icon: Icons.contact_mail_outlined,
            title: 'Contact & FAQs',
            route: '/admin/contact',
            active: currentRoute == '/admin/contact',
          ),
          _AdminNavTile(
            icon: Icons.description_outlined,
            title: 'Terms & Privacy',
            route: '/admin/legal',
            active: currentRoute == '/admin/legal',
          ),
          const Divider(height: 24),
          _AdminNavTile(
            icon: Icons.settings_outlined,
            title: 'Settings & Backup',
            route: '/admin/settings',
            active: currentRoute == '/admin/settings',
          ),
          const Spacer(),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: isDark ? AppColors.darkCard : AppColors.cyan50,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(
                  color: AppColors.primaryCyan.withValues(alpha: 0.3),
                ),
              ),
              child: Row(
                children: [
                  const Icon(Icons.bolt, color: AppColors.accentGreen, size: 20),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Text(
                          'Live Dynamic Sync',
                          style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold),
                        ),
                        Text(
                          'Edits apply instantly without rebuild',
                          style: TextStyle(fontSize: 10, color: AppColors.textMutedDark),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
        ],
      ),
    );
  }
}

class _AdminNavTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String route;
  final bool active;
  final String? badge;

  const _AdminNavTile({
    required this.icon,
    required this.title,
    required this.route,
    required this.active,
    this.badge,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 3),
      child: ListTile(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
        dense: true,
        tileColor: active
            ? (isDark
                ? AppColors.primaryCyan.withValues(alpha: 0.15)
                : AppColors.cyan50)
            : Colors.transparent,
        leading: Icon(
          icon,
          size: 20,
          color: active
              ? AppColors.primaryCyan
              : (isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight),
        ),
        title: Text(
          title,
          style: TextStyle(
            fontSize: 13,
            fontWeight: active ? FontWeight.w700 : FontWeight.w500,
            color: active
                ? (isDark ? AppColors.primaryCyan : AppColors.cyanDark)
                : (isDark ? AppColors.textMainDark : AppColors.textMainLight),
          ),
        ),
        trailing: badge != null
            ? Container(
                padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                decoration: const BoxDecoration(
                  color: AppColors.accentRed,
                  borderRadius: BorderRadius.all(Radius.circular(10)),
                ),
                child: Text(
                  badge!,
                  style: const TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                  ),
                ),
              )
            : null,
        onTap: () => context.go(route),
      ),
    );
  }
}


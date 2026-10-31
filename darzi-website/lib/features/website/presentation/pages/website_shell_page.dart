import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/footer.dart';
import '../../../../core/widgets/navbar.dart';
import '../../../cms/presentation/cms_provider.dart';

class WebsiteShellPage extends StatelessWidget {
  final Widget child;

  const WebsiteShellPage({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final hero = cms.content.hero;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      endDrawer: const MobileDrawer(),
      body: Column(
        children: [
          // Dynamic Top Announcement Banner
          if (hero.showAnnouncement && hero.announcement.isNotEmpty)
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  colors: [AppColors.cyanBgDark, Color(0xFF143020)],
                  begin: Alignment.centerLeft,
                  end: Alignment.centerRight,
                ),
                border: Border(
                  bottom: BorderSide(color: AppColors.cyanDark, width: 0.5),
                ),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(Icons.campaign, color: AppColors.primaryCyan, size: 16),
                  const SizedBox(width: 8),
                  Flexible(
                    child: Text(
                      hero.announcement,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                        color: Colors.white,
                        letterSpacing: 0.2,
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  InkWell(
                    onTap: () => context.go('/product'),
                    child: const Text(
                      'Learn More →',
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                        color: AppColors.primaryCyan,
                        decoration: TextDecoration.underline,
                      ),
                    ),
                  ),
                ],
              ),
            ),

          // Main Navigation Bar
          const Navbar(),

          // Page Content
          Expanded(
            child: SingleChildScrollView(
              child: Column(
                children: [
                  child,
                  const Footer(),
                ],
              ),
            ),
          ),
        ],
      ),
      // Floating quick-jump to Admin CMS button
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => context.go('/admin'),
        backgroundColor: isDark ? AppColors.darkCard : Colors.white,
        foregroundColor: AppColors.primaryCyan,
        elevation: 6,
        icon: const Icon(Icons.tune, size: 18),
        label: Row(
          children: [
            const Text(
              'Customize Site CMS',
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold),
            ),
            if (cms.newInquiriesCount > 0) ...[
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: const BoxDecoration(
                  color: AppColors.accentRed,
                  borderRadius: BorderRadius.all(Radius.circular(10)),
                ),
                child: Text(
                  '${cms.newInquiriesCount}',
                  style: const TextStyle(fontSize: 10, color: Colors.white, fontWeight: FontWeight.bold),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}


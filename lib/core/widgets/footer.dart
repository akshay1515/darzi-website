import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../features/cms/presentation/cms_provider.dart';
import '../theme/app_colors.dart';
import 'responsive_layout.dart';

class Footer extends StatelessWidget {
  const Footer({super.key});

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final settings = cms.content.settings;
    final contact = cms.content.contact;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      decoration: BoxDecoration(
        color: isDark ? const Color(0xFF0C1618) : const Color(0xFFEDF2F4),
        border: Border(
          top: BorderSide(
            color: isDark ? AppColors.borderDark : AppColors.borderLight,
            width: 1,
          ),
        ),
      ),
      padding: const EdgeInsets.only(top: 60, bottom: 40),
      child: MaxContentWidth(
        child: Column(
          children: [
            // Top Grid
            if (Responsive.isDesktop(context))
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Col 1: Brand & Atelier Story
                  Expanded(
                    flex: 4,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 36,
                              height: 36,
                              decoration: BoxDecoration(
                                gradient: const LinearGradient(
                                  colors: [AppColors.primaryCyan, AppColors.cyanDark],
                                ),
                                borderRadius: BorderRadius.circular(8),
                              ),
                              child: const Center(
                                child: Icon(Icons.content_cut, color: Colors.white, size: 20),
                              ),
                            ),
                            const SizedBox(width: 12),
                            Text(
                              settings.siteName,
                              style: TextStyle(
                                fontSize: 22,
                                fontWeight: FontWeight.w900,
                                letterSpacing: 1.2,
                                color: isDark ? Colors.white : AppColors.textMainLight,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),
                        Text(
                          'Darzi (TailorFlow CMS / Haberdasher) is the 100% offline-first atelier and tailor shop operating system engineered to eliminate administrative chaos while honoring bespoke sartorial craftsmanship.',
                          style: TextStyle(
                            fontSize: 14,
                            height: 1.6,
                            color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
                          ),
                        ),
                        const SizedBox(height: 20),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                          decoration: BoxDecoration(
                            color: isDark ? AppColors.darkPill : AppColors.cyan50,
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(
                              color: AppColors.primaryCyan.withValues(alpha: 0.3),
                            ),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              const Icon(Icons.verified, size: 14, color: AppColors.accentGreen),
                              const SizedBox(width: 6),
                              Text(
                                'Engine Version: ${settings.version}',
                                style: const TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                  color: AppColors.primaryCyan,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 40),

                  // Col 2: Navigation Links
                  Expanded(
                    flex: 2,
                    child: _FooterColumn(
                      title: 'Sections',
                      children: [
                        _FooterLink(title: 'Homepage', route: '/'),
                        _FooterLink(title: 'About Us', route: '/about'),
                        _FooterLink(title: 'About the Product', route: '/product'),
                        _FooterLink(title: 'Contact & Inquiry', route: '/contact'),
                      ],
                    ),
                  ),

                  // Col 3: Legal & Trust
                  Expanded(
                    flex: 2,
                    child: _FooterColumn(
                      title: 'Legal & Trust',
                      children: [
                        _FooterLink(title: 'Terms and Conditions', route: '/terms'),
                        _FooterLink(title: 'Privacy Policy', route: '/privacy'),
                        _FooterLink(title: 'Data Sovereignty', route: '/privacy'),
                        _FooterLink(title: 'Admin Control Center', route: '/admin'),
                      ],
                    ),
                  ),

                  // Col 4: Atelier Support
                  Expanded(
                    flex: 4,
                    child: _FooterColumn(
                      title: 'Atelier Concierge',
                      children: [
                        _FooterContactItem(icon: Icons.email_outlined, text: contact.email),
                        _FooterContactItem(icon: Icons.phone_outlined, text: contact.phone),
                        _FooterContactItem(icon: Icons.location_on_outlined, text: contact.address),
                        _FooterContactItem(icon: Icons.access_time_outlined, text: contact.hours),
                      ],
                    ),
                  ),
                ],
              )
            else
              // Mobile Column Stack
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    settings.siteName,
                    style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'Bespoke Tailoring OS • 100% Offline Autonomy',
                    style: TextStyle(
                      color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
                    ),
                  ),
                  const SizedBox(height: 24),
                  Wrap(
                    spacing: 16,
                    runSpacing: 10,
                    children: [
                      _FooterLink(title: 'Home', route: '/'),
                      _FooterLink(title: 'About Us', route: '/about'),
                      _FooterLink(title: 'Product', route: '/product'),
                      _FooterLink(title: 'Contact', route: '/contact'),
                      _FooterLink(title: 'Terms', route: '/terms'),
                      _FooterLink(title: 'Privacy', route: '/privacy'),
                      _FooterLink(title: 'Admin CMS', route: '/admin'),
                    ],
                  ),
                  const SizedBox(height: 20),
                  Text(
                    contact.address,
                    style: TextStyle(
                      fontSize: 12,
                      color: isDark ? AppColors.textMutedDark : AppColors.textSecondaryLight,
                    ),
                  ),
                ],
              ),

            const SizedBox(height: 50),
            Divider(color: isDark ? AppColors.borderDark : AppColors.borderLight),
            const SizedBox(height: 24),

            // Bottom Bar
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: Text(
                    settings.copyrightNotice,
                    style: TextStyle(
                      fontSize: 12,
                      color: isDark ? AppColors.textMutedDark : AppColors.textSecondaryLight,
                    ),
                  ),
                ),
                InkWell(
                  onTap: () => context.go('/admin'),
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          Icons.lock_outline,
                          size: 13,
                          color: isDark ? AppColors.textMutedDark : AppColors.textSecondaryLight,
                        ),
                        const SizedBox(width: 4),
                        Text(
                          'Atelier Admin Portal',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                            color: isDark ? AppColors.textMutedDark : AppColors.textSecondaryLight,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _FooterColumn extends StatelessWidget {
  final String title;
  final List<Widget> children;

  const _FooterColumn({required this.title, required this.children});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title.toUpperCase(),
          style: const TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w800,
            letterSpacing: 1.1,
            color: AppColors.primaryCyan,
          ),
        ),
        const SizedBox(height: 16),
        ...children,
      ],
    );
  }
}

class _FooterLink extends StatelessWidget {
  final String title;
  final String route;

  const _FooterLink({required this.title, required this.route});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: InkWell(
        onTap: () => context.go(route),
        child: Text(
          title,
          style: TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w500,
            color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
          ),
        ),
      ),
    );
  }
}

class _FooterContactItem extends StatelessWidget {
  final IconData icon;
  final String text;

  const _FooterContactItem({required this.icon, required this.text});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, size: 16, color: AppColors.primaryCyan),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              text,
              style: TextStyle(
                fontSize: 13,
                height: 1.4,
                color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
              ),
            ),
          ),
        ],
      ),
    );
  }
}


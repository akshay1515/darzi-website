import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/stitch_animation_widget.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminDashboardPage extends StatelessWidget {
  const AdminDashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final inquiries = cms.inquiries;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Welcome Header
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Atelier Control Dashboard',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Manage dynamic website content, monitor inquiries, and configure tailor modules.',
                  style: TextStyle(
                    fontSize: 14,
                    color: isDark
                        ? AppColors.textSecondaryDark
                        : AppColors.textSecondaryLight,
                  ),
                ),
              ],
            ),
            ElevatedButton.icon(
              onPressed: () => context.go('/'),
              icon: const Icon(Icons.open_in_new, size: 16),
              label: const Text('Live Website Preview'),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // KPI Stat Cards
        Wrap(
          spacing: 20,
          runSpacing: 20,
          children: [
            _KpiCard(
              title: 'TOTAL INQUIRIES',
              value: '${inquiries.length}',
              subtitle: 'Lead requests in CRM inbox',
              icon: Icons.mark_email_read_outlined,
              color: AppColors.primaryCyan,
            ),
            _KpiCard(
              title: 'NEW LEADS',
              value: '${cms.newInquiriesCount}',
              subtitle: 'Pending atelier outreach',
              icon: Icons.notification_important_outlined,
              color: cms.newInquiriesCount > 0
                  ? AppColors.accentRed
                  : AppColors.accentGreen,
            ),
            _KpiCard(
              title: 'ACTIVE MODULES',
              value: '${cms.content.product.modules.length}',
              subtitle: 'TailorFlow CMS capabilities',
              icon: Icons.view_module_outlined,
              color: const Color(0xFFF59E0B),
            ),
            _KpiCard(
              title: 'SYSTEM STATUS',
              value: '100% OK',
              subtitle: 'Offline SQLite & Web Sync',
              icon: Icons.check_circle_outline,
              color: AppColors.accentGreen,
            ),
          ],
        ),
        const SizedBox(height: 40),

        // Two Columns: Recent Inquiries & Live Motor Stage
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Left: Recent Inquiries Table
            Expanded(
              flex: 6,
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: isDark ? AppColors.darkCard : Colors.white,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(
                    color: isDark
                        ? AppColors.borderDark
                        : AppColors.borderLight,
                  ),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: const [
                            Icon(
                              Icons.inbox,
                              color: AppColors.primaryCyan,
                              size: 20,
                            ),
                            SizedBox(width: 8),
                            Text(
                              'Recent Atelier Inquiries',
                              style: TextStyle(
                                fontSize: 18,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ],
                        ),
                        TextButton(
                          onPressed: () => context.go('/admin/inquiries'),
                          child: const Text('View All Inquiries →'),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    if (inquiries.isEmpty)
                      const Padding(
                        padding: EdgeInsets.all(32),
                        child: Center(
                          child: Text('No inquiries received yet.'),
                        ),
                      )
                    else
                      Column(
                        children: inquiries.take(4).map((inq) {
                          return Container(
                            margin: const EdgeInsets.only(bottom: 12),
                            padding: const EdgeInsets.all(14),
                            decoration: BoxDecoration(
                              color: isDark
                                  ? AppColors.darkSurface
                                  : const Color(0xFFF8FAFC),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: Row(
                              children: [
                                Container(
                                  width: 38,
                                  height: 38,
                                  decoration: BoxDecoration(
                                    color: AppColors.primaryCyan.withValues(
                                      alpha: 0.15,
                                    ),
                                    shape: BoxShape.circle,
                                  ),
                                  child: const Center(
                                    child: Icon(
                                      Icons.person,
                                      color: AppColors.primaryCyan,
                                      size: 20,
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 14),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Row(
                                        children: [
                                          Text(
                                            inq.name,
                                            style: const TextStyle(
                                              fontWeight: FontWeight.bold,
                                              fontSize: 14,
                                            ),
                                          ),
                                          const SizedBox(width: 8),
                                          Text(
                                            '• ${inq.atelierName}',
                                            style: TextStyle(
                                              fontSize: 12,
                                              color: isDark
                                                  ? AppColors.textSecondaryDark
                                                  : AppColors
                                                        .textSecondaryLight,
                                            ),
                                          ),
                                        ],
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        inq.garments,
                                        style: const TextStyle(
                                          fontSize: 12,
                                          color: AppColors.primaryCyan,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                Container(
                                  padding: const EdgeInsets.symmetric(
                                    horizontal: 8,
                                    vertical: 4,
                                  ),
                                  decoration: BoxDecoration(
                                    color: _statusColor(inq.status)
                                        .withValues(alpha: 0.15),
                                    borderRadius: BorderRadius.circular(6),
                                  ),
                                  child: Text(
                                    inq.status.toUpperCase(),
                                    style: TextStyle(
                                      fontSize: 10,
                                      fontWeight: FontWeight.bold,
                                      color: _statusColor(inq.status),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          );
                        }).toList(),
                      ),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 24),

            // Right: Vector Stitch Engine Diagnostic Stage
            Expanded(
              flex: 4,
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: isDark ? AppColors.darkCard : Colors.white,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(
                    color: isDark
                        ? AppColors.borderDark
                        : AppColors.borderLight,
                  ),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: const [
                        Icon(
                          Icons.precision_manufacturing,
                          color: AppColors.primaryCyan,
                          size: 20,
                        ),
                        SizedBox(width: 8),
                        Text(
                          'Sewing Stitch Canvas Diagnostic',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'Live test bench of the custom vector sewing stitch animator from Darzi repository.',
                      style: TextStyle(
                        fontSize: 12,
                        color: isDark
                            ? AppColors.textSecondaryDark
                            : AppColors.textSecondaryLight,
                      ),
                    ),
                    const SizedBox(height: 16),
                    const Center(
                      child: StitchAnimationWidget(
                        size: 260,
                        caption:
                            'Interactive Reciprocating Needle & Seam Canvas',
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 40),

        // Quick Edit Shortcuts
        Container(
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            color: isDark ? AppColors.darkCard : Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(
              color: isDark ? AppColors.borderDark : AppColors.borderLight,
            ),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Instant CMS Customization Shortcuts',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 16),
              Wrap(
                spacing: 16,
                runSpacing: 12,
                children: [
                  _QuickEditButton(
                    label: 'Hero & Headlines',
                    icon: Icons.home_filled,
                    onTap: () => context.go('/admin/hero'),
                  ),
                  _QuickEditButton(
                    label: 'About & Milestones',
                    icon: Icons.info_outline,
                    onTap: () => context.go('/admin/about'),
                  ),
                  _QuickEditButton(
                    label: 'Product & Modules',
                    icon: Icons.inventory_2_outlined,
                    onTap: () => context.go('/admin/product'),
                  ),
                  _QuickEditButton(
                    label: 'Contact & FAQs',
                    icon: Icons.contact_mail_outlined,
                    onTap: () => context.go('/admin/contact'),
                  ),
                  _QuickEditButton(
                    label: 'Terms & Privacy',
                    icon: Icons.description_outlined,
                    onTap: () => context.go('/admin/legal'),
                  ),
                  _QuickEditButton(
                    label: 'Settings & JSON Backup',
                    icon: Icons.settings_outlined,
                    onTap: () => context.go('/admin/settings'),
                  ),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }

  Color _statusColor(String status) {
    switch (status) {
      case 'new':
        return AppColors.accentRed;
      case 'contacted':
        return AppColors.primaryCyan;
      case 'in_progress':
        return const Color(0xFFF59E0B);
      case 'closed':
        return AppColors.accentGreen;
      default:
        return AppColors.primaryCyan;
    }
  }
}

class _KpiCard extends StatelessWidget {
  final String title;
  final String value;
  final String subtitle;
  final IconData icon;
  final Color color;

  const _KpiCard({
    required this.title,
    required this.value,
    required this.subtitle,
    required this.icon,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      width: 250,
      padding: const EdgeInsets.all(22),
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(
          color: isDark ? AppColors.borderDark : AppColors.borderLight,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w800,
                  letterSpacing: 1.1,
                  color: AppColors.textMutedDark,
                ),
              ),
              Icon(icon, color: color, size: 20),
            ],
          ),
          const SizedBox(height: 12),
          Text(
            value,
            style: TextStyle(
              fontSize: 28,
              fontWeight: FontWeight.w900,
              color: color,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            subtitle,
            style: TextStyle(
              fontSize: 12,
              color: isDark
                  ? AppColors.textSecondaryDark
                  : AppColors.textSecondaryLight,
            ),
          ),
        ],
      ),
    );
  }
}

class _QuickEditButton extends StatelessWidget {
  final String label;
  final IconData icon;
  final VoidCallback onTap;

  const _QuickEditButton({
    required this.label,
    required this.icon,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return ActionChip(
      avatar: Icon(icon, size: 16, color: AppColors.primaryCyan),
      label: Text(
        label,
        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
      ),
      onPressed: onTap,
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
    );
  }
}

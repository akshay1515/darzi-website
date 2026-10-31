import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/responsive_layout.dart';
import '../../../../core/widgets/section_header.dart';
import '../../../cms/presentation/cms_provider.dart';

class ProductPage extends StatefulWidget {
  const ProductPage({super.key});

  @override
  State<ProductPage> createState() => _ProductPageState();
}

class _ProductPageState extends State<ProductPage> {
  int _selectedModuleIndex = 0;
  bool _isYearlyBilling = true;

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final product = cms.content.product;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Padding(
      padding: EdgeInsets.symmetric(
        vertical: Responsive.isDesktop(context) ? 70 : 40,
      ),
      child: MaxContentWidth(
        child: Column(
          children: [
            // Header
            SectionHeader(
              badge: product.badge,
              title: product.title,
              subtitle: product.subtitle,
            ),
            const SizedBox(height: 50),

            // Overview Summary
            Container(
              padding: const EdgeInsets.all(32),
              decoration: BoxDecoration(
                color: isDark ? AppColors.darkCard : Colors.white,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(
                  color: isDark ? AppColors.borderDark : AppColors.borderLight,
                ),
              ),
              child: Row(
                children: [
                  const Icon(Icons.hub_outlined, color: AppColors.primaryCyan, size: 36),
                  const SizedBox(width: 24),
                  Expanded(
                    child: Text(
                      product.overview,
                      style: TextStyle(
                        fontSize: 16,
                        height: 1.6,
                        color: isDark ? AppColors.textMainDark : AppColors.textMainLight,
                      ),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 70),

            // -----------------------------------------------------------------
            // Architecture Highlights
            // -----------------------------------------------------------------
            const SectionHeader(
              badge: 'ENGINEERING EXCELLENCE',
              title: 'Architectural Building Blocks',
              subtitle: 'Designed for high throughput, local SQLite storage, and hardware peripherals.',
            ),
            const SizedBox(height: 40),
            Wrap(
              spacing: 24,
              runSpacing: 24,
              children: product.architectureHighlights.map((arch) {
                return Container(
                  width: Responsive.isDesktop(context) ? 560 : double.infinity,
                  padding: const EdgeInsets.all(28),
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
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Expanded(
                            child: Text(
                              arch.title,
                              style: const TextStyle(
                                fontSize: 18,
                                fontWeight: FontWeight.w800,
                              ),
                            ),
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: isDark ? AppColors.darkPill : AppColors.cyan50,
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Text(
                              arch.subtitle,
                              style: const TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.bold,
                                color: AppColors.primaryCyan,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      Text(
                        arch.description,
                        style: TextStyle(
                          fontSize: 14,
                          height: 1.6,
                          color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
                        ),
                      ),
                    ],
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 80),

            // -----------------------------------------------------------------
            // Interactive Modules Explorer
            // -----------------------------------------------------------------
            const SectionHeader(
              badge: 'CORE CAPABILITIES',
              title: 'Explore TailorFlow CMS Modules',
              subtitle: 'Click any module below to inspect its bespoke tailoring workflows.',
            ),
            const SizedBox(height: 40),

            // Module Tab Buttons
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: List.generate(product.modules.length, (index) {
                  final module = product.modules[index];
                  final isSelected = _selectedModuleIndex == index;

                  return Padding(
                    padding: const EdgeInsets.only(right: 12),
                    child: ChoiceChip(
                      label: Text(module.title),
                      selected: isSelected,
                      onSelected: (selected) {
                        if (selected) setState(() => _selectedModuleIndex = index);
                      },
                      selectedColor: AppColors.primaryCyan,
                      backgroundColor: isDark ? AppColors.darkCard : Colors.white,
                      labelStyle: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.bold,
                        color: isSelected
                            ? AppColors.darkBackground
                            : (isDark ? AppColors.textMainDark : AppColors.textMainLight),
                      ),
                      side: BorderSide(
                        color: isSelected
                            ? AppColors.primaryCyan
                            : (isDark ? AppColors.borderDark : AppColors.borderLight),
                      ),
                    ),
                  );
                }),
              ),
            ),
            const SizedBox(height: 32),

            // Active Module Card Display
            if (product.modules.isNotEmpty && _selectedModuleIndex < product.modules.length)
              _ActiveModuleCard(module: product.modules[_selectedModuleIndex]),
            const SizedBox(height: 80),

            // -----------------------------------------------------------------
            // Technical Specifications Table
            // -----------------------------------------------------------------
            const SectionHeader(
              badge: 'SPECS SHEET',
              title: 'System & Peripheral Specifications',
            ),
            const SizedBox(height: 40),
            Container(
              decoration: BoxDecoration(
                color: isDark ? AppColors.darkCard : Colors.white,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(
                  color: isDark ? AppColors.borderDark : AppColors.borderLight,
                ),
              ),
              child: Column(
                children: product.technicalSpecs.asMap().entries.map((entry) {
                  final index = entry.key;
                  final spec = entry.value;
                  final isLast = index == product.technicalSpecs.length - 1;

                  return Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      border: isLast
                          ? null
                          : Border(
                              bottom: BorderSide(
                                color: isDark ? AppColors.borderDark : AppColors.borderLight,
                              ),
                            ),
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        SizedBox(
                          width: Responsive.isDesktop(context) ? 200 : 120,
                          child: Text(
                            spec.category,
                            style: const TextStyle(
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                              color: AppColors.primaryCyan,
                            ),
                          ),
                        ),
                        SizedBox(
                          width: Responsive.isDesktop(context) ? 200 : 130,
                          child: Text(
                            spec.title,
                            style: const TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ),
                        Expanded(
                          child: Text(
                            spec.details,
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
                }).toList(),
              ),
            ),
            const SizedBox(height: 80),

            // -----------------------------------------------------------------
            // Pricing Tiers
            // -----------------------------------------------------------------
            const SectionHeader(
              badge: 'SUBSCRIPTION TIERS',
              title: 'Simple, Transparent Atelier Licensing',
              subtitle: 'Select the right workstation package for your atelier.',
            ),
            const SizedBox(height: 24),

            // Monthly / Annual Toggle
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Text('Monthly', style: TextStyle(fontWeight: FontWeight.w600)),
                const SizedBox(width: 12),
                Switch(
                  value: _isYearlyBilling,
                  onChanged: (val) => setState(() => _isYearlyBilling = val),
                  activeThumbColor: AppColors.primaryCyan,
                ),
                const SizedBox(width: 12),
                Row(
                  children: [
                    const Text('Yearly Billing', style: TextStyle(fontWeight: FontWeight.bold)),
                    const SizedBox(width: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        color: AppColors.accentGreen.withValues(alpha: 0.15),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: const Text(
                        'Save 20%',
                        style: TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.bold,
                          color: AppColors.accentGreen,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 40),

            // Pricing Cards
            Wrap(
              spacing: 24,
              runSpacing: 24,
              alignment: WrapAlignment.center,
              children: product.pricingTiers.map((tier) {
                return _PricingCard(
                  tier: tier,
                  isYearly: _isYearlyBilling,
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }
}

class _ActiveModuleCard extends StatelessWidget {
  final dynamic module;

  const _ActiveModuleCard({required this.module});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      padding: EdgeInsets.all(Responsive.isDesktop(context) ? 40 : 24),
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(
          color: AppColors.primaryCyan.withValues(alpha: 0.5),
          width: 1.5,
        ),
        boxShadow: [
          BoxShadow(
            color: AppColors.primaryCyan.withValues(alpha: isDark ? 0.08 : 0.04),
            blurRadius: 24,
            offset: const Offset(0, 10),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Text(
                  module.title,
                  style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w900),
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: isDark ? AppColors.darkPill : AppColors.cyan50,
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Text(
                  module.tag,
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 1.1,
                    color: AppColors.primaryCyan,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Text(
            module.summary,
            style: TextStyle(
              fontSize: 16,
              height: 1.5,
              color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
            ),
          ),
          const SizedBox(height: 28),
          const Divider(),
          const SizedBox(height: 20),
          const Text(
            'KEY SARTORIAL WORKFLOW CAPABILITIES:',
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w800,
              letterSpacing: 1.1,
              color: AppColors.primaryCyan,
            ),
          ),
          const SizedBox(height: 16),
          Column(
            children: (module.keyFeatures as List).map<Widget>((feature) {
              return Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.check_circle_outline, color: AppColors.accentGreen, size: 20),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        feature,
                        style: TextStyle(
                          fontSize: 14,
                          height: 1.5,
                          color: isDark ? AppColors.textMainDark : AppColors.textMainLight,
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
    );
  }
}

class _PricingCard extends StatelessWidget {
  final dynamic tier;
  final bool isYearly;

  const _PricingCard({required this.tier, required this.isYearly});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      width: Responsive.isDesktop(context) ? 360 : double.infinity,
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(
          color: tier.isPopular
              ? AppColors.primaryCyan
              : (isDark ? AppColors.borderDark : AppColors.borderLight),
          width: tier.isPopular ? 2 : 1,
        ),
        boxShadow: tier.isPopular
            ? [
                BoxShadow(
                  color: AppColors.primaryCyan.withValues(alpha: 0.15),
                  blurRadius: 24,
                  offset: const Offset(0, 10),
                ),
              ]
            : null,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (tier.isPopular) ...[
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppColors.primaryCyan,
                borderRadius: BorderRadius.circular(12),
              ),
              child: const Text(
                'MOST POPULAR CHOICE',
                style: TextStyle(
                  fontSize: 10,
                  fontWeight: FontWeight.w900,
                  letterSpacing: 1.1,
                  color: AppColors.darkBackground,
                ),
              ),
            ),
            const SizedBox(height: 16),
          ],
          Text(
            tier.name,
            style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900),
          ),
          const SizedBox(height: 4),
          Text(
            tier.tag,
            style: const TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.bold,
              letterSpacing: 0.8,
              color: AppColors.primaryCyan,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            isYearly ? tier.priceYearly : tier.priceMonthly,
            style: const TextStyle(
              fontSize: 32,
              fontWeight: FontWeight.w900,
              letterSpacing: -1,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            tier.description,
            style: TextStyle(
              fontSize: 13,
              height: 1.4,
              color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
            ),
          ),
          const SizedBox(height: 24),
          Divider(color: isDark ? AppColors.borderDark : AppColors.borderLight),
          const SizedBox(height: 20),
          ...List.generate(tier.features.length, (index) {
            final f = tier.features[index];
            return Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.check, size: 16, color: AppColors.accentGreen),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      f,
                      style: TextStyle(
                        fontSize: 13,
                        color: isDark ? AppColors.textMainDark : AppColors.textMainLight,
                      ),
                    ),
                  ),
                ],
              ),
            );
          }),
          const SizedBox(height: 28),
          ElevatedButton(
            onPressed: () => context.go('/contact'),
            style: ElevatedButton.styleFrom(
              minimumSize: const Size.fromHeight(48),
              backgroundColor: tier.isPopular ? AppColors.primaryCyan : null,
            ),
            child: const Text('Start Atelier Walkthrough'),
          ),
        ],
      ),
    );
  }
}


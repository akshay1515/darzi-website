import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../cms/models/site_content_model.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminProductPage extends StatefulWidget {
  const AdminProductPage({super.key});

  @override
  State<AdminProductPage> createState() => _AdminProductPageState();
}

class _AdminProductPageState extends State<AdminProductPage> {
  late TextEditingController _badgeCtrl;
  late TextEditingController _titleCtrl;
  late TextEditingController _subtitleCtrl;
  late TextEditingController _overviewCtrl;

  late List<TextEditingController> _modTitleCtrls;
  late List<TextEditingController> _modTagCtrls;
  late List<TextEditingController> _modSummaryCtrls;

  late List<TextEditingController> _priceNameCtrls;
  late List<TextEditingController> _priceMonthlyCtrls;
  late List<TextEditingController> _priceYearlyCtrls;
  late List<TextEditingController> _priceDescCtrls;

  @override
  void initState() {
    super.initState();
    final product = CmsProvider.of(context, listen: false).content.product;
    _badgeCtrl = TextEditingController(text: product.badge);
    _titleCtrl = TextEditingController(text: product.title);
    _subtitleCtrl = TextEditingController(text: product.subtitle);
    _overviewCtrl = TextEditingController(text: product.overview);

    _modTitleCtrls = product.modules.map((m) => TextEditingController(text: m.title)).toList();
    _modTagCtrls = product.modules.map((m) => TextEditingController(text: m.tag)).toList();
    _modSummaryCtrls = product.modules.map((m) => TextEditingController(text: m.summary)).toList();

    _priceNameCtrls = product.pricingTiers.map((p) => TextEditingController(text: p.name)).toList();
    _priceMonthlyCtrls = product.pricingTiers.map((p) => TextEditingController(text: p.priceMonthly)).toList();
    _priceYearlyCtrls = product.pricingTiers.map((p) => TextEditingController(text: p.priceYearly)).toList();
    _priceDescCtrls = product.pricingTiers.map((p) => TextEditingController(text: p.description)).toList();
  }

  @override
  void dispose() {
    _badgeCtrl.dispose();
    _titleCtrl.dispose();
    _subtitleCtrl.dispose();
    _overviewCtrl.dispose();
    for (var c in _modTitleCtrls) {
      c.dispose();
    }
    for (var c in _modTagCtrls) {
      c.dispose();
    }
    for (var c in _modSummaryCtrls) {
      c.dispose();
    }
    for (var c in _priceNameCtrls) {
      c.dispose();
    }
    for (var c in _priceMonthlyCtrls) {
      c.dispose();
    }
    for (var c in _priceYearlyCtrls) {
      c.dispose();
    }
    for (var c in _priceDescCtrls) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _saveChanges() async {
    final cms = CmsProvider.of(context, listen: false);
    final currentProduct = cms.content.product;

    final updatedModules = <ProductModuleItem>[];
    for (int i = 0; i < _modTitleCtrls.length; i++) {
      updatedModules.add(
        currentProduct.modules[i].copyWith(
          title: _modTitleCtrls[i].text.trim(),
          tag: _modTagCtrls[i].text.trim(),
          summary: _modSummaryCtrls[i].text.trim(),
        ),
      );
    }

    final updatedTiers = <PricingTierItem>[];
    for (int i = 0; i < _priceNameCtrls.length; i++) {
      updatedTiers.add(
        currentProduct.pricingTiers[i].copyWith(
          name: _priceNameCtrls[i].text.trim(),
          priceMonthly: _priceMonthlyCtrls[i].text.trim(),
          priceYearly: _priceYearlyCtrls[i].text.trim(),
          description: _priceDescCtrls[i].text.trim(),
        ),
      );
    }

    final updatedProduct = currentProduct.copyWith(
      badge: _badgeCtrl.text.trim(),
      title: _titleCtrl.text.trim(),
      subtitle: _subtitleCtrl.text.trim(),
      overview: _overviewCtrl.text.trim(),
      modules: updatedModules,
      pricingTiers: updatedTiers,
    );

    await cms.updateProduct(updatedProduct);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          backgroundColor: AppColors.accentGreen,
          content: Text('✅ Product & Modules saved! Live website updated.'),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Title & Save
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Product, Modules & Pricing CMS',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Manage TailorFlow CMS module descriptions, technical specs, and subscription tiers.',
                  style: TextStyle(
                    fontSize: 14,
                    color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
                  ),
                ),
              ],
            ),
            ElevatedButton.icon(
              onPressed: _saveChanges,
              icon: const Icon(Icons.check, size: 18),
              label: const Text('Save Product Changes'),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // Section 1: Overview
        _SectionContainer(
          title: 'Product Overview & Slogan',
          children: [
            TextField(
              controller: _badgeCtrl,
              decoration: const InputDecoration(labelText: 'Header Badge (e.g. ARCHITECTURE & CAPABILITIES)'),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _titleCtrl,
              decoration: const InputDecoration(labelText: 'Product Page Heading'),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _subtitleCtrl,
              decoration: const InputDecoration(labelText: 'Subtitle Description'),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _overviewCtrl,
              maxLines: 3,
              decoration: const InputDecoration(
                labelText: 'Executive Architectural Overview',
                alignLabelWithHint: true,
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 2: Core Modules
        _SectionContainer(
          title: 'TailorFlow Core Workflow Modules',
          children: [
            Column(
              children: List.generate(_modTitleCtrls.length, (i) {
                return Container(
                  margin: const EdgeInsets.only(bottom: 16),
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: isDark ? AppColors.darkSurface : const Color(0xFFF8FAFC),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: TextField(
                              controller: _modTitleCtrls[i],
                              decoration: InputDecoration(labelText: 'Module ${i + 1} Title'),
                            ),
                          ),
                          const SizedBox(width: 16),
                          SizedBox(
                            width: 180,
                            child: TextField(
                              controller: _modTagCtrls[i],
                              decoration: const InputDecoration(labelText: 'Workflow Tag'),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      TextField(
                        controller: _modSummaryCtrls[i],
                        maxLines: 2,
                        decoration: const InputDecoration(labelText: 'Module Summary'),
                      ),
                    ],
                  ),
                );
              }),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 3: Pricing Tiers
        _SectionContainer(
          title: 'Atelier Licensing & Pricing Tiers',
          children: [
            Column(
              children: List.generate(_priceNameCtrls.length, (i) {
                return Container(
                  margin: const EdgeInsets.only(bottom: 16),
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: isDark ? AppColors.darkSurface : const Color(0xFFF8FAFC),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: TextField(
                              controller: _priceNameCtrls[i],
                              decoration: InputDecoration(labelText: 'Tier ${i + 1} Name'),
                            ),
                          ),
                          const SizedBox(width: 16),
                          Expanded(
                            child: TextField(
                              controller: _priceMonthlyCtrls[i],
                              decoration: const InputDecoration(labelText: 'Monthly Price'),
                            ),
                          ),
                          const SizedBox(width: 16),
                          Expanded(
                            child: TextField(
                              controller: _priceYearlyCtrls[i],
                              decoration: const InputDecoration(labelText: 'Yearly Price'),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      TextField(
                        controller: _priceDescCtrls[i],
                        decoration: const InputDecoration(labelText: 'Tier Target Audience / Description'),
                      ),
                    ],
                  ),
                );
              }),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // Save
        Align(
          alignment: Alignment.centerRight,
          child: ElevatedButton.icon(
            onPressed: _saveChanges,
            icon: const Icon(Icons.check),
            label: const Text('Save & Publish to Live Site'),
            style: ElevatedButton.styleFrom(
              padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 16),
            ),
          ),
        ),
      ],
    );
  }
}

class _SectionContainer extends StatelessWidget {
  final String title;
  final List<Widget> children;

  const _SectionContainer({required this.title, required this.children});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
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
          Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 20),
          ...children,
        ],
      ),
    );
  }
}


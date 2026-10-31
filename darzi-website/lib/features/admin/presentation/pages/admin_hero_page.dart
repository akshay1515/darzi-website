import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../cms/models/site_content_model.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminHeroPage extends StatefulWidget {
  const AdminHeroPage({super.key});

  @override
  State<AdminHeroPage> createState() => _AdminHeroPageState();
}

class _AdminHeroPageState extends State<AdminHeroPage> {
  late TextEditingController _announcementCtrl;
  late bool _showAnnouncement;
  late TextEditingController _badgeCtrl;
  late TextEditingController _titlePrefixCtrl;
  late TextEditingController _titleHighlightCtrl;
  late TextEditingController _titleSuffixCtrl;
  late TextEditingController _subtitleCtrl;
  late TextEditingController _primaryCtaTextCtrl;
  late TextEditingController _primaryCtaLinkCtrl;
  late TextEditingController _secondaryCtaTextCtrl;
  late TextEditingController _secondaryCtaLinkCtrl;

  late List<TextEditingController> _statValueCtrls;
  late List<TextEditingController> _statLabelCtrls;
  late List<TextEditingController> _statDescCtrls;

  @override
  void initState() {
    super.initState();
    final hero = CmsProvider.of(context, listen: false).content.hero;
    _announcementCtrl = TextEditingController(text: hero.announcement);
    _showAnnouncement = hero.showAnnouncement;
    _badgeCtrl = TextEditingController(text: hero.badge);
    _titlePrefixCtrl = TextEditingController(text: hero.titlePrefix);
    _titleHighlightCtrl = TextEditingController(text: hero.titleHighlight);
    _titleSuffixCtrl = TextEditingController(text: hero.titleSuffix);
    _subtitleCtrl = TextEditingController(text: hero.subtitle);
    _primaryCtaTextCtrl = TextEditingController(text: hero.primaryCtaText);
    _primaryCtaLinkCtrl = TextEditingController(text: hero.primaryCtaLink);
    _secondaryCtaTextCtrl = TextEditingController(text: hero.secondaryCtaText);
    _secondaryCtaLinkCtrl = TextEditingController(text: hero.secondaryCtaLink);

    _statValueCtrls = hero.stats.map((s) => TextEditingController(text: s.value)).toList();
    _statLabelCtrls = hero.stats.map((s) => TextEditingController(text: s.label)).toList();
    _statDescCtrls = hero.stats.map((s) => TextEditingController(text: s.description)).toList();
  }

  @override
  void dispose() {
    _announcementCtrl.dispose();
    _badgeCtrl.dispose();
    _titlePrefixCtrl.dispose();
    _titleHighlightCtrl.dispose();
    _titleSuffixCtrl.dispose();
    _subtitleCtrl.dispose();
    _primaryCtaTextCtrl.dispose();
    _primaryCtaLinkCtrl.dispose();
    _secondaryCtaTextCtrl.dispose();
    _secondaryCtaLinkCtrl.dispose();
    for (var c in _statValueCtrls) {
      c.dispose();
    }
    for (var c in _statLabelCtrls) {
      c.dispose();
    }
    for (var c in _statDescCtrls) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _saveChanges() async {
    final cms = CmsProvider.of(context, listen: false);
    final currentHero = cms.content.hero;

    final updatedStats = <StatItem>[];
    for (int i = 0; i < _statValueCtrls.length; i++) {
      updatedStats.add(
        StatItem(
          value: _statValueCtrls[i].text.trim(),
          label: _statLabelCtrls[i].text.trim(),
          description: _statDescCtrls[i].text.trim(),
        ),
      );
    }

    final updatedHero = currentHero.copyWith(
      announcement: _announcementCtrl.text.trim(),
      showAnnouncement: _showAnnouncement,
      badge: _badgeCtrl.text.trim(),
      titlePrefix: _titlePrefixCtrl.text.trim(),
      titleHighlight: _titleHighlightCtrl.text.trim(),
      titleSuffix: _titleSuffixCtrl.text.trim(),
      subtitle: _subtitleCtrl.text.trim(),
      primaryCtaText: _primaryCtaTextCtrl.text.trim(),
      primaryCtaLink: _primaryCtaLinkCtrl.text.trim(),
      secondaryCtaText: _secondaryCtaTextCtrl.text.trim(),
      secondaryCtaLink: _secondaryCtaLinkCtrl.text.trim(),
      stats: updatedStats,
    );

    await cms.updateHero(updatedHero);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          backgroundColor: AppColors.accentGreen,
          content: Text('✅ Hero & Homepage Content saved! Changes live on website.'),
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
                  'Homepage & Hero CMS Editor',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Dynamically edit headlines, top announcement bar, CTAs, and counter statistics.',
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
              label: const Text('Save Hero Changes'),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // Section 1: Top Announcement Bar
        _EditorCard(
          title: 'Top Announcement Banner',
          icon: Icons.campaign_outlined,
          children: [
            SwitchListTile(
              title: const Text('Enable Top Announcement Banner', style: TextStyle(fontWeight: FontWeight.bold)),
              subtitle: const Text('Shows promotional release announcements across all pages'),
              value: _showAnnouncement,
              activeThumbColor: AppColors.primaryCyan,
              onChanged: (val) => setState(() => _showAnnouncement = val),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _announcementCtrl,
              decoration: const InputDecoration(
                labelText: 'Announcement Text',
                hintText: 'e.g. Darzi Desktop v2.4 Released with ESC/POS Printing...',
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 2: Hero Headlines & Subtitle
        _EditorCard(
          title: 'Hero Headlines & Value Slogan',
          icon: Icons.title,
          children: [
            TextField(
              controller: _badgeCtrl,
              decoration: const InputDecoration(
                labelText: 'Hero Badge / Tagline',
                hintText: 'e.g. BESPOKE SARTORIAL OPERATING SYSTEM',
              ),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _titlePrefixCtrl,
                    decoration: const InputDecoration(labelText: 'Title Prefix (e.g. Craftsmanship Meets)'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _titleHighlightCtrl,
                    decoration: const InputDecoration(labelText: 'Title Highlighted in Cyan (e.g. Zero-Latency)'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _titleSuffixCtrl,
                    decoration: const InputDecoration(labelText: 'Title Suffix (e.g. Desktop Computing)'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _subtitleCtrl,
              maxLines: 3,
              decoration: const InputDecoration(
                labelText: 'Hero Subtitle Description',
                alignLabelWithHint: true,
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 3: Call-To-Action Buttons
        _EditorCard(
          title: 'Action Buttons & Navigation Links',
          icon: Icons.smart_button_outlined,
          children: [
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _primaryCtaTextCtrl,
                    decoration: const InputDecoration(labelText: 'Primary CTA Label'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _primaryCtaLinkCtrl,
                    decoration: const InputDecoration(labelText: 'Primary CTA Destination Route (e.g. /product)'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _secondaryCtaTextCtrl,
                    decoration: const InputDecoration(labelText: 'Secondary CTA Label'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _secondaryCtaLinkCtrl,
                    decoration: const InputDecoration(labelText: 'Secondary CTA Destination Route (e.g. /contact)'),
                  ),
                ),
              ],
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 4: Live Statistics
        _EditorCard(
          title: 'Live Statistics Counter Bar',
          icon: Icons.analytics_outlined,
          children: [
            Column(
              children: List.generate(_statValueCtrls.length, (i) {
                return Container(
                  margin: const EdgeInsets.only(bottom: 16),
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: isDark ? AppColors.darkSurface : const Color(0xFFF8FAFC),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    children: [
                      SizedBox(
                        width: 120,
                        child: TextField(
                          controller: _statValueCtrls[i],
                          decoration: InputDecoration(labelText: 'Stat ${i + 1} Value'),
                        ),
                      ),
                      const SizedBox(width: 16),
                      SizedBox(
                        width: 200,
                        child: TextField(
                          controller: _statLabelCtrls[i],
                          decoration: InputDecoration(labelText: 'Label'),
                        ),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: TextField(
                          controller: _statDescCtrls[i],
                          decoration: InputDecoration(labelText: 'Description'),
                        ),
                      ),
                    ],
                  ),
                );
              }),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // Bottom Save Button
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

class _EditorCard extends StatelessWidget {
  final String title;
  final IconData icon;
  final List<Widget> children;

  const _EditorCard({
    required this.title,
    required this.icon,
    required this.children,
  });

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
          Row(
            children: [
              Icon(icon, color: AppColors.primaryCyan, size: 22),
              const SizedBox(width: 10),
              Text(
                title,
                style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
            ],
          ),
          const SizedBox(height: 20),
          ...children,
        ],
      ),
    );
  }
}


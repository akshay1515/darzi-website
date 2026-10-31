import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../cms/models/site_content_model.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminAboutPage extends StatefulWidget {
  const AdminAboutPage({super.key});

  @override
  State<AdminAboutPage> createState() => _AdminAboutPageState();
}

class _AdminAboutPageState extends State<AdminAboutPage> {
  late TextEditingController _badgeCtrl;
  late TextEditingController _titleCtrl;
  late TextEditingController _subtitleCtrl;
  late TextEditingController _storyP1Ctrl;
  late TextEditingController _storyP2Ctrl;
  late TextEditingController _missionTitleCtrl;
  late TextEditingController _missionTextCtrl;
  late TextEditingController _visionTitleCtrl;
  late TextEditingController _visionTextCtrl;

  late List<TextEditingController> _valTitleCtrls;
  late List<TextEditingController> _valDescCtrls;

  late List<TextEditingController> _mileYearCtrls;
  late List<TextEditingController> _mileTitleCtrls;
  late List<TextEditingController> _mileDescCtrls;

  @override
  void initState() {
    super.initState();
    final about = CmsProvider.of(context, listen: false).content.about;
    _badgeCtrl = TextEditingController(text: about.badge);
    _titleCtrl = TextEditingController(text: about.title);
    _subtitleCtrl = TextEditingController(text: about.subtitle);
    _storyP1Ctrl = TextEditingController(text: about.storyParagraph1);
    _storyP2Ctrl = TextEditingController(text: about.storyParagraph2);
    _missionTitleCtrl = TextEditingController(text: about.missionTitle);
    _missionTextCtrl = TextEditingController(text: about.missionText);
    _visionTitleCtrl = TextEditingController(text: about.visionTitle);
    _visionTextCtrl = TextEditingController(text: about.visionText);

    _valTitleCtrls = about.values.map((v) => TextEditingController(text: v.title)).toList();
    _valDescCtrls = about.values.map((v) => TextEditingController(text: v.description)).toList();

    _mileYearCtrls = about.milestones.map((m) => TextEditingController(text: m.year)).toList();
    _mileTitleCtrls = about.milestones.map((m) => TextEditingController(text: m.title)).toList();
    _mileDescCtrls = about.milestones.map((m) => TextEditingController(text: m.description)).toList();
  }

  @override
  void dispose() {
    _badgeCtrl.dispose();
    _titleCtrl.dispose();
    _subtitleCtrl.dispose();
    _storyP1Ctrl.dispose();
    _storyP2Ctrl.dispose();
    _missionTitleCtrl.dispose();
    _missionTextCtrl.dispose();
    _visionTitleCtrl.dispose();
    _visionTextCtrl.dispose();
    for (var c in _valTitleCtrls) {
      c.dispose();
    }
    for (var c in _valDescCtrls) {
      c.dispose();
    }
    for (var c in _mileYearCtrls) {
      c.dispose();
    }
    for (var c in _mileTitleCtrls) {
      c.dispose();
    }
    for (var c in _mileDescCtrls) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _saveChanges() async {
    final cms = CmsProvider.of(context, listen: false);
    final currentAbout = cms.content.about;

    final updatedValues = <ValueCardItem>[];
    for (int i = 0; i < _valTitleCtrls.length; i++) {
      updatedValues.add(
        ValueCardItem(
          icon: currentAbout.values[i].icon,
          title: _valTitleCtrls[i].text.trim(),
          description: _valDescCtrls[i].text.trim(),
        ),
      );
    }

    final updatedMilestones = <MilestoneItem>[];
    for (int i = 0; i < _mileYearCtrls.length; i++) {
      updatedMilestones.add(
        MilestoneItem(
          year: _mileYearCtrls[i].text.trim(),
          title: _mileTitleCtrls[i].text.trim(),
          description: _mileDescCtrls[i].text.trim(),
        ),
      );
    }

    final updatedAbout = currentAbout.copyWith(
      badge: _badgeCtrl.text.trim(),
      title: _titleCtrl.text.trim(),
      subtitle: _subtitleCtrl.text.trim(),
      storyParagraph1: _storyP1Ctrl.text.trim(),
      storyParagraph2: _storyP2Ctrl.text.trim(),
      missionTitle: _missionTitleCtrl.text.trim(),
      missionText: _missionTextCtrl.text.trim(),
      visionTitle: _visionTitleCtrl.text.trim(),
      visionText: _visionTextCtrl.text.trim(),
      values: updatedValues,
      milestones: updatedMilestones,
    );

    await cms.updateAbout(updatedAbout);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          backgroundColor: AppColors.accentGreen,
          content: Text('✅ About Us Content saved! Live website updated.'),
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
        // Header & Save
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'About Us CMS Editor',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Edit brand heritage story, mission statement, vision, core values, and milestones.',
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
              label: const Text('Save About Changes'),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // Section 1: Header & Slogan
        _CardWrapper(
          title: 'Section Headers',
          children: [
            TextField(
              controller: _badgeCtrl,
              decoration: const InputDecoration(labelText: 'Header Badge (e.g. OUR HERITAGE & PHILOSOPHY)'),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _titleCtrl,
              decoration: const InputDecoration(labelText: 'Main Heading Title'),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _subtitleCtrl,
              decoration: const InputDecoration(labelText: 'Subtitle Description'),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 2: Heritage Story
        _CardWrapper(
          title: 'Atelier Heritage & Origin Story',
          children: [
            TextField(
              controller: _storyP1Ctrl,
              maxLines: 4,
              decoration: const InputDecoration(
                labelText: 'Story Paragraph 1 (Basement fitting rooms context)',
                alignLabelWithHint: true,
              ),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _storyP2Ctrl,
              maxLines: 4,
              decoration: const InputDecoration(
                labelText: 'Story Paragraph 2 (Why generic software failed tailors)',
                alignLabelWithHint: true,
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 3: Mission & Vision
        _CardWrapper(
          title: 'Mission & Vision Declarations',
          children: [
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _missionTitleCtrl,
                    decoration: const InputDecoration(labelText: 'Mission Card Title'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _visionTitleCtrl,
                    decoration: const InputDecoration(labelText: 'Vision Card Title'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _missionTextCtrl,
              maxLines: 3,
              decoration: const InputDecoration(
                labelText: 'Mission Statement Text',
                alignLabelWithHint: true,
              ),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _visionTextCtrl,
              maxLines: 3,
              decoration: const InputDecoration(
                labelText: 'Vision Statement Text',
                alignLabelWithHint: true,
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 4: Core Values
        _CardWrapper(
          title: 'Core Values & Principles',
          children: [
            Column(
              children: List.generate(_valTitleCtrls.length, (i) {
                return Container(
                  margin: const EdgeInsets.only(bottom: 16),
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: isDark ? AppColors.darkSurface : const Color(0xFFF8FAFC),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      TextField(
                        controller: _valTitleCtrls[i],
                        decoration: InputDecoration(labelText: 'Value ${i + 1} Title'),
                      ),
                      const SizedBox(height: 12),
                      TextField(
                        controller: _valDescCtrls[i],
                        maxLines: 2,
                        decoration: InputDecoration(labelText: 'Value ${i + 1} Description'),
                      ),
                    ],
                  ),
                );
              }),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 5: Milestones
        _CardWrapper(
          title: 'Atelier Milestones Timeline',
          children: [
            Column(
              children: List.generate(_mileYearCtrls.length, (i) {
                return Container(
                  margin: const EdgeInsets.only(bottom: 16),
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: isDark ? AppColors.darkSurface : const Color(0xFFF8FAFC),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      SizedBox(
                        width: 100,
                        child: TextField(
                          controller: _mileYearCtrls[i],
                          decoration: const InputDecoration(labelText: 'Year'),
                        ),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: Column(
                          children: [
                            TextField(
                              controller: _mileTitleCtrls[i],
                              decoration: const InputDecoration(labelText: 'Milestone Title'),
                            ),
                            const SizedBox(height: 12),
                            TextField(
                              controller: _mileDescCtrls[i],
                              maxLines: 2,
                              decoration: const InputDecoration(labelText: 'Description'),
                            ),
                          ],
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

class _CardWrapper extends StatelessWidget {
  final String title;
  final List<Widget> children;

  const _CardWrapper({required this.title, required this.children});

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


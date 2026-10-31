import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../cms/models/site_content_model.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminLegalPage extends StatefulWidget {
  const AdminLegalPage({super.key});

  @override
  State<AdminLegalPage> createState() => _AdminLegalPageState();
}

class _AdminLegalPageState extends State<AdminLegalPage>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  // Terms
  late TextEditingController _termsTitleCtrl;
  late TextEditingController _termsDateCtrl;
  late TextEditingController _termsSummaryCtrl;
  late List<LegalSection> _termsSections;

  // Privacy
  late TextEditingController _privTitleCtrl;
  late TextEditingController _privDateCtrl;
  late TextEditingController _privSummaryCtrl;
  late List<LegalSection> _privSections;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
    final legal = CmsProvider.of(context, listen: false).content.legal;

    _termsTitleCtrl = TextEditingController(text: legal.terms.title);
    _termsDateCtrl = TextEditingController(text: legal.terms.lastUpdated);
    _termsSummaryCtrl = TextEditingController(text: legal.terms.summary);
    _termsSections = List.from(legal.terms.sections);

    _privTitleCtrl = TextEditingController(text: legal.privacy.title);
    _privDateCtrl = TextEditingController(text: legal.privacy.lastUpdated);
    _privSummaryCtrl = TextEditingController(text: legal.privacy.summary);
    _privSections = List.from(legal.privacy.sections);
  }

  @override
  void dispose() {
    _tabController.dispose();
    _termsTitleCtrl.dispose();
    _termsDateCtrl.dispose();
    _termsSummaryCtrl.dispose();
    _privTitleCtrl.dispose();
    _privDateCtrl.dispose();
    _privSummaryCtrl.dispose();
    super.dispose();
  }

  Future<void> _saveChanges() async {
    final cms = CmsProvider.of(context, listen: false);

    final updatedLegal = LegalContent(
      terms: LegalDocument(
        title: _termsTitleCtrl.text.trim(),
        lastUpdated: _termsDateCtrl.text.trim(),
        summary: _termsSummaryCtrl.text.trim(),
        sections: _termsSections,
      ),
      privacy: LegalDocument(
        title: _privTitleCtrl.text.trim(),
        lastUpdated: _privDateCtrl.text.trim(),
        summary: _privSummaryCtrl.text.trim(),
        sections: _privSections,
      ),
    );

    await cms.updateLegal(updatedLegal);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          backgroundColor: AppColors.accentGreen,
          content: Text('✅ Legal Documents (Terms & Privacy) saved! Live website updated.'),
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
                  'Terms & Privacy Policy Editor',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Manage legal contracts, software license conditions, and offline data sovereignty policies.',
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
              label: const Text('Save Legal Documents'),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Tabs
        TabBar(
          controller: _tabController,
          labelColor: AppColors.primaryCyan,
          unselectedLabelColor: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
          indicatorColor: AppColors.primaryCyan,
          tabs: const [
            Tab(text: 'Terms & Conditions of Service'),
            Tab(text: 'Privacy Policy & Data Sovereignty'),
          ],
        ),
        const SizedBox(height: 28),

        // Tab Views
        SizedBox(
          height: 800,
          child: TabBarView(
            controller: _tabController,
            children: [
              // Tab 1: Terms
              _buildLegalDocumentEditor(
                titleCtrl: _termsTitleCtrl,
                dateCtrl: _termsDateCtrl,
                summaryCtrl: _termsSummaryCtrl,
                sections: _termsSections,
                isDark: isDark,
                onAddClause: () {
                  setState(() {
                    _termsSections.add(
                      LegalSection(
                        sectionNumber: '${_termsSections.length + 1}',
                        heading: 'New Atelier Policy Clause',
                        content: 'Enter legal wording and parameters here.',
                      ),
                    );
                  });
                },
                onDeleteClause: (idx) => setState(() => _termsSections.removeAt(idx)),
              ),

              // Tab 2: Privacy
              _buildLegalDocumentEditor(
                titleCtrl: _privTitleCtrl,
                dateCtrl: _privDateCtrl,
                summaryCtrl: _privSummaryCtrl,
                sections: _privSections,
                isDark: isDark,
                onAddClause: () {
                  setState(() {
                    _privSections.add(
                      LegalSection(
                        sectionNumber: '${_privSections.length + 1}',
                        heading: 'New Data Privacy Clause',
                        content: 'Enter privacy statement and local storage details here.',
                      ),
                    );
                  });
                },
                onDeleteClause: (idx) => setState(() => _privSections.removeAt(idx)),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildLegalDocumentEditor({
    required TextEditingController titleCtrl,
    required TextEditingController dateCtrl,
    required TextEditingController summaryCtrl,
    required List<LegalSection> sections,
    required bool isDark,
    required VoidCallback onAddClause,
    required void Function(int) onDeleteClause,
  }) {
    return SingleChildScrollView(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: isDark ? AppColors.darkCard : Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isDark ? AppColors.borderDark : AppColors.borderLight,
              ),
            ),
            child: Column(
              children: [
                Row(
                  children: [
                    Expanded(
                      flex: 3,
                      child: TextField(
                        controller: titleCtrl,
                        decoration: const InputDecoration(labelText: 'Document Title'),
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      flex: 2,
                      child: TextField(
                        controller: dateCtrl,
                        decoration: const InputDecoration(labelText: 'Last Updated Date String'),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: summaryCtrl,
                  maxLines: 3,
                  decoration: const InputDecoration(
                    labelText: 'Executive Summary Callout Box',
                    alignLabelWithHint: true,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // Clauses List Header
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text(
                'Document Clauses & Sections',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              OutlinedButton.icon(
                onPressed: onAddClause,
                icon: const Icon(Icons.add, size: 16),
                label: const Text('Add Clause'),
              ),
            ],
          ),
          const SizedBox(height: 16),

          // Clauses
          Column(
            children: List.generate(sections.length, (index) {
              final sec = sections[index];
              return Container(
                margin: const EdgeInsets.only(bottom: 16),
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: isDark ? AppColors.darkCard : Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(
                    color: isDark ? AppColors.borderDark : AppColors.borderLight,
                  ),
                ),
                child: Column(
                  children: [
                    Row(
                      children: [
                        SizedBox(
                          width: 110,
                          child: TextFormField(
                            initialValue: sec.sectionNumber,
                            decoration: const InputDecoration(labelText: 'Section #'),
                            onChanged: (val) {
                              sections[index] = LegalSection(
                                sectionNumber: val,
                                heading: sections[index].heading,
                                content: sections[index].content,
                              );
                            },
                          ),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: TextFormField(
                            initialValue: sec.heading,
                            decoration: const InputDecoration(labelText: 'Clause Heading'),
                            onChanged: (val) {
                              sections[index] = LegalSection(
                                sectionNumber: sections[index].sectionNumber,
                                heading: val,
                                content: sections[index].content,
                              );
                            },
                          ),
                        ),
                        const SizedBox(width: 12),
                        IconButton(
                          icon: const Icon(Icons.delete_outline, color: AppColors.accentRed),
                          onPressed: () => onDeleteClause(index),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      initialValue: sec.content,
                      maxLines: 4,
                      decoration: const InputDecoration(labelText: 'Clause Content'),
                      onChanged: (val) {
                        sections[index] = LegalSection(
                          sectionNumber: sections[index].sectionNumber,
                          heading: sections[index].heading,
                          content: val,
                        );
                      },
                    ),
                  ],
                ),
              );
            }),
          ),
        ],
      ),
    );
  }
}


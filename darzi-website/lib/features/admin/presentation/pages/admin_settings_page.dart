import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminSettingsPage extends StatefulWidget {
  const AdminSettingsPage({super.key});

  @override
  State<AdminSettingsPage> createState() => _AdminSettingsPageState();
}

class _AdminSettingsPageState extends State<AdminSettingsPage> {
  late TextEditingController _siteNameCtrl;
  late TextEditingController _tagLineCtrl;
  late TextEditingController _adminPinCtrl;
  late TextEditingController _copyrightCtrl;
  late TextEditingController _versionCtrl;
  late TextEditingController _importExportCtrl;

  @override
  void initState() {
    super.initState();
    final settings = CmsProvider.of(context, listen: false).content.settings;
    _siteNameCtrl = TextEditingController(text: settings.siteName);
    _tagLineCtrl = TextEditingController(text: settings.tagLine);
    _adminPinCtrl = TextEditingController(text: settings.adminPin);
    _copyrightCtrl = TextEditingController(text: settings.copyrightNotice);
    _versionCtrl = TextEditingController(text: settings.version);
    _importExportCtrl = TextEditingController();
  }

  @override
  void dispose() {
    _siteNameCtrl.dispose();
    _tagLineCtrl.dispose();
    _adminPinCtrl.dispose();
    _copyrightCtrl.dispose();
    _versionCtrl.dispose();
    _importExportCtrl.dispose();
    super.dispose();
  }

  Future<void> _saveSettings() async {
    final cms = CmsProvider.of(context, listen: false);
    final currentSettings = cms.content.settings;

    final updated = currentSettings.copyWith(
      siteName: _siteNameCtrl.text.trim(),
      tagLine: _tagLineCtrl.text.trim(),
      adminPin: _adminPinCtrl.text.trim(),
      copyrightNotice: _copyrightCtrl.text.trim(),
      version: _versionCtrl.text.trim(),
    );

    await cms.updateSettings(updated);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          backgroundColor: AppColors.accentGreen,
          content: Text('✅ Studio Settings saved!'),
        ),
      );
    }
  }

  void _exportJson() {
    final cms = CmsProvider.of(context, listen: false);
    final jsonStr = cms.exportContentAsJson();
    _importExportCtrl.text = jsonStr;
    Clipboard.setData(ClipboardData(text: jsonStr));

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('📋 Entire Website CMS JSON copied to clipboard!'),
      ),
    );
  }

  Future<void> _importJson() async {
    final cms = CmsProvider.of(context, listen: false);
    final success = await cms.importContentFromJson(_importExportCtrl.text.trim());

    if (mounted) {
      if (success) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            backgroundColor: AppColors.accentGreen,
            content: Text('✅ Successfully imported CMS state! Live website updated.'),
          ),
        );
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            backgroundColor: AppColors.accentRed,
            content: Text('❌ Failed to parse JSON. Please check format.'),
          ),
        );
      }
    }
  }

  void _confirmReset() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Reset All Website Content to Defaults?'),
        content: const Text(
          'This will revert all headlines, about us copy, product modules, contact info, and legal documents back to the original Darzi curated defaults.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: AppColors.accentRed),
            onPressed: () async {
              Navigator.of(ctx).pop();
              final cms = CmsProvider.of(context, listen: false);
              await cms.resetAllToDefaults();
              if (mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('🔄 Reset to default Darzi content completed.')),
                );
              }
            },
            child: const Text('Confirm Reset'),
          ),
        ],
      ),
    );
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
                  'Global Site Settings & Backup',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Configure studio branding, update admin PIN, and export/import state as JSON.',
                  style: TextStyle(
                    fontSize: 14,
                    color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
                  ),
                ),
              ],
            ),
            ElevatedButton.icon(
              onPressed: _saveSettings,
              icon: const Icon(Icons.check, size: 18),
              label: const Text('Save Settings'),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // Section 1: Branding & Admin Security
        _ContainerBox(
          title: 'Branding & Security Gate',
          children: [
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _siteNameCtrl,
                    decoration: const InputDecoration(labelText: 'Platform Brand Name (e.g. Darzi)'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _tagLineCtrl,
                    decoration: const InputDecoration(labelText: 'Atelier Slogan Tagline'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _adminPinCtrl,
                    decoration: const InputDecoration(
                      labelText: 'Admin Security PIN (Current default: 1515)',
                      prefixIcon: Icon(Icons.lock_outline),
                    ),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _versionCtrl,
                    decoration: const InputDecoration(labelText: 'Software Engine Version'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _copyrightCtrl,
              decoration: const InputDecoration(labelText: 'Footer Copyright Notice'),
            ),
          ],
        ),
        const SizedBox(height: 28),

        // Section 2: JSON Backup & Migration (Export / Import)
        _ContainerBox(
          title: 'State Backup & Data Migration (JSON)',
          children: [
            const Text(
              'Export the complete website configuration to JSON for version control or disaster recovery, or paste a previously exported JSON payload to restore the entire site.',
              style: TextStyle(fontSize: 13, height: 1.5, color: AppColors.textMutedDark),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _importExportCtrl,
              maxLines: 6,
              style: const TextStyle(fontFamily: 'monospace', fontSize: 12),
              decoration: const InputDecoration(
                labelText: 'JSON Payload Vault',
                hintText: 'Click "Export State as JSON" to view full JSON here, or paste JSON to import...',
                alignLabelWithHint: true,
              ),
            ),
            const SizedBox(height: 16),
            Wrap(
              spacing: 12,
              runSpacing: 10,
              children: [
                ElevatedButton.icon(
                  onPressed: _exportJson,
                  icon: const Icon(Icons.download, size: 16),
                  label: const Text('Export & Copy State as JSON'),
                ),
                OutlinedButton.icon(
                  onPressed: _importJson,
                  icon: const Icon(Icons.upload, size: 16),
                  label: const Text('Import Pasted JSON'),
                ),
              ],
            ),
          ],
        ),
        const SizedBox(height: 28),

        // Section 3: Danger Zone
        Container(
          padding: const EdgeInsets.all(28),
          decoration: BoxDecoration(
            color: isDark ? AppColors.darkCard : Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: AppColors.accentRed.withValues(alpha: 0.5)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: const [
                  Icon(Icons.warning_amber_rounded, color: AppColors.accentRed, size: 24),
                  SizedBox(width: 10),
                  Text(
                    'Danger Zone',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: AppColors.accentRed),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              const Text(
                'Reset all headlines, about us narratives, product modules, contact coordinates, FAQs, and legal policies back to the pristine factory defaults.',
                style: TextStyle(fontSize: 13, color: AppColors.textMutedDark),
              ),
              const SizedBox(height: 16),
              ElevatedButton.icon(
                style: ElevatedButton.styleFrom(backgroundColor: AppColors.accentRed),
                onPressed: _confirmReset,
                icon: const Icon(Icons.restart_alt),
                label: const Text('Reset Website to Darzi Curated Defaults'),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _ContainerBox extends StatelessWidget {
  final String title;
  final List<Widget> children;

  const _ContainerBox({required this.title, required this.children});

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


import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../cms/models/site_content_model.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminContactPage extends StatefulWidget {
  const AdminContactPage({super.key});

  @override
  State<AdminContactPage> createState() => _AdminContactPageState();
}

class _AdminContactPageState extends State<AdminContactPage> {
  late TextEditingController _badgeCtrl;
  late TextEditingController _titleCtrl;
  late TextEditingController _subtitleCtrl;
  late TextEditingController _emailCtrl;
  late TextEditingController _phoneCtrl;
  late TextEditingController _whatsappCtrl;
  late TextEditingController _addressCtrl;
  late TextEditingController _hoursCtrl;

  late List<FaqItem> _faqs;

  @override
  void initState() {
    super.initState();
    final contact = CmsProvider.of(context, listen: false).content.contact;
    _badgeCtrl = TextEditingController(text: contact.badge);
    _titleCtrl = TextEditingController(text: contact.title);
    _subtitleCtrl = TextEditingController(text: contact.subtitle);
    _emailCtrl = TextEditingController(text: contact.email);
    _phoneCtrl = TextEditingController(text: contact.phone);
    _whatsappCtrl = TextEditingController(text: contact.whatsapp);
    _addressCtrl = TextEditingController(text: contact.address);
    _hoursCtrl = TextEditingController(text: contact.hours);

    _faqs = List.from(contact.faqs);
  }

  @override
  void dispose() {
    _badgeCtrl.dispose();
    _titleCtrl.dispose();
    _subtitleCtrl.dispose();
    _emailCtrl.dispose();
    _phoneCtrl.dispose();
    _whatsappCtrl.dispose();
    _addressCtrl.dispose();
    _hoursCtrl.dispose();
    super.dispose();
  }

  Future<void> _saveChanges() async {
    final cms = CmsProvider.of(context, listen: false);
    final currentContact = cms.content.contact;

    final updatedContact = currentContact.copyWith(
      badge: _badgeCtrl.text.trim(),
      title: _titleCtrl.text.trim(),
      subtitle: _subtitleCtrl.text.trim(),
      email: _emailCtrl.text.trim(),
      phone: _phoneCtrl.text.trim(),
      whatsapp: _whatsappCtrl.text.trim(),
      address: _addressCtrl.text.trim(),
      hours: _hoursCtrl.text.trim(),
      faqs: _faqs,
    );

    await cms.updateContact(updatedContact);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          backgroundColor: AppColors.accentGreen,
          content: Text('✅ Contact info & FAQs saved! Live website updated.'),
        ),
      );
    }
  }

  void _addFaq() {
    setState(() {
      _faqs.add(
        FaqItem(
          question: 'New Question for Ateliers?',
          answer: 'Provide clear answer regarding tailoring workflows here.',
          category: 'General',
        ),
      );
    });
  }

  void _deleteFaq(int index) {
    setState(() {
      _faqs.removeAt(index);
    });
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
                  'Contact Us & FAQs CMS',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Configure studio support coordinates, physical atelier location, and collapsible FAQ questions.',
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
              label: const Text('Save Contact Changes'),
            ),
          ],
        ),
        const SizedBox(height: 32),

        // Section 1: Contact Coordinates
        _Box(
          title: 'Atelier Contact Coordinates',
          children: [
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _badgeCtrl,
                    decoration: const InputDecoration(labelText: 'Header Badge'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _titleCtrl,
                    decoration: const InputDecoration(labelText: 'Heading Title'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _subtitleCtrl,
              decoration: const InputDecoration(labelText: 'Subtitle Description'),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _emailCtrl,
                    decoration: const InputDecoration(labelText: 'Support Email Address'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _phoneCtrl,
                    decoration: const InputDecoration(labelText: 'Phone Hotline'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextField(
                    controller: _whatsappCtrl,
                    decoration: const InputDecoration(labelText: 'WhatsApp Concierge Number'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  flex: 3,
                  child: TextField(
                    controller: _addressCtrl,
                    decoration: const InputDecoration(labelText: 'Physical Studio Headquarters Address'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  flex: 2,
                  child: TextField(
                    controller: _hoursCtrl,
                    decoration: const InputDecoration(labelText: 'Business / Workshop Hours'),
                  ),
                ),
              ],
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Section 2: FAQ Manager
        _Box(
          title: 'Frequently Asked Questions (FAQ)',
          action: OutlinedButton.icon(
            onPressed: _addFaq,
            icon: const Icon(Icons.add, size: 16),
            label: const Text('Add New FAQ'),
          ),
          children: [
            Column(
              children: List.generate(_faqs.length, (index) {
                final faq = _faqs[index];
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
                            child: TextFormField(
                              initialValue: faq.question,
                              decoration: InputDecoration(labelText: 'Question ${index + 1}'),
                              onChanged: (val) {
                                _faqs[index] = FaqItem(
                                  question: val,
                                  answer: _faqs[index].answer,
                                  category: _faqs[index].category,
                                );
                              },
                            ),
                          ),
                          const SizedBox(width: 12),
                          IconButton(
                            icon: const Icon(Icons.delete_outline, color: AppColors.accentRed),
                            onPressed: () => _deleteFaq(index),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      TextFormField(
                        initialValue: faq.answer,
                        maxLines: 3,
                        decoration: const InputDecoration(labelText: 'Answer Text'),
                        onChanged: (val) {
                          _faqs[index] = FaqItem(
                            question: _faqs[index].question,
                            answer: val,
                            category: _faqs[index].category,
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

class _Box extends StatelessWidget {
  final String title;
  final Widget? action;
  final List<Widget> children;

  const _Box({required this.title, this.action, required this.children});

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
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              ?action,
            ],
          ),
          const SizedBox(height: 20),
          ...children,
        ],
      ),
    );
  }
}


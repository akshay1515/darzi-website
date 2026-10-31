import 'package:flutter/material.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/responsive_layout.dart';
import '../../../../core/widgets/section_header.dart';
import '../../../cms/presentation/cms_provider.dart';

class ContactPage extends StatefulWidget {
  const ContactPage({super.key});

  @override
  State<ContactPage> createState() => _ContactPageState();
}

class _ContactPageState extends State<ContactPage> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _atelierNameController = TextEditingController();
  final _emailController = TextEditingController();
  final _phoneController = TextEditingController();
  final _messageController = TextEditingController();

  String _selectedAtelierSize = '4-10 Tailors';
  String _selectedGarmentSpecialty = 'Bespoke Suits & Tuxedos';
  bool _isSubmitting = false;

  @override
  void dispose() {
    _nameController.dispose();
    _atelierNameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isSubmitting = true);

    final cms = CmsProvider.of(context, listen: false);

    await cms.submitInquiry(
      name: _nameController.text.trim(),
      atelierName: _atelierNameController.text.trim(),
      email: _emailController.text.trim(),
      phone: _phoneController.text.trim(),
      atelierSize: _selectedAtelierSize,
      garments: _selectedGarmentSpecialty,
      message: _messageController.text.trim(),
    );

    setState(() => _isSubmitting = false);

    if (mounted) {
      showDialog(
        context: context,
        builder: (ctx) => AlertDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
          title: Row(
            children: const [
              Icon(Icons.check_circle, color: AppColors.accentGreen, size: 28),
              SizedBox(width: 12),
              Text('Inquiry Received!'),
            ],
          ),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Thank you, ${_nameController.text.trim()}! Your demo inquiry for "${_atelierNameController.text.trim()}" has been dispatched to the Darzi atelier onboarding team.',
                style: const TextStyle(fontSize: 14, height: 1.5),
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: AppColors.cyan50,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Text(
                  '💡 Note for Admin: This submission is dynamically saved and instantly visible in your Admin CMS Inbox!',
                  style: TextStyle(
                    fontSize: 12,
                    color: AppColors.cyanDark,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ],
          ),
          actions: [
            ElevatedButton(
              onPressed: () {
                Navigator.of(ctx).pop();
                _formKey.currentState?.reset();
                _nameController.clear();
                _atelierNameController.clear();
                _emailController.clear();
                _phoneController.clear();
                _messageController.clear();
              },
              child: const Text('Awesome'),
            ),
          ],
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final contact = cms.content.contact;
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
              badge: contact.badge,
              title: contact.title,
              subtitle: contact.subtitle,
            ),
            const SizedBox(height: 60),

            // Form + Info Split
            Responsive.isDesktop(context)
                ? Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Contact Info Cards
                      Expanded(
                        flex: 4,
                        child: _ContactDetailsPanel(contact: contact),
                      ),
                      const SizedBox(width: 48),
                      // Interactive Inquiry Form
                      Expanded(
                        flex: 6,
                        child: _buildForm(context, isDark),
                      ),
                    ],
                  )
                : Column(
                    children: [
                      _ContactDetailsPanel(contact: contact),
                      const SizedBox(height: 40),
                      _buildForm(context, isDark),
                    ],
                  ),
            const SizedBox(height: 90),

            // -----------------------------------------------------------------
            // FAQ Section
            // -----------------------------------------------------------------
            const SectionHeader(
              badge: 'FREQUENTLY ASKED QUESTIONS',
              title: 'Answers for Master Tailors & Studio Owners',
              subtitle: 'Common questions regarding hardware setup, offline sync, and data privacy.',
            ),
            const SizedBox(height: 40),
            _FaqList(faqs: contact.faqs),
          ],
        ),
      ),
    );
  }

  Widget _buildForm(BuildContext context, bool isDark) {
    return Container(
      padding: EdgeInsets.all(Responsive.isDesktop(context) ? 40 : 24),
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(
          color: isDark ? AppColors.borderDark : AppColors.borderLight,
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: isDark ? 0.2 : 0.04),
            blurRadius: 24,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const Icon(Icons.send_rounded, color: AppColors.primaryCyan, size: 22),
                const SizedBox(width: 10),
                const Text(
                  'Book Atelier Walkthrough & Trial',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                ),
              ],
            ),
            const SizedBox(height: 24),

            // Name & Atelier Name
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: _nameController,
                    decoration: const InputDecoration(
                      labelText: 'Your Full Name *',
                      prefixIcon: Icon(Icons.person_outline),
                    ),
                    validator: (v) =>
                        v == null || v.trim().isEmpty ? 'Please enter your name' : null,
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextFormField(
                    controller: _atelierNameController,
                    decoration: const InputDecoration(
                      labelText: 'Tailor Studio / Brand Name *',
                      prefixIcon: Icon(Icons.storefront_outlined),
                    ),
                    validator: (v) => v == null || v.trim().isEmpty
                        ? 'Please enter atelier name'
                        : null,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),

            // Email & Phone
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: _emailController,
                    decoration: const InputDecoration(
                      labelText: 'Email Address *',
                      prefixIcon: Icon(Icons.email_outlined),
                    ),
                    keyboardType: TextInputType.emailAddress,
                    validator: (v) {
                      if (v == null || v.trim().isEmpty) return 'Please enter your email';
                      if (!v.contains('@') || !v.contains('.')) return 'Enter a valid email';
                      return null;
                    },
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: TextFormField(
                    controller: _phoneController,
                    decoration: const InputDecoration(
                      labelText: 'Phone / WhatsApp Number *',
                      prefixIcon: Icon(Icons.phone_outlined),
                    ),
                    keyboardType: TextInputType.phone,
                    validator: (v) =>
                        v == null || v.trim().isEmpty ? 'Please enter phone' : null,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),

            // Atelier Size Dropdown & Garment Specialties
            Row(
              children: [
                Expanded(
                  child: DropdownButtonFormField<String>(
                    initialValue: _selectedAtelierSize,
                    decoration: const InputDecoration(
                      labelText: 'Workshop Scale',
                      prefixIcon: Icon(Icons.groups_outlined),
                    ),
                    items: const [
                      DropdownMenuItem(value: 'Solo Tailor (1-3 staff)', child: Text('Solo Tailor (1-3 staff)')),
                      DropdownMenuItem(value: '4-10 Tailors', child: Text('4-10 Tailors')),
                      DropdownMenuItem(value: '10+ Tailors', child: Text('10+ Tailors')),
                      DropdownMenuItem(value: 'Multi-Branch Studio', child: Text('Multi-Branch Studio')),
                    ],
                    onChanged: (val) {
                      if (val != null) setState(() => _selectedAtelierSize = val);
                    },
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: DropdownButtonFormField<String>(
                    initialValue: _selectedGarmentSpecialty,
                    decoration: const InputDecoration(
                      labelText: 'Core Specialization',
                      prefixIcon: Icon(Icons.checkroom_outlined),
                    ),
                    items: const [
                      DropdownMenuItem(value: 'Bespoke Suits & Tuxedos', child: Text('Bespoke Suits & Tuxedos')),
                      DropdownMenuItem(value: 'Bridal Lehengas & Blouses', child: Text('Bridal Lehengas & Blouses')),
                      DropdownMenuItem(value: 'Sherwanis & Traditional', child: Text('Sherwanis & Traditional')),
                      DropdownMenuItem(value: 'Shirts & Trousers', child: Text('Shirts & Trousers')),
                      DropdownMenuItem(value: 'Complete Couture House', child: Text('Complete Couture House')),
                    ],
                    onChanged: (val) {
                      if (val != null) setState(() => _selectedGarmentSpecialty = val);
                    },
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),

            // Message / Requirements
            TextFormField(
              controller: _messageController,
              maxLines: 4,
              decoration: const InputDecoration(
                labelText: 'Specific Atelier Requirements or Questions *',
                alignLabelWithHint: true,
                hintText:
                    'Tell us about your current challenges (e.g. cutting dockets, thermal printer integration, measurements tracking)...',
              ),
              validator: (v) =>
                  v == null || v.trim().isEmpty ? 'Please enter a message' : null,
            ),
            const SizedBox(height: 24),

            // Submit Button
            SizedBox(
              width: double.infinity,
              height: 52,
              child: ElevatedButton.icon(
                onPressed: _isSubmitting ? null : _handleSubmit,
                icon: _isSubmitting
                    ? const SizedBox(
                        width: 18,
                        height: 18,
                        child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                      )
                    : const Icon(Icons.send),
                label: Text(
                  _isSubmitting ? 'DISPATCHING INQUIRY...' : 'REQUEST DEMO WALKTHROUGH',
                  style: const TextStyle(fontWeight: FontWeight.bold, letterSpacing: 0.5),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ContactDetailsPanel extends StatelessWidget {
  final dynamic contact;

  const _ContactDetailsPanel({required this.contact});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _ContactInfoTile(
          icon: Icons.email_outlined,
          title: 'Direct Atelier Email',
          subtitle: contact.email,
        ),
        const SizedBox(height: 16),
        _ContactInfoTile(
          icon: Icons.phone_outlined,
          title: 'Masterji Concierge Phone',
          subtitle: contact.phone,
        ),
        const SizedBox(height: 16),
        _ContactInfoTile(
          icon: Icons.chat_outlined,
          title: 'WhatsApp Instant Support',
          subtitle: contact.whatsapp,
        ),
        const SizedBox(height: 16),
        _ContactInfoTile(
          icon: Icons.location_on_outlined,
          title: 'Global Atelier Headquarters',
          subtitle: contact.address,
        ),
        const SizedBox(height: 16),
        _ContactInfoTile(
          icon: Icons.access_time_outlined,
          title: 'Workshop Operating Hours',
          subtitle: contact.hours,
        ),
      ],
    );
  }
}

class _ContactInfoTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;

  const _ContactInfoTile({
    required this.icon,
    required this.title,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: isDark ? AppColors.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: isDark ? AppColors.borderDark : AppColors.borderLight,
        ),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: AppColors.primaryCyan.withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon, color: AppColors.primaryCyan, size: 22),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 4),
                Text(
                  subtitle,
                  style: TextStyle(
                    fontSize: 14,
                    height: 1.4,
                    color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _FaqList extends StatelessWidget {
  final List faqs;

  const _FaqList({required this.faqs});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return Column(
      children: faqs.map<Widget>((faq) {
        return Container(
          margin: const EdgeInsets.only(bottom: 16),
          decoration: BoxDecoration(
            color: isDark ? AppColors.darkCard : Colors.white,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: isDark ? AppColors.borderDark : AppColors.borderLight,
            ),
          ),
          child: ExpansionTile(
            shape: const Border(),
            collapsedShape: const Border(),
            leading: const Icon(Icons.help_outline, color: AppColors.primaryCyan, size: 22),
            title: Text(
              faq.question,
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
            ),
            childrenPadding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
            children: [
              Text(
                faq.answer,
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
    );
  }
}


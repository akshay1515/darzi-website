import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../cms/models/inquiry_model.dart';
import '../../../cms/presentation/cms_provider.dart';

class AdminInquiriesPage extends StatefulWidget {
  const AdminInquiriesPage({super.key});

  @override
  State<AdminInquiriesPage> createState() => _AdminInquiriesPageState();
}

class _AdminInquiriesPageState extends State<AdminInquiriesPage> {
  String _statusFilter = 'all';

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final allInquiries = cms.inquiries;

    final filtered = _statusFilter == 'all'
        ? allInquiries
        : allInquiries.where((x) => x.status == _statusFilter).toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Page Title
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Atelier Inquiries & Leads CRM',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 4),
                Text(
                  'Manage customer inquiries, demo requests, and tailored onboarding notes.',
                  style: TextStyle(
                    fontSize: 14,
                    color: isDark ? AppColors.textSecondaryDark : AppColors.textSecondaryLight,
                  ),
                ),
              ],
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
              decoration: BoxDecoration(
                color: AppColors.primaryCyan.withValues(alpha: 0.15),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Text(
                '${filtered.length} Inquiries',
                style: const TextStyle(fontWeight: FontWeight.bold, color: AppColors.primaryCyan),
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Status Filter Chips
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: [
              _filterChip('all', 'All Inquiries (${allInquiries.length})'),
              const SizedBox(width: 8),
              _filterChip(
                'new',
                'New (${allInquiries.where((x) => x.status == 'new').length})',
                badgeColor: AppColors.accentRed,
              ),
              const SizedBox(width: 8),
              _filterChip(
                'in_progress',
                'In Progress (${allInquiries.where((x) => x.status == 'in_progress').length})',
                badgeColor: const Color(0xFFF59E0B),
              ),
              const SizedBox(width: 8),
              _filterChip(
                'contacted',
                'Contacted (${allInquiries.where((x) => x.status == 'contacted').length})',
                badgeColor: AppColors.primaryCyan,
              ),
              const SizedBox(width: 8),
              _filterChip(
                'closed',
                'Closed (${allInquiries.where((x) => x.status == 'closed').length})',
                badgeColor: AppColors.accentGreen,
              ),
            ],
          ),
        ),
        const SizedBox(height: 24),

        // Inquiries List
        if (filtered.isEmpty)
          Container(
            padding: const EdgeInsets.all(60),
            decoration: BoxDecoration(
              color: isDark ? AppColors.darkCard : Colors.white,
              borderRadius: BorderRadius.circular(20),
            ),
            child: Center(
              child: Column(
                children: [
                  const Icon(Icons.inbox_outlined, size: 48, color: AppColors.textMutedDark),
                  const SizedBox(height: 16),
                  Text(
                    'No inquiries matching the "$_statusFilter" filter.',
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                  ),
                ],
              ),
            ),
          )
        else
          Column(
            children: filtered.map((inq) => _InquiryCard(inquiry: inq)).toList(),
          ),
      ],
    );
  }

  Widget _filterChip(String filterKey, String label, {Color? badgeColor}) {
    final isSelected = _statusFilter == filterKey;
    return ChoiceChip(
      label: Text(label),
      selected: isSelected,
      onSelected: (val) {
        if (val) setState(() => _statusFilter = filterKey);
      },
      selectedColor: badgeColor ?? AppColors.primaryCyan,
      labelStyle: TextStyle(
        fontWeight: FontWeight.bold,
        color: isSelected ? Colors.white : null,
      ),
    );
  }
}

class _InquiryCard extends StatefulWidget {
  final InquiryModel inquiry;

  const _InquiryCard({required this.inquiry});

  @override
  State<_InquiryCard> createState() => _InquiryCardState();
}

class _InquiryCardState extends State<_InquiryCard> {
  late TextEditingController _notesController;
  late String _status;

  @override
  void initState() {
    super.initState();
    _notesController = TextEditingController(text: widget.inquiry.adminNotes);
    _status = widget.inquiry.status;
  }

  @override
  void dispose() {
    _notesController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final cms = CmsProvider.of(context);
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final dateStr = DateFormat('MMM dd, yyyy • hh:mm a').format(widget.inquiry.submittedAt);

    return Container(
      margin: const EdgeInsets.only(bottom: 20),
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
          // Header Row
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Row(
                  children: [
                    Container(
                      width: 42,
                      height: 42,
                      decoration: BoxDecoration(
                        color: AppColors.primaryCyan.withValues(alpha: 0.15),
                        shape: BoxShape.circle,
                      ),
                      child: const Center(
                        child: Icon(Icons.person, color: AppColors.primaryCyan, size: 22),
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            widget.inquiry.name,
                            style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                          ),
                          Text(
                            'Atelier: ${widget.inquiry.atelierName}',
                            style: TextStyle(
                              fontSize: 13,
                              fontWeight: FontWeight.w600,
                              color: isDark ? AppColors.textSecondaryDark : AppColors.cyanDark,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

              // Status Dropdown
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12),
                decoration: BoxDecoration(
                  color: isDark ? AppColors.darkSurface : const Color(0xFFF1F5F9),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: DropdownButton<String>(
                  value: _status,
                  underline: const SizedBox(),
                  items: const [
                    DropdownMenuItem(value: 'new', child: Text('🔴 NEW')),
                    DropdownMenuItem(value: 'in_progress', child: Text('🟡 IN PROGRESS')),
                    DropdownMenuItem(value: 'contacted', child: Text('🔵 CONTACTED')),
                    DropdownMenuItem(value: 'closed', child: Text('🟢 CLOSED')),
                  ],
                  onChanged: (newVal) {
                    if (newVal != null) {
                      setState(() => _status = newVal);
                      cms.updateInquiryStatus(
                        widget.inquiry.id,
                        newVal,
                        notes: _notesController.text.trim(),
                      );
                    }
                  },
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Divider(color: isDark ? AppColors.borderDark : AppColors.borderLight),
          const SizedBox(height: 16),

          // Metadata Grid
          Wrap(
            spacing: 24,
            runSpacing: 10,
            children: [
              _metaChip(Icons.email_outlined, widget.inquiry.email),
              _metaChip(Icons.phone_outlined, widget.inquiry.phone),
              _metaChip(Icons.groups_outlined, widget.inquiry.atelierSize),
              _metaChip(Icons.checkroom_outlined, widget.inquiry.garments),
              _metaChip(Icons.access_time_outlined, dateStr),
            ],
          ),
          const SizedBox(height: 16),

          // Client Message
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: isDark ? AppColors.darkSurface : const Color(0xFFF8FAFC),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(
                color: isDark ? AppColors.borderDark : const Color(0xFFE2E8F0),
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'ATELIER REQUIREMENTS / MESSAGE:',
                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: AppColors.primaryCyan),
                ),
                const SizedBox(height: 6),
                Text(
                  widget.inquiry.message,
                  style: TextStyle(
                    fontSize: 14,
                    height: 1.5,
                    color: isDark ? AppColors.textMainDark : AppColors.textMainLight,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),

          // Admin Notes Editor
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _notesController,
                  decoration: const InputDecoration(
                    labelText: 'Internal Studio / Admin Notes',
                    hintText: 'Add follow-up notes (e.g. called client on WhatsApp, scheduled demo)...',
                    contentPadding: EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                  ),
                ),
              ),
              const SizedBox(width: 12),
              IconButton(
                onPressed: () {
                  cms.updateInquiryStatus(
                    widget.inquiry.id,
                    _status,
                    notes: _notesController.text.trim(),
                  );
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Notes updated successfully!')),
                  );
                },
                tooltip: 'Save Notes',
                icon: const Icon(Icons.save, color: AppColors.primaryCyan),
              ),
              IconButton(
                onPressed: () {
                  showDialog(
                    context: context,
                    builder: (ctx) => AlertDialog(
                      title: const Text('Delete Inquiry?'),
                      content: Text('Are you sure you want to delete inquiry from "${widget.inquiry.name}"?'),
                      actions: [
                        TextButton(
                          onPressed: () => Navigator.of(ctx).pop(),
                          child: const Text('Cancel'),
                        ),
                        ElevatedButton(
                          style: ElevatedButton.styleFrom(backgroundColor: AppColors.accentRed),
                          onPressed: () {
                            Navigator.of(ctx).pop();
                            cms.deleteInquiry(widget.inquiry.id);
                          },
                          child: const Text('Delete'),
                        ),
                      ],
                    ),
                  );
                },
                tooltip: 'Delete Inquiry',
                icon: const Icon(Icons.delete_outline, color: AppColors.accentRed),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _metaChip(IconData icon, String text) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 15, color: AppColors.primaryCyan),
        const SizedBox(width: 6),
        Text(text, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w500)),
      ],
    );
  }
}


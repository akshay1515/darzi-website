import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/inquiry_model.dart';
import '../models/site_content_model.dart';
import 'default_site_content.dart';

class CmsRepository {
  static const String _contentKey = 'darzi_cms_site_content';
  static const String _inquiriesKey = 'darzi_cms_inquiries';

  Future<SiteContent> loadContent() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final jsonStr = prefs.getString(_contentKey);
      if (jsonStr != null && jsonStr.isNotEmpty) {
        return SiteContent.fromJson(jsonStr);
      }
    } catch (e) {
      // Fallback on error
    }
    return DefaultSiteContent.initial;
  }

  Future<void> saveContent(SiteContent content) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_contentKey, content.toJson());
  }

  Future<SiteContent> resetContentToDefaults() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_contentKey);
    return DefaultSiteContent.initial;
  }

  Future<List<InquiryModel>> loadInquiries() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final jsonStr = prefs.getString(_inquiriesKey);
      if (jsonStr != null && jsonStr.isNotEmpty) {
        final list = json.decode(jsonStr) as List<dynamic>;
        return list.map((x) => InquiryModel.fromMap(x)).toList();
      }
    } catch (e) {
      // Fallback on error
    }
    // Return initial sample inquiries
    return _initialSampleInquiries();
  }

  Future<void> saveInquiries(List<InquiryModel> inquiries) async {
    final prefs = await SharedPreferences.getInstance();
    final list = inquiries.map((x) => x.toMap()).toList();
    await prefs.setString(_inquiriesKey, json.encode(list));
  }

  Future<void> addInquiry(InquiryModel inquiry) async {
    final inquiries = await loadInquiries();
    inquiries.insert(0, inquiry);
    await saveInquiries(inquiries);
  }

  Future<void> updateInquiry(InquiryModel inquiry) async {
    final inquiries = await loadInquiries();
    final index = inquiries.indexWhere((x) => x.id == inquiry.id);
    if (index != -1) {
      inquiries[index] = inquiry;
      await saveInquiries(inquiries);
    }
  }

  Future<void> deleteInquiry(String id) async {
    final inquiries = await loadInquiries();
    inquiries.removeWhere((x) => x.id == id);
    await saveInquiries(inquiries);
  }

  List<InquiryModel> _initialSampleInquiries() {
    return [
      InquiryModel(
        id: 'inq_01',
        name: 'Vikramaditya Rathore',
        atelierName: 'Royal Sartorial Heritage',
        email: 'vikram@royalsartorial.com',
        phone: '+91 98111 22334',
        atelierSize: '5-10 Tailors',
        garments: 'Bespoke Suits, Sherwanis, Bandhgalas',
        message:
            'We operate two flagship boutiques in Jaipur and Udaipur. We have been looking for an offline-first system that handles multi-garment sherwani measurements and direct cutting slip printing. Would love a live demo!',
        submittedAt: DateTime.now().subtract(const Duration(hours: 3)),
        status: 'new',
        adminNotes: 'High-value boutique lead. Requested demo for 2 locations.',
      ),
      InquiryModel(
        id: 'inq_02',
        name: 'Edward Montgomery',
        atelierName: 'Montgomery & Sons Tailors',
        email: 'edward@montgomerytailors.co.uk',
        phone: '+44 20 7946 0912',
        atelierSize: '1-4 Tailors',
        garments: 'Two-Piece & Three-Piece Bespoke Suits, Waistcoats',
        message:
            'Does your ESC/POS printing support custom cutter slips with our atelier watermarks? Our basement cutting table has zero Wi-Fi, so the offline SQLite architecture is exactly what we need.',
        submittedAt: DateTime.now().subtract(const Duration(days: 1, hours: 5)),
        status: 'contacted',
        adminNotes: 'Answered inquiry via email regarding ESC/POS thermal layout.',
      ),
      InquiryModel(
        id: 'inq_03',
        name: 'Ananya Deshmukh',
        atelierName: 'Zari Couture Atelier',
        email: 'ananya@zaricouture.in',
        phone: '+91 97654 32190',
        atelierSize: '10+ Tailors',
        garments: 'Bridal Lehengas, Heavy Embroidered Blouses',
        message:
            'Interested in testing the multi-station setup across our 14 sub-tailor embroidery workshop.',
        submittedAt: DateTime.now().subtract(const Duration(days: 2)),
        status: 'in_progress',
        adminNotes: 'Demo scheduled for coming Thursday at 4 PM.',
      ),
    ];
  }
}


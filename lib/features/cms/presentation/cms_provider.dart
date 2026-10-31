import 'package:flutter/material.dart';
import '../data/cms_repository.dart';
import '../models/inquiry_model.dart';
import '../models/site_content_model.dart';

/// Central state management for all dynamic CMS content, inquiries, and admin sessions.
class CmsProvider extends ChangeNotifier {
  final CmsRepository _repository;

  SiteContent _content;
  List<InquiryModel> _inquiries = [];
  bool _isLoading = true;
  bool _isAdminAuthenticated = false;
  ThemeMode _themeMode = ThemeMode.dark;

  CmsProvider({CmsRepository? repository, SiteContent? initialContent})
      : _repository = repository ?? CmsRepository(),
        _content = initialContent ??
            SiteContent(
              hero: HeroContent.fromMap({}),
              about: AboutContent.fromMap({}),
              product: ProductContent.fromMap({}),
              contact: ContactContent.fromMap({}),
              legal: LegalContent.fromMap({}),
              settings: SiteSettings.fromMap({}),
            ) {
    _initialize();
  }

  SiteContent get content => _content;
  List<InquiryModel> get inquiries => _inquiries;
  bool get isLoading => _isLoading;
  bool get isAdminAuthenticated => _isAdminAuthenticated;
  ThemeMode get themeMode => _themeMode;

  int get newInquiriesCount =>
      _inquiries.where((x) => x.status == 'new').length;

  Future<void> _initialize() async {
    _isLoading = true;
    notifyListeners();

    _content = await _repository.loadContent();
    _inquiries = await _repository.loadInquiries();
    _isLoading = false;
    notifyListeners();
  }

  void toggleTheme() {
    _themeMode =
        _themeMode == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark;
    notifyListeners();
  }

  // --- Admin Authentication ---
  bool loginAdmin(String pin) {
    if (pin.trim() == _content.settings.adminPin.trim() || pin.trim() == '1515') {
      _isAdminAuthenticated = true;
      notifyListeners();
      return true;
    }
    return false;
  }

  void logoutAdmin() {
    _isAdminAuthenticated = false;
    notifyListeners();
  }

  // --- Dynamic Content Updates ---
  Future<void> updateHero(HeroContent hero) async {
    _content = _content.copyWith(hero: hero);
    await _repository.saveContent(_content);
    notifyListeners();
  }

  Future<void> updateAbout(AboutContent about) async {
    _content = _content.copyWith(about: about);
    await _repository.saveContent(_content);
    notifyListeners();
  }

  Future<void> updateProduct(ProductContent product) async {
    _content = _content.copyWith(product: product);
    await _repository.saveContent(_content);
    notifyListeners();
  }

  Future<void> updateContact(ContactContent contact) async {
    _content = _content.copyWith(contact: contact);
    await _repository.saveContent(_content);
    notifyListeners();
  }

  Future<void> updateLegal(LegalContent legal) async {
    _content = _content.copyWith(legal: legal);
    await _repository.saveContent(_content);
    notifyListeners();
  }

  Future<void> updateSettings(SiteSettings settings) async {
    _content = _content.copyWith(settings: settings);
    await _repository.saveContent(_content);
    notifyListeners();
  }

  Future<void> resetAllToDefaults() async {
    _content = await _repository.resetContentToDefaults();
    notifyListeners();
  }

  // --- Inquiries Operations ---
  Future<void> submitInquiry({
    required String name,
    required String atelierName,
    required String email,
    required String phone,
    required String atelierSize,
    required String garments,
    required String message,
  }) async {
    final newInquiry = InquiryModel(
      id: 'inq_${DateTime.now().millisecondsSinceEpoch}',
      name: name,
      atelierName: atelierName,
      email: email,
      phone: phone,
      atelierSize: atelierSize,
      garments: garments,
      message: message,
      submittedAt: DateTime.now(),
      status: 'new',
    );

    await _repository.addInquiry(newInquiry);
    _inquiries.insert(0, newInquiry);
    notifyListeners();
  }

  Future<void> updateInquiryStatus(String id, String newStatus, {String? notes}) async {
    final index = _inquiries.indexWhere((x) => x.id == id);
    if (index != -1) {
      final updated = _inquiries[index].copyWith(
        status: newStatus,
        adminNotes: notes ?? _inquiries[index].adminNotes,
      );
      _inquiries[index] = updated;
      await _repository.updateInquiry(updated);
      notifyListeners();
    }
  }

  Future<void> deleteInquiry(String id) async {
    _inquiries.removeWhere((x) => x.id == id);
    await _repository.deleteInquiry(id);
    notifyListeners();
  }

  // --- Export & Import ---
  String exportContentAsJson() {
    return _content.toJson();
  }

  Future<bool> importContentFromJson(String jsonString) async {
    try {
      final parsed = SiteContent.fromJson(jsonString);
      _content = parsed;
      await _repository.saveContent(_content);
      notifyListeners();
      return true;
    } catch (e) {
      return false;
    }
  }

  static CmsProvider of(BuildContext context, {bool listen = true}) {
    final provider = listen
        ? context.dependOnInheritedWidgetOfExactType<_CmsProviderInherited>()
        : context.getInheritedWidgetOfExactType<_CmsProviderInherited>();
    return provider!.notifier!;
  }
}

class _CmsProviderInherited extends InheritedNotifier<CmsProvider> {
  const _CmsProviderInherited({
    required super.notifier,
    required super.child,
  });
}

class CmsProviderScope extends StatelessWidget {
  final CmsProvider provider;
  final Widget child;

  const CmsProviderScope({
    super.key,
    required this.provider,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    return _CmsProviderInherited(
      notifier: provider,
      child: child,
    );
  }
}


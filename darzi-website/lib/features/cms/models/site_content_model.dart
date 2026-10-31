import 'dart:convert';

/// Top-level model containing all dynamic content for the Darzi website.
class SiteContent {
  final HeroContent hero;
  final AboutContent about;
  final ProductContent product;
  final ContactContent contact;
  final LegalContent legal;
  final SiteSettings settings;

  SiteContent({
    required this.hero,
    required this.about,
    required this.product,
    required this.contact,
    required this.legal,
    required this.settings,
  });

  SiteContent copyWith({
    HeroContent? hero,
    AboutContent? about,
    ProductContent? product,
    ContactContent? contact,
    LegalContent? legal,
    SiteSettings? settings,
  }) {
    return SiteContent(
      hero: hero ?? this.hero,
      about: about ?? this.about,
      product: product ?? this.product,
      contact: contact ?? this.contact,
      legal: legal ?? this.legal,
      settings: settings ?? this.settings,
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'hero': hero.toMap(),
      'about': about.toMap(),
      'product': product.toMap(),
      'contact': contact.toMap(),
      'legal': legal.toMap(),
      'settings': settings.toMap(),
    };
  }

  factory SiteContent.fromMap(Map<String, dynamic> map) {
    return SiteContent(
      hero: HeroContent.fromMap(map['hero'] ?? {}),
      about: AboutContent.fromMap(map['about'] ?? {}),
      product: ProductContent.fromMap(map['product'] ?? {}),
      contact: ContactContent.fromMap(map['contact'] ?? {}),
      legal: LegalContent.fromMap(map['legal'] ?? {}),
      settings: SiteSettings.fromMap(map['settings'] ?? {}),
    );
  }

  String toJson() => json.encode(toMap());

  factory SiteContent.fromJson(String source) =>
      SiteContent.fromMap(json.decode(source));
}

// -----------------------------------------------------------------------------
// HERO SECTION
// -----------------------------------------------------------------------------
class HeroContent {
  final String announcement;
  final bool showAnnouncement;
  final String badge;
  final String titlePrefix;
  final String titleHighlight;
  final String titleSuffix;
  final String subtitle;
  final String primaryCtaText;
  final String primaryCtaLink;
  final String secondaryCtaText;
  final String secondaryCtaLink;
  final List<StatItem> stats;
  final List<FeaturePill> pills;

  HeroContent({
    required this.announcement,
    required this.showAnnouncement,
    required this.badge,
    required this.titlePrefix,
    required this.titleHighlight,
    required this.titleSuffix,
    required this.subtitle,
    required this.primaryCtaText,
    required this.primaryCtaLink,
    required this.secondaryCtaText,
    required this.secondaryCtaLink,
    required this.stats,
    required this.pills,
  });

  HeroContent copyWith({
    String? announcement,
    bool? showAnnouncement,
    String? badge,
    String? titlePrefix,
    String? titleHighlight,
    String? titleSuffix,
    String? subtitle,
    String? primaryCtaText,
    String? primaryCtaLink,
    String? secondaryCtaText,
    String? secondaryCtaLink,
    List<StatItem>? stats,
    List<FeaturePill>? pills,
  }) {
    return HeroContent(
      announcement: announcement ?? this.announcement,
      showAnnouncement: showAnnouncement ?? this.showAnnouncement,
      badge: badge ?? this.badge,
      titlePrefix: titlePrefix ?? this.titlePrefix,
      titleHighlight: titleHighlight ?? this.titleHighlight,
      titleSuffix: titleSuffix ?? this.titleSuffix,
      subtitle: subtitle ?? this.subtitle,
      primaryCtaText: primaryCtaText ?? this.primaryCtaText,
      primaryCtaLink: primaryCtaLink ?? this.primaryCtaLink,
      secondaryCtaText: secondaryCtaText ?? this.secondaryCtaText,
      secondaryCtaLink: secondaryCtaLink ?? this.secondaryCtaLink,
      stats: stats ?? this.stats,
      pills: pills ?? this.pills,
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'announcement': announcement,
      'showAnnouncement': showAnnouncement,
      'badge': badge,
      'titlePrefix': titlePrefix,
      'titleHighlight': titleHighlight,
      'titleSuffix': titleSuffix,
      'subtitle': subtitle,
      'primaryCtaText': primaryCtaText,
      'primaryCtaLink': primaryCtaLink,
      'secondaryCtaText': secondaryCtaText,
      'secondaryCtaLink': secondaryCtaLink,
      'stats': stats.map((x) => x.toMap()).toList(),
      'pills': pills.map((x) => x.toMap()).toList(),
    };
  }

  factory HeroContent.fromMap(Map<String, dynamic> map) {
    return HeroContent(
      announcement: map['announcement'] ?? '',
      showAnnouncement: map['showAnnouncement'] ?? true,
      badge: map['badge'] ?? '',
      titlePrefix: map['titlePrefix'] ?? '',
      titleHighlight: map['titleHighlight'] ?? '',
      titleSuffix: map['titleSuffix'] ?? '',
      subtitle: map['subtitle'] ?? '',
      primaryCtaText: map['primaryCtaText'] ?? 'Explore TailorFlow CMS',
      primaryCtaLink: map['primaryCtaLink'] ?? '/product',
      secondaryCtaText: map['secondaryCtaText'] ?? 'Book Atelier Demo',
      secondaryCtaLink: map['secondaryCtaLink'] ?? '/contact',
      stats: (map['stats'] as List<dynamic>?)
              ?.map((x) => StatItem.fromMap(x))
              .toList() ??
          [],
      pills: (map['pills'] as List<dynamic>?)
              ?.map((x) => FeaturePill.fromMap(x))
              .toList() ??
          [],
    );
  }
}

class StatItem {
  final String value;
  final String label;
  final String description;

  StatItem({
    required this.value,
    required this.label,
    required this.description,
  });

  Map<String, dynamic> toMap() => {
        'value': value,
        'label': label,
        'description': description,
      };

  factory StatItem.fromMap(Map<String, dynamic> map) => StatItem(
        value: map['value'] ?? '',
        label: map['label'] ?? '',
        description: map['description'] ?? '',
      );
}

class FeaturePill {
  final String title;
  final String iconName;

  FeaturePill({required this.title, required this.iconName});

  Map<String, dynamic> toMap() => {'title': title, 'iconName': iconName};

  factory FeaturePill.fromMap(Map<String, dynamic> map) => FeaturePill(
        title: map['title'] ?? '',
        iconName: map['iconName'] ?? 'check_circle',
      );
}

// -----------------------------------------------------------------------------
// ABOUT US SECTION
// -----------------------------------------------------------------------------
class AboutContent {
  final String badge;
  final String title;
  final String subtitle;
  final String storyParagraph1;
  final String storyParagraph2;
  final String missionTitle;
  final String missionText;
  final String visionTitle;
  final String visionText;
  final List<ValueCardItem> values;
  final List<MilestoneItem> milestones;
  final List<TeamMemberItem> team;

  AboutContent({
    required this.badge,
    required this.title,
    required this.subtitle,
    required this.storyParagraph1,
    required this.storyParagraph2,
    required this.missionTitle,
    required this.missionText,
    required this.visionTitle,
    required this.visionText,
    required this.values,
    required this.milestones,
    required this.team,
  });

  AboutContent copyWith({
    String? badge,
    String? title,
    String? subtitle,
    String? storyParagraph1,
    String? storyParagraph2,
    String? missionTitle,
    String? missionText,
    String? visionTitle,
    String? visionText,
    List<ValueCardItem>? values,
    List<MilestoneItem>? milestones,
    List<TeamMemberItem>? team,
  }) {
    return AboutContent(
      badge: badge ?? this.badge,
      title: title ?? this.title,
      subtitle: subtitle ?? this.subtitle,
      storyParagraph1: storyParagraph1 ?? this.storyParagraph1,
      storyParagraph2: storyParagraph2 ?? this.storyParagraph2,
      missionTitle: missionTitle ?? this.missionTitle,
      missionText: missionText ?? this.missionText,
      visionTitle: visionTitle ?? this.visionTitle,
      visionText: visionText ?? this.visionText,
      values: values ?? this.values,
      milestones: milestones ?? this.milestones,
      team: team ?? this.team,
    );
  }

  Map<String, dynamic> toMap() => {
        'badge': badge,
        'title': title,
        'subtitle': subtitle,
        'storyParagraph1': storyParagraph1,
        'storyParagraph2': storyParagraph2,
        'missionTitle': missionTitle,
        'missionText': missionText,
        'visionTitle': visionTitle,
        'visionText': visionText,
        'values': values.map((x) => x.toMap()).toList(),
        'milestones': milestones.map((x) => x.toMap()).toList(),
        'team': team.map((x) => x.toMap()).toList(),
      };

  factory AboutContent.fromMap(Map<String, dynamic> map) => AboutContent(
        badge: map['badge'] ?? '',
        title: map['title'] ?? '',
        subtitle: map['subtitle'] ?? '',
        storyParagraph1: map['storyParagraph1'] ?? '',
        storyParagraph2: map['storyParagraph2'] ?? '',
        missionTitle: map['missionTitle'] ?? '',
        missionText: map['missionText'] ?? '',
        visionTitle: map['visionTitle'] ?? '',
        visionText: map['visionText'] ?? '',
        values: (map['values'] as List<dynamic>?)
                ?.map((x) => ValueCardItem.fromMap(x))
                .toList() ??
            [],
        milestones: (map['milestones'] as List<dynamic>?)
                ?.map((x) => MilestoneItem.fromMap(x))
                .toList() ??
            [],
        team: (map['team'] as List<dynamic>?)
                ?.map((x) => TeamMemberItem.fromMap(x))
                .toList() ??
            [],
      );
}

class ValueCardItem {
  final String icon;
  final String title;
  final String description;

  ValueCardItem({
    required this.icon,
    required this.title,
    required this.description,
  });

  Map<String, dynamic> toMap() =>
      {'icon': icon, 'title': title, 'description': description};

  factory ValueCardItem.fromMap(Map<String, dynamic> map) => ValueCardItem(
        icon: map['icon'] ?? 'star',
        title: map['title'] ?? '',
        description: map['description'] ?? '',
      );
}

class MilestoneItem {
  final String year;
  final String title;
  final String description;

  MilestoneItem({
    required this.year,
    required this.title,
    required this.description,
  });

  Map<String, dynamic> toMap() =>
      {'year': year, 'title': title, 'description': description};

  factory MilestoneItem.fromMap(Map<String, dynamic> map) => MilestoneItem(
        year: map['year'] ?? '',
        title: map['title'] ?? '',
        description: map['description'] ?? '',
      );
}

class TeamMemberItem {
  final String name;
  final String role;
  final String bio;
  final String image;

  TeamMemberItem({
    required this.name,
    required this.role,
    required this.bio,
    required this.image,
  });

  Map<String, dynamic> toMap() => {
        'name': name,
        'role': role,
        'bio': bio,
        'image': image,
      };

  factory TeamMemberItem.fromMap(Map<String, dynamic> map) => TeamMemberItem(
        name: map['name'] ?? '',
        role: map['role'] ?? '',
        bio: map['bio'] ?? '',
        image: map['image'] ?? '',
      );
}

// -----------------------------------------------------------------------------
// ABOUT THE PRODUCT SECTION
// -----------------------------------------------------------------------------
class ProductContent {
  final String badge;
  final String title;
  final String subtitle;
  final String overview;
  final List<ArchitectureHighlight> architectureHighlights;
  final List<ProductModuleItem> modules;
  final List<TechSpecItem> technicalSpecs;
  final List<PricingTierItem> pricingTiers;

  ProductContent({
    required this.badge,
    required this.title,
    required this.subtitle,
    required this.overview,
    required this.architectureHighlights,
    required this.modules,
    required this.technicalSpecs,
    required this.pricingTiers,
  });

  ProductContent copyWith({
    String? badge,
    String? title,
    String? subtitle,
    String? overview,
    List<ArchitectureHighlight>? architectureHighlights,
    List<ProductModuleItem>? modules,
    List<TechSpecItem>? technicalSpecs,
    List<PricingTierItem>? pricingTiers,
  }) {
    return ProductContent(
      badge: badge ?? this.badge,
      title: title ?? this.title,
      subtitle: subtitle ?? this.subtitle,
      overview: overview ?? this.overview,
      architectureHighlights:
          architectureHighlights ?? this.architectureHighlights,
      modules: modules ?? this.modules,
      technicalSpecs: technicalSpecs ?? this.technicalSpecs,
      pricingTiers: pricingTiers ?? this.pricingTiers,
    );
  }

  Map<String, dynamic> toMap() => {
        'badge': badge,
        'title': title,
        'subtitle': subtitle,
        'overview': overview,
        'architectureHighlights':
            architectureHighlights.map((x) => x.toMap()).toList(),
        'modules': modules.map((x) => x.toMap()).toList(),
        'technicalSpecs': technicalSpecs.map((x) => x.toMap()).toList(),
        'pricingTiers': pricingTiers.map((x) => x.toMap()).toList(),
      };

  factory ProductContent.fromMap(Map<String, dynamic> map) => ProductContent(
        badge: map['badge'] ?? '',
        title: map['title'] ?? '',
        subtitle: map['subtitle'] ?? '',
        overview: map['overview'] ?? '',
        architectureHighlights: (map['architectureHighlights'] as List<dynamic>?)
                ?.map((x) => ArchitectureHighlight.fromMap(x))
                .toList() ??
            [],
        modules: (map['modules'] as List<dynamic>?)
                ?.map((x) => ProductModuleItem.fromMap(x))
                .toList() ??
            [],
        technicalSpecs: (map['technicalSpecs'] as List<dynamic>?)
                ?.map((x) => TechSpecItem.fromMap(x))
                .toList() ??
            [],
        pricingTiers: (map['pricingTiers'] as List<dynamic>?)
                ?.map((x) => PricingTierItem.fromMap(x))
                .toList() ??
            [],
      );
}

class ArchitectureHighlight {
  final String title;
  final String subtitle;
  final String description;
  final String icon;

  ArchitectureHighlight({
    required this.title,
    required this.subtitle,
    required this.description,
    required this.icon,
  });

  Map<String, dynamic> toMap() => {
        'title': title,
        'subtitle': subtitle,
        'description': description,
        'icon': icon,
      };

  factory ArchitectureHighlight.fromMap(Map<String, dynamic> map) =>
      ArchitectureHighlight(
        title: map['title'] ?? '',
        subtitle: map['subtitle'] ?? '',
        description: map['description'] ?? '',
        icon: map['icon'] ?? 'devices',
      );
}

class ProductModuleItem {
  final String id;
  final String title;
  final String tag;
  final String summary;
  final String icon;
  final List<String> keyFeatures;

  ProductModuleItem({
    required this.id,
    required this.title,
    required this.tag,
    required this.summary,
    required this.icon,
    required this.keyFeatures,
  });

  ProductModuleItem copyWith({
    String? id,
    String? title,
    String? tag,
    String? summary,
    String? icon,
    List<String>? keyFeatures,
  }) {
    return ProductModuleItem(
      id: id ?? this.id,
      title: title ?? this.title,
      tag: tag ?? this.tag,
      summary: summary ?? this.summary,
      icon: icon ?? this.icon,
      keyFeatures: keyFeatures ?? this.keyFeatures,
    );
  }

  Map<String, dynamic> toMap() => {
        'id': id,
        'title': title,
        'tag': tag,
        'summary': summary,
        'icon': icon,
        'keyFeatures': keyFeatures,
      };

  factory ProductModuleItem.fromMap(Map<String, dynamic> map) =>
      ProductModuleItem(
        id: map['id'] ?? '',
        title: map['title'] ?? '',
        tag: map['tag'] ?? '',
        summary: map['summary'] ?? '',
        icon: map['icon'] ?? 'view_module',
        keyFeatures: List<String>.from(map['keyFeatures'] ?? []),
      );
}

class TechSpecItem {
  final String category;
  final String title;
  final String details;

  TechSpecItem({
    required this.category,
    required this.title,
    required this.details,
  });

  Map<String, dynamic> toMap() => {
        'category': category,
        'title': title,
        'details': details,
      };

  factory TechSpecItem.fromMap(Map<String, dynamic> map) => TechSpecItem(
        category: map['category'] ?? '',
        title: map['title'] ?? '',
        details: map['details'] ?? '',
      );
}

class PricingTierItem {
  final String name;
  final String tag;
  final String priceMonthly;
  final String priceYearly;
  final String description;
  final bool isPopular;
  final List<String> features;

  PricingTierItem({
    required this.name,
    required this.tag,
    required this.priceMonthly,
    required this.priceYearly,
    required this.description,
    required this.isPopular,
    required this.features,
  });

  PricingTierItem copyWith({
    String? name,
    String? tag,
    String? priceMonthly,
    String? priceYearly,
    String? description,
    bool? isPopular,
    List<String>? features,
  }) {
    return PricingTierItem(
      name: name ?? this.name,
      tag: tag ?? this.tag,
      priceMonthly: priceMonthly ?? this.priceMonthly,
      priceYearly: priceYearly ?? this.priceYearly,
      description: description ?? this.description,
      isPopular: isPopular ?? this.isPopular,
      features: features ?? this.features,
    );
  }

  Map<String, dynamic> toMap() => {
        'name': name,
        'tag': tag,
        'priceMonthly': priceMonthly,
        'priceYearly': priceYearly,
        'description': description,
        'isPopular': isPopular,
        'features': features,
      };

  factory PricingTierItem.fromMap(Map<String, dynamic> map) => PricingTierItem(
        name: map['name'] ?? '',
        tag: map['tag'] ?? '',
        priceMonthly: map['priceMonthly'] ?? '',
        priceYearly: map['priceYearly'] ?? '',
        description: map['description'] ?? '',
        isPopular: map['isPopular'] ?? false,
        features: List<String>.from(map['features'] ?? []),
      );
}

// -----------------------------------------------------------------------------
// CONTACT US & FAQ SECTION
// -----------------------------------------------------------------------------
class ContactContent {
  final String badge;
  final String title;
  final String subtitle;
  final String email;
  final String phone;
  final String address;
  final String hours;
  final String whatsapp;
  final List<FaqItem> faqs;

  ContactContent({
    required this.badge,
    required this.title,
    required this.subtitle,
    required this.email,
    required this.phone,
    required this.address,
    required this.hours,
    required this.whatsapp,
    required this.faqs,
  });

  ContactContent copyWith({
    String? badge,
    String? title,
    String? subtitle,
    String? email,
    String? phone,
    String? address,
    String? hours,
    String? whatsapp,
    List<FaqItem>? faqs,
  }) {
    return ContactContent(
      badge: badge ?? this.badge,
      title: title ?? this.title,
      subtitle: subtitle ?? this.subtitle,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      address: address ?? this.address,
      hours: hours ?? this.hours,
      whatsapp: whatsapp ?? this.whatsapp,
      faqs: faqs ?? this.faqs,
    );
  }

  Map<String, dynamic> toMap() => {
        'badge': badge,
        'title': title,
        'subtitle': subtitle,
        'email': email,
        'phone': phone,
        'address': address,
        'hours': hours,
        'whatsapp': whatsapp,
        'faqs': faqs.map((x) => x.toMap()).toList(),
      };

  factory ContactContent.fromMap(Map<String, dynamic> map) => ContactContent(
        badge: map['badge'] ?? '',
        title: map['title'] ?? '',
        subtitle: map['subtitle'] ?? '',
        email: map['email'] ?? '',
        phone: map['phone'] ?? '',
        address: map['address'] ?? '',
        hours: map['hours'] ?? '',
        whatsapp: map['whatsapp'] ?? '',
        faqs: (map['faqs'] as List<dynamic>?)
                ?.map((x) => FaqItem.fromMap(x))
                .toList() ??
            [],
      );
}

class FaqItem {
  final String question;
  final String answer;
  final String category;

  FaqItem({
    required this.question,
    required this.answer,
    required this.category,
  });

  Map<String, dynamic> toMap() => {
        'question': question,
        'answer': answer,
        'category': category,
      };

  factory FaqItem.fromMap(Map<String, dynamic> map) => FaqItem(
        question: map['question'] ?? '',
        answer: map['answer'] ?? '',
        category: map['category'] ?? 'General',
      );
}

// -----------------------------------------------------------------------------
// LEGAL (TERMS & CONDITIONS + PRIVACY POLICY)
// -----------------------------------------------------------------------------
class LegalContent {
  final LegalDocument terms;
  final LegalDocument privacy;

  LegalContent({required this.terms, required this.privacy});

  LegalContent copyWith({
    LegalDocument? terms,
    LegalDocument? privacy,
  }) {
    return LegalContent(
      terms: terms ?? this.terms,
      privacy: privacy ?? this.privacy,
    );
  }

  Map<String, dynamic> toMap() => {
        'terms': terms.toMap(),
        'privacy': privacy.toMap(),
      };

  factory LegalContent.fromMap(Map<String, dynamic> map) => LegalContent(
        terms: LegalDocument.fromMap(map['terms'] ?? {}),
        privacy: LegalDocument.fromMap(map['privacy'] ?? {}),
      );
}

class LegalDocument {
  final String title;
  final String lastUpdated;
  final String summary;
  final List<LegalSection> sections;

  LegalDocument({
    required this.title,
    required this.lastUpdated,
    required this.summary,
    required this.sections,
  });

  LegalDocument copyWith({
    String? title,
    String? lastUpdated,
    String? summary,
    List<LegalSection>? sections,
  }) {
    return LegalDocument(
      title: title ?? this.title,
      lastUpdated: lastUpdated ?? this.lastUpdated,
      summary: summary ?? this.summary,
      sections: sections ?? this.sections,
    );
  }

  Map<String, dynamic> toMap() => {
        'title': title,
        'lastUpdated': lastUpdated,
        'summary': summary,
        'sections': sections.map((x) => x.toMap()).toList(),
      };

  factory LegalDocument.fromMap(Map<String, dynamic> map) => LegalDocument(
        title: map['title'] ?? '',
        lastUpdated: map['lastUpdated'] ?? '',
        summary: map['summary'] ?? '',
        sections: (map['sections'] as List<dynamic>?)
                ?.map((x) => LegalSection.fromMap(x))
                .toList() ??
            [],
      );
}

class LegalSection {
  final String sectionNumber;
  final String heading;
  final String content;

  LegalSection({
    required this.sectionNumber,
    required this.heading,
    required this.content,
  });

  Map<String, dynamic> toMap() => {
        'sectionNumber': sectionNumber,
        'heading': heading,
        'content': content,
      };

  factory LegalSection.fromMap(Map<String, dynamic> map) => LegalSection(
        sectionNumber: map['sectionNumber'] ?? '',
        heading: map['heading'] ?? '',
        content: map['content'] ?? '',
      );
}

// -----------------------------------------------------------------------------
// SITE SETTINGS
// -----------------------------------------------------------------------------
class SiteSettings {
  final String siteName;
  final String tagLine;
  final String adminPin; // Default '1515'
  final String copyrightNotice;
  final String twitterUrl;
  final String githubUrl;
  final String linkedinUrl;
  final String youtubeUrl;
  final String version;

  SiteSettings({
    required this.siteName,
    required this.tagLine,
    required this.adminPin,
    required this.copyrightNotice,
    required this.twitterUrl,
    required this.githubUrl,
    required this.linkedinUrl,
    required this.youtubeUrl,
    required this.version,
  });

  SiteSettings copyWith({
    String? siteName,
    String? tagLine,
    String? adminPin,
    String? copyrightNotice,
    String? twitterUrl,
    String? githubUrl,
    String? linkedinUrl,
    String? youtubeUrl,
    String? version,
  }) {
    return SiteSettings(
      siteName: siteName ?? this.siteName,
      tagLine: tagLine ?? this.tagLine,
      adminPin: adminPin ?? this.adminPin,
      copyrightNotice: copyrightNotice ?? this.copyrightNotice,
      twitterUrl: twitterUrl ?? this.twitterUrl,
      githubUrl: githubUrl ?? this.githubUrl,
      linkedinUrl: linkedinUrl ?? this.linkedinUrl,
      youtubeUrl: youtubeUrl ?? this.youtubeUrl,
      version: version ?? this.version,
    );
  }

  Map<String, dynamic> toMap() => {
        'siteName': siteName,
        'tagLine': tagLine,
        'adminPin': adminPin,
        'copyrightNotice': copyrightNotice,
        'twitterUrl': twitterUrl,
        'githubUrl': githubUrl,
        'linkedinUrl': linkedinUrl,
        'youtubeUrl': youtubeUrl,
        'version': version,
      };

  factory SiteSettings.fromMap(Map<String, dynamic> map) => SiteSettings(
        siteName: map['siteName'] ?? 'Darzi',
        tagLine: map['tagLine'] ?? 'Bespoke Atelier Management',
        adminPin: map['adminPin'] ?? '1515',
        copyrightNotice: map['copyrightNotice'] ??
            '© 2026 Darzi Inc. & TailorFlow Systems. All rights reserved.',
        twitterUrl: map['twitterUrl'] ?? 'https://twitter.com',
        githubUrl: map['githubUrl'] ?? 'https://github.com/akshay1515/Darzi',
        linkedinUrl: map['linkedinUrl'] ?? 'https://linkedin.com',
        youtubeUrl: map['youtubeUrl'] ?? 'https://youtube.com',
        version: map['version'] ?? 'v2.4.0-desktop',
      );
}


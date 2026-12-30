export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface FeaturePill {
  title: string;
  iconName: string;
}

export interface HeroContent {
  announcement: string;
  showAnnouncement: boolean;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  stats: StatItem[];
  pills: FeaturePill[];
}

export interface ValueCardItem {
  icon: string;
  title: string;
  description: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
}

export interface TeamMemberItem {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface AboutContent {
  badge: string;
  title: string;
  subtitle: string;
  storyParagraph1: string;
  storyParagraph2: string;
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  values: ValueCardItem[];
  milestones: MilestoneItem[];
  team: TeamMemberItem[];
}

export interface ArchitectureHighlight {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface ProductModuleItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  icon: string;
  keyFeatures: string[];
}

export interface TechSpecItem {
  category: string;
  title: string;
  details: string;
}

export interface PricingTierItem {
  name: string;
  tag: string;
  priceMonthly: string;
  priceYearly: string;
  description: string;
  isPopular: boolean;
  features: string[];
}

export interface ProductContent {
  badge: string;
  title: string;
  subtitle: string;
  overview: string;
  architectureHighlights: ArchitectureHighlight[];
  modules: ProductModuleItem[];
  technicalSpecs: TechSpecItem[];
  pricingTiers: PricingTierItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface ContactContent {
  badge: string;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  whatsapp: string;
  faqs: FaqItem[];
}

export interface LegalSection {
  sectionNumber: string;
  heading: string;
  content: string;
}

export interface LegalDocument {
  title: string;
  lastUpdated: string;
  summary: string;
  sections: LegalSection[];
}

export interface LegalComplianceInfo {
  legalBusinessName: string;
  entityType: string;
  gstin: string;
  registeredAddress: string;
  supportEmail: string;
  supportPhone: string;
  grievanceOfficer: string;
  grievanceEmail: string;
  grievancePhone: string;
  grievanceResponseTime: string;
  governingLaw: string;
  jurisdictionCity: string;
  currency: string;
  paymentGatewayNote: string;
  refundWindow: string;
  refundTimeline: string;
}

export interface LegalContent {
  terms: LegalDocument;
  privacy: LegalDocument;
  refundPolicy?: LegalDocument;
  compliance?: LegalComplianceInfo;
}

export interface SiteSettings {
  siteName: string;
  tagLine: string;
  adminPin?: string;
  copyrightNotice: string;
  twitterUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  version: string;
}

export interface NavLinkItem {
  label: string;
  path: string;
}

export interface NavigationContent {
  logoUrl: string;
  logoAlt: string;
  headerLinks: NavLinkItem[];
  mobileExtraLinks: NavLinkItem[];
  adminLinkLabel: string;
  bookDemoCta: string;
  mobileBookDemoCta: string;
  footerLinks: NavLinkItem[];
}

export interface BinderPageMetric {
  label: string;
  value: string;
}

export interface BinderPageItem {
  index: string;
  chapter: string;
  tabLabel: string;
  title: string;
  italicAccent: string;
  summary: string;
  metrics: BinderPageMetric[];
  image: string;
  imageAlt: string;
  caption: string;
  bullets: string[];
}

export interface QueueRowItem {
  code: string;
  stage: string;
  tone: 'brass' | 'emerald' | 'ivory';
}

export interface BillLineItem {
  label: string;
  amount: string;
  tone: 'default' | 'positive' | 'total';
}

export interface MobileOperationCard {
  eyebrow: string;
  tag: string;
  title: string;
  subtitle: string;
  footer: string;
  theme: 'paper' | 'dark' | 'ivory';
}

export interface WorkflowStageItem {
  index: string;
  title: string;
  detail: string;
}

export interface HomeWhyCard {
  num: string;
  icon: string;
  title: string;
  body: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  house: string;
}

export interface HomeExtrasContent {
  offlineStatusLabel: string;
  latestEditionLabel: string;
  latestEditionNote: string;
  mosaic: {
    leftImage: string;
    leftImageAlt: string;
    leftCaption: string;
    queueEyebrow: string;
    queueValue: string;
    queueLabel: string;
    queueRows: QueueRowItem[];
    middleImage: string;
    middleImageAlt: string;
    middleCaption: string;
    billEyebrow: string;
    billBadge: string;
    billLines: BillLineItem[];
    billFooterLeft: string;
    billFooterRight: string;
  };
  mobileCarouselTitle: string;
  mobileCarouselHint: string;
  mobileCards: MobileOperationCard[];
  pillarsEyebrow: string;
  pillarsTitlePrefix: string;
  pillarsTitleHighlight: string;
  prevSheetLabel: string;
  nextSheetLabel: string;
  fullSpecsLabel: string;
  binderPages: BinderPageItem[];
  workflowTitlePrefix: string;
  workflowTitleHighlight: string;
  workflowNumber: string;
  sampleCard: {
    eyebrow: string;
    unitsLabel: string;
    customerTitle: string;
    customerHighlight: string;
    measurements: Array<{ label: string; value: string }>;
    note: string;
  };
  workflowStages: WorkflowStageItem[];
  whyEyebrow: string;
  whyTitlePrefix: string;
  whyTitleHighlight: string;
  whyCards: HomeWhyCard[];
  pricingEyebrow: string;
  pricingTitlePrefix: string;
  pricingTitleHighlight: string;
  monthlyLabel: string;
  yearlyLabel: string;
  popularBadge: string;
  ctaPrefix: string;
  testimonialsEyebrow: string;
  testimonialsTitlePrefix: string;
  testimonialsTitleHighlight: string;
  testimonials: TestimonialItem[];
}

export interface KeyValueRow {
  label: string;
  value: string;
}

export interface IconCardItem {
  icon: string;
  title: string;
  body: string;
}

export interface PrivacyPillarItem {
  num: string;
  icon: string;
  title: string;
  body: string;
}

export interface PrivacySpecimenRow {
  field: string;
  storage: string;
  protection: string;
  shared: string;
}

export interface TermsKhataRow {
  label: string;
  amount: string;
  tone: 'default' | 'discount' | 'total';
}

export interface PageLabelsContent {
  product: {
    sideNote: string;
    highlightsEyebrow: string;
    highlightsTitlePrefix: string;
    highlightsTitleHighlight: string;
    highlightsNumber: string;
    modulesEyebrow: string;
    modulesTitlePrefix: string;
    modulesTitleHighlight: string;
    moduleBadge: string;
    offlineFootNote: string;
    moduleCtaLabel: string;
    specsEyebrow: string;
    specsTitlePrefix: string;
    specsTitleHighlight: string;
    specsNumber: string;
    specsCol1: string;
    specsCol2: string;
    specsCol3: string;
    pricingEyebrow: string;
    pricingTitlePrefix: string;
    pricingTitleHighlight: string;
    monthlyLabel: string;
    yearlyLabel: string;
    ctaPrefix: string;
  };
  about: {
    titlePrefix: string;
    titleHighlight: string;
    metaRows: KeyValueRow[];
    storyCardEyebrow: string;
    promiseEyebrow: string;
    goalEyebrow: string;
    valuesEyebrow: string;
    valuesTitlePrefix: string;
    valuesTitleHighlight: string;
    valuesNumber: string;
    journeyEyebrow: string;
    journeyTitlePrefix: string;
    journeyTitleHighlight: string;
    journeyNumber: string;
    chapterPrefix: string;
    teamEyebrow: string;
    teamTitlePrefix: string;
    teamTitleHighlight: string;
    advisorFallbackLabel: string;
  };
  contact: {
    responseNote: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    directEyebrow: string;
    directTitle: string;
    emailLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    officeEyebrow: string;
    officeTitle: string;
    helpOnLabel: string;
    helpOnValue: string;
    hoursLabel: string;
    formEyebrow: string;
    formTitlePrefix: string;
    formTitleHighlight: string;
    nameLabel: string;
    namePlaceholder: string;
    shopLabel: string;
    shopPlaceholder: string;
    emailLabelInput: string;
    emailPlaceholder: string;
    phoneLabelInput: string;
    phonePlaceholder: string;
    sizeLabel: string;
    sizeOptions: string[];
    garmentsLabel: string;
    garmentsPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    helperNote: string;
    submitLabel: string;
    faqEyebrow: string;
    faqTitlePrefix: string;
    faqTitleHighlight: string;
    faqNumber: string;
    successEyebrowPrefix: string;
    successTitlePrefix: string;
    successBodyPrefix: string;
    successBodySuffix: string;
    successButtonLabel: string;
  };
  privacy: {
    eyebrow: string;
    storageBoxLabel: string;
    storageBoxValue: string;
    updatedPrefix: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    goldenImage: string;
    goldenImageAlt: string;
    goldenEyebrow: string;
    goldenTitlePrefix: string;
    goldenTitleHighlight: string;
    goldenBody: string;
    quoteLabel: string;
    quoteText: string;
    pillarsTitlePrefix: string;
    pillarsTitleHighlight: string;
    pillarsNumber: string;
    pillars: PrivacyPillarItem[];
    tableTitlePrefix: string;
    tableTitleHighlight: string;
    tableNumber: string;
    tableCol1: string;
    tableCol2: string;
    tableCol3: string;
    tableCol4: string;
    specimenRows: PrivacySpecimenRow[];
    sectionPrefix: string;
  };
  terms: {
    eyebrow: string;
    metaRows: KeyValueRow[];
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    indexTitle: string;
    articleLabels: string[];
    pointLabels: string[];
    autonomousCards: IconCardItem[];
    insertImage: string;
    insertImageAlt: string;
    insertEyebrow: string;
    insertTitle: string;
    insertBody: string;
    khataTitle: string;
    khataBadge: string;
    khataRows: TermsKhataRow[];
    hardwareCards: IconCardItem[];
    pledgeLabel: string;
    pledgeText: string;
    signoffEyebrow: string;
    signoffTitle: string;
    signoffSubtitle: string;
    badgeTop: string;
    badgeBottom: string;
    leftLabel: string;
    leftTitle: string;
    leftSubLeft: string;
    leftSubRight: string;
    rightLabel: string;
    rightTitle: string;
    rightSubLeft: string;
    rightSubRight: string;
  };
  demoModal: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    shopLabel: string;
    shopPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    sizeLabel: string;
    garmentsLabel: string;
    garmentsPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    cancelLabel: string;
    submitLabel: string;
    successEyebrowPrefix: string;
    successTitleHighlight: string;
    successTitleSuffix: string;
    successButtonLabel: string;
  };
}

export interface SiteContent {
  hero: HeroContent;
  about: AboutContent;
  product: ProductContent;
  contact: ContactContent;
  legal: LegalContent;
  settings: SiteSettings;
  navigation: NavigationContent;
  homeExtras: HomeExtrasContent;
  pageLabels: PageLabelsContent;
}

export const ALLOWED_SECTION_KEYS = [
  'hero',
  'about',
  'product',
  'contact',
  'legal',
  'settings',
  'navigation',
  'homeExtras',
  'pageLabels',
] as const;

export type SectionKey = (typeof ALLOWED_SECTION_KEYS)[number];

export type InquiryStatus = 'new' | 'in_progress' | 'contacted' | 'closed';

export type InquiryType = 'enquiry' | 'complaint';

export interface InquiryModel {
  id: string;
  inquiryType?: InquiryType;
  name: string;
  atelierName: string;
  email: string;
  phone: string;
  atelierSize: string;
  garments: string;
  message: string;
  submittedAt: string; // ISO string
  status: InquiryStatus;
  adminNotes: string;
}

export interface NotificationAccount {
  email: string;
  label: string;
  notifyOnInquiry: boolean;
  notifyOnComplaint: boolean;
}

export interface NotificationSettings {
  enabled: boolean;
  notifyOnInquiry: boolean;
  notifyOnComplaint: boolean;
  recipientEmails: string[];
  accounts?: NotificationAccount[];
  subjectPrefix: string;
  updatedAt?: string;
  updatedBy?: string;
}

export type SmtpSource = 'database' | 'env' | 'none';

export interface SmtpStatusInfo {
  configured: boolean;
  source: SmtpSource;
  missingVars: string[];
  hostSummary: string;
  port: number | null;
  secure: boolean;
  fromAddress: string;
  fromName?: string;
}

export interface SmtpConfigPublic {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  fromAddress: string;
  fromName: string;
  hasPassword: boolean;
  source: SmtpSource;
  updatedAt?: string;
  updatedBy?: string;
}

export interface AdminUserModel {
  id: number;
  email: string;
  displayName: string;
  photoUrl: string;
  role: string;
  lastLoginAt: string;
}

export interface DatabaseEnvFlag {
  key: string;
  label: string;
  isSet: boolean;
}

export interface DatabaseSectionMeta {
  sectionKey: string;
  updatedAt: string;
  updatedBy: string;
}

export interface DatabaseStatusReport {
  status: 'connected' | 'error';
  checkedAt: string;
  latencyMs: number | null;
  errorMessage?: string;
  instance: {
    projectId: string;
    instanceName: string;
    region: string;
    edition: string;
    databaseName: string;
    hostSummary: string;
    sslMode: string;
    postgresVersion: string;
    databaseSizeBytes: number | null;
    serverTime: string | null;
    consoleUrl: string;
  };
  pool: {
    total: number;
    idle: number;
    waiting: number;
    max: number;
  };
  tables: Array<{
    name: string;
    rowCount: number;
  }>;
  sections: DatabaseSectionMeta[];
  missingSectionKeys: string[];
  envFlags: DatabaseEnvFlag[];
}

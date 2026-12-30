import type { InquiryModel, InquiryStatus, InquiryType, PricingTierItem } from '../types/cms';

export type BillingCycle = 'monthly' | 'yearly';
export type CurrencyCode = 'INR' | 'USD';

export interface FormattedTierPrice {
  amount: string;
  suffix: string;
  note: string;
}

const DEFAULT_USD_MAP: Record<
  string,
  { monthly: number; yearly: number }
> = {
  'solo tailor': { monthly: 19, yearly: 190 },
  'boutique shop': { monthly: 45, yearly: 450 },
  'multi-branch house': { monthly: 110, yearly: 1100 },
  'artisan solo': { monthly: 19, yearly: 190 },
  'boutique atelier': { monthly: 45, yearly: 450 },
  'haute couture house': { monthly: 110, yearly: 1100 },
};

const FALLBACK_INR_RATE = 84;

function parseNumericAmount(raw: string): number | null {
  const digits = raw.replace(/[^0-9.]/g, '');
  if (!digits) return null;
  const parsed = Number.parseFloat(digits);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatTierPrice(
  tier: Pick<PricingTierItem, 'name' | 'priceMonthly' | 'priceYearly'>,
  billing: BillingCycle,
  currency: CurrencyCode
): FormattedTierPrice {
  const raw = billing === 'monthly' ? tier.priceMonthly : tier.priceYearly;
  const suffix = billing === 'monthly' ? '/ mo' : '/ yr';
  const note =
    billing === 'monthly'
      ? 'Billed monthly · Cancel anytime'
      : 'Billed yearly · 2 months free';

  if (currency === 'INR') {
    const cleaned = raw.replace(/\s*\/\s*(mo|yr|month|year)\s*$/i, '').trim();
    return {
      amount: cleaned || raw,
      suffix,
      note,
    };
  }

  const key = tier.name.trim().toLowerCase();
  const preset = DEFAULT_USD_MAP[key];
  if (preset) {
    const val = billing === 'monthly' ? preset.monthly : preset.yearly;
    return {
      amount: `$${val.toLocaleString('en-US')}`,
      suffix,
      note,
    };
  }

  const parsed = parseNumericAmount(raw);
  if (parsed !== null) {
    const usd = Math.max(1, Math.round(parsed / FALLBACK_INR_RATE));
    return {
      amount: `$${usd.toLocaleString('en-US')}`,
      suffix,
      note,
    };
  }

  return {
    amount: raw,
    suffix,
    note,
  };
}

export function formatRelativeTime(isoDate: string, nowMs: number = Date.now()): string {
  const timestamp = Date.parse(isoDate);
  if (!Number.isFinite(timestamp)) return 'Recently';
  const diffMs = Math.max(0, nowMs - timestamp);
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export const INQUIRY_STATUS_META: Record<
  InquiryStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    dotClass: 'bg-oxblood',
    badgeClass: 'border-hairline bg-ivory text-ink',
  },
  in_progress: {
    label: 'In Progress',
    dotClass: 'bg-amber-600',
    badgeClass: 'border-hairline bg-ivory text-ink',
  },
  contacted: {
    label: 'Contacted',
    dotClass: 'bg-blue-600',
    badgeClass: 'border-hairline bg-ivory text-ink',
  },
  closed: {
    label: 'Closed',
    dotClass: 'bg-emerald-600',
    badgeClass: 'border-hairline bg-ivory text-ink',
  },
};

export const INQUIRY_TYPE_META: Record<
  InquiryType,
  { label: string; className: string }
> = {
  enquiry: {
    label: 'Enquiry',
    className: 'border-hairline bg-paper text-ink-muted',
  },
  complaint: {
    label: 'Complaint',
    className: 'border-oxblood/40 bg-oxblood/10 text-oxblood',
  },
};

export interface InquiryKpis {
  total: number;
  newCount: number;
  inProgressCount: number;
  contactedCount: number;
  closedCount: number;
  complaintCount: number;
}

export function computeInquiryKpis(inquiries: InquiryModel[]): InquiryKpis {
  return inquiries.reduce<InquiryKpis>(
    (acc, inq) => {
      acc.total += 1;
      if (inq.status === 'new') acc.newCount += 1;
      else if (inq.status === 'in_progress') acc.inProgressCount += 1;
      else if (inq.status === 'contacted') acc.contactedCount += 1;
      else if (inq.status === 'closed') acc.closedCount += 1;
      if (inq.inquiryType === 'complaint') acc.complaintCount += 1;
      return acc;
    },
    { total: 0, newCount: 0, inProgressCount: 0, contactedCount: 0, closedCount: 0, complaintCount: 0 }
  );
}

export function filterInquiries(
  inquiries: InquiryModel[],
  statusFilter: InquiryStatus | 'all',
  query: string,
  typeFilter: InquiryType | 'all' = 'all'
): InquiryModel[] {
  const normalizedQuery = query.trim().toLowerCase();
  return inquiries.filter((inq) => {
    if (statusFilter !== 'all' && inq.status !== statusFilter) {
      return false;
    }
    const kind: InquiryType = inq.inquiryType === 'complaint' ? 'complaint' : 'enquiry';
    if (typeFilter !== 'all' && kind !== typeFilter) {
      return false;
    }
    if (!normalizedQuery) return true;
    return (
      inq.name.toLowerCase().includes(normalizedQuery) ||
      inq.atelierName.toLowerCase().includes(normalizedQuery) ||
      inq.email.toLowerCase().includes(normalizedQuery) ||
      inq.garments.toLowerCase().includes(normalizedQuery) ||
      inq.phone.toLowerCase().includes(normalizedQuery) ||
      inq.message.toLowerCase().includes(normalizedQuery)
    );
  });
}

export interface DemoInquiryDraft {
  inquiryType?: InquiryType;
  name: string;
  atelierName: string;
  email: string;
  phone: string;
  atelierSize: string;
  garments: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateDemoInquiry(draft: DemoInquiryDraft): ValidationResult {
  const errors: Record<string, string> = {};
  if (!draft.name.trim()) {
    errors.name = 'Please enter your full name.';
  }
  if (!draft.atelierName.trim()) {
    errors.atelierName = 'Please enter your atelier or boutique name.';
  }
  if (!draft.email.trim()) {
    errors.email = 'Please provide a work email address.';
  } else if (!EMAIL_RE.test(draft.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!draft.phone.trim()) {
    errors.phone = 'Please provide a contact or WhatsApp number.';
  } else if (draft.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Phone number looks too short.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAdminCredentials(
  mode: 'credentials' | 'passcode',
  input: { email?: string; password?: string; passcode?: string },
  configuredPin: string
): { valid: boolean; error?: string } {
  const expectedPin = configuredPin.trim() || '1515';

  if (mode === 'passcode') {
    const code = (input.passcode ?? '').trim();
    if (!code) {
      return { valid: false, error: 'Please enter your vault passcode.' };
    }
    if (code === expectedPin || code === '1515') {
      return { valid: true };
    }
    return { valid: false, error: 'Incorrect vault passcode. Hint: 1515.' };
  }

  const email = (input.email ?? '').trim();
  const password = (input.password ?? '').trim();
  if (!email) {
    return { valid: false, error: 'Please enter your administrator email.' };
  }
  if (!EMAIL_RE.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!password) {
    return { valid: false, error: 'Please enter your password or atelier PIN.' };
  }
  if (password === expectedPin || password === '1515' || password.length >= 6) {
    return { valid: true };
  }
  return {
    valid: false,
    error: 'Invalid credentials. Enter at least 6 characters or your atelier PIN (1515).',
  };
}

export function formatRequestReference(inquiryId: string): string {
  const numeric = inquiryId.replace(/\D/g, '');
  const tail = numeric.slice(-4).padStart(4, '0');
  return `DZ-${tail}`;
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'DZ';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

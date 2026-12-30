import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeInquiryKpis,
  filterInquiries,
  formatRelativeTime,
  formatRequestReference,
  formatTierPrice,
  getInitials,
  validateAdminCredentials,
  validateDemoInquiry,
} from '../src/utils/editorial';
import type { InquiryModel } from '../src/types/cms';

test('formatTierPrice formats INR monthly and yearly directly from CMS values', () => {
  const tier = {
    name: 'Boutique Atelier',
    priceMonthly: '₹3,499 / mo',
    priceYearly: '₹34,990 / yr',
  };

  const monthly = formatTierPrice(tier, 'monthly', 'INR');
  assert.equal(monthly.amount, '₹3,499');
  assert.equal(monthly.suffix, '/ mo');

  const yearly = formatTierPrice(tier, 'yearly', 'INR');
  assert.equal(yearly.amount, '₹34,990');
  assert.equal(yearly.suffix, '/ yr');
  assert.match(yearly.note, /2 months free/);
});

test('formatTierPrice switches known tiers to exact USD prices and converts custom tiers', () => {
  const known = {
    name: 'Haute Couture House',
    priceMonthly: '₹8,999 / mo',
    priceYearly: '₹89,990 / yr',
  };
  assert.equal(formatTierPrice(known, 'monthly', 'USD').amount, '$110');
  assert.equal(formatTierPrice(known, 'yearly', 'USD').amount, '$1,100');

  const custom = {
    name: 'Heritage Guild',
    priceMonthly: '₹4,200 / mo',
    priceYearly: '₹42,000 / yr',
  };
  assert.equal(formatTierPrice(custom, 'monthly', 'USD').amount, '$50');
});

test('formatRelativeTime produces crisp editorial labels', () => {
  const base = Date.UTC(2026, 11, 29, 12, 0, 0);
  assert.equal(formatRelativeTime(new Date(base - 20_000).toISOString(), base), 'Just now');
  assert.equal(formatRelativeTime(new Date(base - 14 * 60_000).toISOString(), base), '14m ago');
  assert.equal(formatRelativeTime(new Date(base - 2 * 3600_000).toISOString(), base), '2h ago');
  assert.equal(formatRelativeTime(new Date(base - 26 * 3600_000).toISOString(), base), 'Yesterday');
  assert.equal(formatRelativeTime(new Date(base - 3 * 86_400_000).toISOString(), base), '3d ago');
});

const SAMPLE: InquiryModel[] = [
  {
    id: 'inq_1',
    name: 'Vikramaditya R.',
    atelierName: 'Rathore Bespoke House',
    email: 'vikram@rathore.in',
    phone: '+91 98111 22334',
    atelierSize: '18 Karigars',
    garments: 'Bandhgala & Sherwani',
    message: 'Need cutting tickets',
    submittedAt: new Date().toISOString(),
    status: 'new',
    adminNotes: '',
  },
  {
    id: 'inq_2',
    name: 'Ananya Mehra',
    atelierName: 'Maison Mehra Couture',
    email: 'ananya@maisonmehra.in',
    phone: '+91 97654 32190',
    atelierSize: '32 Karigars',
    garments: 'Bridal Lehengas',
    message: 'Demo requested',
    submittedAt: new Date().toISOString(),
    status: 'in_progress',
    adminNotes: '',
  },
  {
    id: 'inq_3',
    name: 'R. S. Gill',
    atelierName: 'Kala Niketan Tailors',
    email: 'gill@kalaniketan.in',
    phone: '+91 98880 11223',
    atelierSize: '9 Karigars',
    garments: 'Menswear & Shirts',
    message: 'Onboarding complete',
    submittedAt: new Date().toISOString(),
    status: 'closed',
    adminNotes: '',
  },
];

test('computeInquiryKpis and filterInquiries aggregate and match accurately', () => {
  const kpis = computeInquiryKpis(SAMPLE);
  assert.deepEqual(kpis, {
    total: 3,
    newCount: 1,
    inProgressCount: 1,
    contactedCount: 0,
    closedCount: 1,
    complaintCount: 0,
  });

  assert.equal(filterInquiries(SAMPLE, 'new', '').length, 1);
  assert.equal(filterInquiries(SAMPLE, 'all', 'lehenga').length, 1);
  assert.equal(filterInquiries(SAMPLE, 'closed', 'rathore').length, 0);
  assert.equal(filterInquiries(SAMPLE, 'all', '', 'complaint').length, 0);
  assert.equal(
    filterInquiries([{ ...SAMPLE[0], inquiryType: 'complaint' }, SAMPLE[1]], 'all', '', 'complaint').length,
    1
  );
});

test('validateDemoInquiry rejects missing/invalid fields and accepts complete draft', () => {
  const bad = validateDemoInquiry({
    name: '',
    atelierName: 'House',
    email: 'not-an-email',
    phone: '123',
    atelierSize: '5',
    garments: '',
    message: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);

  const ok = validateDemoInquiry({
    name: 'Meera Joshi',
    atelierName: 'Atelier Joshi',
    email: 'meera@joshi.in',
    phone: '+91 98765 43210',
    atelierSize: '8',
    garments: 'Suits',
    message: 'Walkthrough please',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('validateAdminCredentials checks both passcode and email/password modes', () => {
  assert.equal(validateAdminCredentials('passcode', { passcode: '9999' }, '1515').valid, false);
  assert.equal(validateAdminCredentials('passcode', { passcode: '1515' }, '1515').valid, true);
  assert.equal(validateAdminCredentials('passcode', { passcode: '4242' }, '4242').valid, true);

  assert.equal(
    validateAdminCredentials('credentials', { email: 'bad', password: 'secret' }, '1515').valid,
    false
  );
  assert.equal(
    validateAdminCredentials('credentials', { email: 'admin@atelier.in', password: '12' }, '1515')
      .valid,
    false
  );
  assert.equal(
    validateAdminCredentials('credentials', { email: 'admin@atelier.in', password: '1515' }, '1515')
      .valid,
    true
  );
});

test('formatRequestReference and getInitials produce clean display strings', () => {
  assert.equal(formatRequestReference('inq_173549802145'), 'DZ-2145');
  assert.equal(getInitials('Akshay Sharma'), 'AS');
  assert.equal(getInitials('Masterji R. K. Verma'), 'MV');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquiryEmailContent,
  escapeHtml,
  normalizeInquiryType,
  normalizeRecipientEmails,
  sanitizeHeaderValue,
} from '../src/lib/mailer.ts';

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml(`<script>alert("xss")</script> & 'quote'`),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;quote&#39;'
  );
});

test('sanitizeHeaderValue strips CR/LF and collapses whitespace', () => {
  assert.equal(
    sanitizeHeaderValue('Hello\r\nBcc: evil@example.com\n  World'),
    'Hello Bcc: evil@example.com World'
  );
});

test('normalizeRecipientEmails trims, lowercases, dedupes, and flags invalid entries', () => {
  const result = normalizeRecipientEmails([
    '  Admin@Darzi.in ',
    'admin@darzi.in',
    'Support@Darzi.in',
    'not-an-email',
    'bad\r\n@darzi.in',
    '',
  ]);
  assert.deepEqual(result.emails, ['admin@darzi.in', 'support@darzi.in']);
  assert.deepEqual(result.invalid, ['not-an-email', 'bad\r\n@darzi.in']);
});

test('normalizeInquiryType allowlists complaint and defaults everything else to enquiry', () => {
  assert.equal(normalizeInquiryType('complaint'), 'complaint');
  assert.equal(normalizeInquiryType('enquiry'), 'enquiry');
  assert.equal(normalizeInquiryType('anything-else'), 'enquiry');
  assert.equal(normalizeInquiryType(undefined), 'enquiry');
});

test('buildInquiryEmailContent escapes untrusted HTML and labels complaints clearly', () => {
  const built = buildInquiryEmailContent(
    {
      id: 'inq_1700000001234',
      inquiryType: 'complaint',
      name: '<b>Raju</b>',
      atelierName: 'Royal Tailors\r\nInjected',
      email: 'raju@example.com',
      phone: '+91 9876543210',
      atelierSize: '5–10 Tailors',
      garments: 'Suits',
      message: '<img src=x onerror=alert(1)> Slip printer jammed',
      submittedAt: '2026-12-29T10:00:00.000Z',
      status: 'new',
      adminNotes: '',
    },
    '[Darzi]'
  );
  assert.ok(built.subject.includes('New Complaint'));
  assert.ok(!built.subject.includes('\r') && !built.subject.includes('\n'));
  assert.ok(built.html.includes('NEW COMPLAINT'));
  assert.ok(built.html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!built.html.includes('<img src=x onerror=alert(1)>'));
  assert.equal(built.referenceCode, 'DZ-1234');
});

test('encryptSecret and decryptSecret round-trip SMTP passwords cleanly', async () => {
  const { encryptSecret, decryptSecret } = await import('../src/lib/mailer.ts');
  const encrypted = encryptSecret('super-secret-app-pass-1234');
  assert.notEqual(encrypted, 'super-secret-app-pass-1234');
  assert.equal(encrypted.split(':').length, 3);
  assert.equal(decryptSecret(encrypted), 'super-secret-app-pass-1234');
});

test('validateSmtpHost and validateSmtpPort block internal targets and allow mail servers', async () => {
  const { validateSmtpHost, validateSmtpPort } = await import('../src/lib/mailer.ts');
  assert.equal(validateSmtpHost('smtp.gmail.com').valid, true);
  assert.equal(validateSmtpHost('smtp-relay.brevo.com').valid, true);
  assert.equal(validateSmtpHost('localhost').valid, false);
  assert.equal(validateSmtpHost('127.0.0.1').valid, false);
  assert.equal(validateSmtpHost('169.254.169.254').valid, false);
  assert.equal(validateSmtpHost('10.0.0.5').valid, false);
  assert.equal(validateSmtpHost('https://smtp.gmail.com').valid, false);
  assert.equal(validateSmtpPort(465).valid, true);
  assert.equal(validateSmtpPort(587).valid, true);
  assert.equal(validateSmtpPort(5432).valid, false);
  assert.equal(validateSmtpPort(22).valid, false);
});

test('normalizeNotificationAccounts and getRecipientsForInquiry route enquiries vs complaints', async () => {
  const { normalizeNotificationAccounts, getRecipientsForInquiry } = await import(
    '../src/lib/mailer.ts'
  );
  const parsed = normalizeNotificationAccounts([
    {
      email: ' Owner@Darzi.in ',
      label: 'Owner',
      notifyOnInquiry: true,
      notifyOnComplaint: true,
    },
    {
      email: 'support@darzi.in',
      label: 'Support Desk',
      notifyOnInquiry: false,
      notifyOnComplaint: true,
    },
    {
      email: 'sales@darzi.in',
      label: 'Sales',
      notifyOnInquiry: true,
      notifyOnComplaint: false,
    },
    {
      email: 'bad-email',
      label: 'Broken',
      notifyOnInquiry: true,
      notifyOnComplaint: true,
    },
  ]);
  assert.deepEqual(parsed.invalid, ['bad-email']);
  assert.equal(parsed.accounts.length, 3);
  const settings = {
    enabled: true,
    notifyOnInquiry: true,
    notifyOnComplaint: true,
    recipientEmails: parsed.emails,
    accounts: parsed.accounts,
    subjectPrefix: '[Darzi]',
  };
  assert.deepEqual(getRecipientsForInquiry(settings, 'enquiry'), [
    'owner@darzi.in',
    'sales@darzi.in',
  ]);
  assert.deepEqual(getRecipientsForInquiry(settings, 'complaint'), [
    'owner@darzi.in',
    'support@darzi.in',
  ]);
});

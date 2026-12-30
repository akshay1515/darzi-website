import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import type {
  InquiryModel,
  InquiryType,
  NotificationAccount,
  NotificationSettings,
  SmtpConfigPublic,
  SmtpSource,
  SmtpStatusInfo,
} from '../types/cms.ts';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_NOTIFICATION_RECIPIENTS = 50;

const BLOCKED_PORTS = new Set([22, 80, 443, 3306, 5432, 6379, 8080, 27017]);
const EPHEMERAL_KEY = crypto.randomBytes(32);

export interface StoredSmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  passEncrypted: string;
  fromAddress: string;
  fromName: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface ResolvedSmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromAddress: string;
  fromName: string;
  source: SmtpSource;
  missingVars: string[];
  updatedAt?: string;
  updatedBy?: string;
}

function getEncryptionKey(): Buffer {
  const seed = (
    process.env['CONFIG_ENCRYPTION_KEY'] ??
    process.env['SQL_PASSWORD'] ??
    ''
  ).trim();
  if (!seed) {
    return EPHEMERAL_KEY;
  }
  return crypto.scryptSync(seed, 'darzi-smtp-config-v1', 32);
}

export function encryptSecret(plaintext: string): string {
  if (!plaintext) return '';
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString('base64')}:${authTag.toString('base64')}:${encrypted.toString('base64')}`;
}

export function decryptSecret(payload: string): string {
  if (!payload) return '';
  const parts = payload.split(':');
  if (parts.length !== 3) return '';
  try {
    const key = getEncryptionKey();
    const iv = Buffer.from(parts[0], 'base64');
    const authTag = Buffer.from(parts[1], 'base64');
    const ciphertext = Buffer.from(parts[2], 'base64');
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return decrypted.toString('utf8');
  } catch (error) {
    console.error('[mailer] Could not decrypt stored SMTP secret:', error);
    return '';
  }
}

export function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderValue(value: string): string {
  return String(value ?? '')
    .replace(/[\r\n\0]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeInquiryType(value: unknown): InquiryType {
  return value === 'complaint' ? 'complaint' : 'enquiry';
}

export function validateSmtpHost(rawHost: string): { valid: boolean; host: string; error?: string } {
  const host = sanitizeHeaderValue(rawHost).toLowerCase();
  if (!host) {
    return { valid: false, host: '', error: 'SMTP host is required (e.g. smtp.gmail.com).' };
  }
  if (host.length > 253) {
    return { valid: false, host: '', error: 'SMTP host name is too long.' };
  }
  if (host.includes('://') || host.includes('/') || host.includes(' ')) {
    return {
      valid: false,
      host: '',
      error: 'Enter only the server hostname (for example smtp.gmail.com), without https://.',
    };
  }
  if (
    host === 'localhost' ||
    host === '::1' ||
    host === '[::1]' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return { valid: false, host: '', error: 'Internal or loopback SMTP hosts are not allowed.' };
  }

  // Reject private/link-local/metadata IPv4 literals
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    const isPrivate =
      a === 127 ||
      a === 10 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168);
    if (isPrivate) {
      return { valid: false, host: '', error: 'Private or metadata IP addresses are not allowed.' };
    }
  } else if (!/^[a-z0-9.-]+$/.test(host) || !host.includes('.')) {
    return {
      valid: false,
      host: '',
      error: 'Enter a valid mail server hostname (for example smtp.gmail.com).',
    };
  }

  return { valid: true, host };
}

export function validateSmtpPort(rawPort: unknown): { valid: boolean; port: number; error?: string } {
  const num = Number(rawPort);
  if (!Number.isInteger(num) || num < 1 || num > 65535) {
    return { valid: false, port: 587, error: 'Port must be a number between 1 and 65535.' };
  }
  if (BLOCKED_PORTS.has(num)) {
    return { valid: false, port: num, error: `Port ${num} is not permitted for SMTP mail delivery.` };
  }
  return { valid: true, port: num };
}

export function normalizeRecipientEmails(input: unknown): {
  emails: string[];
  invalid: string[];
} {
  if (!Array.isArray(input)) {
    return { emails: [], invalid: [] };
  }
  const seen = new Set<string>();
  const emails: string[] = [];
  const invalid: string[] = [];

  for (const raw of input) {
    if (typeof raw !== 'string') continue;
    const cleaned = raw.trim().toLowerCase();
    if (!cleaned) continue;
    if (!EMAIL_RE.test(cleaned) || cleaned.length > 254 || /[\r\n]/.test(cleaned)) {
      invalid.push(cleaned);
      continue;
    }
    if (seen.has(cleaned)) continue;
    seen.add(cleaned);
    emails.push(cleaned);
    if (emails.length >= MAX_NOTIFICATION_RECIPIENTS) break;
  }

  return { emails, invalid };
}

export function normalizeNotificationAccounts(
  accountsInput: unknown,
  fallbackEmails?: unknown
): { accounts: NotificationAccount[]; emails: string[]; invalid: string[] } {
  const seen = new Set<string>();
  const accounts: NotificationAccount[] = [];
  const invalid: string[] = [];

  if (Array.isArray(accountsInput) && accountsInput.length > 0) {
    for (const raw of accountsInput) {
      if (!raw || typeof raw !== 'object') continue;
      const item = raw as Partial<NotificationAccount>;
      const email = typeof item.email === 'string' ? item.email.trim().toLowerCase() : '';
      if (!email) continue;
      if (!EMAIL_RE.test(email) || email.length > 254 || /[\r\n]/.test(email)) {
        invalid.push(email);
        continue;
      }
      if (seen.has(email)) continue;
      seen.add(email);
      accounts.push({
        email,
        label: sanitizeHeaderValue(typeof item.label === 'string' ? item.label : '').slice(0, 60),
        notifyOnInquiry: item.notifyOnInquiry !== false,
        notifyOnComplaint: item.notifyOnComplaint !== false,
      });
      if (accounts.length >= MAX_NOTIFICATION_RECIPIENTS) break;
    }
  } else {
    const parsed = normalizeRecipientEmails(fallbackEmails);
    invalid.push(...parsed.invalid);
    for (const email of parsed.emails) {
      accounts.push({
        email,
        label: '',
        notifyOnInquiry: true,
        notifyOnComplaint: true,
      });
    }
  }

  return {
    accounts,
    emails: accounts.map((a) => a.email),
    invalid,
  };
}

export function getRecipientsForInquiry(
  settings: NotificationSettings,
  inquiryType: InquiryType
): string[] {
  const kind = normalizeInquiryType(inquiryType);
  if (Array.isArray(settings.accounts) && settings.accounts.length > 0) {
    return settings.accounts
      .filter((acct) => (kind === 'complaint' ? acct.notifyOnComplaint : acct.notifyOnInquiry))
      .map((acct) => acct.email.trim().toLowerCase())
      .filter((email) => EMAIL_RE.test(email));
  }
  return normalizeRecipientEmails(settings.recipientEmails).emails;
}

function summarizeSmtpHost(host: string): string {
  const trimmed = host.trim();
  if (!trimmed) return 'Not configured';
  if (trimmed.includes('.')) {
    const parts = trimmed.split('.');
    return parts.slice(-3).join('.');
  }
  return 'Configured';
}

function readEnvSmtp(): ResolvedSmtpConfig {
  const host = (process.env['SMTP_HOST'] ?? '').trim();
  const portRaw = (process.env['SMTP_PORT'] ?? '').trim();
  const parsedPort = portRaw ? Number.parseInt(portRaw, 10) : 587;
  const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 587;
  const secureEnv = (process.env['SMTP_SECURE'] ?? '').trim().toLowerCase();
  const secure = secureEnv === 'true' || secureEnv === '1' || port === 465;
  const user = (process.env['SMTP_USER'] ?? '').trim();
  const pass = (process.env['SMTP_PASS'] ?? '').trim();
  const fromAddress = (process.env['SMTP_FROM'] ?? '').trim() || user;
  const fromName = (process.env['SMTP_FROM_NAME'] ?? 'Darzi Alerts').trim();

  const missingVars: string[] = [];
  if (!host) missingVars.push('SMTP_HOST');
  if (!user) missingVars.push('SMTP_USER');
  if (!pass) missingVars.push('SMTP_PASS');
  if (!fromAddress) missingVars.push('SMTP_FROM');

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromAddress,
    fromName,
    source: missingVars.length === 0 ? 'env' : 'none',
    missingVars,
  };
}

export function resolveSmtpConfig(stored?: StoredSmtpConfig | null): ResolvedSmtpConfig {
  if (stored && stored.host) {
    const pass = stored.passEncrypted ? decryptSecret(stored.passEncrypted) : '';
    const fromAddress = (stored.fromAddress || stored.user || '').trim();
    const missingVars: string[] = [];
    if (!stored.host.trim()) missingVars.push('Host');
    if (!stored.user.trim()) missingVars.push('Username');
    if (!pass) missingVars.push('Password');
    if (!fromAddress) missingVars.push('From Email');

    return {
      host: stored.host.trim(),
      port: stored.port || 587,
      secure: Boolean(stored.secure),
      user: stored.user.trim(),
      pass,
      fromAddress,
      fromName: sanitizeHeaderValue(stored.fromName || 'Darzi Alerts') || 'Darzi Alerts',
      source: 'database',
      missingVars,
      updatedAt: stored.updatedAt,
      updatedBy: stored.updatedBy,
    };
  }
  return readEnvSmtp();
}

export function toPublicSmtpConfig(resolved: ResolvedSmtpConfig): SmtpConfigPublic {
  return {
    host: resolved.host,
    port: resolved.port,
    secure: resolved.secure,
    user: resolved.user,
    fromAddress: resolved.fromAddress,
    fromName: resolved.fromName,
    hasPassword: Boolean(resolved.pass),
    source: resolved.source,
    updatedAt: resolved.updatedAt,
    updatedBy: resolved.updatedBy,
  };
}

export function getSmtpStatus(stored?: StoredSmtpConfig | null): SmtpStatusInfo {
  const resolved = resolveSmtpConfig(stored);
  return {
    configured: resolved.missingVars.length === 0,
    source: resolved.source,
    missingVars: resolved.missingVars,
    hostSummary: summarizeSmtpHost(resolved.host),
    port: resolved.host ? resolved.port : null,
    secure: resolved.secure,
    fromAddress: resolved.fromAddress ? sanitizeHeaderValue(resolved.fromAddress) : '',
    fromName: resolved.fromName,
  };
}

function formatFromHeader(config: ResolvedSmtpConfig): string {
  const cleanAddr = sanitizeHeaderValue(config.fromAddress);
  const cleanName = sanitizeHeaderValue(config.fromName).replace(/["<>]/g, '');
  if (cleanName && !cleanAddr.includes('<')) {
    return `"${cleanName}" <${cleanAddr}>`;
  }
  return cleanAddr;
}

function createTransporter(resolved: ResolvedSmtpConfig) {
  if (resolved.missingVars.length > 0) {
    return null;
  }
  const hostCheck = validateSmtpHost(resolved.host);
  const portCheck = validateSmtpPort(resolved.port);
  if (!hostCheck.valid || !portCheck.valid) {
    return null;
  }
  const transporter = nodemailer.createTransport({
    host: hostCheck.host,
    port: portCheck.port,
    secure: resolved.secure,
    auth: {
      user: resolved.user,
      pass: resolved.pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return { transporter, from: formatFromHeader(resolved) };
}

export async function verifySmtpConnection(
  resolved: ResolvedSmtpConfig
): Promise<{ ok: boolean; error?: string }> {
  const hostCheck = validateSmtpHost(resolved.host);
  if (!hostCheck.valid) return { ok: false, error: hostCheck.error };
  const portCheck = validateSmtpPort(resolved.port);
  if (!portCheck.valid) return { ok: false, error: portCheck.error };

  const transport = createTransporter(resolved);
  if (!transport) {
    return {
      ok: false,
      error: `Missing SMTP settings: ${resolved.missingVars.join(', ')}.`,
    };
  }
  try {
    await transport.transporter.verify();
    return { ok: true };
  } catch (error) {
    console.error('[mailer] SMTP verification failed:', error);
    return {
      ok: false,
      error:
        error instanceof Error
          ? `Connection failed: ${error.message}`
          : 'Could not connect to the SMTP server. Check host, port, and password.',
    };
  }
}

function buildReferenceCode(inquiryId: string): string {
  const numeric = inquiryId.replace(/\D/g, '');
  const tail = numeric.slice(-4).padStart(4, '0');
  return `DZ-${tail}`;
}

export interface EmailSendResult {
  sent: boolean;
  skipped?: boolean;
  reason?: string;
  accepted?: string[];
  rejected?: string[];
}

export function buildInquiryEmailContent(
  inquiry: InquiryModel,
  subjectPrefix: string
): { subject: string; text: string; html: string; referenceCode: string } {
  const kind = normalizeInquiryType(inquiry.inquiryType);
  const isComplaint = kind === 'complaint';
  const badgeLabel = isComplaint ? 'NEW COMPLAINT' : 'NEW ENQUIRY';
  const accentColor = isComplaint ? '#9A1B1F' : '#6E0E14';
  const prefix = sanitizeHeaderValue(subjectPrefix || '[Darzi]') || '[Darzi]';
  const ref = buildReferenceCode(inquiry.id);
  const safeShop = sanitizeHeaderValue(inquiry.atelierName);
  const safeName = sanitizeHeaderValue(inquiry.name);
  const submittedReadable = new Date(inquiry.submittedAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });

  const subject = sanitizeHeaderValue(
    `${prefix} ${isComplaint ? 'New Complaint' : 'New Enquiry'} · ${safeShop || safeName} (${ref})`
  );

  const text = [
    `${badgeLabel} — ${ref}`,
    `Submitted: ${submittedReadable} IST`,
    '',
    `Type: ${isComplaint ? 'Complaint' : 'Enquiry'}`,
    `Name: ${inquiry.name}`,
    `Shop / Atelier: ${inquiry.atelierName}`,
    `Phone / WhatsApp: ${inquiry.phone}`,
    `Email: ${inquiry.email}`,
    `Shop Size: ${inquiry.atelierSize}`,
    `Garments: ${inquiry.garments || 'Not specified'}`,
    '',
    'Message:',
    inquiry.message,
    '',
    '---',
    'Sent automatically by Darzi Admin Notification Service.',
  ].join('\n');

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #DDD6C9;font-family:monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#5E5850;width:150px;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #DDD6C9;font-family:Georgia,serif;font-size:14px;color:#1B1917;vertical-align:top;">${escapeHtml(value)}</td>
    </tr>`;

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#FAF8F2;color:#1B1917;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#F3EFE6;border:1px solid #DDD6C9;">
      <tr>
        <td style="padding:22px 24px;border-bottom:2px solid ${accentColor};background-color:#FAF8F2;">
          <div style="display:inline-block;padding:4px 10px;background-color:${accentColor};color:#FFFFFF;font-family:monospace;font-size:10px;font-weight:bold;letter-spacing:0.14em;text-transform:uppercase;">
            ${escapeHtml(badgeLabel)}
          </div>
          <h1 style="margin:12px 0 4px;font-family:Georgia,serif;font-size:26px;font-weight:bold;color:#1B1917;">
            ${escapeHtml(inquiry.atelierName || inquiry.name)}
          </h1>
          <div style="font-family:monospace;font-size:11px;color:#5E5850;">
            Reference ${escapeHtml(ref)} &middot; ${escapeHtml(submittedReadable)} IST
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF8F2;border:1px solid #DDD6C9;border-collapse:collapse;">
            ${row('Type', isComplaint ? 'Complaint' : 'Enquiry')}
            ${row('Contact Name', inquiry.name)}
            ${row('Shop / Atelier', inquiry.atelierName)}
            ${row('Phone / WhatsApp', inquiry.phone)}
            ${row('Email', inquiry.email)}
            ${row('Shop Size', inquiry.atelierSize)}
            ${row('Garments', inquiry.garments || 'Not specified')}
          </table>

          <div style="margin-top:18px;padding:16px;background-color:#FAF8F2;border:1px solid #DDD6C9;">
            <div style="font-family:monospace;font-size:10px;font-weight:bold;letter-spacing:0.12em;text-transform:uppercase;color:#6E0E14;margin-bottom:8px;">
              Message
            </div>
            <div style="font-size:14px;line-height:1.65;color:#1B1917;white-space:pre-wrap;">${escapeHtml(inquiry.message)}</div>
          </div>

          <p style="margin:18px 0 0;font-size:12px;color:#5E5850;">
            Tip: Hit Reply in your email client to respond directly to ${escapeHtml(inquiry.name)} (${escapeHtml(inquiry.email)}).
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;border-top:1px solid #DDD6C9;background-color:#FAF8F2;font-family:monospace;font-size:10px;letter-spacing:0.08em;color:#5E5850;">
          Darzi &mdash; Har Tailor ka Munshi &middot; Admin Alert
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html, referenceCode: ref };
}

export async function sendAdminNotificationEmail(params: {
  inquiry: InquiryModel;
  settings: NotificationSettings;
  smtpConfig?: StoredSmtpConfig | null;
}): Promise<EmailSendResult> {
  const { inquiry, settings, smtpConfig } = params;
  const kind = normalizeInquiryType(inquiry.inquiryType);

  if (!settings.enabled) {
    return { sent: false, skipped: true, reason: 'Email notifications are turned off.' };
  }
  if (kind === 'complaint' && !settings.notifyOnComplaint) {
    return { sent: false, skipped: true, reason: 'Complaint notifications are turned off.' };
  }
  if (kind === 'enquiry' && !settings.notifyOnInquiry) {
    return { sent: false, skipped: true, reason: 'Enquiry notifications are turned off.' };
  }

  const emails = getRecipientsForInquiry(settings, kind);
  if (emails.length === 0) {
    return { sent: false, skipped: true, reason: `No notifying accounts are subscribed to ${kind} alerts.` };
  }

  const resolved = resolveSmtpConfig(smtpConfig);
  const transport = createTransporter(resolved);
  if (!transport) {
    console.warn(
      `[mailer] Skipping ${kind} notification email for ${inquiry.id}: SMTP settings are incomplete.`
    );
    return {
      sent: false,
      skipped: true,
      reason: 'SMTP is not configured on the server.',
    };
  }

  const { subject, text, html } = buildInquiryEmailContent(inquiry, settings.subjectPrefix);
  const safeReplyTo = EMAIL_RE.test(inquiry.email.trim())
    ? sanitizeHeaderValue(inquiry.email.trim())
    : undefined;

  try {
    const info = await transport.transporter.sendMail({
      from: transport.from,
      to: emails.join(', '),
      replyTo: safeReplyTo,
      subject,
      text,
      html,
    });

    const accepted = Array.isArray(info.accepted) ? info.accepted.map(String) : [];
    const rejected = Array.isArray(info.rejected) ? info.rejected.map(String) : [];
    return { sent: accepted.length > 0, accepted, rejected };
  } catch (error) {
    console.error('[mailer] Failed to send admin notification email:', error);
    return {
      sent: false,
      reason: 'Mail server rejected or failed to deliver the notification.',
    };
  }
}

export async function sendTestNotificationEmail(
  settings: NotificationSettings,
  triggeredBy: string,
  smtpConfig?: StoredSmtpConfig | null
): Promise<EmailSendResult> {
  const { emails } = normalizeRecipientEmails(settings.recipientEmails);
  if (emails.length === 0) {
    return {
      sent: false,
      skipped: true,
      reason: 'Add at least one valid notifying account before sending a test email.',
    };
  }

  const resolved = resolveSmtpConfig(smtpConfig);
  const transport = createTransporter(resolved);
  if (!transport) {
    return {
      sent: false,
      skipped: true,
      reason: `SMTP is not configured yet. Missing: ${resolved.missingVars.join(', ')}.`,
    };
  }

  const prefix = sanitizeHeaderValue(settings.subjectPrefix || '[Darzi]') || '[Darzi]';
  const subject = sanitizeHeaderValue(`${prefix} Test Notification Email`);
  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });

  const text = [
    'This is a test email from Darzi Admin Notification Settings.',
    `Triggered by: ${triggeredBy}`,
    `Sent via: ${resolved.host}:${resolved.port} (${resolved.source})`,
    `Sent at: ${timestamp} IST`,
    `Recipients: ${emails.join(', ')}`,
    `Notify on Enquiries: ${settings.notifyOnInquiry ? 'Yes' : 'No'}`,
    `Notify on Complaints: ${settings.notifyOnComplaint ? 'Yes' : 'No'}`,
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#FAF8F2;color:#1B1917;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background-color:#F3EFE6;border:1px solid #DDD6C9;">
      <tr>
        <td style="padding:20px 24px;border-bottom:2px solid #6E0E14;background-color:#FAF8F2;">
          <div style="display:inline-block;padding:4px 10px;background-color:#6E0E14;color:#FFFFFF;font-family:monospace;font-size:10px;font-weight:bold;letter-spacing:0.14em;text-transform:uppercase;">
            Test Email Verified
          </div>
          <h1 style="margin:12px 0 4px;font-family:Georgia,serif;font-size:24px;color:#1B1917;">
            Email alerts are working
          </h1>
          <div style="font-family:monospace;font-size:11px;color:#5E5850;">
            ${escapeHtml(timestamp)} IST
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px;font-size:14px;line-height:1.65;color:#1B1917;">
          <p style="margin:0 0 12px;">
            Whenever a visitor submits a new enquiry or complaint on the Darzi website, every matching notifying account configured in Admin Settings will receive an email alert.
          </p>
          <div style="padding:12px 14px;background-color:#FAF8F2;border:1px solid #DDD6C9;font-family:monospace;font-size:12px;color:#5E5850;">
            Triggered by: ${escapeHtml(triggeredBy)}<br/>
            SMTP server: ${escapeHtml(resolved.host)}:${escapeHtml(String(resolved.port))}<br/>
            Enquiries enabled: ${settings.notifyOnInquiry ? 'Yes' : 'No'}<br/>
            Complaints enabled: ${settings.notifyOnComplaint ? 'Yes' : 'No'}
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  try {
    const info = await transport.transporter.sendMail({
      from: transport.from,
      to: emails.join(', '),
      subject,
      text,
      html,
    });
    const accepted = Array.isArray(info.accepted) ? info.accepted.map(String) : [];
    const rejected = Array.isArray(info.rejected) ? info.rejected.map(String) : [];
    return {
      sent: accepted.length > 0,
      accepted,
      rejected,
      reason: accepted.length === 0 ? 'No recipients accepted the test email.' : undefined,
    };
  } catch (error) {
    console.error('[mailer] Test email failed:', error);
    return {
      sent: false,
      reason:
        error instanceof Error
          ? `Could not deliver test email: ${error.message}`
          : 'Could not deliver test email. Verify your SMTP credentials.',
    };
  }
}

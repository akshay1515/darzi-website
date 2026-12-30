import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import {
  ALLOWED_SECTION_KEYS,
  createInquiry,
  deleteInquiryById,
  deleteSmtpConfig,
  getAllInquiries,
  getAllSiteSections,
  getDatabaseStatus,
  getNotificationSettings,
  getStoredSmtpConfig,
  inviteAdminEmail,
  isSectionKey,
  listAdminUsers,
  removeAdminById,
  saveNotificationSettings,
  saveSmtpConfig,
  seedMissingDefaultSections,
  updateInquiryById,
  upsertAllSiteSections,
  upsertSiteSection,
} from './src/db/cms.ts';
import {
  getSmtpStatus,
  normalizeInquiryType,
  normalizeNotificationAccounts,
  normalizeRecipientEmails,
  resolveSmtpConfig,
  sanitizeHeaderValue,
  sendAdminNotificationEmail,
  sendTestNotificationEmail,
  toPublicSmtpConfig,
  validateSmtpHost,
  validateSmtpPort,
  verifySmtpConnection,
} from './src/lib/mailer.ts';
import { requireAdminAuth, type AuthRequest } from './src/middleware/auth.ts';
import type {
  InquiryStatus,
  InquiryType,
  NotificationAccount,
  SiteContent,
} from './src/types/cms.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env['PORT'] ?? 3000);
const isProd = process.env['NODE_ENV'] === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Public health check (no DB probe on startup)
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // PUBLIC: Read entire website CMS content directly from Cloud SQL PostgreSQL
  app.get('/api/cms', async (_req, res) => {
    try {
      const sections = await getAllSiteSections();
      res.set('Cache-Control', 'no-store');
      res.json({ content: sections });
    } catch (error) {
      console.error('GET /api/cms failed:', error);
      res.status(500).json({ error: 'Unable to load website content from the database.' });
    }
  });

  // PUBLIC: Submit an enquiry, demo request, or complaint from Contact page or Demo Modal
  app.post('/api/inquiries', async (req, res) => {
    try {
      const body = req.body as Partial<{
        inquiryType: InquiryType;
        name: string;
        atelierName: string;
        email: string;
        phone: string;
        atelierSize: string;
        garments: string;
        message: string;
      }>;

      const inquiryType = normalizeInquiryType(body.inquiryType);
      const name = (body.name ?? '').trim().slice(0, 140);
      const atelierName = (body.atelierName ?? '').trim().slice(0, 180);
      const email = (body.email ?? '').trim().slice(0, 180);
      const phone = (body.phone ?? '').trim().slice(0, 60);
      const atelierSize = (body.atelierSize ?? '1–4 Tailors / Karigars').trim().slice(0, 120);
      const garments = (body.garments ?? '').trim().slice(0, 240);
      const message = (body.message ?? '').trim().slice(0, 2000);

      if (!name || !atelierName || !email || !phone) {
        res.status(400).json({ error: 'Name, shop name, email, and phone are required.' });
        return;
      }

      const defaultMsg =
        inquiryType === 'complaint'
          ? 'Submitted a complaint via the Darzi website.'
          : 'Requested a free live demo of Darzi.';

      const created = await createInquiry({
        inquiryType,
        name,
        atelierName,
        email,
        phone,
        atelierSize,
        garments,
        message: message || defaultMsg,
      });

      // Notify configured admin emails without leaking addresses or failing the DB save
      let notificationSent = false;
      try {
        const [notificationSettings, storedSmtp] = await Promise.all([
          getNotificationSettings(),
          getStoredSmtpConfig(),
        ]);
        const emailResult = await sendAdminNotificationEmail({
          inquiry: created,
          settings: notificationSettings,
          smtpConfig: storedSmtp,
        });
        notificationSent = emailResult.sent;
      } catch (notifyErr) {
        console.error('Notification dispatch failed after saving inquiry:', notifyErr);
      }

      res.status(201).json({ inquiry: created, notificationSent });
    } catch (error) {
      console.error('POST /api/inquiries failed:', error);
      res.status(500).json({ error: 'Could not save your request right now.' });
    }
  });

  // PROTECTED ADMIN: Verify signed-in Google account & return admin profile
  app.get('/api/admin/me', requireAdminAuth, (req: AuthRequest, res) => {
    res.json({
      admin: {
        uid: req.user!.uid,
        email: req.user!.email ?? '',
        name: req.user!.name ?? '',
        picture: req.user!.picture ?? '',
        role: req.adminRole ?? 'admin',
      },
    });
  });

  // PROTECTED ADMIN: Update a single CMS section in PostgreSQL
  app.put('/api/admin/cms/:sectionKey', requireAdminAuth, async (req: AuthRequest, res) => {
    const rawKey = req.params['sectionKey'];
    if (!rawKey || !isSectionKey(rawKey)) {
      res.status(400).json({
        error: `Invalid section key. Allowed: ${ALLOWED_SECTION_KEYS.join(', ')}`,
      });
      return;
    }

    const payload = (req.body as { payload?: unknown })?.payload;
    if (!payload || typeof payload !== 'object') {
      res.status(400).json({ error: 'Section payload object is required.' });
      return;
    }

    try {
      const updatedBy = req.user!.email ?? req.user!.uid;
      await upsertSiteSection(rawKey, payload, updatedBy);
      const content = await getAllSiteSections();
      res.json({ ok: true, content });
    } catch (error) {
      console.error(`PUT /api/admin/cms/${rawKey} failed:`, error);
      res.status(500).json({ error: 'Could not save changes to the database.' });
    }
  });

  // PROTECTED ADMIN: Bulk replace/import full CMS JSON into PostgreSQL
  app.put('/api/admin/cms', requireAdminAuth, async (req: AuthRequest, res) => {
    const payload = (req.body as { content?: Partial<SiteContent> })?.content;
    if (!payload || typeof payload !== 'object') {
      res.status(400).json({ error: 'Full content object is required.' });
      return;
    }
    try {
      const updatedBy = req.user!.email ?? req.user!.uid;
      const content = await upsertAllSiteSections(payload, updatedBy);
      res.json({ ok: true, content });
    } catch (error) {
      console.error('PUT /api/admin/cms failed:', error);
      res.status(500).json({ error: 'Could not save all website content to the database.' });
    }
  });

  // PROTECTED ADMIN: List inquiries
  app.get('/api/admin/inquiries', requireAdminAuth, async (_req, res) => {
    try {
      const list = await getAllInquiries();
      res.json({ inquiries: list });
    } catch (error) {
      console.error('GET /api/admin/inquiries failed:', error);
      res.status(500).json({ error: 'Could not load demo inquiries.' });
    }
  });

  // PROTECTED ADMIN: Update inquiry status/notes
  app.patch('/api/admin/inquiries/:id', requireAdminAuth, async (req, res) => {
    const id = req.params['id'] ?? '';
    const body = req.body as { status?: InquiryStatus; adminNotes?: string };
    const allowedStatuses: InquiryStatus[] = ['new', 'in_progress', 'contacted', 'closed'];
    if (!id || !body.status || !allowedStatuses.includes(body.status)) {
      res.status(400).json({ error: 'Valid inquiry id and status are required.' });
      return;
    }
    try {
      const updated = await updateInquiryById(id, body.status, body.adminNotes);
      if (!updated) {
        res.status(404).json({ error: 'Inquiry not found.' });
        return;
      }
      res.json({ inquiry: updated });
    } catch (error) {
      console.error('PATCH /api/admin/inquiries/:id failed:', error);
      res.status(500).json({ error: 'Could not update inquiry.' });
    }
  });

  // PROTECTED ADMIN: Delete inquiry
  app.delete('/api/admin/inquiries/:id', requireAdminAuth, async (req, res) => {
    const id = req.params['id'] ?? '';
    if (!id) {
      res.status(400).json({ error: 'Inquiry id is required.' });
      return;
    }
    try {
      const ok = await deleteInquiryById(id);
      if (!ok) {
        res.status(404).json({ error: 'Inquiry not found.' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      console.error('DELETE /api/admin/inquiries/:id failed:', error);
      res.status(500).json({ error: 'Could not delete inquiry.' });
    }
  });

  // PROTECTED ADMIN: Manage authorized admin users
  app.get('/api/admin/users', requireAdminAuth, async (_req, res) => {
    try {
      const users = await listAdminUsers();
      res.json({ users });
    } catch (error) {
      console.error('GET /api/admin/users failed:', error);
      res.status(500).json({ error: 'Could not load admin list.' });
    }
  });

  app.post('/api/admin/users', requireAdminAuth, async (req, res) => {
    const email = ((req.body as { email?: string })?.email ?? '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      res.status(400).json({ error: 'Enter a valid Google email address.' });
      return;
    }
    try {
      const created = await inviteAdminEmail(email);
      res.status(201).json({ user: created, users: await listAdminUsers() });
    } catch (error) {
      console.error('POST /api/admin/users failed:', error);
      res.status(500).json({ error: 'Could not add admin email.' });
    }
  });

  app.delete('/api/admin/users/:id', requireAdminAuth, async (req, res) => {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid admin user id.' });
      return;
    }
    try {
      const removed = await removeAdminById(id);
      if (!removed) {
        res.status(400).json({ error: 'Owner account cannot be removed.' });
        return;
      }
      res.json({ ok: true, users: await listAdminUsers() });
    } catch (error) {
      console.error('DELETE /api/admin/users/:id failed:', error);
      res.status(500).json({ error: 'Could not remove admin email.' });
    }
  });

  // PROTECTED ADMIN: On-demand Cloud SQL PostgreSQL connection status & configuration report
  app.get('/api/admin/database/status', requireAdminAuth, async (_req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
      const report = await getDatabaseStatus();
      res.json({ report });
    } catch (error) {
      console.error('GET /api/admin/database/status failed:', error);
      res.status(500).json({ error: 'Could not read database status right now.' });
    }
  });

  // PROTECTED ADMIN: Safely insert any missing default CMS sections without overwriting edits
  app.post('/api/admin/database/sync-defaults', requireAdminAuth, async (req: AuthRequest, res) => {
    try {
      const updatedBy = req.user!.email ?? req.user!.uid;
      const result = await seedMissingDefaultSections(updatedBy);
      res.json({ ok: true, insertedKeys: result.insertedKeys, content: result.content });
    } catch (error) {
      console.error('POST /api/admin/database/sync-defaults failed:', error);
      res.status(500).json({ error: 'Could not sync missing default sections.' });
    }
  });

  // PROTECTED ADMIN: Read email notification settings & non-secret SMTP config/readiness
  app.get('/api/admin/notifications', requireAdminAuth, async (_req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
      const [settings, storedSmtp] = await Promise.all([
        getNotificationSettings(),
        getStoredSmtpConfig(),
      ]);
      const resolved = resolveSmtpConfig(storedSmtp);
      res.json({
        settings,
        smtp: getSmtpStatus(storedSmtp),
        smtpConfig: toPublicSmtpConfig(resolved),
      });
    } catch (error) {
      console.error('GET /api/admin/notifications failed:', error);
      res.status(500).json({ error: 'Could not load notification settings.' });
    }
  });

  // PROTECTED ADMIN: Update notifying accounts, global toggles, and subject prefix
  app.put('/api/admin/notifications', requireAdminAuth, async (req: AuthRequest, res) => {
    const body = (req.body ?? {}) as Partial<{
      enabled: boolean;
      notifyOnInquiry: boolean;
      notifyOnComplaint: boolean;
      recipientEmails: string[];
      accounts: NotificationAccount[];
      subjectPrefix: string;
    }>;

    const parsed = normalizeNotificationAccounts(body.accounts, body.recipientEmails);
    if (parsed.invalid.length > 0) {
      res.status(400).json({
        error: `Please fix invalid email address${parsed.invalid.length > 1 ? 'es' : ''}: ${parsed.invalid.join(', ')}`,
      });
      return;
    }

    try {
      const updatedBy = req.user!.email ?? req.user!.uid;
      const [saved, storedSmtp] = await Promise.all([
        saveNotificationSettings(
          {
            enabled: body.enabled !== false,
            notifyOnInquiry: body.notifyOnInquiry !== false,
            notifyOnComplaint: body.notifyOnComplaint !== false,
            recipientEmails: parsed.emails,
            accounts: parsed.accounts,
            subjectPrefix: sanitizeHeaderValue(body.subjectPrefix ?? '[Darzi]').slice(0, 40) || '[Darzi]',
          },
          updatedBy
        ),
        getStoredSmtpConfig(),
      ]);
      res.json({ settings: saved, smtp: getSmtpStatus(storedSmtp) });
    } catch (error) {
      console.error('PUT /api/admin/notifications failed:', error);
      res.status(500).json({ error: 'Could not save notification settings.' });
    }
  });

  // PROTECTED ADMIN: Save SMTP server settings (password encrypted at rest, never returned)
  app.put('/api/admin/notifications/smtp', requireAdminAuth, async (req: AuthRequest, res) => {
    const body = (req.body ?? {}) as Partial<{
      host: string;
      port: number;
      secure: boolean;
      user: string;
      password: string;
      clearPassword: boolean;
      fromAddress: string;
      fromName: string;
    }>;

    const hostCheck = validateSmtpHost(body.host ?? '');
    if (!hostCheck.valid) {
      res.status(400).json({ error: hostCheck.error });
      return;
    }
    const portCheck = validateSmtpPort(body.port ?? 587);
    if (!portCheck.valid) {
      res.status(400).json({ error: portCheck.error });
      return;
    }

    const user = sanitizeHeaderValue(body.user ?? '');
    const fromAddress = sanitizeHeaderValue(body.fromAddress || user);
    const fromName = sanitizeHeaderValue(body.fromName ?? 'Darzi Alerts').slice(0, 80) || 'Darzi Alerts';

    if (!user) {
      res.status(400).json({ error: 'SMTP username / sender email is required.' });
      return;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (fromAddress && !emailRe.test(fromAddress)) {
      res.status(400).json({ error: 'From Email must be a valid email address.' });
      return;
    }

    try {
      const updatedBy = req.user!.email ?? req.user!.uid;
      const saved = await saveSmtpConfig(
        {
          host: hostCheck.host,
          port: portCheck.port,
          secure: Boolean(body.secure),
          user,
          password: typeof body.password === 'string' ? body.password : undefined,
          clearPassword: Boolean(body.clearPassword),
          fromAddress,
          fromName,
        },
        updatedBy
      );
      const resolved = resolveSmtpConfig(saved);
      res.json({
        smtp: getSmtpStatus(saved),
        smtpConfig: toPublicSmtpConfig(resolved),
      });
    } catch (error) {
      console.error('PUT /api/admin/notifications/smtp failed:', error);
      res.status(500).json({ error: 'Could not save SMTP configuration.' });
    }
  });

  // PROTECTED ADMIN: Clear saved DB SMTP config and revert to server env vars
  app.delete('/api/admin/notifications/smtp', requireAdminAuth, async (_req, res) => {
    try {
      await deleteSmtpConfig();
      const resolved = resolveSmtpConfig(null);
      res.json({
        ok: true,
        smtp: getSmtpStatus(null),
        smtpConfig: toPublicSmtpConfig(resolved),
      });
    } catch (error) {
      console.error('DELETE /api/admin/notifications/smtp failed:', error);
      res.status(500).json({ error: 'Could not clear saved SMTP configuration.' });
    }
  });

  // PROTECTED ADMIN: Verify SMTP connection using draft or stored credentials
  app.post('/api/admin/notifications/smtp/verify', requireAdminAuth, async (req, res) => {
    const body = (req.body ?? {}) as Partial<{
      host: string;
      port: number;
      secure: boolean;
      user: string;
      password: string;
      fromAddress: string;
      fromName: string;
    }>;

    try {
      const stored = await getStoredSmtpConfig();
      const base = resolveSmtpConfig(stored);
      const candidateHost = body.host !== undefined ? body.host : base.host;
      const candidatePort = body.port !== undefined ? body.port : base.port;

      const hostCheck = validateSmtpHost(candidateHost);
      if (!hostCheck.valid) {
        res.status(400).json({ ok: false, error: hostCheck.error });
        return;
      }
      const portCheck = validateSmtpPort(candidatePort);
      if (!portCheck.valid) {
        res.status(400).json({ ok: false, error: portCheck.error });
        return;
      }

      const candidatePass =
        typeof body.password === 'string' && body.password.length > 0 ? body.password : base.pass;
      const candidateUser = body.user !== undefined ? sanitizeHeaderValue(body.user) : base.user;
      const candidateFrom =
        body.fromAddress !== undefined
          ? sanitizeHeaderValue(body.fromAddress || candidateUser)
          : base.fromAddress || candidateUser;

      const missingVars: string[] = [];
      if (!candidateUser) missingVars.push('Username');
      if (!candidatePass) missingVars.push('Password');
      if (!candidateFrom) missingVars.push('From Email');

      if (missingVars.length > 0) {
        res.status(400).json({
          ok: false,
          error: `Please provide: ${missingVars.join(', ')}.`,
        });
        return;
      }

      const check = await verifySmtpConnection({
        host: hostCheck.host,
        port: portCheck.port,
        secure: body.secure !== undefined ? Boolean(body.secure) : base.secure,
        user: candidateUser,
        pass: candidatePass,
        fromAddress: candidateFrom,
        fromName: sanitizeHeaderValue(body.fromName ?? base.fromName) || 'Darzi Alerts',
        source: base.source,
        missingVars: [],
      });

      if (!check.ok) {
        res.status(502).json({ ok: false, error: check.error });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      console.error('POST /api/admin/notifications/smtp/verify failed:', error);
      res.status(500).json({ ok: false, error: 'Could not verify SMTP connection.' });
    }
  });

  // PROTECTED ADMIN: Send a real test notification email via active SMTP config
  app.post('/api/admin/notifications/test', requireAdminAuth, async (req: AuthRequest, res) => {
    const body = (req.body ?? {}) as Partial<{
      recipientEmails: string[];
      accounts: NotificationAccount[];
      subjectPrefix: string;
      notifyOnInquiry: boolean;
      notifyOnComplaint: boolean;
    }>;

    try {
      const [current, storedSmtp] = await Promise.all([
        getNotificationSettings(),
        getStoredSmtpConfig(),
      ]);

      let recipients = current.recipientEmails;
      if (Array.isArray(body.accounts) && body.accounts.length > 0) {
        const parsed = normalizeNotificationAccounts(body.accounts);
        if (parsed.invalid.length > 0) {
          res.status(400).json({
            error: `Invalid email address: ${parsed.invalid.join(', ')}`,
          });
          return;
        }
        recipients = parsed.emails;
      } else if (Array.isArray(body.recipientEmails)) {
        const parsed = normalizeRecipientEmails(body.recipientEmails);
        if (parsed.invalid.length > 0) {
          res.status(400).json({
            error: `Invalid email address: ${parsed.invalid.join(', ')}`,
          });
          return;
        }
        recipients = parsed.emails;
      }

      if (recipients.length === 0) {
        res.status(400).json({
          error: 'Add at least one notifying account before sending a test.',
        });
        return;
      }

      const smtp = getSmtpStatus(storedSmtp);
      if (!smtp.configured) {
        res.status(503).json({
          sent: false,
          smtp,
          error: `SMTP is not configured yet. Missing: ${smtp.missingVars.join(', ')}.`,
        });
        return;
      }

      const triggeredBy = req.user!.email ?? req.user!.uid;
      const result = await sendTestNotificationEmail(
        {
          ...current,
          recipientEmails: recipients,
          subjectPrefix: sanitizeHeaderValue(body.subjectPrefix ?? current.subjectPrefix) || '[Darzi]',
          notifyOnInquiry: body.notifyOnInquiry ?? current.notifyOnInquiry,
          notifyOnComplaint: body.notifyOnComplaint ?? current.notifyOnComplaint,
        },
        triggeredBy,
        storedSmtp
      );

      if (!result.sent) {
        res.status(502).json({
          sent: false,
          smtp,
          error: result.reason ?? 'Could not deliver the test email.',
        });
        return;
      }

      res.json({
        sent: true,
        accepted: result.accepted ?? [],
        rejected: result.rejected ?? [],
        smtp,
      });
    } catch (error) {
      console.error('POST /api/admin/notifications/test failed:', error);
      res.status(500).json({ error: 'Could not send test notification email.' });
    }
  });

  // Frontend serving: Vite middlewares in dev, built static dist in prod
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Darzi server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});

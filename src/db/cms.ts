import { desc, eq, sql } from 'drizzle-orm';
import { db, pool, POOL_MAX_CONNECTIONS } from './index.ts';
import { adminUsers, inquiries, siteSections } from './schema.ts';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent.ts';
import firebaseConfig from '../../firebase-applet-config.json' with { type: 'json' };
import {
  ALLOWED_SECTION_KEYS,
  type DatabaseEnvFlag,
  type DatabaseStatusReport,
  type InquiryModel,
  type InquiryStatus,
  type InquiryType,
  type NotificationSettings,
  type SectionKey,
  type SiteContent,
} from '../types/cms.ts';
import {
  encryptSecret,
  normalizeInquiryType,
  normalizeNotificationAccounts,
  normalizeRecipientEmails,
  sanitizeHeaderValue,
  type StoredSmtpConfig,
} from '../lib/mailer.ts';
import type { NotificationAccount } from '../types/cms.ts';

const PRIVATE_SECTION_KEYS = new Set<string>(['notifications', 'smtp_config']);

export { ALLOWED_SECTION_KEYS };
export type { SectionKey };

export function isSectionKey(value: string): value is SectionKey {
  return (ALLOWED_SECTION_KEYS as readonly string[]).includes(value);
}

function sanitizeDbError(error: unknown, context: string): Error {
  console.error(`${context}:`, error);
  return new Error('Database operation failed. Please try again shortly.');
}

export async function getAllSiteSections(): Promise<Partial<SiteContent>> {
  try {
    const rows = await db.select().from(siteSections);
    const result: Record<string, unknown> = {};
    for (const row of rows) {
      if (PRIVATE_SECTION_KEYS.has(row.sectionKey)) continue;
      if (row.sectionKey === 'settings' && row.payload && typeof row.payload === 'object') {
        const cleanSettings = { ...(row.payload as Record<string, unknown>) };
        delete cleanSettings['adminPin'];
        result[row.sectionKey] = cleanSettings;
      } else {
        result[row.sectionKey] = row.payload;
      }
    }
    return result as Partial<SiteContent>;
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to read site_sections');
  }
}

export async function upsertSiteSection(
  sectionKey: SectionKey,
  payload: unknown,
  updatedBy: string
) {
  try {
    let cleanPayload = payload;
    if (sectionKey === 'settings' && payload && typeof payload === 'object') {
      const copy = { ...(payload as Record<string, unknown>) };
      delete copy['adminPin'];
      cleanPayload = copy;
    }

    const [row] = await db
      .insert(siteSections)
      .values({
        sectionKey,
        payload: cleanPayload,
        updatedBy,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteSections.sectionKey,
        set: {
          payload: cleanPayload,
          updatedBy,
          updatedAt: new Date(),
        },
      })
      .returning();

    return row;
  } catch (error) {
    throw sanitizeDbError(error, `Failed to upsert site_sections/${sectionKey}`);
  }
}

export async function upsertAllSiteSections(content: Partial<SiteContent>, updatedBy: string) {
  try {
    for (const key of ALLOWED_SECTION_KEYS) {
      const value = content[key];
      if (value === undefined) continue;
      await upsertSiteSection(key, value, updatedBy);
    }
    return await getAllSiteSections();
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to upsert all site_sections');
  }
}

export async function getAllInquiries(): Promise<InquiryModel[]> {
  try {
    const rows = await db
      .select()
      .from(inquiries)
      .orderBy(desc(inquiries.submittedAt))
      .limit(200);

    return rows.map((row) => ({
      id: row.id,
      inquiryType: normalizeInquiryType(row.inquiryType),
      name: row.name,
      atelierName: row.atelierName,
      email: row.email,
      phone: row.phone,
      atelierSize: row.atelierSize,
      garments: row.garments,
      message: row.message,
      status: row.status as InquiryStatus,
      adminNotes: row.adminNotes,
      submittedAt: row.submittedAt.toISOString(),
    }));
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to fetch inquiries');
  }
}

export async function createInquiry(input: {
  inquiryType?: InquiryType;
  name: string;
  atelierName: string;
  email: string;
  phone: string;
  atelierSize: string;
  garments: string;
  message: string;
}): Promise<InquiryModel> {
  try {
    const id = `inq_${Date.now()}`;
    const safeType = normalizeInquiryType(input.inquiryType);
    const [row] = await db
      .insert(inquiries)
      .values({
        id,
        inquiryType: safeType,
        name: input.name,
        atelierName: input.atelierName,
        email: input.email,
        phone: input.phone,
        atelierSize: input.atelierSize,
        garments: input.garments,
        message: input.message,
        status: 'new',
        adminNotes: '',
        submittedAt: new Date(),
      })
      .returning();

    return {
      id: row.id,
      inquiryType: normalizeInquiryType(row.inquiryType),
      name: row.name,
      atelierName: row.atelierName,
      email: row.email,
      phone: row.phone,
      atelierSize: row.atelierSize,
      garments: row.garments,
      message: row.message,
      status: row.status as InquiryStatus,
      adminNotes: row.adminNotes,
      submittedAt: row.submittedAt.toISOString(),
    };
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to create inquiry');
  }
}

export async function updateInquiryById(
  id: string,
  status: InquiryStatus,
  adminNotes?: string
): Promise<InquiryModel | null> {
  try {
    const updateValues: { status: string; adminNotes?: string } = { status };
    if (adminNotes !== undefined) {
      updateValues.adminNotes = adminNotes;
    }

    const [row] = await db
      .update(inquiries)
      .set(updateValues)
      .where(eq(inquiries.id, id))
      .returning();

    if (!row) return null;

    return {
      id: row.id,
      inquiryType: normalizeInquiryType(row.inquiryType),
      name: row.name,
      atelierName: row.atelierName,
      email: row.email,
      phone: row.phone,
      atelierSize: row.atelierSize,
      garments: row.garments,
      message: row.message,
      status: row.status as InquiryStatus,
      adminNotes: row.adminNotes,
      submittedAt: row.submittedAt.toISOString(),
    };
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to update inquiry');
  }
}

export async function deleteInquiryById(id: string): Promise<boolean> {
  try {
    const rows = await db.delete(inquiries).where(eq(inquiries.id, id)).returning({ id: inquiries.id });
    return rows.length > 0;
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to delete inquiry');
  }
}

export async function ensureAuthorizedAdmin(input: {
  uid: string;
  email: string;
  displayName: string;
  photoUrl: string;
}) {
  try {
    const normalizedEmail = input.email.trim().toLowerCase();

    const existing = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.email, normalizedEmail))
      .limit(1);

    if (existing.length > 0) {
      const [updated] = await db
        .update(adminUsers)
        .set({
          uid: input.uid,
          displayName: input.displayName || existing[0].displayName,
          photoUrl: input.photoUrl || existing[0].photoUrl,
          lastLoginAt: new Date(),
        })
        .where(eq(adminUsers.id, existing[0].id))
        .returning();
      return updated;
    }

    // Bootstrap: if no admin rows exist yet, grant owner role to the first Google user who signs in.
    const countResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(adminUsers);
    const totalAdmins = countResult[0]?.count ?? 0;

    if (totalAdmins === 0) {
      const [owner] = await db
        .insert(adminUsers)
        .values({
          uid: input.uid,
          email: normalizedEmail,
          displayName: input.displayName,
          photoUrl: input.photoUrl,
          role: 'owner',
          lastLoginAt: new Date(),
        })
        .onConflictDoUpdate({
          target: adminUsers.email,
          set: {
            uid: input.uid,
            displayName: input.displayName,
            photoUrl: input.photoUrl,
            lastLoginAt: new Date(),
          },
        })
        .returning();
      return owner;
    }

    return null;
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to verify admin user');
  }
}

export async function listAdminUsers() {
  try {
    return await db
      .select({
        id: adminUsers.id,
        email: adminUsers.email,
        displayName: adminUsers.displayName,
        photoUrl: adminUsers.photoUrl,
        role: adminUsers.role,
        lastLoginAt: adminUsers.lastLoginAt,
      })
      .from(adminUsers)
      .orderBy(adminUsers.createdAt);
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to list admin users');
  }
}

export async function inviteAdminEmail(email: string) {
  try {
    const normalized = email.trim().toLowerCase();
    const [row] = await db
      .insert(adminUsers)
      .values({
        email: normalized,
        role: 'admin',
      })
      .onConflictDoNothing({ target: adminUsers.email })
      .returning({
        id: adminUsers.id,
        email: adminUsers.email,
        displayName: adminUsers.displayName,
        photoUrl: adminUsers.photoUrl,
        role: adminUsers.role,
        lastLoginAt: adminUsers.lastLoginAt,
      });
    return row ?? null;
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to invite admin');
  }
}

export async function removeAdminById(id: number) {
  try {
    const existing = await db.select().from(adminUsers).where(eq(adminUsers.id, id)).limit(1);
    if (!existing[0] || existing[0].role === 'owner') {
      return false;
    }
    await db.delete(adminUsers).where(eq(adminUsers.id, id));
    return true;
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to remove admin');
  }
}

function summarizeHost(rawHost: string | undefined): string {
  const host = (rawHost ?? '').trim();
  if (!host) return 'Not configured';
  if (host.startsWith('/cloudsql/')) return 'Cloud SQL Unix Socket';
  if (host.startsWith('/')) return 'Unix Socket';
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    const parts = host.split('.');
    return `${parts[0]}.${parts[1]}.•.•`;
  }
  return host.includes('.') ? `*.${host.split('.').slice(-2).join('.')}` : 'Configured host';
}

export async function getDatabaseStatus(): Promise<DatabaseStatusReport> {
  const checkedAt = new Date().toISOString();
  const projectId = process.env['GOOGLE_CLOUD_PROJECT'] ?? firebaseConfig.projectId ?? '';
  const instanceName = process.env['SQL_INSTANCE_NAME'] ?? 'ai-studio-68d1c813';
  const region = process.env['SQL_REGION'] ?? 'asia-southeast1';
  const consoleUrl = projectId
    ? `https://console.cloud.google.com/sql/instances/${encodeURIComponent(instanceName)}/overview?project=${encodeURIComponent(projectId)}`
    : 'https://console.cloud.google.com/sql/instances';

  const envFlags: DatabaseEnvFlag[] = [
    { key: 'SQL_HOST', label: 'Database Host / Socket', isSet: Boolean(process.env['SQL_HOST']) },
    { key: 'SQL_DB_NAME', label: 'Database Name', isSet: Boolean(process.env['SQL_DB_NAME']) },
    { key: 'SQL_USER', label: 'App Database User', isSet: Boolean(process.env['SQL_USER']) },
    { key: 'SQL_PASSWORD', label: 'App Database Password', isSet: Boolean(process.env['SQL_PASSWORD']) },
  ];

  const basePool = {
    total: pool.totalCount,
    idle: pool.idleCount,
    waiting: pool.waitingCount,
    max: POOL_MAX_CONNECTIONS,
  };

  const startedAt = Date.now();
  try {
    const metaResult = await db.execute(sql`
      SELECT
        version() AS pg_version,
        current_database() AS db_name,
        pg_database_size(current_database())::bigint AS db_size,
        now() AS server_time
    `);
    const latencyMs = Date.now() - startedAt;

    const metaRow = (metaResult.rows[0] ?? {}) as {
      pg_version?: string;
      db_name?: string;
      db_size?: string | number;
      server_time?: string | Date;
    };

    const [sectionRows, inquiryCountRes, adminCountRes] = await Promise.all([
      db
        .select({
          sectionKey: siteSections.sectionKey,
          updatedAt: siteSections.updatedAt,
          updatedBy: siteSections.updatedBy,
        })
        .from(siteSections)
        .orderBy(siteSections.sectionKey),
      db.select({ count: sql<number>`count(*)::int` }).from(inquiries),
      db.select({ count: sql<number>`count(*)::int` }).from(adminUsers),
    ]);

    const existingKeys = new Set(sectionRows.map((r) => r.sectionKey));
    const missingSectionKeys = ALLOWED_SECTION_KEYS.filter((k) => !existingKeys.has(k));

    const pgVersionShort = (metaRow.pg_version ?? 'PostgreSQL')
      .split(' on ')[0]
      .trim();

    const parsedSize = metaRow.db_size !== undefined ? Number(metaRow.db_size) : null;
    const serverTime =
      metaRow.server_time instanceof Date
        ? metaRow.server_time.toISOString()
        : metaRow.server_time
          ? String(metaRow.server_time)
          : null;

    return {
      status: 'connected',
      checkedAt,
      latencyMs,
      instance: {
        projectId,
        instanceName,
        region,
        edition: 'Cloud SQL Developer Edition',
        databaseName: metaRow.db_name ?? process.env['SQL_DB_NAME'] ?? '',
        hostSummary: summarizeHost(process.env['SQL_HOST']),
        sslMode: process.env['SQL_HOST']?.startsWith('/') ? 'Socket (Managed)' : 'Managed / Private',
        postgresVersion: pgVersionShort,
        databaseSizeBytes: Number.isFinite(parsedSize) ? parsedSize : null,
        serverTime,
        consoleUrl,
      },
      pool: {
        total: pool.totalCount,
        idle: pool.idleCount,
        waiting: pool.waitingCount,
        max: POOL_MAX_CONNECTIONS,
      },
      tables: [
        { name: 'site_sections', rowCount: sectionRows.length },
        { name: 'inquiries', rowCount: inquiryCountRes[0]?.count ?? 0 },
        { name: 'admin_users', rowCount: adminCountRes[0]?.count ?? 0 },
      ],
      sections: sectionRows.map((r) => ({
        sectionKey: r.sectionKey,
        updatedAt: r.updatedAt.toISOString(),
        updatedBy: r.updatedBy,
      })),
      missingSectionKeys: [...missingSectionKeys],
      envFlags,
    };
  } catch (error) {
    console.error('Database status check failed:', error);
    return {
      status: 'error',
      checkedAt,
      latencyMs: null,
      errorMessage: 'Unable to reach the PostgreSQL instance right now. Please verify instance availability in Google Cloud Console.',
      instance: {
        projectId,
        instanceName,
        region,
        edition: 'Cloud SQL Developer Edition',
        databaseName: process.env['SQL_DB_NAME'] ?? '',
        hostSummary: summarizeHost(process.env['SQL_HOST']),
        sslMode: process.env['SQL_HOST']?.startsWith('/') ? 'Socket (Managed)' : 'Managed / Private',
        postgresVersion: 'Unavailable',
        databaseSizeBytes: null,
        serverTime: null,
        consoleUrl,
      },
      pool: basePool,
      tables: [],
      sections: [],
      missingSectionKeys: [...ALLOWED_SECTION_KEYS],
      envFlags,
    };
  }
}

export async function seedMissingDefaultSections(updatedBy: string): Promise<{
  insertedKeys: string[];
  content: Partial<SiteContent>;
}> {
  try {
    const existingRows = await db
      .select({ sectionKey: siteSections.sectionKey })
      .from(siteSections);
    const existing = new Set(existingRows.map((r) => r.sectionKey));
    const insertedKeys: string[] = [];

    for (const key of ALLOWED_SECTION_KEYS) {
      if (existing.has(key)) continue;
      await db
        .insert(siteSections)
        .values({
          sectionKey: key,
          payload: DEFAULT_SITE_CONTENT[key],
          updatedBy,
          updatedAt: new Date(),
        })
        .onConflictDoNothing({ target: siteSections.sectionKey });
      insertedKeys.push(key);
    }

    const content = await getAllSiteSections();
    return { insertedKeys, content };
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to sync missing default site_sections');
  }
}

export async function getNotificationSettings(): Promise<NotificationSettings> {
  try {
    const [row] = await db
      .select()
      .from(siteSections)
      .where(eq(siteSections.sectionKey, 'notifications'))
      .limit(1);

    if (row && row.payload && typeof row.payload === 'object') {
      const raw = row.payload as Partial<NotificationSettings>;
      const parsed = normalizeNotificationAccounts(raw.accounts, raw.recipientEmails);
      return {
        enabled: raw.enabled !== false,
        notifyOnInquiry: raw.notifyOnInquiry !== false,
        notifyOnComplaint: raw.notifyOnComplaint !== false,
        recipientEmails: parsed.emails,
        accounts: parsed.accounts,
        subjectPrefix: sanitizeHeaderValue(raw.subjectPrefix || '[Darzi]').slice(0, 40) || '[Darzi]',
        updatedAt: row.updatedAt.toISOString(),
        updatedBy: row.updatedBy,
      };
    }

    const admins = await db
      .select({ email: adminUsers.email, role: adminUsers.role })
      .from(adminUsers)
      .orderBy(adminUsers.createdAt)
      .limit(5);
    const defaultRecipients = normalizeRecipientEmails(admins.map((a) => a.email)).emails;
    const defaultAccounts: NotificationAccount[] = defaultRecipients.map((email) => ({
      email,
      label: 'Primary Admin',
      notifyOnInquiry: true,
      notifyOnComplaint: true,
    }));

    return {
      enabled: true,
      notifyOnInquiry: true,
      notifyOnComplaint: true,
      recipientEmails: defaultRecipients,
      accounts: defaultAccounts,
      subjectPrefix: '[Darzi]',
    };
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to read notification settings');
  }
}

export async function saveNotificationSettings(
  input: {
    enabled: boolean;
    notifyOnInquiry: boolean;
    notifyOnComplaint: boolean;
    recipientEmails: string[];
    accounts?: NotificationAccount[];
    subjectPrefix: string;
  },
  updatedBy: string
): Promise<NotificationSettings> {
  try {
    const parsed = normalizeNotificationAccounts(input.accounts, input.recipientEmails);
    const cleanPayload = {
      enabled: Boolean(input.enabled),
      notifyOnInquiry: Boolean(input.notifyOnInquiry),
      notifyOnComplaint: Boolean(input.notifyOnComplaint),
      recipientEmails: parsed.emails,
      accounts: parsed.accounts,
      subjectPrefix: sanitizeHeaderValue(input.subjectPrefix || '[Darzi]').slice(0, 40) || '[Darzi]',
    };

    const [row] = await db
      .insert(siteSections)
      .values({
        sectionKey: 'notifications',
        payload: cleanPayload,
        updatedBy,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteSections.sectionKey,
        set: {
          payload: cleanPayload,
          updatedBy,
          updatedAt: new Date(),
        },
      })
      .returning();

    return {
      ...cleanPayload,
      updatedAt: row.updatedAt.toISOString(),
      updatedBy: row.updatedBy,
    };
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to save notification settings');
  }
}

export async function getStoredSmtpConfig(): Promise<StoredSmtpConfig | null> {
  try {
    const [row] = await db
      .select()
      .from(siteSections)
      .where(eq(siteSections.sectionKey, 'smtp_config'))
      .limit(1);

    if (!row || !row.payload || typeof row.payload !== 'object') {
      return null;
    }

    const raw = row.payload as Partial<StoredSmtpConfig>;
    return {
      host: typeof raw.host === 'string' ? raw.host : '',
      port: typeof raw.port === 'number' ? raw.port : 587,
      secure: Boolean(raw.secure),
      user: typeof raw.user === 'string' ? raw.user : '',
      passEncrypted: typeof raw.passEncrypted === 'string' ? raw.passEncrypted : '',
      fromAddress: typeof raw.fromAddress === 'string' ? raw.fromAddress : '',
      fromName: typeof raw.fromName === 'string' ? raw.fromName : 'Darzi Alerts',
      updatedAt: row.updatedAt.toISOString(),
      updatedBy: row.updatedBy,
    };
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to read stored SMTP configuration');
  }
}

export async function saveSmtpConfig(
  input: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    password?: string;
    clearPassword?: boolean;
    fromAddress: string;
    fromName: string;
  },
  updatedBy: string
): Promise<StoredSmtpConfig> {
  try {
    const existing = await getStoredSmtpConfig();
    let passEncrypted = existing?.passEncrypted ?? '';
    if (input.clearPassword) {
      passEncrypted = '';
    } else if (typeof input.password === 'string' && input.password.length > 0) {
      passEncrypted = encryptSecret(input.password);
    }

    const cleanPayload = {
      host: sanitizeHeaderValue(input.host).toLowerCase(),
      port: input.port,
      secure: Boolean(input.secure),
      user: sanitizeHeaderValue(input.user),
      passEncrypted,
      fromAddress: sanitizeHeaderValue(input.fromAddress || input.user),
      fromName: sanitizeHeaderValue(input.fromName || 'Darzi Alerts').slice(0, 80) || 'Darzi Alerts',
    };

    const [row] = await db
      .insert(siteSections)
      .values({
        sectionKey: 'smtp_config',
        payload: cleanPayload,
        updatedBy,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteSections.sectionKey,
        set: {
          payload: cleanPayload,
          updatedBy,
          updatedAt: new Date(),
        },
      })
      .returning();

    return {
      ...cleanPayload,
      updatedAt: row.updatedAt.toISOString(),
      updatedBy: row.updatedBy,
    };
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to save SMTP configuration');
  }
}

export async function deleteSmtpConfig(): Promise<void> {
  try {
    await db.delete(siteSections).where(eq(siteSections.sectionKey, 'smtp_config'));
  } catch (error) {
    throw sanitizeDbError(error, 'Failed to clear SMTP configuration');
  }
}

import {
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const adminUsers = pgTable('admin_users', {
  id: serial('id').primaryKey(),
  uid: text('uid').unique(),
  email: text('email').notNull().unique(),
  displayName: text('display_name').notNull().default(''),
  photoUrl: text('photo_url').notNull().default(''),
  role: text('role').notNull().default('admin'), // 'owner' | 'admin'
  createdAt: timestamp('created_at').defaultNow().notNull(),
  lastLoginAt: timestamp('last_login_at').defaultNow().notNull(),
});

export const siteSections = pgTable('site_sections', {
  sectionKey: text('section_key').primaryKey(),
  payload: jsonb('payload').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  updatedBy: text('updated_by').notNull().default('system'),
});

export const inquiries = pgTable('inquiries', {
  id: text('id').primaryKey(),
  inquiryType: text('inquiry_type').notNull().default('enquiry'), // 'enquiry' | 'complaint'
  name: text('name').notNull(),
  atelierName: text('atelier_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  atelierSize: text('atelier_size').notNull(),
  garments: text('garments').notNull(),
  message: text('message').notNull(),
  status: text('status').notNull().default('new'), // 'new' | 'in_progress' | 'contacted' | 'closed'
  adminNotes: text('admin_notes').notNull().default(''),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
});

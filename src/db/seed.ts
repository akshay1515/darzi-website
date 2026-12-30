import dotenv from 'dotenv';
import { db } from './index.ts';
import { adminUsers, inquiries, siteSections } from './schema.ts';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent.ts';
import { ALLOWED_SECTION_KEYS } from './cms.ts';

dotenv.config();

async function seed() {
  console.log('Seeding Darzi Cloud SQL database...');

  // 1. Seed all site_sections rows (only if not already present so live admin edits stay intact)
  for (const key of ALLOWED_SECTION_KEYS) {
    await db
      .insert(siteSections)
      .values({
        sectionKey: key,
        payload: DEFAULT_SITE_CONTENT[key],
        updatedBy: 'seed',
        updatedAt: new Date(),
      })
      .onConflictDoNothing({ target: siteSections.sectionKey });
  }

  // 2. Seed initial sample inquiries (idempotent)
  const now = Date.now();
  const sampleInquiries = [
    {
      id: 'inq_2408',
      name: 'Vikramaditya R. · Jaipur',
      atelierName: 'Rathore Bespoke House',
      email: 'vikram@rathorebespoke.in',
      phone: '+91 98111 22334',
      atelierSize: '18 Karigars',
      garments: 'Bandhgala & Sherwani',
      message:
        'We run two boutiques in Jaipur and Udaipur and want a simple offline book for sherwani measurements and cutting slips.',
      submittedAt: new Date(now - 14 * 60 * 1000),
      status: 'new',
      adminNotes: 'Priority boutique lead. Requested demo for Jaipur cutting floor.',
    },
    {
      id: 'inq_2407',
      name: 'Ananya Mehra · Mumbai',
      atelierName: 'Maison Mehra Couture',
      email: 'ananya@maisonmehra.in',
      phone: '+91 97654 32190',
      atelierSize: '32 Karigars',
      garments: 'Bridal Lehengas',
      message:
        'Looking for easy work slip printing and karigar assignment for our 32-artisan embroidery and blouse shop in Kala Ghoda.',
      submittedAt: new Date(now - 2 * 60 * 60 * 1000),
      status: 'in_progress',
      adminNotes: 'Demo scheduled for Thursday at 4:00 PM IST.',
    },
    {
      id: 'inq_2406',
      name: 'Edward Finch · London',
      atelierName: 'Huntsman & Sons Partner',
      email: 'edward.finch@savilerow-partner.co.uk',
      phone: '+44 20 7946 0912',
      atelierSize: '14 Cutters',
      garments: 'Savile Row Suiting',
      message:
        'Our basement fitting room has zero Wi-Fi reception. Interested in offline measurement saving and bill slip printing.',
      submittedAt: new Date(now - 26 * 60 * 60 * 1000),
      status: 'contacted',
      adminNotes: 'Sent sample slip print preview PDF.',
    },
    {
      id: 'inq_2405',
      name: 'R. S. Gill · Chandigarh',
      atelierName: 'Kala Niketan Tailors',
      email: 'rsgill@kalaniketantailors.in',
      phone: '+91 98880 11223',
      atelierSize: '9 Karigars',
      garments: 'Menswear & Shirts',
      message:
        'Moved our customer measurement book into Darzi and ready to start our yearly Boutique Shop plan.',
      submittedAt: new Date(now - 48 * 60 * 60 * 1000),
      status: 'closed',
      adminNotes: 'Started on Boutique Shop yearly plan.',
    },
  ];

  for (const inq of sampleInquiries) {
    await db
      .insert(inquiries)
      .values(inq)
      .onConflictDoNothing({ target: inquiries.id });
  }

  // 3. Seed owner email if provided via env var
  const ownerEmail = (process.env['OWNER_EMAIL'] ?? 'akshayrathi203@gmail.com').trim().toLowerCase();
  if (ownerEmail) {
    await db
      .insert(adminUsers)
      .values({
        email: ownerEmail,
        displayName: 'Akshay Rathi',
        role: 'owner',
      })
      .onConflictDoNothing({ target: adminUsers.email });
  }

  console.log('Seed completed.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});

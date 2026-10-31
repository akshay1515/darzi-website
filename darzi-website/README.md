# Darzi Web — Bespoke Sartorial & Tailor Shop Management Platform

A high-performance, responsive Flutter Web application and dynamic CMS designed for **Darzi** (TailorFlow CMS / Haberdasher), the 100% offline-first operating system for master tailors, bespoke sartorial ateliers, and couture design houses.

---

## 🌟 Key Capabilities & Highlights

1. **Crafted Specifically for the Darzi Ecosystem:**
   - Deeply informed by the architecture, specifications, and UI design of the [Darzi repository](https://github.com/akshay1515/Darzi).
   - Highlights the 100% offline-first **Drift / SQLite over Dart FFI** database engine.
   - Showcases the hierarchical 5-stage garment production workflow: `Measured` ➔ `Cutting` ➔ `Stitching` ➔ `Trial Ready` ➔ `Delivered`.
   - Embeds the authentic **Bespoke Sewing Stitch Canvas Engine** (`SewStitchPainter`) rendered dynamically with Flutter's `CustomPainter` and `AnimationController`.

2. **100% Dynamic Content (No Rebuilds Required):**
   - Every headline, subtitle, statistic, module description, contact address, FAQ, terms clause, and privacy statement is managed dynamically through a reactive `CmsProvider`.
   - Content mutations persist locally via `SharedPreferences`, surviving page refreshes and browser restarts.
   - Includes state backup with one-click **JSON Export/Import** and a safety reset to factory curated defaults.

3. **Built-in Administrative CMS Portal (`/admin`):**
   - Protected by a dedicated **Atelier Security Gate** (Default PIN: `1515`).
   - Includes an incoming inquiries CRM inbox to review, status-tag (`NEW`, `IN PROGRESS`, `CONTACTED`, `CLOSED`), and annotate customer leads submitted via the Contact Us form.
   - Comprehensive section-by-section editors for Hero, About Us, Product & Modules, Contact & FAQs, Legal Documents, and Global Settings.

---

## 📑 Core Website Sections

| # | Section | Route | Description |
|---|---|---|---|
| 1 | **Homepage** | `/` | Hero section with dynamic announcement bar, value proposition, live stats counters, interactive vector sewing stitch visualizer, 6 architectural pillars, order lifecycle timeline, and master tailor testimonials. |
| 2 | **About Us** | `/about` | The story of Darzi's genesis in basement fitting rooms, mission & vision declarations, core values (Artisanal Precision, Offline Autonomy, Artisan Dignity, Data Sovereignty), milestone roadmap, and advisory team. |
| 3 | **About the Product** | `/product` | Deep-dive into TailorFlow CMS: offline SQLite FFI, background isolate delta sync, native ESC/POS thermal printing, interactive module tabs (Client Intake, Orders, Assign Work, Fabric Vault, Financials, Master Data), specs sheet, and transparent pricing tiers. |
| 4 | **Contact Us** | `/contact` | Interactive demo & walkthrough request form that dynamically saves submissions into the Admin CRM inbox, studio headquarters coordinates, hotline numbers, WhatsApp link, and collapsible FAQ accordion. |
| 5 | **Terms & Conditions** | `/terms` | Professional legal contract tailored to tailor shop software licensing, local data ownership, offline liability disclaimers, and subscription parameters. Fully editable in Admin CMS. |
| 6 | **Privacy Policy** | `/privacy` | Data sovereignty guarantee explaining the offline-first architecture, local camera fitting photo storage, encryption standards (TLS 1.3 & AES-256), and zero data monetization. Fully editable in Admin CMS. |

---

## 🛠️ Administrative Control Center (`/admin`)

- **Security Gate (`/admin/login`):**
  - Authenticated PIN protection (Default: `1515`, customizable in Settings).
- **Dashboard Overview (`/admin/dashboard`):**
  - Real-time KPI metrics (Total Leads, New Inquiries, Active Modules, System Health).
  - Recent inquiries quick table with one-click status updates.
  - Live vector stitch animation diagnostic stage.
- **Inquiries CRM Inbox (`/admin/inquiries`):**
  - Filter inquiries by status (`All`, `New`, `In Progress`, `Contacted`, `Closed`).
  - View atelier scale, garment specialties, client contact info, and custom messages.
  - Add internal administrative notes and manage follow-ups.
- **Section Editors:**
  - **Hero & Homepage (`/admin/hero`):** Edit announcement banner, titles, CTAs, and live counter statistics.
  - **About Us (`/admin/about`):** Edit brand story, mission, vision, values, and milestone years.
  - **Product & Pricing (`/admin/product`):** Edit overview copy, module summaries, key features, and subscription plans.
  - **Contact & FAQs (`/admin/contact`):** Update email, phone, studio address, and add/edit/delete FAQs.
  - **Terms & Privacy (`/admin/legal`):** Tabbed rich editor for legal clauses, update dates, and callout summaries.
  - **Global Settings (`/admin/settings`):** Change atelier name, update Admin PIN, export/import JSON state, or reset to factory defaults.

---

## 🚀 Getting Started

### Prerequisites
- Flutter SDK (v3.13.0 or higher)
- Chrome / Edge / Safari browser (or macOS desktop target)

### Running Locally
```bash
# Navigate to the project directory
cd /Users/akshay/.gemini/antigravity/scratch/darzi_web

# Fetch dependencies
flutter pub get

# Run on Chrome
flutter run -d chrome
```

### Running Widget & Architecture Tests
```bash
flutter test
```

### Building for Production Deployment
```bash
flutter build web --release
```
The compiled static assets will be located in `build/web/`, ready to deploy to Firebase Hosting, Cloudflare Pages, Netlify, or Vercel.

---

## 🎨 Design System Tokens

- **Primary Cyan:** `#13C8EC`
- **Dark Cyan:** `#0E7490`
- **Dark Background:** `#101F22`
- **Dark Card Surface:** `#162629`
- **Subtle Surface:** `#152023`
- **Accent Green (Success):** `#22C55E`
- **Accent Gold (VIP / Attention):** `#EAB308`
- **Typography:** High-contrast, WCAG AA compliant layout with luxury sartorial proportions.

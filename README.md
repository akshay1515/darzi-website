# Darzi Web — Bespoke Sartorial & Tailor Shop Management Platform

A responsive **React + TypeScript + Vite + Tailwind CSS** web application and dynamic CMS designed for **Darzi** (TailorFlow CMS / Haberdasher), the offline-first operating system for master tailors, bespoke sartorial ateliers, and couture design houses.

---

## Key Capabilities & Highlights

1. **Crafted Specifically for the Darzi Ecosystem:**
   - Rewritten cleanly from the original Flutter Web repository (`akshay1515/darzi-website`) into React + TypeScript.
   - Highlights the 100% offline-first **Drift / SQLite over Dart FFI** database architecture of the Darzi product.
   - Showcases the hierarchical 5-stage garment production workflow: `Measured` -> `Cutting` -> `Stitching` -> `Trial Ready` -> `Delivered`.
   - Embeds the interactive **Bespoke Sewing Stitch Canvas Engine** rendered dynamically on HTML5 Canvas with play/pause, speed controls, and a live stitch counter.

2. **Dynamic Content (No Rebuilds Required):**
   - Every headline, subtitle, statistic, module description, contact address, FAQ, terms clause, and privacy statement is managed dynamically through `CmsContext`.
   - Content mutations, theme preferences, and inquiries persist locally via browser `localStorage`.
   - Includes state backup with one-click **JSON Export/Import** and a safety reset to curated defaults.

3. **Built-in Administrative CMS Portal (`/admin`):**
   - Protected by the **Atelier Security Gate** (Default PIN: `1515`).
   - Includes an incoming inquiries CRM inbox to review, status-tag (`NEW`, `IN PROGRESS`, `CONTACTED`, `CLOSED`), filter, and annotate customer leads submitted via the Contact Us form.
   - Section-by-section editors for Hero, About Us, Product & Modules, Contact & FAQs, Legal Documents, and Global Settings.

---

## Core Website Sections

| # | Section | Route | Description |
|---|---|---|---|
| 1 | **Homepage** | `/` | Hero section with dynamic announcement bar, parallax background, value proposition, animated stats counters, interactive vector sewing stitch visualizer, 6 architectural pillars, order lifecycle timeline, and master tailor testimonials. |
| 2 | **About Us** | `/about` | The story of Darzi's genesis, mission & vision declarations, core values, milestone roadmap, and advisory team. |
| 3 | **About the Product** | `/product` | Deep-dive into TailorFlow CMS: architecture highlights, interactive module tabs, technical specs table, and billing-toggle pricing tiers. |
| 4 | **Contact Us** | `/contact` | Validated demo & walkthrough request form saving submissions into the Admin CRM inbox, studio headquarters coordinates, hotline numbers, and collapsible FAQ accordion. |
| 5 | **Terms & Conditions** | `/terms` | Tailor shop software licensing terms editable in the Admin CMS. |
| 6 | **Privacy Policy** | `/privacy` | Data sovereignty guarantee and privacy clauses editable in the Admin CMS. |

---

## Administrative Control Center (`/admin`)

- **Security Gate (`/admin/login`):** PIN protection (Default: `1515`, customizable in Settings).
- **Dashboard Overview (`/admin/dashboard`):** KPI metrics, recent inquiries preview, stitch animation diagnostic widget, and quick edit shortcuts.
- **Inquiries CRM Inbox (`/admin/inquiries`):** Filter by status, update status, inspect metadata chips, save internal admin notes, and delete inquiries with confirmation.
- **Section Editors:**
  - **Hero & Homepage (`/admin/hero`)**
  - **About Us (`/admin/about`)**
  - **Product & Pricing (`/admin/product`)**
  - **Contact & FAQs (`/admin/contact`)**
  - **Terms & Privacy (`/admin/legal`)**
  - **Global Settings (`/admin/settings`)**

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Running Locally
```bash
# Install dependencies
npm install

# Start the development server on port 3000
npm run dev
```

### Type-Checking & Building
```bash
# Run TypeScript check
npm run lint

# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## Design System Tokens

- **Primary Cyan:** `#13C8EC`
- **Dark Cyan:** `#0E7490`
- **Dark Background:** `#101F22`
- **Dark Card Surface:** `#162629`
- **Subtle Surface:** `#152023`
- **Accent Green (Success):** `#22C55E`
- **Accent Gold (VIP / Attention):** `#EAB308`
- **Typography:** Inter with high-contrast dark and light themes.

---

## Notes & Limitations

- All CMS edits, theme preferences, and submitted inquiries are stored client-side in `localStorage` (mirroring the original Flutter app's `SharedPreferences`). There is no backend server or cloud database.
- The Admin CMS PIN gate (`1515` by default) is a client-side gate matching the original app's design, not server-side authentication.

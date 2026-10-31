import '../models/site_content_model.dart';

/// Curated, production-grade default content for the Darzi platform website,
/// deeply reflecting the features, architecture, and values of the Darzi repository.
class DefaultSiteContent {
  DefaultSiteContent._();

  static SiteContent get initial => SiteContent(
        hero: HeroContent(
          announcement:
              '🚀 Darzi Desktop v2.4 Released — Featuring Native Thermal ESC/POS Printing & Multi-Product Stitching Dockets',
          showAnnouncement: true,
          badge: 'BESPOKE SARTORIAL OPERATING SYSTEM',
          titlePrefix: 'Craftsmanship Meets',
          titleHighlight: 'Zero-Latency',
          titleSuffix: 'Desktop Computing',
          subtitle:
              'Darzi (TailorFlow CMS) is the 100% offline-first atelier management platform built for bespoke tailoring houses, bridal couture studios, and master artisans. Flawless measurement capture, artisan workload dispatch, and native thermal printing—with zero cloud lag.',
          primaryCtaText: 'Explore TailorFlow CMS',
          primaryCtaLink: '/product',
          secondaryCtaText: 'Book Atelier Demo',
          secondaryCtaLink: '/contact',
          stats: [
            StatItem(
              value: '120k+',
              label: 'Measurements Logged',
              description: 'Zero data loss across basement fitting suites',
            ),
            StatItem(
              value: '100%',
              label: 'Offline-First Uptime',
              description: 'Drift & SQLite running via Dart FFI engine',
            ),
            StatItem(
              value: '450+',
              label: 'Active Tailor Ateliers',
              description: 'Savile Row, Indian bridal, and bespoke suit houses',
            ),
            StatItem(
              value: '0 ms',
              label: 'Local Input Latency',
              description: 'Instant UI response with optimistic local mutations',
            ),
          ],
          pills: [
            FeaturePill(title: '100% Offline Autonomy', iconName: 'offline_bolt'),
            FeaturePill(title: 'ESC/POS Thermal Printing', iconName: 'print'),
            FeaturePill(title: 'Anatomical 3D Measure Library', iconName: 'straighten'),
            FeaturePill(title: 'Multi-Product Order Lifecycle', iconName: 'check_circle'),
          ],
        ),
        about: AboutContent(
          badge: 'OUR HERITAGE & PHILOSOPHY',
          title: 'Preserving the Art of Tailoring with Modern Digital Dignity',
          subtitle:
              'Bridging centuries-old sartorial traditions with high-performance desktop engineering.',
          storyParagraph1:
              'Darzi was conceived not in a sterile technology incubator, but inside the bustling basement fitting rooms of traditional bespoke master tailors ("Masterji") and couture design ateliers. In these environments, tailors manage hundreds of intricate anatomical body measurements, delicate fabric rolls, and tight trial deadlines while contending with zero cellular reception and thick basement walls.',
          storyParagraph2:
              'Generic web and cloud-only software repeatedly failed them: loading spinners during client fittings, dropped connections during fabric intake, and clunky printers that ruined client trust. We engineered Darzi from the ground up as a native desktop application powered by Flutter and SQLite over FFI—a system that honors the master artisan by delivering instant responsiveness, immutable accounting, and complete data ownership.',
          missionTitle: 'Our Mission',
          missionText:
              'To empower tailors and bespoke sartorial ateliers worldwide with tools that respect their craft, eliminate administrative chaos, protect customer body measurement privacy, and ensure uninterrupted daily business operations regardless of internet connectivity.',
          visionTitle: 'Our Vision',
          visionText:
              'To become the global gold standard operating system for custom garment manufacturing, bespoke tailoring, and couture craft—blending time-honored artisanal workflows with intelligent workflow orchestration.',
          values: [
            ValueCardItem(
              icon: 'precision_manufacturing',
              title: 'Artisanal Precision',
              description:
                  'Every millimeter in a bespoke suit matters. Our measurement engines and posture adjustments are designed with satorial mathematics and zero rounding errors.',
            ),
            ValueCardItem(
              icon: 'wifi_off',
              title: 'Uncompromised Offline Autonomy',
              description:
                  'Your atelier never stops working when the internet cuts out. 100% of features—client intake, billing, docket printing, and orders—operate locally without lag.',
            ),
            ValueCardItem(
              icon: 'engineering',
              title: 'Artisan Dignity & Fair Dispatch',
              description:
                  'Transparent workload distribution through our "Assign Work" module gives master tailors and sub-tailors clear tokens, fair pay tracking, and accountability.',
            ),
            ValueCardItem(
              icon: 'shield',
              title: 'Absolute Data Sovereignty',
              description:
                  'Your client list, intimate body measurements, and financial figures belong solely to your atelier. Encrypted locally with zero unauthorized cloud scraping.',
            ),
          ],
          milestones: [
            MilestoneItem(
              year: '2024',
              title: 'Genesis in the Atelier',
              description:
                  'Conducted 200+ hours of field research with master tailors in Delhi and Mumbai, mapping manual measurement registers and paper token systems.',
            ),
            MilestoneItem(
              year: '2025',
              title: 'Darzi v1.0 & Clean Architecture',
              description:
                  'Shipped the Flutter Desktop client with domain-driven design, Drift SQLite database, and native ESC/POS thermal printing.',
            ),
            MilestoneItem(
              year: '2026',
              title: 'Darzi v2.4 & Global Expansion',
              description:
                  'Introduced background isolate delta synchronization, celebration discount triggers, multi-product order tabs, and full multi-language localization.',
            ),
          ],
          team: [
            TeamMemberItem(
              name: 'Akshay Sharma',
              role: 'Founder & Chief Architect',
              bio:
                  'Sartorial technologist with a passion for high-performance offline systems, Flutter desktop engines, and local-first data architecture.',
              image: 'assets/images/dashboard/masterji_profile.png',
            ),
            TeamMemberItem(
              name: 'Masterji R. K. Verma',
              role: 'Sartorial Master & Fitting Advisor',
              bio:
                  '40+ years of high-end bespoke suit tailoring experience; guiding anatomical measurement taxonomies and master pattern drafting logic.',
              image: 'assets/images/dashboard/client_priya.png',
            ),
            TeamMemberItem(
              name: 'Neha Kapoor',
              role: 'Head of Atelier Experience',
              bio:
                  'Boutique studio consultant specializing in couture bridal intake, fabric wastage minimization, and sub-tailor workshop logistics.',
              image: 'assets/images/dashboard/client_neha.png',
            ),
          ],
        ),
        product: ProductContent(
          badge: 'ARCHITECTURE & CAPABILITIES',
          title: 'The TailorFlow CMS Technical Ecosystem',
          subtitle:
              'Engineered for extreme reliability, millisecond latency, and desktop hardware integration.',
          overview:
              'Darzi (TailorFlow CMS) is architected specifically around the reality of tailor shops: busy fitting floors, noisy sewing machine rooms, and intermittent connectivity. Built on Flutter Desktop (macOS, Windows, Linux) with a modular Domain-Driven Architecture, SQLite via Dart FFI, and an asynchronous mutation journal outbox.',
          architectureHighlights: [
            ArchitectureHighlight(
              title: '100% Offline-First SQLite FFI Engine',
              subtitle: 'Reactive Drift Database Tier',
              description:
                  'All database reads and writes execute synchronously against native SQLite via Dart FFI with reactive Stream subscriptions. No waiting on remote servers during fittings.',
              icon: 'storage',
            ),
            ArchitectureHighlight(
              title: 'Background Isolate Delta Sync',
              subtitle: 'Multi-Terminal Reconciliation',
              description:
                  'A persistent outbox journal logs every local change. A dedicated Flutter worker isolate detects connectivity and syncs delta mutations via REST and WebSocket.',
              icon: 'sync_alt',
            ),
            ArchitectureHighlight(
              title: 'Native Hardware ESC/POS Printing',
              subtitle: 'USB & Network Thermal Docket Spoolers',
              description:
                  'Prints artisan cutting slips, sub-tailor stitching tokens, and client tax invoices directly through local thermal receipt printers without internet access.',
              icon: 'print',
            ),
            ArchitectureHighlight(
              title: 'Bespoke Sewing Stitch Animation Engine',
              subtitle: 'Native Vector Canvas Rendering',
              description:
                  'Vector-geometry sewing machine needle and presser foot custom painter rendered purely in Flutter canvas with zero external video or heavy GIF assets.',
              icon: 'brush',
            ),
          ],
          modules: [
            ProductModuleItem(
              id: 'client_intake',
              title: 'Client Intake & Anatomical Measurements',
              tag: 'FITTING ROOM',
              summary:
                  'Zero-latency measurement cards with tailored master templates for Suits, Sherwanis, Blouses, Kurta-Pyjamas, and Lehengas.',
              icon: 'accessibility_new',
              keyFeatures: [
                'Pre-configured anatomical measurement templates (Neck, Chest, Waist, Inseam, Biceps, Cross Back, Armhole)',
                'Client posture variation tags (Stooping, Erect, Square Shoulder, Prominent Chest)',
                'Fitting photo capture with local camera integration and posture annotation',
                'Historical measurement progression tracking across multiple client visits',
              ],
            ),
            ProductModuleItem(
              id: 'order_lifecycle',
              title: 'Multi-Product Order Orchestration',
              tag: 'PRODUCTION WORKFLOW',
              summary:
                  'Track bespoke orders across hierarchical stages: Measured, Cutting, Stitching, Trial Ready, and Delivered.',
              icon: 'receipt_long',
            keyFeatures: [
                'Multi-product order creation tabs allowing suits, trousers, and waistcoats in one order',
                'Delivery date scheduling with urgent / VIP rush order flags',
                'Client trial appointment calendars with automated reminder queues',
                'Dynamic status progression with visual color-coded progress indicators',
              ],
            ),
            ProductModuleItem(
              id: 'assign_work',
              title: 'Artisan Dispatch & "Assign Work" Engine',
              tag: 'WORKSHOP FLOOR',
              summary:
                  'Allocate individual garments to sub-tailors, track pending workloads, and print physical cutting & stitching tokens.',
              icon: 'badge',
              keyFeatures: [
                'Sub-tailor artisan directory with skillset tags (Master Cutter, Coat Specialist, Embroidery)',
                'Pending allocation queue with 1-click workload dispatch',
                'Printable ESC/POS cutting dockets attached directly to fabric bolts',
                'Real-time workshop capacity overview to eliminate production bottlenecks',
              ],
            ),
            ProductModuleItem(
              id: 'inventory_fabric',
              title: 'Fabric Vault & Inventory Management',
              tag: 'MATERIAL LOGISTICS',
              summary:
                  'Manage premium fabric bolts, roll meters, swatches, lining materials, buttons, and tailoring sundries.',
              icon: 'inventory_2',
              keyFeatures: [
                'Fabric bolt tracking with unit cost, supplier source, and fabric composition',
                'High-res fabric swatch photo attachment with thumbnail caching',
                'Automated fabric deduction upon order placement with shrinkage margin calculation',
                'Low-stock threshold alerts preventing unfulfillable orders',
              ],
            ),
            ProductModuleItem(
              id: 'financials_ledger',
              title: 'Financials, Taxes & Immutable Ledger',
              tag: 'BILLING & TAXES',
              summary:
                  'Local billing engine with tiered GST/VAT support, multi-currency formatting, and split payment tracking.',
              icon: 'account_balance_wallet',
              keyFeatures: [
                'Offline payment safeguard supporting Cash, UPI, Card, and Cheque journals',
                'Tiered tax calculator (GST/VAT) with line-item alterations surcharges',
                'Advance deposit collection and outstanding balance calculation',
                'Instant thermal receipt and professional A4/Letter PDF invoice generation',
              ],
            ),
            ProductModuleItem(
              id: 'master_data',
              title: 'Master Data, Offers & Automated Wishes',
              tag: 'STUDIO CONFIGURATION',
              summary:
                  'Configure atelier masters, celebration discount vouchers, and automated WhatsApp/SMS notifications.',
              icon: 'settings_suggest',
              keyFeatures: [
                'Garment template master with customizable fitting measurement fields',
                'Tailoring fit preferences (Slim Fit, Relaxed, Traditional, Italian Cut)',
                'Automated Birthday & Anniversary celebration discounts with client vouchers',
                'Bilingual message templates (English & Hindi) for order updates and trial notifications',
              ],
            ),
          ],
          technicalSpecs: [
            TechSpecItem(
              category: 'Operating System',
              title: 'Desktop Native',
              details: 'macOS (Apple Silicon & Intel), Windows 10/11 (64-bit), Ubuntu Linux (x86_64)',
            ),
            TechSpecItem(
              category: 'Database Tier',
              title: 'Local Drift / SQLite',
              details: 'SQLite over Dart FFI, SQLCipher AES-256 database encryption, schema version 5',
            ),
            TechSpecItem(
              category: 'Printing Integration',
              title: 'ESC/POS & OS Spooler',
              details: 'USB, Network, and Bluetooth thermal docket printers (58mm / 80mm) + A4 PDF spooler',
            ),
            TechSpecItem(
              category: 'Sync Protocol',
              title: 'Dual-Mode Transport',
              details: 'Outbox FIFO mutation queue with batch REST push/pull + real-time WebSocket updates',
            ),
            TechSpecItem(
              category: 'Architecture',
              title: 'Domain-Driven Design',
              details: 'Strict Clean Architecture layers (Presentation, Domain, Data) with GetIt DI and BLoC',
            ),
            TechSpecItem(
              category: 'Hardware Input',
              title: 'Camera & Peripherals',
              details: 'Integrated USB webcam fitting capture, barcode/QR scanner input, local file system dialogs',
            ),
          ],
          pricingTiers: [
            PricingTierItem(
              name: 'Artisan Solo',
              tag: 'INDIVIDUAL MASTER TAILORS',
              priceMonthly: '₹1,499 / mo',
              priceYearly: '₹14,990 / yr',
              description: 'Essential offline-first workstation for independent master tailors and single-boutique studios.',
              isPopular: false,
              features: [
                '1 Desktop Terminal License',
                'Unlimited Client Profiles & Measurements',
                'Up to 150 Active Orders / month',
                'Standard Anatomical Measurement Library',
                'Native ESC/POS Thermal Docket Printing',
                'Local SQLite Backup & JSON Export',
                'Community & Email Support',
              ],
            ),
            PricingTierItem(
              name: 'Boutique Atelier',
              tag: 'GROWING BESPOKE STUDIOS',
              priceMonthly: '₹3,499 / mo',
              priceYearly: '₹34,990 / yr',
              description: 'The complete tailor shop operating system for busy ateliers with cutting masters and sub-tailors.',
              isPopular: true,
              features: [
                'Up to 5 Synchronized Desktop Stations',
                'Unlimited Orders, Clients & Measurements',
                'Full "Assign Work" Artisan Dispatch Module',
                'Fabric Vault & Roll Inventory Tracking',
                'Fitting Photo Camera Capture & Annotations',
                'Automated WhatsApp & SMS Trial Notifications',
                'Encrypted Cloud Backup & Multi-Terminal Sync',
                'Priority Phone & Remote Support',
              ],
            ),
            PricingTierItem(
              name: 'Haute Couture House',
              tag: 'MULTI-BRANCH LUXURY HOUSES',
              priceMonthly: '₹8,999 / mo',
              priceYearly: '₹89,990 / yr',
              description: 'Enterprise solution for multi-city bespoke tailoring chains, luxury sartorial brands, and factories.',
              isPopular: false,
              features: [
                'Unlimited Desktop Terminals & Branches',
                'Centralized Multi-Branch Master Catalog',
                'Advanced Tiered Tax (GST/VAT) & ERP Integration',
                'Custom Measurement Schemas & 3D Garment CAD links',
                'Dedicated Account Manager & Masterji Onboarding',
                'Custom ESC/POS Docket & Invoice Layouts',
                '99.99% Cloud Sync SLA & Audit Compliance',
              ],
            ),
          ],
        ),
        contact: ContactContent(
          badge: 'GET IN TOUCH & TRIAL',
          title: 'Ready to Modernize Your Sartorial Atelier?',
          subtitle:
              'Schedule a live personalized walkthrough of Darzi Desktop with our tailoring workflow experts, or send us an inquiry.',
          email: 'atelier@darziapp.com',
          phone: '+91 98765 43210',
          address: 'Darzi Craft Technologies, 402 Heritage Sartorial Arcade, Connaught Place, New Delhi 110001, India',
          hours: 'Monday – Saturday: 9:30 AM – 7:30 PM IST',
          whatsapp: '+919876543210',
          faqs: [
            FaqItem(
              question: 'Does Darzi really work without an internet connection?',
              answer:
                  'Yes, absolutely. Darzi is built on an offline-first architecture with SQLite embedded directly into the desktop binary. You can intake clients, record complex measurements, generate cutting dockets, print thermal slips, and track orders for months without ever connecting to the internet.',
              category: 'Architecture',
            ),
            FaqItem(
              question: 'Which thermal printers are compatible with Darzi?',
              answer:
                  'Darzi supports standard 58mm and 80mm ESC/POS thermal printers connected via USB, Ethernet/LAN, Wi-Fi, or Bluetooth (including brands like Epson, Star Micronics, TVS, and generic POS printers). It also connects to standard office laser printers for A4/Letter size invoices.',
              category: 'Hardware',
            ),
            FaqItem(
              question: 'Can I customize the measurement fields for unique garment types?',
              answer:
                  'Yes. Through Darzi\'s Master Data settings, you can configure custom garment templates (e.g. Victorian Corsets, Sherwanis, Tuxedos, Safari Suits) and define specific measurement points, tolerances, and fitting notes.',
              category: 'Features',
            ),
            FaqItem(
              question: 'How do multiple staff members synchronize data across the workshop?',
              answer:
                  'When connected to your local workshop Wi-Fi or the internet, Darzi\'s background isolate automatically pushes pending mutations from your outbox queue and pulls updates made by cutting masters or cashiers on other terminals, resolving conflicts seamlessly.',
              category: 'Sync',
            ),
            FaqItem(
              question: 'Is my client measurement data and contact list safe?',
              answer:
                  'Completely safe. Unlike cloud-only web applications that store your proprietary customer lists on third-party servers, Darzi stores all records locally in an encrypted database on your own machine. You can export a full encrypted database dump at any moment.',
              category: 'Privacy',
            ),
          ],
        ),
        legal: LegalContent(
          terms: LegalDocument(
            title: 'Terms and Conditions of Service',
            lastUpdated: 'November 2026',
            summary:
                'These Terms govern your download, installation, and operation of the Darzi (TailorFlow CMS / Haberdasher) desktop software application, website, and related atelier synchronization services.',
            sections: [
              LegalSection(
                sectionNumber: '1',
                heading: 'License Grant and Atelier Rights',
                content:
                    'Darzi Inc. grants you a non-exclusive, non-transferable, revocable license to install and run the Darzi Desktop application across authorized atelier workstations in accordance with your chosen subscription tier. You retain 100% intellectual property ownership of all client records, custom garment templates, and financial ledger data stored within the software.',
              ),
              LegalSection(
                sectionNumber: '2',
                heading: 'Offline Operation & Data Responsibility',
                content:
                    'Darzi is designed as an offline-first tool. Because data is stored in the local SQLite database on your device, you are responsible for maintaining regular local backups using the in-app "Database Export" feature. Darzi Inc. is not liable for data loss caused by local hardware drive failures, unauthorized OS tampering, or failure to perform periodic backups.',
              ),
              LegalSection(
                sectionNumber: '3',
                heading: 'Atelier Subscriptions and Billing',
                content:
                    'Subscription licenses are billed on a monthly or annual basis. Paid tiers include desktop software updates, optional multi-terminal cloud synchronization, and dedicated support. Cancellation of a subscription will stop cloud synchronization services, but your local desktop workstation will retain read-and-export access to your existing local database archive.',
              ),
              LegalSection(
                sectionNumber: '4',
                heading: 'Hardware Integration & Third-Party Printers',
                content:
                    'While Darzi implements industry-standard ESC/POS protocols and camera interfaces, hardware compatibility depends on manufacturer drivers and OS configurations. Users are encouraged to verify printer and webcam connectivity during the trial period.',
              ),
              LegalSection(
                sectionNumber: '5',
                heading: 'Limitation of Liability',
                content:
                    'In no event shall Darzi Inc. or its contributors be liable for indirect, incidental, punitive, or consequential damages resulting from tailor workshop operational delays, fabric cutting errors, or hardware print failures. Our total liability is limited to the fees paid by your atelier during the preceding twelve months.',
              ),
            ],
          ),
          privacy: LegalDocument(
            title: 'Privacy Policy & Data Sovereignty Guarantee',
            lastUpdated: 'November 2026',
            summary:
                'We believe bespoke tailoring is an intimate, private craft. Our fundamental privacy principle is simple: Your client body measurements and atelier financial transactions belong to you and stay on your hardware.',
            sections: [
              LegalSection(
                sectionNumber: '1',
                heading: 'Local-First Data Storage Guarantee',
                content:
                    'By architectural design, all client profiles, anatomical measurements, posture photos, garment designs, and accounting ledgers are written directly to your local workstation via SQLite. Unlike generic SaaS platforms, our servers cannot view, sell, or monetize your client measurements.',
              ),
              LegalSection(
                sectionNumber: '2',
                heading: 'Fitting Photos & Camera Permissions',
                content:
                    'Camera permissions requested by the desktop application are used solely for real-time fitting photo capture. Captured images are compressed locally and stored within the sandboxed application directory on your physical machine.',
              ),
              LegalSection(
                sectionNumber: '3',
                heading: 'Optional Cloud Synchronization & Encryption',
                content:
                    'If you opt-in to multi-terminal atelier synchronization or off-site cloud backups, your data payload is encrypted in transit using TLS 1.3 and encrypted at rest with AES-256. Multi-tenant tenant boundaries strictly isolate your atelier from any other business.',
              ),
              LegalSection(
                sectionNumber: '4',
                heading: 'Telemetry and Crash Diagnostics',
                content:
                    'To improve software stability, the desktop app may collect anonymous diagnostic crash logs (e.g. uncaught exceptions, OS version, printer model). Diagnostic logs never contain customer personally identifiable information (PII) or measurement figures.',
              ),
              LegalSection(
                sectionNumber: '5',
                heading: 'Your Rights & Data Portability',
                content:
                    'You retain the right to export 100% of your records at any time in open formats (SQLite .db, JSON dumps, and CSV spreadsheets) via the built-in Admin Console, ensuring zero vendor lock-in.',
              ),
            ],
          ),
        ),
        settings: SiteSettings(
          siteName: 'Darzi',
          tagLine: 'Bespoke Sartorial & Tailor Shop Management Platform',
          adminPin: '1515',
          copyrightNotice: '© 2026 Darzi Inc. & TailorFlow Systems. All rights reserved.',
          twitterUrl: 'https://twitter.com/darziapp',
          githubUrl: 'https://github.com/akshay1515/Darzi',
          linkedinUrl: 'https://linkedin.com/company/darzi-craft',
          youtubeUrl: 'https://youtube.com',
          version: 'v2.4.0-desktop',
        ),
      );
}


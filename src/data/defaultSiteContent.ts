import type { SiteContent } from '../types/cms';

/**
 * Plain-language default website content written for tailors and boutique owners
 * with zero technical jargon. Brand: Darzi — Har Tailor ka Munshi.
 */
export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    announcement:
      'New Darzi Version 4.2 — Easier measurements, faster cutting slips, and simple WhatsApp reminders.',
    showAnnouncement: false,
    badge: '2026 · HAR TAILOR KA MUNSHI',
    titlePrefix: 'Darzi',
    titleHighlight: 'Shop Book',
    titleSuffix: '',
    subtitle:
      'Keep every customer measurement, assign work to karigars, print cutting slips, and track advance & balance bills — all in one easy computer book that works even without internet.',
    primaryCtaText: 'Book a Free Demo',
    primaryCtaLink: '/contact',
    secondaryCtaText: 'See How It Works',
    secondaryCtaLink: '/product',
    stats: [
      {
        value: '120k+',
        label: 'Measurements Saved',
        description: 'Every customer record safe and easy to find',
      },
      {
        value: '100%',
        label: 'Works Without Internet',
        description: 'No Wi-Fi needed in basement fitting rooms',
      },
      {
        value: '450+',
        label: 'Happy Tailor Shops',
        description: 'Family tailors, bridal boutiques & bespoke houses',
      },
      {
        value: 'Instant',
        label: 'No Waiting or Loading',
        description: 'Opens right away while the customer is standing',
      },
    ],
    pills: [
      { title: 'Works Without Internet', iconName: 'wifi_off' },
      { title: 'Easy Slip & Bill Printing', iconName: 'print' },
      { title: 'Simple Measurement Book', iconName: 'straighten' },
      { title: 'Track Every Order Stage', iconName: 'check_circle' },
    ],
  },
  about: {
    badge: 'OUR STORY & PROMISE',
    title: 'Built for Real Tailor Shops, Not Computer Experts',
    subtitle:
      'Everything you used to write in thick paper registers — now neat, searchable, and safe on your shop computer.',
    storyParagraph1:
      'Darzi was created inside busy family tailor shops and bridal boutiques, watching Masterji juggle torn measurement diaries, loose cloth chits, wedding trial dates, and pending payments — often in rooms with poor mobile signal.',
    storyParagraph2:
      'Regular internet apps kept slowing down, getting stuck on loading circles, or losing work when Wi-Fi dropped. So we built Darzi to feel like a trusted munshi right at your counter: simple words, big readable numbers, quick printed slips, and your customer book saved safely on your own computer.',
    missionTitle: 'Our Promise',
    missionText:
      'To give every tailor, master cutter, and boutique owner a calm, easy helper that saves time, prevents lost slips, keeps customer measurements private, and runs smoothly every single day — with or without internet.',
    visionTitle: 'Our Goal',
    visionText:
      'To become the trusted digital munshi for tailoring shops everywhere, respecting traditional tailoring craft while removing the stress of paperwork and forgotten orders.',
    values: [
      {
        icon: 'ruler',
        title: 'Accurate Measurements',
        description:
          'Record inches, centimetres, or girah clearly along with shoulder and posture notes so every suit and blouse fits right on the first trial.',
      },
      {
        icon: 'wifi_off',
        title: 'Never Stops for Internet',
        description:
          'Your shop keeps running even when mobile data or Wi-Fi goes down. Add orders, take payments, and print slips anytime.',
      },
      {
        icon: 'scissors',
        title: 'Clear Work for Karigars',
        description:
          'Hand each karigar a clear printed slip with deadlines and stitching rates, so everyone knows what to stitch and nothing gets mixed up.',
      },
      {
        icon: 'shield',
        title: 'Your Records Stay Yours',
        description:
          'Every customer name, phone number, measurement, and payment stays private on your own shop computer — never sold or shared.',
      },
    ],
    milestones: [
      {
        year: '2024',
        title: 'Listening Inside Tailor Shops',
        description:
          'Spent over 200 hours with Masterji and boutique owners in Delhi and Mumbai studying real paper diaries, cloth tags, and billing notebooks.',
      },
      {
        year: '2025',
        title: 'First Darzi Shop Book',
        description:
          'Launched the first easy computer version with instant measurement lookup, karigar work slips, and one-click slip printing.',
      },
      {
        year: '2026',
        title: 'Darzi Version 4.2',
        description:
          'Added multi-garment wedding orders, simple English & Hindi WhatsApp alerts, inch/cm/girah support, and effortless daily backups.',
      },
    ],
    team: [
      {
        name: 'Akshay Sharma',
        role: 'Founder',
        bio: 'Dedicated to building honest, simple tools that any tailor or shop helper can learn in a single afternoon without any computer training.',
        image: '/assets/images/editorial/about_us_5.jpg',
      },
      {
        name: 'Masterji R. K. Verma',
        role: 'Master Tailor Advisor',
        bio: '40+ years of bespoke tailoring experience shaping our measurement cards, posture notes, and fitting reminders.',
        image: '',
      },
      {
        name: 'Neha Kapoor',
        role: 'Customer Care & Training Lead',
        bio: 'Helps new boutiques move from paper diaries to Darzi smoothly and trains reception and cutting-floor staff step by step.',
        image: '',
      },
    ],
  },
  product: {
    badge: 'SIMPLE & COMPLETE',
    title: 'Everything Your Tailor Shop Needs',
    subtitle:
      'Made to be learned in minutes. No confusing menus, no computer knowledge needed — just clean buttons for everyday shop work.',
    overview:
      'Darzi brings your measurement register, karigar work book, cloth stock, and customer khata together in one place. It opens instantly, prints clear cutting slips, and keeps working even when the internet is down.',
    architectureHighlights: [
      {
        title: 'Works Without Internet',
        subtitle: 'Always Open & Ready',
        description:
          'Save measurements, search old customers, print slips, and make bills even with no Wi-Fi or weak signal. Never keep a customer waiting.',
        icon: 'storage',
      },
      {
        title: 'Front Desk & Cutting Table Together',
        subtitle: 'Everyone Sees the Same Book',
        description:
          'When you have more than one computer in your shop, new orders and trial changes update across reception and cutting tables automatically.',
        icon: 'sync_alt',
      },
      {
        title: 'One-Click Slip & Bill Printing',
        subtitle: 'Works With Regular Slip Printers',
        description:
          'Print neat cutting slips for karigars and clean bill receipts for customers on standard small roll printers or regular A4 paper.',
        icon: 'print',
      },
      {
        title: 'Clear Fitting & Posture Notes',
        subtitle: 'Never Forget a Special Fit',
        description:
          'Tick simple notes like right shoulder low, loose fit, or straight posture so any cutter gets the exact same fit even years later.',
      icon: 'brush',
      },
    ],
    modules: [
      {
        id: 'client_intake',
        title: 'Customer & Measurement Book',
        tag: 'FITTING ROOM',
        summary:
          'Save every customer’s name, phone number, and full measurements for Suits, Bandhgalas, Sherwanis, Blouses, and Lehengas in seconds.',
        icon: 'accessibility_new',
        keyFeatures: [
          'Ready-made measurement forms (Neck, Chest, Waist, Seat, Length, Sleeve, Armhole & more)',
          'Easy posture tick-boxes (Drop Shoulder, Erect, Loose/Tight Fit notes)',
          'Switch between inches, centimetres, and girah with one tap',
          'Save fitting photos privately on your own shop computer',
        ],
      },
      {
        id: 'order_lifecycle',
        title: 'Order Tracking From Start to Delivery',
        tag: 'DAILY ORDERS',
        summary:
          'See every pending outfit at a glance: Measured, Cutting, Stitching, Trial Ready, and Delivered — so no delivery date is ever missed.',
        icon: 'receipt_long',
        keyFeatures: [
          'Put jacket, waistcoat, trouser, or multiple bridal pieces under one customer bill',
          'Highlight urgent wedding and festival orders clearly',
          'Daily list of today’s trials and upcoming deliveries',
          'One click to move an order to the next stage',
        ],
      },
      {
        id: 'assign_work',
        title: 'Assign Work to Karigars',
        tag: 'WORKSHOP FLOOR',
        summary:
          'Give every garment to the right cutter or karigar, see who is busy, print their slip, and track their stitching pay fairly.',
        icon: 'badge',
        keyFeatures: [
          'Save karigar names by skill (Cutter, Coat Maker, Embroidery, Finishing)',
          'Assign pending garments with one click',
          'Print neat small slips to pin directly onto the cloth',
          'Clear stitching-rate payout totals so there are zero arguments at week-end',
        ],
      },
      {
        id: 'inventory_fabric',
        title: 'Cloth & Material Stock Book',
        tag: 'CLOTH STOCK',
        summary:
          'Keep track of wool rolls, silk fabric, linings, buttons, and canvas so you always know what is left on the shelf.',
        icon: 'inventory_2',
        keyFeatures: [
          'Note fabric name, colour, price per meter, and shelf number',
          'Automatically subtract cloth used on each order',
          'Keep cloth photos handy to show customers during selection',
          'Gentle reminder when popular fabrics run low before wedding season',
        ],
      },
      {
        id: 'financials_ledger',
        title: 'Bills, GST & Customer Khata',
        tag: 'ACCOUNTS & BILLS',
        summary:
          'Handle advance payments, balance due at trial, discounts, GST bills, and regular family accounts without calculator mistakes.',
        icon: 'account_balance_wallet',
        keyFeatures: [
          'Record Cash, UPI, Card, Bank Transfer, and Cheque payments easily',
          'Add GST, alteration charges, or urgent stitching fees in seconds',
          'Track regular family khata balances and special courtesy discounts',
          'Print small counter receipts or full A4 customer bills',
        ],
      },
      {
        id: 'master_data',
        title: 'Shop Preferences & Reminders',
        tag: 'SHOP SETUP',
        summary:
          'Set up your own garment lists, preferred fitting styles, and friendly English or Hindi trial-ready messages.',
        icon: 'settings_suggest',
        keyFeatures: [
          'Customize measurement fields for the exact clothes your shop stitches',
          'Save house fit styles (Slim, Classic, Comfort, Traditional)',
          'Kind birthday and anniversary wishes for loyal customers',
          'Ready-to-send English and Hindi WhatsApp / SMS trial updates',
        ],
      },
    ],
    technicalSpecs: [
      {
        category: 'Computer Support',
        title: 'Windows & Mac',
        details: 'Works on everyday Windows laptops/desktops (Windows 10/11) and Apple Mac computers.',
      },
      {
        category: 'Internet Needed?',
        title: 'No Internet Required',
        details: 'Saves everything directly on your own shop computer, locked with your private password.',
      },
      {
        category: 'Printers',
        title: 'Small Roll & A4 Printers',
        details: 'Prints cutting slips and receipts on 2-inch / 3-inch roll printers (USB, cable, or Bluetooth) and regular A4 printers.',
      },
      {
        category: 'Multiple Counters',
        title: 'Share Across Computers',
        details: 'Connect front desk and cutting room computers so everyone sees updated orders immediately.',
      },
      {
        category: 'Ease of Use',
        title: 'Learn in One Afternoon',
        details: 'Big readable text, clear icons, and zero confusing computer steps. Free phone & WhatsApp guidance.',
      },
      {
        category: 'Photos & Backups',
        title: 'Simple Safety Backups',
        details: 'Snap fitting photos with any simple webcam and save easy backup copies to your computer or pen drive.',
      },
    ],
    pricingTiers: [
      {
        name: 'Solo Tailor',
        tag: 'SINGLE MASTER TAILOR',
        priceMonthly: '₹1,499 / mo',
        priceYearly: '₹14,990 / yr',
        description:
          'Everything an independent tailor or small shop needs to replace paper measurement diaries.',
        isPopular: false,
        features: [
          '1 Shop Computer',
          'Unlimited Customer Names & Measurements',
          'Up to 150 Active Orders per Month',
          'Inches, CM & Girah Measurements',
          'Slip & Bill Printing Support',
          'Easy One-Click Backup Anytime',
        ],
      },
      {
        name: 'Boutique Shop',
        tag: 'MOST POPULAR',
        priceMonthly: '₹3,499 / mo',
        priceYearly: '₹34,990 / yr',
        description:
          'Complete shop book for busy boutiques with master cutters, helpers, and multiple karigars.',
        isPopular: true,
        features: [
          'Up to 5 Connected Shop Computers',
          'Unlimited Orders, Customers & Measurements',
          'Assign Work & Track Karigar Payouts',
          'Cloth Roll & Material Stock Book',
          'Save Fitting Photos & Posture Notes',
          'Automatic Safety Backups & Sharing',
          'Personal Setup Help on Call & WhatsApp',
        ],
      },
      {
        name: 'Multi-Branch House',
        tag: 'MULTIPLE SHOPS',
        priceMonthly: '₹8,999 / mo',
        priceYearly: '₹89,990 / yr',
        description:
          'Ideal for large tailoring brands, bridal showrooms, and multi-city shops with big teams.',
        isPopular: false,
        features: [
          'Unlimited Shop Computers & Branches',
          'View All Branches From One Place',
          'Complete GST & Family Khata Reports',
          'Custom Slips & Measurement Cards',
          'Personal Setup Help by Phone & Visit',
          'Priority Phone & WhatsApp Support',
        ],
      },
    ],
  },
  contact: {
    badge: 'FREE DEMO & HELP',
    title: 'See Darzi Live With Your Own Orders',
    subtitle:
      'No sales pressure, no confusing tech talk. Call or message us for a friendly 15-minute live demo using your own garment styles and shop slip printer.',
    email: 'concierge@darzi-os.in',
    phone: '+91 98765 43210',
    address: '402 Heritage Sartorial Arcade, Connaught Place, New Delhi 110001, India',
    hours: 'Monday – Saturday: 9:30 AM – 7:30 PM IST',
    whatsapp: '+919876543210',
    faqs: [
      {
        question: 'Does Darzi really work without internet?',
        answer:
          'Yes! Everything is saved right on your shop computer. Even if your Wi-Fi or mobile signal goes out for days, you can still add customers, check measurements, assign karigar work, print slips, and make bills.',
        category: 'Everyday Use',
      },
      {
        question: 'Will it work with the printer I already have?',
        answer:
          'Yes. Darzi works with almost all common small bill/slip printers (Epson, TVS, Star, and standard shop printers) connected by wire or Bluetooth, plus any regular A4 printer for customer bills.',
        category: 'Printers',
      },
      {
        question: 'Can you help move my old paper diaries into Darzi?',
        answer:
          'Of course! Our support team helps set up your garment measurement cards and bring your existing customer list or Excel sheet into Darzi step by step, without disturbing your daily work.',
        category: 'Getting Started',
      },
      {
        question: 'How do my front desk and cutting room see the same orders?',
        answer:
          'If you have more than one computer in your shop, Darzi connects them so whenever an order is entered at the counter or marked ready at the cutting table, everyone sees the update automatically.',
        category: 'Multiple Counters',
      },
      {
        question: 'Do I need to be good with computers to use Darzi?',
        answer:
          'Not at all. If you can use WhatsApp on your phone, you can use Darzi easily. Every button is written in simple words, and we guide you and your staff personally over phone or WhatsApp.',
        category: 'Ease of Use',
      },
      {
        question: 'Who owns my customer records and measurements?',
        answer:
          'You do — 100%. Every measurement, photo, and bill stays safely on your own computer. You can save a backup copy to your pen drive or Excel anytime with zero extra charges.',
        category: 'Safety & Privacy',
      },
    ],
  },
  legal: {
    terms: {
      title: 'Shop Promise & Fair Terms',
      lastUpdated: 'November 2026',
      summary:
        'Simple, honest promises about how Darzi works in your shop, how your records stay yours, and how we support your business.',
      sections: [
        {
          sectionNumber: 'I',
          heading: 'Your Customer Book Always Belongs to You',
          content:
            'Every customer name, phone number, measurement, cloth note, and khata balance belongs strictly to your shop. Darzi never claims ownership or uses your customer list for anything else.',
        },
        {
          sectionNumber: 'II',
          heading: 'Works Smoothly Without Interruptions',
          content:
            'Your shop can keep running Darzi freely inside your workshop without needing internet permission or online check-ins while customers are waiting for a fitting.',
        },
        {
          sectionNumber: 'III',
          heading: 'Private Billing & Khata Freedom',
          content:
            'Special family discounts, courtesy alterations, and khata settlements stay strictly between you and your customer inside your private shop book.',
        },
        {
          sectionNumber: 'IV',
          heading: 'Use Any Printer & Any Measuring Unit',
          content:
            'Darzi supports standard small roll printers, A4 printers, and inches, centimetres, or girah — with zero forced paper rolls or special hardware.',
        },
        {
          sectionNumber: 'V',
          heading: 'Built to Respect Your Craft',
          content:
            'Every future update preserves your fitting details — shoulder slope, posture notes, alteration history, and customer preferences — exactly how your shop wrote them.',
        },
        {
          sectionNumber: 'VI',
          heading: 'Legal Business Entity & Agreement Scope',
          content:
            'These Terms & Conditions govern your access to and use of Darzi software plans, onboarding, and support services operated by Darzi Software Solutions (registered business details listed below). Darzi is an installable application offered on a try-first, then-pay model with no physical goods or courier shipping. This website provides product information, pricing details, and demo booking only — subscriptions are purchased and managed exclusively inside the Darzi app. By browsing our website, installing and trialing the app, or subscribing inside the app, you agree to these terms and our linked Privacy and Refund & Cancellation policies.',
        },
        {
          sectionNumber: 'VII',
          heading: 'Free Trial, Subscription, Payment & Taxes',
          content:
            'Darzi follows a trial-first, then-pay model so shops can install and try the application before paying. Reference plan prices are displayed transparently on our website in INR (with optional USD display reference). Paid subscriptions can only be purchased from within the Darzi app — not from this website. Authorised online payments are collected securely through Razorpay using UPI, Cards, Net Banking, and Digital Wallets. Applicable taxes (including GST where invoiced) are communicated clearly before checkout inside the app. Subscriptions run for the chosen monthly or annual billing cycle, can be cancelled directly from the app at any time, and are not renewed without your authorisation or mandate consent.',
        },
        {
          sectionNumber: 'VIII',
          heading: 'Governing Law, Disputes & Jurisdiction',
          content:
            'These terms and all transactions conducted through this website shall be governed by and construed in accordance with the laws of India. Any dispute, claim, or controversy that cannot be resolved amicably through customer support shall be subject to the exclusive jurisdiction of the competent courts in New Delhi, India.',
        },
        {
          sectionNumber: 'IX',
          heading: 'Grievance Redressal & Customer Support',
          content:
            'For billing questions, technical issues, or formal complaints regarding services or payments, please contact our designated Grievance Officer using the contact details listed in the Business & Grievance section below. Complaints are acknowledged within 24–48 business hours and resolved within 7 business days in line with applicable Indian consumer protection and IT rules.',
        },
      ],
    },
    privacy: {
      title: 'Simple Privacy Promise',
      lastUpdated: 'November 2026',
      summary:
        'Tailoring is built on trust. Your customer measurements, photos, and shop accounts stay private on your own computer — never shared or sold.',
      sections: [
        {
          sectionNumber: '1',
          heading: 'Saved Safely on Your Shop Computer',
          content:
            'All customer records, body measurements, fitting photos, and bills are kept right on your own computer. Nobody at Darzi or anywhere else can open or sell your list.',
        },
        {
          sectionNumber: '2',
          heading: 'Fitting Photos Stay Private',
          content:
            'If you take fitting photos using a webcam, they stay locked inside your own shop computer and are never automatically posted or uploaded anywhere online.',
        },
        {
          sectionNumber: '3',
          heading: 'Safe Sharing Only If You Turn It On',
          content:
            'If you choose to connect multiple computers in your shop or branches, updates travel safely so no other shop can ever read your records.',
        },
        {
          sectionNumber: '4',
          heading: 'No Ads, No Tracking',
          content:
            'Darzi never shows outside ads or secretly watches how your shop works or what prices you charge your customers.',
        },
        {
          sectionNumber: '5',
          heading: 'Take Your Records Anytime',
          content:
            'Save a full copy of your shop book or export your customer list anytime with zero hidden fees and no lock-in.',
        },
      ],
    },
    refundPolicy: {
      title: 'Cancellation & Refund Policy',
      lastUpdated: 'December 2026',
      summary:
        'Darzi is an installable app with a trial-first, then-pay model. These clear terms apply once you choose to subscribe inside the Darzi app.',
      sections: [
        {
          sectionNumber: 'I',
          heading: 'Cancel Directly Inside the Darzi App Anytime',
          content:
            'Subscriptions are purchased only inside the Darzi app after your trial (not from this website), and you can cancel your monthly or annual plan directly from your subscription settings inside the app at any time before your next billing date. Cancellation stops all future renewals immediately, and your shop keeps access through the end of the already-paid period.',
        },
        {
          sectionNumber: 'II',
          heading: '7-Day Full Refund Window for First-Time Paid Plans',
          content:
            'Even after your trial, if you subscribe to a paid Darzi plan for the first time inside the app and decide it is not the right fit for your shop, you may request a full refund within 7 calendar days of your initial payment. Our team verifies your request and deactivates the paid subscription before initiating the refund.',
        },
        {
          sectionNumber: 'III',
          heading: 'Failed, Duplicate, or Erroneous Payments',
          content:
            'If an amount is debited from your UPI app, card, bank account, or digital wallet due to a network timeout or duplicate charge and your subscription is not activated inside the app, the payment gateway automatically reconciles it. If it does not reverse within 3 business days, share the transaction reference with our support team for priority resolution.',
        },
        {
          sectionNumber: 'IV',
          heading: 'Refund Processing Timeline & Method',
          content:
            'Once a refund is approved, it is initiated immediately through our authorised payment gateway (Razorpay) back to the original payment method only (UPI, Cards, Net Banking, or Digital Wallets). Depending on your bank, card issuer, or wallet provider, funds typically reflect within 5 to 7 business days. Cash refunds or transfers to unrelated accounts are not permitted.',
        },
        {
          sectionNumber: 'V',
          heading: 'Non-Refundable Items & Partial Periods',
          content:
            'Completed on-site shop visits, custom data migration work from paper diaries already delivered, and partial unused months after the 7-day initial window are non-refundable. Any approved exception due to a verified service outage will be communicated in writing.',
        },
        {
          sectionNumber: 'VI',
          heading: 'How to Request a Refund or Cancellation Help',
          content:
            'You can cancel directly from the Darzi app in a few taps. If you need assistance or want to submit a refund request, write to our support email with your registered shop name, phone number, invoice or payment ID, and the reason for your request. We acknowledge every refund request within 24–48 business hours and share status updates until the amount settles in your account.',
        },
      ],
    },
    compliance: {
      legalBusinessName: 'Darzi Software Solutions',
      entityType: 'Proprietorship / Software Services',
      gstin: '',
      registeredAddress: '402 Heritage Sartorial Arcade, Connaught Place, New Delhi 110001, India',
      supportEmail: 'concierge@darzi-os.in',
      supportPhone: '+91 98765 43210',
      grievanceOfficer: 'Grievance & Support Desk',
      grievanceEmail: 'concierge@darzi-os.in',
      grievancePhone: '+91 98765 43210',
      grievanceResponseTime: 'Acknowledge in 24–48 hrs · Resolve within 7 business days',
      governingLaw: 'Laws of India',
      jurisdictionCity: 'New Delhi, India',
      currency: 'INR (₹)',
      paymentGatewayNote: 'Authorised online payments via Razorpay (UPI, Cards, Net Banking, and Digital Wallets) — In-App Only',
      refundWindow: '7 calendar days on first-time in-app purchases',
      refundTimeline: '5–7 business days to original payment method',
    },
  },
  settings: {
    siteName: 'Darzi',
    tagLine: 'Har Tailor ka Munshi',
    copyrightNotice: '© 2026 Darzi. Har Tailor ka Munshi.',
    twitterUrl: 'https://twitter.com/darziapp',
    githubUrl: 'https://github.com/akshay1515/Darzi',
    linkedinUrl: 'https://linkedin.com/company/darzi-craft',
    youtubeUrl: 'https://youtube.com',
    version: 'Version 4.2 · Works Offline',
  },
  navigation: {
    logoUrl: '/assets/aistudio/image_52e94ffa.png',
    logoAlt: 'Darzi — Har Tailor ka Munshi',
    headerLinks: [
      { label: 'Product', path: '/product' },
      { label: 'About', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
    mobileExtraLinks: [
      { label: 'Privacy Promise', path: '/privacy' },
      { label: 'Terms & Fair Promises', path: '/terms' },
      { label: 'Refund & Cancellation', path: '/refund-policy' },
    ],
    adminLinkLabel: 'Admin Portal',
    bookDemoCta: 'Book Demo',
    mobileBookDemoCta: 'Book a Free Demo',
    footerLinks: [
      { label: 'Home', path: '/' },
      { label: 'Product', path: '/product' },
      { label: 'About', path: '/about' },
      { label: 'Contact', path: '/contact' },
      { label: 'Privacy', path: '/privacy' },
      { label: 'Terms', path: '/terms' },
      { label: 'Refund Policy', path: '/refund-policy' },
      { label: 'Admin', path: '/admin/login' },
    ],
  },
  homeExtras: {
    offlineStatusLabel: 'Works Offline',
    latestEditionLabel: 'Latest Edition',
    latestEditionNote:
      'Made for everyday tailoring shops, bridal boutiques, and basement fitting rooms.',
    mosaic: {
      leftImage: '/assets/images/editorial/atelier_os_1.jpg',
      leftImageAlt: 'Master tailor marking navy wool fabric with chalk at the workbench',
      leftCaption: '01 · Cutting Table',
      queueEyebrow: 'Live Bench Queue',
      queueValue: '18',
      queueLabel: 'Active Karigars',
      queueRows: [
        { code: '#DZ-2408', stage: 'Cutting', tone: 'brass' },
        { code: '#DZ-2404', stage: 'Trial', tone: 'emerald' },
        { code: '#DZ-2399', stage: 'Pressing', tone: 'ivory' },
      ],
      middleImage: '/assets/images/editorial/atelier_os_2.jpg',
      middleImageAlt: 'Brass tailoring shears, buttons, measuring tape, and client ledger on navy wool',
      middleCaption: '02 · Client Ledger',
      billEyebrow: 'Billing & Khata',
      billBadge: 'Small Slip',
      billLines: [
        { label: 'Bandhgala Suit · 3.2m', amount: '₹42,000', tone: 'default' },
        { label: 'Advance Received', amount: '− ₹20,000', tone: 'positive' },
        { label: 'Balance at Trial', amount: '₹22,000', tone: 'total' },
      ],
      billFooterLeft: 'GST Ready',
      billFooterRight: 'Saved Offline',
    },
    mobileCarouselTitle: 'Shop Operations',
    mobileCarouselHint: 'Swipe →',
    mobileCards: [
      {
        eyebrow: '01 · Measurements',
        tag: 'IN / CM',
        title: 'Vikramaditya R. · #DZ-2408',
        subtitle: 'Chest 40.5" · Waist 34.0"',
        footer: 'Drop Right Shoulder · Erect Posture',
        theme: 'paper',
      },
      {
        eyebrow: '02 · Order Bench',
        tag: 'Cutting',
        title: 'Bandhgala · 3.2m Wool',
        subtitle: 'Karigar: Master Cutter Rashid',
        footer: 'Cutting Slip Printed',
        theme: 'dark',
      },
      {
        eyebrow: '03 · Khata Ledger',
        tag: 'Offline',
        title: 'Balance ₹22,000',
        subtitle: 'Advance ₹20,000 · UPI Settled',
        footer: 'Saved Safely on Computer',
        theme: 'ivory',
      },
    ],
    pillarsEyebrow: 'Inside Darzi',
    pillarsTitlePrefix: 'Three Simple',
    pillarsTitleHighlight: 'Helpers',
    prevSheetLabel: 'Previous Sheet',
    nextSheetLabel: 'Next Sheet',
    fullSpecsLabel: 'See All Features',
    binderPages: [
      {
        index: '01',
        chapter: 'Part I · Measurements',
        tabLabel: 'Measurements',
        title: 'Easy Customer',
        italicAccent: 'Measurement Book',
        summary:
          'Save measurements in inches, centimetres, or girah — even with no internet in your fitting room. Every shoulder and posture note stays attached to the customer card forever.',
        metrics: [
          { label: 'Units', value: 'IN / CM / Girah' },
          { label: 'Speed', value: 'Opens Instantly' },
          { label: 'Saved On', value: 'Your Computer' },
        ],
        image: '/assets/images/editorial/atelier_os_3.jpg',
        imageAlt: 'Tailor wooden yardstick, brass shears, and chalk under warm lamp',
        caption: 'Fig. 01 · Neat measurement book with posture notes',
        bullets: [
          'Tick-boxes for low shoulder, loose fit, or straight posture',
          'See past wedding & seasonal measurements anytime',
          'No loading circles while the customer is standing',
        ],
      },
      {
        index: '02',
        chapter: 'Part II · Karigar Work',
        tabLabel: 'Assign Work',
        title: 'Clear Karigar',
        italicAccent: 'Work Slips',
        summary:
          'Give each jacket, waistcoat, or bridal blouse to the right cutter or karigar with a neat printed slip pinned straight to the cloth.',
        metrics: [
          { label: 'Printed Slip', value: 'Small Roll' },
          { label: 'Active Floor', value: '18 Karigars' },
          { label: 'Works Offline', value: 'USB & BT' },
        ],
        image: '/assets/images/editorial/atelier_os_1.jpg',
        imageAlt: 'Master tailor chalking navy wool cloth at wooden workbench',
        caption: 'Fig. 02 · Clear cutting slip pinned to cloth #DZ-2408',
        bullets: [
          'Assign work from cutting table to stitching desk in one click',
          'Track each karigar’s stitching pay automatically',
          'Spot busy or delayed orders before wedding rush',
        ],
      },
      {
        index: '03',
        chapter: 'Part III · Bills & Khata',
        tabLabel: 'Bills & Khata',
        title: 'Simple Billing',
        italicAccent: '& Khata Book',
        summary:
          'Track advance payments, balance due at trial, Cash/UPI/Card entries, GST bills, and regular family accounts — without calculator mistakes.',
        metrics: [
          { label: 'Billing', value: 'GST / Plain' },
          { label: 'Receipts', value: 'Slip + A4' },
          { label: 'Privacy', value: 'Password Lock' },
        ],
        image: '/assets/images/editorial/atelier_os_2.jpg',
        imageAlt: 'Brass tailoring shears, buttons, measuring tape, and client ledger on navy wool',
        caption: 'Fig. 03 · Private customer bills & advance record',
        bullets: [
          'Clear advance paid & balance left at trial date',
          'Supports Cash, UPI, Card, Bank Transfer & Cheque',
          'Easy one-click backup to your computer or pen drive',
        ],
      },
    ],
    workflowTitlePrefix: 'Daily Shop',
    workflowTitleHighlight: 'Flow',
    workflowNumber: '/ 01',
    sampleCard: {
      eyebrow: 'Customer Card · #DZ-2408',
      unitsLabel: 'Inches / CM / Girah',
      customerTitle: 'Vikramaditya Rathore —',
      customerHighlight: 'Bandhgala',
      measurements: [
        { label: 'Neck', value: '15.75"' },
        { label: 'Chest', value: '40.50"' },
        { label: 'Waist', value: '34.00"' },
        { label: 'Seat / Hip', value: '41.25"' },
        { label: 'Cross Back', value: '18.25"' },
        { label: 'Sleeve', value: '25.00"' },
      ],
      note: 'Note: Drop right shoulder (−0.5"). Erect posture; keep front armhole clean.',
    },
    workflowStages: [
      {
        index: '01',
        title: 'Take Measurements',
        detail:
          'Save customer name, phone number, measurements, posture notes, and cloth chosen in under a minute.',
      },
      {
        index: '02',
        title: 'Cutting Table',
        detail: 'Print a neat small cutting slip to pin straight onto the cloth bundle.',
      },
      {
        index: '03',
        title: 'Give to Karigar',
        detail:
          'Assign each piece to your coat maker or embroidery karigar with clear delivery date and rate.',
      },
      {
        index: '04',
        title: 'Ready for Trial',
        detail:
          'Send a quick WhatsApp message and note any fitting changes right on the customer’s card.',
      },
      {
        index: '05',
        title: 'Delivered & Paid',
        detail: 'Collect the remaining balance and hand over a clean printed bill receipt.',
      },
    ],
    whyEyebrow: 'Why Tailors Trust Darzi',
    whyTitlePrefix: 'Your Shop —',
    whyTitleHighlight: 'Made Simple',
    whyCards: [
      {
        num: '/ 02',
        icon: 'wifi_off',
        title: 'Works Without Internet',
        body: 'Add orders, find old measurements, and make bills even with no Wi-Fi or mobile signal in your shop.',
      },
      {
        num: '/ 03',
        icon: 'print',
        title: 'Easy Slip & Bill Printing',
        body: 'Print clear cutting slips, karigar tokens, and GST customer bills on your regular small roll or A4 printer.',
      },
      {
        num: '/ 04',
        icon: 'straighten',
        title: 'Every Measurement Safe',
        body: 'Record inches, centimetres, or girah with shoulder and fitting notes — never lose a customer card again.',
      },
      {
        num: '/ 05',
        icon: 'shield',
        title: 'Your Records Stay Yours',
        body: 'Password-locked on your own shop computer. Save a simple backup copy anytime — zero hidden fees.',
      },
    ],
    pricingEyebrow: 'Simple Pricing',
    pricingTitlePrefix: 'Honest Plans for',
    pricingTitleHighlight: 'Every Shop',
    monthlyLabel: 'Monthly',
    yearlyLabel: 'Yearly · Save 16%',
    popularBadge: 'Recommended',
    ctaPrefix: 'Start',
    testimonialsEyebrow: 'Trusted by Tailors',
    testimonialsTitlePrefix: 'Words from Real',
    testimonialsTitleHighlight: 'Shop Owners',
    testimonials: [
      {
        quote:
          'In our basement fitting room in Connaught Place, mobile apps kept getting stuck loading. Darzi saves measurements and prints the cutting slip right away.',
        author: 'Masterji Harish Malhotra',
        house: 'Malhotra & Sons Bespoke · New Delhi',
      },
      {
        quote:
          'Handing 40 bridal blouses to different embroidery and finishing karigars used to mean loose paper chits everywhere. Now every cloth bundle has a clean printed slip.',
        author: 'Ananya Mehra',
        house: 'Maison Mehra Couture · Mumbai',
      },
      {
        quote:
          'All our old family customer measurements stay right on our own shop computer. Nobody else sees them, and nothing stops working during wedding season.',
        author: 'Edward Finch',
        house: 'Savile Partner House · London',
      },
    ],
  },
  pageLabels: {
    product: {
      sideNote:
        'Simple to learn, works without internet, and prints neat cutting slips and bills on your regular shop printer.',
      highlightsEyebrow: 'Built for Everyday Work',
      highlightsTitlePrefix: 'How Darzi',
      highlightsTitleHighlight: 'Helps Your Shop',
      highlightsNumber: '/ 01',
      modulesEyebrow: 'Tap Any Feature Below',
      modulesTitlePrefix: 'Six Simple Tools',
      modulesTitleHighlight: 'for Your Shop',
      moduleBadge: 'Everyday Feature',
      offlineFootNote: '100% available offline without internet access',
      moduleCtaLabel: 'See This Live',
      specsEyebrow: 'Quick Summary',
      specsTitlePrefix: 'What Works With',
      specsTitleHighlight: 'Your Shop',
      specsNumber: '/ 02',
      specsCol1: 'Topic',
      specsCol2: 'What You Get',
      specsCol3: 'Simple Details',
      pricingEyebrow: 'Simple Pricing',
      pricingTitlePrefix: 'Honest Plans for',
      pricingTitleHighlight: 'Every Shop',
      monthlyLabel: 'Monthly',
      yearlyLabel: 'Yearly',
      ctaPrefix: 'Request',
    },
    about: {
      titlePrefix: 'Built for Real Tailor Shops,',
      titleHighlight: 'Not Tech Experts',
      metaRows: [
        { label: 'Lineage', value: 'New Delhi · London' },
        { label: 'Founded', value: '2024' },
        { label: 'Field Hours', value: '200+ hrs' },
      ],
      storyCardEyebrow: 'Why We Built Darzi',
      promiseEyebrow: 'Promise · 01',
      goalEyebrow: 'Goal · 02',
      valuesEyebrow: 'What We Stand For',
      valuesTitlePrefix: 'Four Simple',
      valuesTitleHighlight: 'Promises',
      valuesNumber: '/ 01',
      journeyEyebrow: 'Year by Year',
      journeyTitlePrefix: 'Our',
      journeyTitleHighlight: 'Journey',
      journeyNumber: '/ 02',
      chapterPrefix: 'Chapter',
      teamEyebrow: 'Here to Help You',
      teamTitlePrefix: 'People Behind',
      teamTitleHighlight: 'Darzi',
      advisorFallbackLabel: 'Darzi Advisor',
    },
    contact: {
      responseNote: 'Quick reply during shop hours',
      titlePrefix: 'Book a Free',
      titleHighlight: 'Live Demo',
      titleSuffix: 'for Your Shop',
      directEyebrow: 'Call or Message Us',
      directTitle: 'Talk to a Real Person',
      emailLabel: 'Email Us',
      phoneLabel: 'Call Us',
      whatsappLabel: 'WhatsApp Us',
      officeEyebrow: 'Our Office',
      officeTitle: 'Connaught Place, New Delhi',
      helpOnLabel: 'Help On',
      helpOnValue: 'Phone & WhatsApp',
      hoursLabel: 'Shop Hours',
      formEyebrow: 'Free 15-Minute Demo',
      formTitlePrefix: 'Book Your',
      formTitleHighlight: 'Free Demo',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Vikramaditya Rathore',
      shopLabel: 'Shop / Boutique Name *',
      shopPlaceholder: 'Sharma Tailors & Boutique',
      emailLabelInput: 'Email Address *',
      emailPlaceholder: 'owner@yourshop.in',
      phoneLabelInput: 'Phone / WhatsApp *',
      phonePlaceholder: '+91 98765 43210',
      sizeLabel: 'Shop Size',
      sizeOptions: [
        '1–4 Tailors / Karigars',
        '5–10 Tailors / Karigars',
        '11–25 Karigars',
        '25+ Multi-Branch House',
      ],
      garmentsLabel: 'Clothes You Stitch',
      garmentsPlaceholder: 'Suits, Kurtas, Blouses, Sherwanis',
      messageLabel: 'Anything You Want to Ask?',
      messagePlaceholder:
        'Tell us how many tailors work in your shop, or if you have a bill printer...',
      helperNote: 'We will call or WhatsApp you shortly.',
      submitLabel: 'Book Free Demo',
      faqEyebrow: 'Common Questions',
      faqTitlePrefix: 'Frequently Asked',
      faqTitleHighlight: 'Questions',
      faqNumber: '/ 01',
      successEyebrowPrefix: 'Request Received ·',
      successTitlePrefix: 'Thank You,',
      successBodyPrefix: 'Your demo request for',
      successBodySuffix: 'is saved — our team will reach out shortly.',
      successButtonLabel: 'Done',
    },
    privacy: {
      eyebrow: 'Your Data Stays Yours',
      storageBoxLabel: 'Where Records Live',
      storageBoxValue: 'On Your Shop Computer',
      updatedPrefix: 'Updated ·',
      titlePrefix: 'Our',
      titleHighlight: 'Privacy',
      titleSuffix: 'Promise',
      goldenImage: '/assets/images/editorial/atelier_os_2.jpg',
      goldenImageAlt:
        'Tailor brass shears, measuring tape, and private client ledger on navy wool cloth',
      goldenEyebrow: '/ 01 · Golden Rule of the Fitting Room',
      goldenTitlePrefix: 'What Happens in Your Shop',
      goldenTitleHighlight: 'Stays in Your Shop',
      goldenBody:
        'A master tailor keeps customer measurements, family notes, and payment records in strict confidence. Darzi treats your shop records with the exact same trust as the handwritten naap register you keep locked in your drawer.',
      quoteLabel: 'Our Simple Promise',
      quoteText:
        '“We never read, copy, sell, or share a single customer name, phone number, or measurement from your shop.”',
      pillarsTitlePrefix: 'Four Simple',
      pillarsTitleHighlight: 'Safety Promises',
      pillarsNumber: '/ 02',
      pillars: [
        {
          num: '01',
          icon: 'storage',
          title: 'Saved on Your Computer',
          body: 'Every customer measurement, cloth roll, and payment record stays right on your own shop computer — not on some stranger’s server.',
        },
        {
          num: '02',
          icon: 'lock',
          title: 'Locked Behind a Password',
          body: 'Customer phone numbers, fitting photos, and khata books stay locked safely so only you and the staff you trust can open them.',
        },
        {
          num: '03',
          icon: 'wifi_off',
          title: 'No Ads, No Spying',
          body: 'We never track what you do inside Darzi, never show advertisements, and never sell your customer list to anyone.',
        },
        {
          num: '04',
          icon: 'shield',
          title: 'Take Your Book Anytime',
          body: 'Your records belong to you. Download a simple Excel-ready copy of all your customers and bills whenever you want, completely free.',
        },
      ],
      tableTitlePrefix: 'Where Your',
      tableTitleHighlight: 'Records Are Kept',
      tableNumber: '/ 03',
      tableCol1: 'Type of Record',
      tableCol2: 'Where It Is Saved',
      tableCol3: 'How It Is Protected',
      tableCol4: 'Shared Outside?',
      specimenRows: [
        {
          field: 'Customer Name & Phone',
          storage: 'Your Shop Computer',
          protection: 'Password Locked',
          shared: 'Never Shared',
        },
        {
          field: 'Body Measurements',
          storage: 'Your Shop Computer',
          protection: 'Password Locked',
          shared: 'Only You See It',
        },
        {
          field: 'Trial & Design Photos',
          storage: 'Your Shop Computer',
          protection: 'Password Locked',
          shared: 'Never Shared',
        },
        {
          field: 'Bills & Khata Ledger',
          storage: 'Your Shop Computer',
          protection: 'Auto Backup',
          shared: 'Never Shared',
        },
      ],
      sectionPrefix: 'Promise',
    },
    terms: {
      eyebrow: 'Fair & Simple Terms',
      metaRows: [
        { label: 'Owner', value: 'Your Shop' },
        { label: 'City', value: 'New Delhi' },
        { label: 'Promise', value: 'No Lock-In' },
      ],
      titlePrefix: 'Terms &',
      titleHighlight: 'Fair',
      titleSuffix: 'Promises',
      indexTitle: 'Quick Index',
      articleLabels: [
        'You Own Your Records',
        'Works Without Internet',
        'Private Khata & Pricing',
        'Printers & Tape Units',
        'Built for Masterji',
        'Legal Business Entity',
        'Payments & Billing',
        'Governing Law',
        'Grievance & Support',
      ],
      pointLabels: [
        'Point One',
        'Point Two',
        'Point Three',
        'Point Four',
        'Point Five',
        'Point Six',
        'Point Seven',
        'Point Eight',
        'Point Nine',
      ],
      autonomousCards: [
        {
          icon: 'wifi_off',
          title: 'Works Offline',
          body: 'Use Darzi all day with no Wi-Fi or mobile hotspot required.',
        },
        {
          icon: 'infinity',
          title: 'Always Yours',
          body: 'Your past customer measurements stay saved safely year after year.',
        },
        {
          icon: 'shield',
          title: 'No Sudden Stops',
          body: 'No surprise lockouts during Diwali, Eid, or peak bridal rush.',
        },
      ],
      insertImage: '/assets/images/editorial/atelier_os_3.jpg',
      insertImageAlt: 'Bespoke cutter drafting table with brass tailoring shears and wool cloth',
      insertEyebrow: 'How We Think',
      insertTitle: 'Made to Last Like a Well-Stitched Coat',
      insertBody:
        'A shop tool should be simple, steady, and dependable every morning when you lift the shutter. Just as a good pair of brass shears lasts for decades, your shop book should never let you down.',
      khataTitle: 'Sample Khata Entry',
      khataBadge: 'Only Seen By You',
      khataRows: [
        { label: 'Wedding Bandhgala Suit · Order #9021', amount: '₹14,000', tone: 'default' },
        { label: 'Regular Customer Discount', amount: '− ₹1,000', tone: 'discount' },
        { label: 'Final Settled Balance', amount: '₹13,000 · Paid in Full', tone: 'total' },
      ],
      hardwareCards: [
        {
          icon: 'print',
          title: 'Clear Cutting Slips & Bills',
          body: 'Print customer name, due date, and full naap neatly on standard small receipt rolls or A4 paper.',
        },
        {
          icon: 'ruler',
          title: 'Inches, cm & Girah',
          body: 'Measure the way Masterji prefers — switch anytime between inches, centimetres, and traditional girah.',
        },
      ],
      pledgeLabel: 'Our Promise to Tailors',
      pledgeText:
        '“You focus on the cloth, the cut, and the customer — let Darzi handle the book.”',
      signoffEyebrow: 'Signed With Respect',
      signoffTitle: 'Simple, Honest, and Built for Your Shop',
      signoffSubtitle:
        'Our clear promise from the Darzi team to every tailor and boutique owner.',
      badgeTop: 'Har Tailor ka Munshi',
      badgeBottom: '100% YOUR RECORDS',
      leftLabel: 'From the Makers Of',
      leftTitle: 'Darzi',
      leftSubLeft: 'Har Tailor ka Munshi',
      leftSubRight: 'New Delhi, India',
      rightLabel: 'Made For',
      rightTitle: 'Masterji & Team',
      rightSubLeft: 'Every Tailor & Boutique',
      rightSubRight: 'Zero Tech Needed',
    },
    demoModal: {
      eyebrow: 'Free 15-Minute Demo',
      titlePrefix: 'Book a',
      titleHighlight: 'Free Demo',
      subtitle:
        'See how Darzi works without internet for your customer measurements, karigar work slips, and printed bills.',
      nameLabel: 'Full Name *',
      namePlaceholder: 'Masterji R. Sharma',
      shopLabel: 'Shop / Boutique Name *',
      shopPlaceholder: 'Sharma Tailors & Boutique',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'owner@yourshop.in',
      phoneLabel: 'Phone / WhatsApp *',
      phonePlaceholder: '+91 98765 43210',
      sizeLabel: 'Shop Size',
      garmentsLabel: 'Clothes You Stitch',
      garmentsPlaceholder: 'Suits, Bridal, Bandhgala',
      notesLabel: 'Notes (Optional)',
      notesPlaceholder: 'Preferred time to call, or any question about your shop...',
      cancelLabel: 'Cancel',
      submitLabel: 'Book Free Demo',
      successEyebrowPrefix: 'Request Recorded ·',
      successTitleHighlight: 'Demo',
      successTitleSuffix: 'Scheduled',
      successButtonLabel: 'Back to Darzi',
    },
  },
};


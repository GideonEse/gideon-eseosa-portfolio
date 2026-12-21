export type WebsitePackage = {
  category: string;
  startingPrice: string;
  scope: string;
  outOfScope: string;
};

export type AddonCard = {
  title: string;
  price?: string;
  detail: string;
};

export type ManagementPlan = {
  tier: string;
  price: string;
  summary: string;
  features: string[];
};

export type InfrastructureCost = {
  service: string;
  estimate: string;
  notes: string;
};

export const websitePackages: WebsitePackage[] = [
  {
    category: "Landing Page",
    startingPrice: "₦100,000",
    scope: "1 responsive page, contact/WhatsApp form, basic SEO, deploy",
    outOfScope: "Multi-variant A/B sections, custom motion",
  },
  {
    category: "Personal Portfolio",
    startingPrice: "₦120,000",
    scope: "Bio, project showcase, contact form, mobile polish",
    outOfScope: "Custom CMS, multi-language copy",
  },
  {
    category: "Small Business Site",
    startingPrice: "₦200,000",
    scope: "Up to 5 pages, maps/contact, basic SEO",
    outOfScope: "Blog/CMS, booking flow, multi-branch",
  },
  {
    category: "NGO / Church / Blog / Restaurant",
    startingPrice: "₦250,000",
    scope: "Core pages, events/menu/article CMS, gallery, inquiry/volunteer form",
    outOfScope: "Recurring donations, live ordering, editorial roles",
  },
  {
    category: "Corporate Website",
    startingPrice: "₦400,000",
    scope: "8–12 pages, leadership/careers, clean layout, SEO",
    outOfScope: "Custom CMS, document vault, multi-region routing",
  },
  {
    category: "School Website",
    startingPrice: "₦400,000",
    scope: "Admissions info, calendar, news, prospectus downloads",
    outOfScope: "Parent/student portals, results lookup, fee billing",
  },
  {
    category: "E-commerce Website",
    startingPrice: "₦500,000",
    scope: "Starter catalog, cart, order emails, basic admin",
    outOfScope: "Paystack/Flutterwave checkout, inventory sync, coupons",
  },
  {
    category: "Booking / Real Estate Website",
    startingPrice: "₦500,000",
    scope: "Property listings or service slots, filters, inquiry routing, basic admin",
    outOfScope: "Deposits/refunds, CRM leads, SMS/WhatsApp reminders",
  },
];

export const packageAddons: AddonCard[] = [
  {
    title: "Payment Gateway Integration",
    price: "₦75,000",
    detail: "Paystack / Flutterwave checkout & webhook verification.",
  },
  {
    title: "Payment Milestones",
    detail: "50% Kickoff · 30% Staging Demo · 20% Before DNS Cutover & Handover.",
  },
  {
    title: "Revisions Policy",
    detail: "2 rounds in design, 1 round of polish after staging.",
  },
];

export const managementPlans: ManagementPlan[] = [
  {
    tier: "Basic",
    price: "₦25,000 / month",
    summary: "A brochure site of 5 to 10 pages with light changes.",
    features: [
      "Software and plugin updates",
      "Weekly backups",
      "Security scan and uptime check",
      "1 to 2 hours of small fixes or edits",
    ],
  },
  {
    tier: "Standard",
    price: "₦45,000 / month",
    summary: "A service business, clinic, school or firm that updates its content regularly.",
    features: [
      "Everything in Basic",
      "Daily backups",
      "3 to 5 hours of content updates each month",
      "Form and page-speed checks",
      "Monthly report of visits, uptime and changes",
    ],
  },
  {
    tier: "Premium",
    price: "₦90,000 / month",
    summary: "Online shops, booking sites and custom web applications. Final scope confirmed after a review of the site.",
    features: [
      "Everything in Standard",
      "Priority response on issues",
      "Changes tested on a staging copy before going live",
      "Performance tuning",
      "8 or more hours of changes each month",
    ],
  },
];

export const managementExclusions: string[] = [
  "Hosting and domain renewals, billed at cost as they fall due.",
  "Paid third-party tools and subscriptions.",
  "Major redesigns and new features, quoted separately.",
  "Hours beyond the plan, billed at an hourly rate agreed in writing before the work starts.",
];

export const managementTerms: string[] = [
  "Fees are paid monthly in advance.",
  "Bugs that stop the site are answered within 48 hours.",
  "Either side can end the arrangement with 30 days' written notice.",
  "Every new site is reviewed before a plan is confirmed, so the price matches the work.",
];

export const infrastructureCosts: InfrastructureCost[] = [
  {
    service: "Domain Name (.com.ng / .ng / .com)",
    estimate: "₦15,000 / year",
    notes: "Paid directly to registrar (.com.ng is lower, .com is higher)",
  },
  {
    service: "Shared / Static Hosting (Cloudflare Pages / Vercel / Shared)",
    estimate: "₦45,000 / year",
    notes: "Free starter tiers available; paid commercial hosting sits around this rate",
  },
  {
    service: "VPS / Cloud Backend Hosting (Render / Railway / DigitalOcean)",
    estimate: "₦300,000 / year",
    notes: "For Node/Express APIs & always-on servers",
  },
  {
    service: "Managed Database (PostgreSQL / MongoDB)",
    estimate: "₦120,000 / year",
    notes: "Free starter tiers available; paid plans scale with storage and active users",
  },
  {
    service: "Cloud File Storage & CDN (Cloudinary / S3 / R2)",
    estimate: "₦30,000 / year",
    notes: "Usage-based; only needed for heavy user uploads/media",
  },
  {
    service: "Business Email (Zoho / Google Workspace)",
    estimate: "₦45,000 / user / year",
    notes: "Custom @yourdomain.com mailboxes",
  },
  {
    service: "Payment Processing (Paystack / Flutterwave)",
    estimate: "1.5% + ₦100 / transaction",
    notes: "Deducted directly by payment provider on local transactions",
  },
];

export const ownershipHandover: string[] = [
  "Client owns 100% of domain, repo, database, and cloud accounts upon final 20% payment.",
  "Developer provides initial setup, DNS configuration, SSL, and deployment documentation.",
];

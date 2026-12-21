export type Project = {
  slug: string;
  number: string;
  thumbnailIndex?: number;
  title: string;
  category: string;
  summary: string;
  role: string;
  context: string;
  built: string[];
  decisions: { title: string; text: string }[];
  learning?: string;
  stack: string[];
  images: { src: string; width: number; height: number; alt: string; caption: string }[];
  source?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "imase-agro",
    thumbnailIndex: 1,
    number: "01",
    title: "IMASE AGRO Global",
    category: "Full-stack agricultural marketplace",
    summary:
      "A customer storefront and administration tools for an agricultural marketplace, backed by a Node.js API and PostgreSQL.",
    role: "Full-stack developer",
    context:
      "This case study covers the ehijene-farm implementation. An earlier MongoDB marketplace explored the same product space and is not presented as a separate flagship project. Payments run in test mode with Paystack; no real transactions take place.",
    built: [
      "Customer signup and login, product browsing, cart, checkout, order success and order history flows.",
      "Administrative areas for products, orders, customers, reporting and store settings.",
      "Express API with dedicated routes, controllers, services and validators, plus OpenAPI documentation.",
    ],
    decisions: [
      {
        title: "Protect stock during checkout",
        text: "The order path uses a PostgreSQL transaction and SELECT ... FOR UPDATE before checking stock, creating an order and its items, and decrementing inventory. It commits on success and rolls back on failure.",
      },
      {
        title: "Keep the data model explicit",
        text: "Raw SQL defines users, products, orders, order items and store settings with foreign keys, constraints and indexes. Order items retain product snapshots.",
      },
    ],
    learning:
      "Authentication and deployment were unfamiliar at first. I worked through documentation and articles to understand the approach and complete the project.",
    stack: ["React", "Vite", "React Router", "Node.js", "Express", "PostgreSQL", "SQL", "OpenAPI"],
    images: [
      { src: "/projects/imase-storefront.png", width: 1440, height: 1848, alt: "IMASE AGRO storefront with navigation, categories and product cards", caption: "Customer storefront. Product content shown in this capture is presentation data." },
      { src: "/projects/imase-admin-products.png", width: 1440, height: 900, alt: "IMASE AGRO product management table", caption: "Admin product management view with demonstration products." },
      { src: "/projects/imase-admin-dashboard.png", width: 1440, height: 900, alt: "IMASE AGRO admin dashboard", caption: "Admin dashboard captured from the application." },
    ],

    live: "https://ehijene-farm-client.vercel.app",
  },
  {
    slug: "kynexa",
    number: "02",
    title: "Kynexa",
    category: "Event ticketing & management platform · Live beta",
    summary:
      "A full-stack event ticketing and management platform for attendees and planners, running as a live external beta with a working backend and test-mode payments.",
    role: "Full-stack developer — team contributor",
    context:
      "Kynexa is a live external beta for event ticketing and management with attendee and planner views, backed by a Fastify/TypeScript API, Prisma, Neon PostgreSQL, and Cloudflare Workers. Payments run in test mode with Paystack; no real transactions take place.",
    built: [
      "Full-stack ticketing platform (React/Vite, Fastify/TypeScript, Prisma) deployed across Cloudflare Workers and Neon PostgreSQL, with Paystack checkout in test mode.",
      "Initial application scaffold, landing page, AppShell, navigation, client-side routing, ticket checkout, role-specific registration and password recovery.",
      "Verified with 2,200+ automated tests across backend (1,845), frontend (360), Playwright Chromium E2E (25), HTTP regression and database concurrency suites.",
    ],
    decisions: [
      {
        title: "Keep roles visible in the interface",
        text: "The frontend separates attendee and planner journeys and includes role-specific account creation. Navigation uses custom pathname and popstate logic rather than React Router.",
      },
      {
        title: "Test checkout and concurrency end to end",
        text: "Backend, frontend, Playwright E2E, HTTP regression and database concurrency suites verify ticket checkout and booking integrity before beta releases.",
      },
    ],
    stack: ["React", "Vite", "TypeScript", "Fastify", "Prisma", "PostgreSQL", "Cloudflare Workers", "Paystack", "Figma"],
    images: [
      { src: "/projects/kynexa-event-creation.png", width: 1440, height: 900, alt: "Kynexa create-event form and navigation", caption: "Planner event-creation interface in Kynexa." },
      { src: "/projects/kynexa-planner-dashboard.png", width: 1440, height: 1033, alt: "Kynexa planner dashboard", caption: "Planner dashboard. All events and metrics in this capture are demo data." },
    ],
    live: "https://staging.kynexa.workers.dev",
  },
  {
    slug: "smart-attendance",
    number: "03",
    title: "Smart Attendance",
    category: "Academic attendance prototype",
    summary:
      "A Next.js attendance prototype with lecturer and student workflows and browser-based facial recognition experiments.",
    role: "Final-year project developer",
    context:
      "An academic prototype with browser/local persistence. The face-api.js code initialized and processed a test video feed; real-world identity matching was not runtime-proven in the audit.",
    built: [
      "Lecturer and student dashboards, subject management, attendance sessions and history.",
      "Face attendance interface with a QR fallback and report export paths.",
      "Browser-based prototype persistence rather than a production attendance service.",
    ],
    decisions: [
      {
        title: "Prototype the workflow in the browser",
        text: "Local/browser data structures support subject and session flows while face-api.js provides the recognition experiment. The screenshot data is demonstration content, not university production records.",
      },
    ],
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "face-api.js", "jsPDF", "xlsx"],
    images: [
      { src: "/projects/smart-lecturer-dashboard.png", width: 1280, height: 800, alt: "Smart Attendance lecturer dashboard", caption: "Lecturer dashboard with demonstration subjects and student counts." },
      { src: "/projects/smart-subject-management.png", width: 1280, height: 800, alt: "Smart Attendance subject page and live session controls", caption: "Subject and session management with demonstration data." },
      { src: "/projects/smart-face-attendance.png", width: 1280, height: 856, alt: "Smart Attendance face attendance test screen", caption: "Face-attendance test screen. The camera graphic is a test feed, not a verified person match." },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}




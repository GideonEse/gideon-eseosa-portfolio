# Portfolio redesign design specification

## Source and intent

This specification implements the user-approved continuation brief. The attached screenshot and two React examples are visual references only. Their invented projects, unsupported claims, and one-page navigation are not product requirements.

Build a recruiter's quick-scan portfolio for Gideon Ehijene Eseosa, a graduate software engineer and full-stack developer based in Lagos, Nigeria. The voice is factual, concise, and human. The interface should feel like an authored editorial publication, with real project work providing the visual weight.

## Information architecture

Use Next.js App Router, TypeScript, and Tailwind CSS. Provide real routes: `/`, `/projects`, `/projects/imase-agro`, `/projects/kynexa`, `/projects/smart-attendance`, `/about`, `/experience`, and `/contact`. Project content lives apart from presentation components. The home page introduces identity, selected work, current SAHCO experience, a short about preview, and a contact invitation. Dedicated pages provide detail.

The desktop header includes Home, Projects, About, Experience, Contact, a quiet theme control, and Download CV when a real CV asset is present. Mobile uses an accessible menu containing the same destinations and CV action. No broken download link may be shown.

## Content and evidence rules

Hero: `Gideon Ehijene Eseosa`, `Graduate Software Engineer & Full-Stack Developer`, and `Lagos, Nigeria`. Mention current software development and ICT support at SAHCO in supporting copy, without making NYSC the hero identity. The core stack is JavaScript, TypeScript, React, Next.js, Vite, Node.js, Express, REST APIs, SQL, PostgreSQL, and MongoDB. C#/ASP.NET is prior internship exposure only.

Feature exactly three projects, in order: IMASE AGRO Global (`ehijene-farm`), Kynexa, Smart Attendance. IMASE is a full-stack marketplace with React/Vite and Node/Express/PostgreSQL; source shows customer/admin flows and a transactional order path, but live backend operation is unverified. Kynexa is a collaborative React/Vite/CSS frontend prototype; clearly identify Gideon's contribution and do not imply sole design ownership or a production backend. Smart Attendance is a Next.js/TypeScript academic prototype using face-api.js with browser/local persistence; do not imply production biometric validation or a working AI assistant. SAHCO is experience only, never a featured project. Omit Kharmel, ReceiptVerse, and the second IMASE implementation from the flagship list.

Experience: SAHCO, Software Developer / ICT Support — NYSC, Apr 2026–Present; Libra Motors Ltd, Software Development Intern, Jul 2024–Sep 2024; Afriteq Academy, Summer Engineering Bootcamp Instructor, summers 2021–2023. Education: B.Sc. Computer Science and Mathematics, Crawford University, 2021–2025. Certifications: Anthropic AI Fluency: Framework & Foundations (2026); Udemy Master Web & Mobile Design: Figma, UI/UX Essentials (2025). Contact details and availability use only the facts in the continuation brief.

Use genuine screenshots only. If none exist, show a clearly labeled, intentional screenshot-pending frame, without fabricated product UI, stock desk photography, fake handwriting, or generated project visuals. Project pages follow: overview, role, what I built, screenshots, technical decisions, learning, stack, and verified source/live links. Do not invent metrics or challenges.

## Visual system

Use a warm ivory light palette, near-black text, soft neutral secondary text, hairline rules, and one restrained accent. Dark mode uses warm charcoal and deliberate contrast. Large headings and project names use one editorial serif; body and navigation use one clean sans. Monospace is reserved for small technical metadata. The name is a primary visual element. Use open whitespace and varied editorial composition rather than stacks of rounded cards, badge clouds, decorative diagrams, gradients, or terminal motifs.

Mobile is designed first: one-column hero and projects, full-width imagery, readable type, no horizontal overflow, and approximately 44px interactive targets. Desktop can use an asymmetric hero, editorial project rows, and compact experience timeline. Motion is subtle CSS only and respects reduced motion.

The theme follows the system until the user overrides it; persist the override locally. Use semantic landmarks, one H1 per page, visible keyboard focus, meaningful alt text, sufficient contrast, and sensible heading order.

## Asset and release gates

Confirm local screenshots and final CV before wiring them. Optimize real images and set dimensions; hero images load eagerly, later images lazily. Do not publish a fake screenshot or broken CV link. Check dependency install, typecheck, lint, production build, routes, desktop/mobile navigation, theme persistence, keyboard focus, links, CV, and screenshot behavior. Any unavailable asset or unrun gate must be reported explicitly.

## Self-review

This spec follows the final approved project set and positioning. It excludes unsupported C#/ASP.NET strengths, fabricated roles/features/metrics, solo Kynexa authorship, production Smart Attendance claims, and decorative fake project imagery. Screenshot and CV availability remain open asset checks.

Asset resolution on 2026-09-17: genuine project screenshots were found in the earlier `Portfolio Website/authentic/` folder and copied into this site. Its older DOCX CV contained outdated claims, so a new PDF was authored from the verified information. The named IMASE and Kynexa GitHub repository URLs returned public 404 responses; their source buttons are omitted until publicly accessible. The IMASE live frontend returned 200.

# Gideon Ehijene Eseosa — portfolio

A routed, responsive portfolio built with Next.js App Router, TypeScript and Tailwind CSS.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000. For release checks, run `npm run typecheck`, `npm run lint`, and `npm run build`.

## Content and assets

- Verified profile, experience and project copy lives in `src/content/`.
- Project imagery in `public/projects/` consists of screenshots copied from the earlier `Portfolio Website/authentic/` folder. Captures with demo products, events or student records are labeled on their case-study pages.
- The downloadable CV at `public/Gideon_Ehijene_Eseosa_CV.pdf` is generated from verified facts by `scripts/build_cv.py`. The earlier DOCX was not reused because it included outdated claims.
- IMASE and Kynexa source repository links were omitted after both returned public 404 responses on 2026-09-17. The IMASE live frontend remains linked. Add source links only when the repositories are publicly reachable.

Routes: `/`, `/projects`, `/projects/imase-agro`, `/projects/kynexa`, `/projects/smart-attendance`, `/about`, `/experience`, and `/contact`.

# Portfolio QA — 2026-09-17

## Verification

- PASS — Dependency install: 358 packages installed; npm reported zero vulnerabilities.
- PASS — TypeScript: `npm run typecheck`.
- PASS — Production build: `npm run build`; home, all main pages and three project details statically generated.
- PASS — Chrome production checks at 1440px and 390px: eight routes returned 200, image decoding succeeded, no horizontal overflow, all internal links responded, skip link received keyboard focus, mobile menu navigated and closed, theme override persisted, system dark preference applied, and the CV returned a PDF response.
- PASS — Visual review: desktop home, mobile home, mobile Kynexa detail, dark first viewport, and PDF render were inspected. The genuine IMASE image with blank capture space was replaced in the hero. The final hero and project card use different genuine IMASE screenshots.
- PASS — External checks: GitHub profile and IMASE live frontend returned 200. The named IMASE and Kynexa source URLs returned public 404 and were omitted. LinkedIn returned 403 to the automated HEAD request; the user-provided URL remains.
- BLOCKED — The built-in Browser and `view_image` tools could not start because the local sandbox helper reported setup-refresh errors. Chrome/Playwright and inline image inspection were used instead.

## Visual comparison ledger

1. Identity/copy — The approved prompt requires the full name, graduate role and Lagos location. The final hero shows them clearly; no unsupported C#/ASP.NET positioning appears.
2. Composition — The editorial reference calls for typography and open whitespace. The final desktop hero, ruled project rows, two-column previews and mobile single-column flow match that direction.
3. Palette/type — Warm ivory/near-black in light mode and warm charcoal in dark mode were checked in browser captures. Serif headings pair with restrained sans navigation/body copy.
4. Project imagery — All eight project images are genuine screenshots from the earlier portfolio assets. Demo metrics/data and the face-attendance test feed are labeled on detail pages. No generated project image is used.
5. Interaction/responsiveness — Real routes, visible focus, menu controls, theme state and the CV download were exercised in Chrome at desktop and mobile widths.
- BLOCKED — Figma capture: a blank design file was created, but auto-review rejected exporting the local page because it would transfer the portfolio's contact and project content to Figma without explicit authorization for that destination. The file remains empty pending the user's answer.

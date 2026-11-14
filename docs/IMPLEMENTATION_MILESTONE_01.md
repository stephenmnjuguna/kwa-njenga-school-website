# Kwa Njenga School — implementation milestone 01

**Date:** 13 November 2026  
**Branch:** feature/school-design-revamp  
**Status:** Local design preview for review. No commit, push, merge or deployment.

## What changed

- Rebuilt the homepage as a responsive, vertically scrolling Courtyard & Community design. The text-first welcome, original architectural illustration, family quick paths, learning overview, visit guidance, public-source links and contact status give the page a useful narrative without approved school media.
- Kept the React, Vite, TypeScript, Tailwind and Wouter stack. Reused the core deep-teal, warm-paper and serif character, with clearer type scale, spacing, color, anchor navigation and a keyboard-operable mobile menu.
- Removed the generated campus images, animated-still video, fabricated metrics, learner quotation, sample events, fake visit/newsletter forms, approximate entrance pin, generic Instagram link and placeholder privacy action.
- Marked the proposed stage labels and school identity as pending confirmation. The illustration is labelled as artwork and does not depict the school. Contact is an honest status explanation; the page collects no data.
- Added preview-only noindex metadata and robots.txt disallow. Removed the unnecessary viewport zoom cap. All main sections render visibly without a scroll observer, and reduced-motion styles remain in place.

## Verification

- pnpm typecheck: passed. The first run found missing generated declaration output in the existing workspace; tsc --build --force restored it, then the full typecheck passed.
- pnpm --filter @workspace/school-website build with PORT=5175 and BASE_PATH=/: passed. Vite printed a non-fatal sourcemap warning for the existing tooltip component.
- python scripts/preflight_audit.py: 0 known static publication blockers. Manual school review is still required.
- git diff --check: passed.
- Playwright with installed Edge against the local Vite server at 1440 × 900, 390 × 844 and 320 × 750: HTTP 200; content visible before scroll; natural vertical scroll; no horizontal overflow; desktop anchors; mobile menu open, link and Escape behavior; focus return; skip link; reduced motion; no application page errors. The final automated report is F:\WebProjects\website-visual-research\kwa-milestone-01\browser-report.json.
- Measured text contrast includes 11.52:1 on the preview banner and primary button, 6.54:1 for hero body copy, and 4.92:1 for the clay card after a correction. The browser console also recorded blocked external font requests in this restricted environment; the page rendered with its fallback fonts.

## Screenshots

Before and after desktop, mobile and mobile-menu screenshots are in F:\WebProjects\website-visual-research\kwa-milestone-01\. The before images were captured earlier on 13 November before source changes and copied into this milestone folder. The after images and browser reports are from Playwright runs against the redesigned local page.

## School approvals still needed

Before any public release, obtain school confirmation of the official name, visual identity, learning stages and offerings, admissions/visit process, approved copy, actual contact details, hours and exact entrance. Commission or obtain genuine school photography with rightsholder, school and people/guardian permissions. Approve a privacy notice and working school-controlled contact channel before collecting enquiries. Keep the preview unindexed until these are resolved and the school reviews final content.

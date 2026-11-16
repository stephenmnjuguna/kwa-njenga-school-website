# Typography, contact and footer polish

Focused refinement on `feature/school-design-revamp`. Existing uncommitted work was preserved. No commit, push, merge or deployment.

## Implementation

- Removed footer telephone, both emails, repeated locality and eight-link navigation. Retained the school wordmark, a short existing identity line and Back to top. Added current-year copyright and exactly four essential links: Our School, Learning (homepage learning section), School Life and Contact. There were no footer legal/accessibility policy links to preserve; the existing skip link and map attribution remain.
- Preserved the shared Banda-inspired two-column contact composition and mobile stacking, telephone 0702 237 633, both school email addresses, location, directions and Google Maps actions. The OpenStreetMap tile implementation, coordinates, image sizes and failure state were not changed.
- Grouped useful links by learning/admissions and visiting/information. The three stage routes avoid a misleading generic Learning link to ECDE. The visitor group contains the map anchor, School Life and News & Community. Admissions email remains prominent in its contact row.
- Added a final shared stylesheet with section/card/body/small-text tokens, responsive heading scales, 16–18px body copy, 14px navigation and actions, and 12–14px supporting labels. Existing Instrument Serif/Manrope fonts remain. Instrument Serif stays at its actual 400 weight, avoiding synthetic bold. Dates and learning-stage aliases use less uppercase tracking. On narrow screens useful-link groups stack for readability.
- The footer has reduced vertical padding, four horizontal desktop links, a two-column mobile link grid and readable copyright. No new sections, animations, dependencies or font requests were added.

## Files in this task

- `artifacts/school-website/src/sections.tsx`: useful-link groups and compact footer.
- `artifacts/school-website/src/main.tsx`: final stylesheet import.
- `artifacts/school-website/src/typography-footer.css`: typography, contact label refinements and compact footer styling.
- `scripts/verify-typography-footer.cjs`: reusable existing Edge/Playwright verification and capture.
- `docs/TYPOGRAPHY_FOOTER_POLISH.md`: this report.

## Verification and evidence

School website typecheck and production build passed using the existing pnpm workspace. PORT and BASE_PATH were supplied. The existing non-fatal tooltip sourcemap warning remains. `git diff --check` passed with existing line-ending notices.

Screenshots and `results.json`: `F:\WebProjects\website-visual-research\kwa-typography-footer-polish`.

Screenshots include contact/footer, full homepage, contact page, Primary School and reading-together article at 1440px and 390px. Browser checks also cover these four routes at 1100px, 768px and 320px: overflow, images, headings, contact destinations, map imagery, composition, footer deduplication and route targets. Interaction coverage includes map anchor, Back to top, contact keyboard focus, menu Escape/focus return and reduced motion.

Full-page captures temporarily use a non-sticky header to prevent Chromium placing it across the middle of the captured document. The offscreen skip link is hidden only during those captures. These capture-only rules do not change application code. The first browser run could not reach the sandbox dev server; the completed run uses an approved production preview outside the sandbox. Map imagery and destinations are checked without submitting enquiries, sending mail or placing calls.

Read-only reference consultation: shared library CATALOG, REF-015 note and source image, P-010. Used only for editorial type hierarchy and clear routes to action. No library changes or third-party assets copied. The existing map's approximate area and entrance guidance remain unchanged.

Back to Top fix: moved the existing top anchor from the sticky header to the site wrapper in App.tsx, preserving native anchor behavior. This is the only App.tsx change made for this task. The initial failed map-anchor assertion was corrected to inspect the homepage where that anchor exists.

Final result: 155 browser checks passed, zero failures. Final 1440px and 390px screenshots were inspected for contact/footer, homepage, Primary School and reading-together article. No remaining visual defects were found. Typecheck and production build passed again after the top-anchor fix. Final git diff whitespace check passed.

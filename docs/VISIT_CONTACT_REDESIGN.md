# Visit & Contact redesign

Implemented on `feature/school-design-revamp`, without committing, pushing, merging or deploying. Existing uncommitted changes were preserved.

## Design and scope

The homepage visit section and `/contact` share a single contact/location composition. A warm ivory background, large editorial heading, ruled contact rows, and two groups of useful links balance a navy map panel with a restrained gold accent. The contact page opens directly with this composition; the former photo hero and duplicated homepage visit introduction were removed from this area. The contact page retains its practical preparation topics with shorter admissions copy.

The Banda screenshot mentioned in the request was not available as an image in this session. The implementation follows the user's described principles rather than claiming a visual comparison. The shared inspiration library was consulted read-only: `CATALOG.md`, `references/REF-015-two-column-promise-before-cinematic-image.md`, its source image in `media/inbox/Screenshot_20261105-191824.jpg`, and `patterns/P-010-trust-and-action-sequence.md`. Adapted ideas are editorial type, generous split composition and clear routes to action. No third-party branding, artwork, photography or code was copied.

## Files changed for this task

- `artifacts/school-website/src/sections.tsx`: shared contact composition, homepage consolidation, contact rows, useful links, map presentation and failure state.
- `artifacts/school-website/src/interior-pages.tsx`: remove the redundant contact photo hero and shorten admissions preparation copy.
- `artifacts/school-website/src/main.tsx`: import the scoped contact stylesheet.
- `artifacts/school-website/src/visit-contact.css`: responsive layout, typography, map framing, keyboard focus and reduced-motion rules.
- `scripts/verify-visit-contact.cjs`: rendered verification for both routes and map failure.
- `docs/visit-contact-qa/`: screenshots and machine-readable results.
- This report.

School contact details and Google Maps destinations remain sourced from `school-content.ts`. Existing files already modified before this task were not reverted.

## Map behavior

The existing OpenStreetMap preview and Google Maps destinations are retained. The tile grid now centres on the configured coordinates using the fractional tile position. The panel identifies the school area, includes OpenStreetMap attribution, and offers both Get Directions and Open in Google Maps. If any tile fails, an informative location panel replaces the imagery while both actions remain usable. Tiles load lazily; no map library or new dependency was added.

The configured coordinates are approximate and the visitor entrance remains unconfirmed. One short arrival note communicates that limitation. No opening hours were invented; the existing optional hours field is supported, with a call-ahead note when it is empty.

## Verification

- `pnpm.cmd --filter @workspace/school-website typecheck`: passed.
- `pnpm.cmd --filter @workspace/school-website build` with `PORT=4177`, `BASE_PATH=/`: passed. Existing non-fatal `tooltip.tsx` sourcemap warning remains.
- `git diff --check`: passed; Git reports existing line-ending normalization notices.
- `node scripts/verify-visit-contact.cjs`: 96 checks passed, zero failures, using local Edge against the running Vite site. The sandbox browser stalled initially; the completed verification used an approved outside-sandbox run.
- Both `/` and `/contact` checked at 1440, 1100, 768, 390 and 320 pixels: HTTP status, one page heading, layout columns/stacking, overflow, element bounds, contact destinations, external link protection, directions actions and loaded map imagery/fallback.
- Additional checks: keyboard contact order and focus outline, Find us anchor, school-life navigation, reduced-motion transitions, mobile menu Escape/focus return, and deliberately blocked map tiles.
- Screenshots visually inspected at desktop and mobile sizes. No layout issue was found.

Evidence: `docs/visit-contact-qa/results.json`; `{width}-contact.png` and `{width}-home.png` for each width; `1440-contact-page.png`, `390-contact-page.png`, and `map-unavailable.png`.

## Remaining limitations

The existing map coordinates still require confirmation of the visitor entrance. The map uses an external imagery service; its failure state is verified. Contact links and destinations were checked locally without placing a call, sending email or verifying mailbox ownership. No publication or indexing settings were changed.

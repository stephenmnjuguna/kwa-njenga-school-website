# Kwa Njenga core website implementation

Branch: `feature/school-design-revamp`. Local implementation only; no commit, push, merge, publication or deployment.

## Implemented routes

- `/` - seven-part homepage: cinematic hero, welcome, three learning stages, learning in action, school-life photo pair, dated stories, visit invitation.
- `/our-school` - school setting, community, documentary photographs and sourced historical timeline.
- `/learning/ecde` - play, language, early numeracy and family next steps.
- `/learning/primary` - literacy, number, investigation, creativity and documented classroom context.
- `/learning/junior-school` - learner development, practical exploration, participation and transition questions.
- `/school-life` - documented reading, games, creative work and community gathering; no invented activity roster.
- `/stories` - dated archive with three working detail pages: `/stories/classroom-expansion`, `/stories/reading-together`, `/stories/art-for-cleaner-air`.
- `/contact` - visitor preparation, optional area-map embed, Google Maps search and directions, conditional real contact links.
- Unknown paths and unknown story slugs - useful 404 with home/contact routes.

## Reference-to-component implementation mapping

| Reference principle | Component changed | Visible implementation |
| --- | --- | --- |
| Banda: cinematic scale and restraint | `Hero` in App.tsx; blueprint.css | Preserved two-scene concept, shorter 88px desktop / 48px mobile headline, fewer actions, directional contrast that leaves the right-hand scene visible. |
| Walker: dramatic imagery and purposeful movement | `Hero`, stage cards | Restrained 1-4% image drift and short dissolve, manual pause, automatic pause offscreen/in background, stable reduced-motion/data scene; explicit stage imagery with normal vertical scrolling. |
| UMS-Wright: learners as focal subjects and clear hierarchy | `Learning`, `LearningAction`, `SchoolImage`, learning page heroes | Close learner activity crops, an immersive shared-reading feature and concise, tiered typography. Existing generated assets remain labelled illustrations, not documentary school photographs. |
| Brentwood: blue masthead and photographic rhythm | `Header`, `SchoolLife`, shared page layout | Compact blue masthead, desktop learning disclosure, accessible mobile disclosure, a large/small school-photo pair, quieter ivory intervals. |
| Sevenoaks: editorial composition and visitor shortcuts | `PageHero`, `StoryCards`, `NextStep`, related-stage strip | Image/text split heroes, bounded dated stories, related learning links and clear visit invitations across pages. |
| Stepping Stone: early-years warmth | ECDE card and page | Warm block-play illustration and child-scale copy about play, language and early number, within the common school identity. |
| Testimony / Kenya Excellent Centre: explicit stages and practical information | `Learning`, `Header`, `Contact`, footer | Three equally prominent 4:3 photographic cards in one desktop row; dedicated local stage routes; location, admissions questions and real provider links. |
| Shared library P-003, P-007, REF-015 | Hero, stage/story cards, editorial introductions | Readable HTML over imagery, stable responsive card anatomy, image/text balance. No third-party branding, assets, copy or source code imported. |

## Shared implementation

React, Vite, TypeScript, Tailwind and Wouter retained. Header, footer, hero/media, story and next-step components are shared. Skip link, focus indicators, Escape/focus return, route focus, scroll reset/back restoration and reduced motion remain part of the layout. All essential content appears without entrance-animation dependencies.

Existing school assets remain locally served and replaceable through `school-content.ts`. New learning/page data and dated story records extend that configuration. Source dates are historic report dates, not invented current announcements. Unverified lower/middle/upper primary groupings are omitted. No founding date or current enrolment statistic is invented.

The map initially shows useful local context and an explicit Load area map control. The external embed loads on request; external area map, Google search and directions links remain available independently. The map has no exact entrance claim. No form submission or booking success is simulated.

## Content evidence and media

- NABU, 30 June 2023: https://www.nabu.org/news/nabu-team-s-kwa-njenga-school-visit - retrieved during implementation; reading, word puzzles, memory/concentration games.
- University of Liverpool, 8 June 2023: https://news.liverpool.ac.uk/2023/06/08/pupils-at-kenyan-schools-create-art-for-cleaner-air/ - retrieved during implementation; school art participation.
- Kenya News Agency: https://www.kenyanews.go.ke/kwa-njenga-primary-school-receives-us-funded-facelift/ - existing project evidence supports April 2025 expansion; live retrieval timed out in this run.
- DVIDS images 9227639 and 9227645: existing project media/provenance, U.S. Embassy Nairobi, 2025, labelled public domain in prior evidence. Final school/privacy approval remains necessary.
- Generated hero, stage and reading imagery remains explicitly provisional. No new image generation, reference-site photography or third-party asset downloads.
- Existing Instrument Serif, Manrope and DM Mono setup retained; no new font dependency. Georgia/Arial/monospace fallbacks remain. Remote font/map availability depends on the visitor network.

## Files changed for this implementation

`artifacts/school-website/src/`:
- `App.tsx`: shared navigation, page routes, story routes, hero lifecycle and navigation focus/scroll.
- `main.tsx`: import shared blueprint stylesheet.
- `blueprint.css`: unified responsive visual system and page compositions.
- `sections.tsx`: homepage sequence, story/photo layouts, visitor location controls and footer.
- `school-content.ts`: exported media type, editable stage/page/story records.
- `page-components.tsx`: shared image, page hero, story cards and next-step components.
- `interior-pages.tsx`: seven dedicated pages and source-grounded article views.
- `pages/not-found.tsx`: useful shared-layout 404.

`scripts/verify-website-implementation.cjs`: repeatable existing Edge/Playwright route, link, media and responsive checks.
`docs/WEBSITE_IMPLEMENTATION.md`: implementation, reference mapping, verification and release notes.
`docs/WEBSITE_IMPLEMENTATION_QA.json`: compact final verification summary.

Existing conversion/review scripts and prior uncommitted work were retained. No dependency installation or lockfile rewrite.

## Launch-only confirmations

Confirm official school identity, current learning stages/grades and curriculum copy; current programmes/activities; admissions process, costs, documents and visiting hours; school-controlled phone/email and visitor gate; final image licences, school approval, learner/guardian privacy permissions and captions. Replace provisional generated scenes with approved school media. Keep existing noindex until launch is separately authorised. Historical partner stories do not assert current partnerships.

## Validation

- `npm --prefix artifacts/school-website run typecheck`: PASS.
- `PORT=4173`, `BASE_PATH=/`, `npm --prefix artifacts/school-website run build`: PASS. Vite transformed 1767 modules. Final JS gzip 105.39 KB; CSS gzip 23.33 KB. The existing tooltip sourcemap warning is non-blocking.
- `git diff --check`: PASS (Windows line-ending notices only).
- Existing installed Playwright Core and Microsoft Edge, against the production bundle: **96 checks passed, zero errors**. Includes 65 route/viewport combinations: 13 normal/detail/404 URLs at 1440, 1100, 768, 390 and 320 pixels; every page has one h1, zero broken local images and zero horizontal document overflow.
- Interaction coverage: every unique homepage link/anchor, all three learning cards and route focus, equal desktop card dimensions, desktop/mobile disclosures, Escape/focus return, menu closure on navigation, hero pause and reduced-motion still, explicit area-map loading, actual directions popup to Google Maps, maps search URL and browser-back scroll restoration.
- Browser-history positions are stored on history entries and restored after Wouter commits the route. A targeted trace confirmed return to the previous 7681px position; the final combined suite also passed.
- No additional package or browser installation. No dependency/lockfile changes.

Screenshots and machine-readable report:
`F:\WebProjects\website-visual-research\kwa-website-implementation`

26 PNGs: full-page 1440px and 390px captures for all eight main pages plus three story pages, and hero paused/second-scene/reduced-motion states plus the expanded mobile learning menu. `results.json` contains every route and interaction assertion. Home mobile viewport is 390 x 844; desktop is 1440 x 900.

Reviewed the rendered homepage and representative images for every main page, story detail, second hero scene and mobile navigation. Corrected corrupted punctuation, the initially blank third-party map surface and history restoration. Final layout review confirms the equal desktop learning row, readable mobile stacking, consistent image crops, date/source captions, restrained palette and useful location panel. External map tiles remain network-dependent; standalone map and directions links are always available.

Final branch remains `feature/school-design-revamp`. Existing changes retained; no commit, push, merge, publication or deployment.

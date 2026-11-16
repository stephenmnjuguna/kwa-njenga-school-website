# Kwa Njenga editorial transformation

Implemented on `feature/school-design-revamp`. Existing React/Vite/Wouter architecture, routes, Git history, two-scene hero, contact configuration and noindex preview policy are preserved. No commit, push, merge or deployment is part of this work.

## Visible changes

- Centered two-line hero: “From First Steps / to New Horizons.” with the approved supporting text, learning anchor and Our School action. Blue navigation, visible wordmark, gold accents, pause/play and reduced motion remain.
- A concise heritage welcome replaces the generic introduction. The Our School page now includes a narrative history, chronological milestones, neighbourhood context, learning environment and links to learning and School Life.
- Three learning pathways remain in one desktop row and stack on phones. Crops, card heights, type and links are refined.
- Learning in Action uses bottle-cap counting, ten-frames, tactile exploration, early literacy and collaboration rather than retelling a single visit.
- Beyond the Classroom alternates a broad play feature with staggered performance and chess stories. School Life expands these themes and adds arts, literacy, environmental learning and ECDE community initiatives.
- The four dated/archive news stories and original source links remain. Reading now uses a distinct reading illustration rather than repeating the Primary pathway image.
- Contact uses a polished area guide and persistent external map/directions actions. A blocked-tile browser test exposed a blank inline frame, so the unreliable frame was removed. The guide makes no claim to be a cartographic map or verified entrance pin. Emails and telephone remain centrally editable in `school-content.ts`. No submission form was added.

## Content evidence and identity

1. [Mukuru Promotion Centre, February 2025 newsletter, page 3](https://www.mercymukuru.co.ke/wp-content/uploads/2025/08/MPC-February-Newsletter-2025.pdf): classrooms developed by the Sisters of Mercy with Child Aid Ireland and Fr Pat O'Toole became Mukuru Kwa Njenga Primary School in 1991; later claimed as a public school. Read directly during this implementation. This is the named Kwa Njenga institution, not Our Lady of Nazareth or another MPC school. The settlement founder is not described as the school founder. Newsletter publication/upload date is not presented as the school founding date. Conflicting historical enrolment totals are omitted.
2. [NABU, 30 June 2023](https://www.nabu.org/news/nabu-team-s-kwa-njenga-school-visit): Grade 2/5 reading, Kiswahili storytelling, word puzzles, group games and local-government school/community context. Read directly.
3. [University of Liverpool, 8 June 2023](https://news.liverpool.ac.uk/2023/06/08/pupils-at-kenyan-schools-create-art-for-cleaner-air/): Kwa Njenga and kwa Ruben art initiative. Read directly. The lead photograph identifies a kwa Ruben pupil; it is not reused as a Kwa Njenga image.
4. [Kenya News Agency, 2 April 2025](https://www.kenyanews.go.ke/kwa-njenga-primary-school-receives-us-funded-facelift/): eight classrooms and three ablution blocks. Direct opening timed out; the publisher's indexed article and archive entry supported the existing story. April commissioning is not assigned an invented ceremony date; the existing article date remains.
5. [Rockefeller Foundation gardening report](https://www.rockefellerfoundation.org/news-and-insights/deep-dive-series/in-earth-engaged-classrooms-teachers-are-shaping-tomorrows-stewards/kenya-third-graders-improve-waste-management-while-alleviating-hunger/) and [Earth Cubs corroboration](https://earthcubs.com/diary/teacher-superheroes): existing project research retained; no new publication date or claims added. See `CENTERED_HERO_BRANDING.md` for the existing “Kwe Njenga” spelling discrepancy and corroboration.
6. Developer's firsthand editorial brief in this task: 2025–2026 ECDE classroom teaching, bottle caps, ten-frames, tactile materials, play; poetry, music, drama and school music-festival participation; 2026 chess initiative; painting, tables and community mobilization. These are not attributed to the public articles. No festival edition, awards, learner quotes, current timetable or specific project-completion date is invented. Drainage, roof and floor repairs remain explicitly outstanding.

## Media

`school-content.ts` contains replaceable `activityMedia` slots. Existing generated hero and stage images remain labelled. Existing public-domain school photographs retain U.S. Embassy Nairobi / DVIDS attribution. The 2025 learners photo on the art archive story remains accurately captioned as unrelated to the 2023 activity; no claim of event documentation is made.

New files under `artifacts/school-website/public/`: `activity-numeracy.png/.webp`, `activity-voices.png/.webp`, `activity-chess.png/.webp`. Built-in imagegen was used, with WebP versions for browser delivery. All are fictional illustrations, not portraits of actual Kwa Njenga pupils or records of events. Original generated PNGs are retained. Existing `early-learning-concept.jpg` supplies the distinct play feature. Images were inspected before use.

Prompt set (built-in imagegen):

- Numeracy: natural editorial close-up of young children's hands counting reused coloured bottle caps on a two-by-five paper ten-frame at a classroom table; natural window light; no logos, text or faces required; fictional teaching illustration.
- Voices: Kenyan primary-age children in plain navy/pale-blue clothes rehearsing a song and expressive spoken-word drama in a modest classroom; clapping rhythm, natural light; no awards, signage, logos or text; fictional scene, no particular festival.
- Chess: Kenyan primary-age children studying a wooden chessboard together, considering a move at a classroom table; natural light, navy and warm wood; no trophies, logos or text; fictional scene, not the actual 2026 initiative.

## Files and validation

Application changes: `src/App.tsx`, `src/sections.tsx`, `src/interior-pages.tsx`, `src/page-components.tsx`, `src/school-content.ts`, `src/main.tsx`, and the focused reusable `src/editorial.css`. Existing CSS is retained. New repeatable tools: `scripts/verify-editorial.cjs` and `scripts/convert-editorial-images.cjs`. Temporary diagnostic scripts were removed. Pre-existing untracked scripts were preserved.

Use the installed npm entry point (`npm.cmd` on this PowerShell host), without installing dependencies or changing the existing workspace lockfiles. The existing repository is a pnpm-format monorepo, so its root build wrapper is not used; npm invokes the existing frontend scripts directly. Required Vite environment: `PORT` and `BASE_PATH=/`.

QA output: `F:\WebProjects\website-visual-research\kwa-editorial-transformation`. `results.json` is the refreshed final production-browser report; `capture-results.json` is retained from the earlier homepage-capture pass. Full-page images are `homepage-1440.png` and `homepage-390.png`. Focused `hero`, `heritage`, `learning-in-action`, `beyond-the-classroom`, and `news-community` images exist at both widths, along with full-page `our-school`, `school-life` and `contact` images. The second hero scene and map fallback are also captured.

### Final verification and visual review

- `npm.cmd run typecheck --prefix artifacts/school-website`: passed.
- `npm.cmd run build --prefix artifacts/school-website`, with `PORT=4176` and `BASE_PATH=/`: passed. Vite emits a nonblocking sourcemap diagnostic for the unchanged tooltip component; output is successfully generated. No dependency installation or lockfile changes.
- Production bundle served through the existing Vite preview and installed Playwright/Edge: **65 checks, 28 route/viewport cases, zero errors** in the refreshed final run. Covers all eight main routes, four archive articles, two not-found routes, desktop/mobile navigation, the keyboard learning dropdown, Escape focus, programme links, both hero CTAs, both hero scenes, pause/play, reduced motion, skip link, Back restoration including a `#main` history entry, activity deep links, contact actions and map fallback. Additional overflow checks at 320, 768 and 1100px cover home, history, School Life and contact.
- Full-page layout: 1440px viewport/document/header/footer, 1280px content container; 390px viewport/document/header/footer, 350px content container. Document height meets the footer bottom within pixel rounding. Normal vertical scrolling is preserved. No right-hand overflow or excess height below the footer is reproduced. The earlier screenshot's blank canvas is therefore consistent with a capture/viewer/emulation issue; its exact original cause cannot be established without that original capture context. The content max-width was preserved.
- Screenshot preparation explicitly loads and decodes lazy images. A rapid scroll-only capture can miss them, producing empty reserved image areas even when URLs work. Production keeps lazy loading. Focused section captures temporarily hide sticky navigation and the skip link to prevent screenshot-only overlays; full-page captures begin at scroll position zero.
- Inspected complete desktop/mobile homepage, hero, heritage, classroom practice, Beyond the Classroom, news, history, School Life and contact screenshots. Corrected missing-image capture timing, sticky-header capture artifacts, Windows-pipeline punctuation damage, Back/hash-scroll precedence, low-contrast next-step labels, the map's blank-frame path, and a trailing link-arrow wrap. Image crops, mobile heading wraps, timeline order, readable captions and card alignment were reviewed directly.
- The three new WebP assets total approximately 426 KB. Their PNG originals are retained; central media slots can be replaced without rewriting layouts.

## Launch-only verification

Confirm official public name, school-history identity continuity, current learning-stage names/grades, current activity availability and festival details. Approve media rights/guardian consent and replace illustrative media with authorized school photography where appropriate. Confirm phone ownership, mailbox/domain operation, visitor entrance and coordinates. No claims of completed drainage, roof or floor repairs are authorized. Keep the private preview unindexed until the school's publication checks are complete.

## Final review continuation / 16 November 2026

The checkout already contained the editorial implementation and its earlier QA evidence when this review began. All existing uncommitted application work, media and scripts were preserved. The final refinements separate news categories from dates, add the archive's missing section heading, improve spacing between narrative paragraphs, and use the attributed 2025 school-community photograph at the opening of School Life so the performance image appears once on that page.

The February 2025 MPC newsletter (page 3), NABU account and Liverpool account were reopened during this review. The Kenya News Agency page timed out again; no additional facts were inferred from that failure. The shared library's editorial-hero pattern and UMS-Wright reference were consulted briefly; saved UMS-Wright and Testimony desktop captures were inspected for hierarchy and composition only. No third-party assets or branding were imported.

The repeatable browser checker now asserts header/footer viewport width and the footer's alignment with the document bottom, in addition to recording the measurements. It also closes Edge if a test throws. The completed production build passed; the unchanged tooltip sourcemap diagnostic remains nonblocking. The final stable-bundle Edge run exited successfully with 65 checks, 28 route/viewport cases and zero errors. An earlier attempt was stopped after it requested a route during replacement of the build output; that attempt is not the final result.

Fresh layout measurements: desktop document width 1440px, content container 1280px, height 7937px and footer bottom 7937.30px; mobile document width 390px, content container 350px, height 11763px and footer bottom 11762.92px. Header/footer widths equal their respective viewports. No extra page height below the footer or horizontal overflow is reproduced. The exact cause of the earlier blank-canvas screenshot remains unconfirmed.

Refreshed complete desktop/mobile homepage captures, news metadata, mobile history and School Life pages, and map fallback were inspected directly. The final captures show loaded images, readable paragraph separation, aligned news previews and the revised School Life opening photograph. All requested focused captures were refreshed by the same run. Existing uncommitted work remains intact; no commit, reset, push, merge or deployment was performed.

# Centered hero, branding, contacts and community stories

Implemented on `feature/school-design-revamp`, preserving the existing working tree and routes.

## Editing

- `artifacts/school-website/src/school-content.ts` holds contacts, coordinates, story titles, excerpts, article paragraphs, dates, sources and media references. Replace media paths there when approved images arrive.
- `branding.css` holds the shared royal-blue, navy, sky, ivory and gold palette plus the focused responsive refinements. It loads after the existing styles.
- The wordmark is text, with no invented school crest. Hero retains both existing scenes, visibility-based pausing, explicit pause/play and reduced-motion/data support.
- The native learning anchor is preserved during history events: route scroll restoration no longer overrides section navigation.
- Emails are displayed as text. Do not enable mail links or delivery until the domain and mailboxes are verified. Phone uses the separately editable international format.

## Internal source and rights register

Reviewed 15 November 2026. Article pages link to the original reporting. Historical dates are not upcoming events.

| Story | Evidence and date | Media decision |
| --- | --- | --- |
| From Plastic Bottles to a School Garden | [Rockefeller Foundation](https://www.rockefellerfoundation.org/news-and-insights/deep-dive-series/in-earth-engaged-classrooms-teachers-are-shaping-tomorrows-stewards/kenya-third-graders-improve-waste-management-while-alleviating-hunger/) describes bottle planters, vegetable growing and Esther Gacigi. Exact publication date was not established, so none is invented. [Earth Cubs, 5 September 2024](https://earthcubs.com/diary/teacher-superheroes) independently connects her 2022–2023 fellowship and climate/gardening project to Kwa Njenga. [NABU](https://www.nabu.org/news/nabu-team-s-kwa-njenga-school-visit) also identifies her at Kwa Njenga. Rockefeller spells the school **Kwe Njenga**; this discrepancy is retained here. Attribution to Kwa Njenga is a strongly corroborated inference. | Existing generated seedling learning scene, clearly captioned as illustrative rather than project photography. Rockefeller images are credited to Esther Gacigi, with no republication permission established; not copied. |
| A Visit That Brought Stories to Life | [NABU, 30 June 2023](https://www.nabu.org/news/nabu-team-s-kwa-njenga-school-visit): Grade 2 and Grade 5 participation, Kiswahili reading, word-search and concentration games. | Existing generated reading scene, explicitly labelled. NABU photography not copied without permission. |
| New Classrooms for Kwa Njenga | [Kenya News Agency, 2 April 2025](https://www.kenyanews.go.ke/kwa-njenga-primary-school-receives-us-funded-facelift/): eight classrooms and three ablution blocks. Direct page timed out; indexed original-source content supplied the date and details. | Existing U.S. Embassy Nairobi / DVIDS classroom photo. [DVIDS record 9227639](https://www.dvidshub.net/image/9227639/massachusetts-national-guard-expands-nairobi-school-marks-10-year-partnership-with-kenya) explicitly labels the gallery public domain, subject to its copyright restrictions. Existing classroom and learner image provenance retained. |
| Art and Cleaner Air | [University of Liverpool, 8 June 2023](https://news.liverpool.ac.uk/2023/06/08/pupils-at-kenyan-schools-create-art-for-cleaner-air/) explicitly names Mukuru kwa Njenga and kwa Ruben schools, the drawing competition and art supplies. | Existing public-domain school community photograph from 2025, captioned with the actual occasion and explicitly distinguished from the 2023 activity. Liverpool's leading individual-pupil photo is identified as kwa Ruben, so it is not used to represent Kwa Njenga. |

No new third-party photography was copied. All four cards have image treatments, but garden and reading images remain generated illustrations pending approved replacements. No current partnership or ongoing programme is implied by the dated stories.

## Visual reference

[Testimony School Kenya](https://testimonyschool.sc.ke/) was consulted for content structure. Its browser verification screen prevented a reliable rendered hero capture in Edge. The implementation follows the developer's explicit centered composition and exact requested wording, with original code and existing Kwa Njenga media. The shared inspiration library's editorial-image hero pattern informed typography, overlays and responsive composition; the library was read only.

## Verification and publication

Use `npm.cmd --prefix artifacts/school-website run typecheck`; set `PORT=4175` and `BASE_PATH=/` for the production build. Existing dependencies and lockfiles are preserved. Run `scripts/verify-centered-hero.cjs` with `QA_URL` and `QA_OUTPUT` as needed, using the established Playwright Core and Edge installation.

Requested screenshots and machine-readable check results: `F:\WebProjects\website-visual-research\kwa-centered-hero-branding`.

Final verification: **185 browser checks passed**, with no application errors, at 1440, 390, 320 and 768 px. This covers all eight main routes and four articles, centered hero layout, both CTAs, pause/play, reduced motion, three desktop learning columns, mobile navigation and Escape focus, desktop learning navigation, telephone and plain-text emails, coordinate-based map and directions popup, fallback with blocked map requests, article links, overflow and browser Back scroll restoration. A separate eight-check history regression also passed. Typecheck and production build passed; Vite reports an existing tooltip sourcemap warning. `git diff --check` passed.

Rendered 1440/390 screenshots were inspected for both hero scenes, the four-story section and the Contact page. Contact captures keep the external map in the viewport because Chromium can omit offscreen iframe canvases in full-page screenshots; screenshot-only styles prevent sticky navigation from appearing midway through the capture. Third-party tile availability can vary; the independent map and directions links remain usable. Testimony's rendered reference remained behind its browser check.

Before publication: confirm institutional copy/identity, telephone ownership, domain and both mailboxes, visitor entrance and map accuracy, learning-stage details, school approval of historical stories, media rights and appropriate consent. Replace generated illustrative media with institution-approved assets as intended. Existing noindex/robots protections remain. No commit, push, merge or deployment is authorised by this work.

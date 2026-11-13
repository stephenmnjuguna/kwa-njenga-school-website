# Kwa Njenga School — Design Audit

**Research date:** 13 November 2026  
**Project:** F:\WebProjects\kwa-njenga-codex-starter  
**Branch inspected:** feature/school-design-revamp  
**Status:** Research and proposal; no implementation or publication approval implied.

## 1. Executive summary and current project assessment

The existing website is a promising **single-page development prototype**, not a publication-ready school site. It has expressive headings, a coherent section rhythm, learning-stage cards, visible calls to action, a mobile menu, focus styling and reduced-motion CSS. These are foundations worth preserving or reinterpreting.

The central weaknesses are truth and function. Its campus image is documented as AI-generated, and its MP4 animates a still. The 1:15 ratio, learner quote and events are unverified or invented. Visit and newsletter forms report success without delivering data. School identity, programme scope, contacts and the entrance pin await confirmation. Parents also lack direct pages for learning, joining and practical information.

**Recommendation:** retain the React/Vite/TypeScript and pnpm foundation; develop an original, warm editorial direction called **Courtyard & Community** for design discussion. The phrase is not a school motto. Lead with approved genuine photography, clearly differentiated learning paths and easy contact. First make the prototype truthful and clearly unpublished.

**Evidence boundary:** this audit inspected repository source, project documents, selected library screenshots and accessible website text/links. No live site was visually rendered at desktop or mobile sizes. Browser behaviour, accessibility conformance and performance are unmeasured. No build or browser test was run in the read-only research phase.

## 2. Technical and visual assessment

The school app is [artifacts/school-website](../artifacts/school-website/), using React 19, Vite 7, TypeScript, Tailwind CSS 4, Wouter and Lucide. Wouter has a home route and fallback 404. The API/database packages are workspace scaffolding, not an enquiry delivery service. [src/App.tsx](../artifacts/school-website/src/App.tsx) combines sections, data, routes and interactions; [src/index.css](../artifacts/school-website/src/index.css) defines palette, type, responsive rules and motion.

The homepage runs from hero through school introduction, learning, life, admissions, sample events, community sources, map, contact and footer. Its strongest elements are the serif/sans pairing, whitespace, stage cards, clear primary actions and reduced-motion treatment. It uses header, main and footer landmarks. Source code has mobile breakpoints, but actual layouts were not rendered.

The [project README](../README.md) identifies kwanjenga-campus.jpg as generated and kwanjenga-hero.mp4 as an animated still, not school footage. The image was viewed locally; realism is not evidence of authenticity. Other public images have unverified provenance. [index.html](../artifacts/school-website/index.html) loads Inter while CSS requests Manrope, Instrument Serif and DM Mono.

| Priority | Source finding | Required decision |
|---|---|---|
| **Release blocker** | Visit/newsletter forms use preventDefault then claim success, with no backend. | Replace with truthful direct contact until a school-controlled destination works. |
| **Release blocker** | Generated hero imagery is labelled as real campus; MP4 is animated still imagery. | Remove authenticity claims; use approved genuine media. A still is enough. |
| **Release blocker** | Ratio, percentage, learner quote, activities and events lack school approval. | Remove or replace with verified, dated information. |
| **Release blocker** | “Kwanjenga” branding, level names, contacts and entrance coordinates need confirmation. | Obtain written school approval. |
| **Release blocker** | Privacy is a placeholder alert; Instagram links to the generic platform. | Publish an approved notice before collecting data; use only official links. |
| **High** | All main links scroll within one page. | Give parents direct programme, joining and contact routes. |
| **High** | Visit dialog has no evident focus trap, Escape close, focus return or accessible title association. | Use an accessible dialog or contact page and test it. |
| **High** | maximum-scale=1 in viewport; several labels are 8–10px. | Permit zoom and enlarge useful labels. |
| **Medium** | Reveal content starts hidden until IntersectionObserver runs. | Keep essential content visible if enhancement fails. |
| **Medium** | Desktop autoplay video, no responsive image sources and a third-party map iframe. | Prioritise responsive stills; keep directions usable without the embed. |
| **Medium** | Monolithic App.tsx and Replit-era configuration/unused alias. | Split content/layout in a controlled PR; review before cleanup. |
| **Release blocker** | Metadata and robots.txt permit indexing during prototype status. | Keep review builds out of search until release approval. |

These are static-source findings, not measured runtime failures. The [content approval register](CONTENT_APPROVAL_REGISTER.md) and [implementation blueprint](IMPLEMENTATION_BLUEPRINT.md) identify related issues.

## 3. Existing Design Inspiration Library

The shared library at **F:\WebProjects\design-inspiration-library** is separate from this school repository. Its [README](../../design-inspiration-library/README.md), [catalog](../../design-inspiration-library/CATALOG.md), [original inbox](../../design-inspiration-library/references/INBOX_LINKS.md), [Grok candidates](../../design-inspiration-library/references/GROK_CANDIDATES_2026-11-13.md), [pattern index](../../design-inspiration-library/patterns/INDEX.md) and selected screenshots were readable.

The catalog records a **10 November snapshot** of 69 source occurrences: 29 saved images and 40 inbox links. These counts were not refreshed with its index script. Grok priorities are editorial candidates, not verified visual scores. A normalized exact-URL comparison between the Grok register and original inbox found no overlap. Alternate domains, redirects and different pages can still overlap.

Useful existing briefs: [P-003 Editorial image hero](../../design-inspiration-library/patterns/P-003-editorial-image-hero.md), [P-004 Multiple entry paths](../../design-inspiration-library/patterns/P-004-multiple-entry-paths.md), [P-009 Scalable navigation taxonomy](../../design-inspiration-library/patterns/P-009-scalable-navigation-taxonomy.md) and [P-010 Trust and action sequence](../../design-inspiration-library/patterns/P-010-trust-and-action-sequence.md). REF-050 and REF-055–057 already represent school sites. The transferable lesson is a short parent journey from school introduction to stage selection, genuine evidence and a useful action.

Five screenshots were directly viewed: REF-002 (property hero/search panel), REF-015 (split editorial statement), REF-016 (three numbered choices), REF-017 (campus-themed concept and mixed news cards) and REF-024 (photographic hero with section rail/process). These establish saved pixels only. REF-017 is a Duke-themed concept with placeholder copy, not a verified university page. REF-002 suggests a choice-panel pattern, not imagery or content to copy. No attempted local screenshot was inaccessible; other saved images were not individually re-viewed. Live motion, mobile behaviour, image rights and original source remain unverified where the notes say so.

**Later library proposal, requiring separate authorization:** audit all Grok candidates and redirects; preserve original observations; add canonical URLs and stable REF notes through the README workflow; extend existing patterns only with verified evidence. Keep Kwa Njenga-specific decisions in this repository. The shared library was not changed.

## 4. Ranked school reference websites

Ranking is by relevance of **accessible page text and links** to Kwa Njenga families, not rendered visual quality. No reference site was visually inspected in desktop/mobile browser view. Another school's branding, photos, claims, grades and admissions rules are not transferable.

| Rank | Website | Verified structural idea and proposed application |
|---:|---|---|
| 1 | [Testimony School, Kenya](https://testimonyschool.sc.ke/) | Kenyan learning stages have direct programme, admission and contact paths. Use local-context clarity after confirming Kwa Njenga's offerings. |
| 2 | [The Dunham School](https://www.dunhamschool.org/) | “By Age” and “By Interest” navigation plus separate admissions process. Support stage discovery and parent tasks. |
| 3 | [Kent College](https://kentcollege.com/) | Age-labelled stages, parent links and visit/contact routes. Adapt obvious stage labels. Supplied www URL redirects here. |
| 4 | [The Walker School](https://www.thewalkerschool.org/) | School divisions separate from visit, inquiry, FAQs and transport. Separate learning and practical paths. |
| 5 | [Sevenoaks School](https://www.sevenoaksschool.org/) | “I am looking for…” shortcuts for visits, admissions, parent information and contact. Adapt task-first shortcuts. |
| 6 | [International Grammar School Sydney](https://www.igssyd.nsw.edu.au/) | Brief welcome followed by dated news/open mornings. Adapt only with real maintained updates. |
| 7 | [Greenhill School](https://www.greenhill.org/) | Visit, apply and FAQs alongside academic divisions/support. Keep parent questions prominent. |
| 8 | [Brentwood School](https://www.bwscampus.com/) | Admissions and academics grouped by division. Adapt hierarchy without assuming multiple campuses. |
| 9 | [NY Preschool & Kids Club](https://nypreschoolandkidsclub.com/) | Tour/programme actions beside early-years introduction. Adapt for ECDE only; Grok URL redirects here. |
| 10 | [Stepping Stone School](https://www.steppingstoneschool.com/) | Programme ages and concerns such as educators, safety and routines. Use as questions for approved ECDE information. |
| 11 | [Winchester College](https://www.winchestercollege.org/) | Existing library entry with visits, term dates, calendar and contact. Adapt practical navigation, not boarding content. |
| 12 | [UMS-Wright Preparatory School](https://ums-wright.org/) | Concise promise, school themes and tour route. Use only approved Kwa Njenga themes and evidence. |

Kirawa Road School's live page timed out; Melbourne Girls Grammar was inaccessible through the web tool. Current visual styling, motion and phone interactions remain unverified.

## 5. Authentic Kwa Njenga media research and permissions

Strong public leads explicitly identify **Kwa Njenga Primary School in Mukuru kwa Njenga, Nairobi**:

- [NABU's 2023 visit](https://www.nabu.org/news/nabu-team-s-kwa-njenga-school-visit) describes the school and includes editorial photos. The text establishes association, not a reuse licence.
- [DVIDS's 2025 expansion report](https://www.dvidshub.net/news/544251/massachusetts-national-guard-expands-nairobi-school-marks-10-year-partnership-with-kenya) and an [image record](https://www.dvidshub.net/image/9227650/massachusetts-national-guard-expands-nairobi-school-marks-10-year-partnership-with-kenya) identify the school/event. Some records have public-domain labels and courtesy credits. [DVIDS's notice](https://www.dvidshub.net/about/copyright) warns of third-party interests and that posting does not waive people's privacy rights.
- [Kenya News Agency's expansion report](https://www.kenyanews.go.ke/kwa-njenga-primary-school-receives-us-funded-facelift/) appeared in search results, but direct opening timed out. Its images and unconfirmed details are not cleared.
- The application's Safaricom Foundation URL and a constituency project page returned access errors; they remain research leads.

No video was confidently identified, opened and cleared as genuine reusable school footage. Do not substitute media from **Gramojoy Pre & Primary**, **Our Lady of Nazareth**, **Mukuru Kwa Njenga Community School**, or another institution merely located in the settlement. Image-search descriptions alone were not treated as identity, rights or visual proof.

**Acquisition plan:** commission a school-managed shoot: real campus/learning-space hero, classroom materials, approved teaching moments, staff portraits where appropriate and wayfinding. Prefer a still at launch. For each asset, record school/location confirmation, date, photographer/rightsholder and licence, people shown, guardian consent where required, school approval, approved caption/crop, intended pages and removal procedure. Store originals and consent records securely **outside the public Git repository**; use only optimised approved derivatives. Avoid learner names, records, timetables and identifying image metadata.

The [Kenya Copyright Board's advisory](https://copyright.go.ke/sites/default/files/downloads/Advisory%20on%20use%20of%20third%20party%20photographs.pdf) distinguishes photographer rights from depicted people's image rights. [ODPC recorded-media guidance](https://www.odpc.go.ke/wp-content/uploads/2025/11/ODPC-%E2%80%93-GUIDANCE-NOTES-for-Processing-on-Publications-of-Recorded-Media.pdf) addresses parent/guardian consent, purpose and withdrawal for identifiable minors; [children's-data guidance](https://www.odpc.go.ke/wp-content/uploads/2025/11/ODPC-%E2%80%93-Guidance-Note-for-Processing-Childrens-Data.pdf) calls for heightened safeguards. Permission to redesign and online visibility do not establish copyright, privacy or publication clearance. The school's responsible data-protection lead should confirm the final process.

## 6. Three distinct visual design directions

All colours are **provisional proposals**, not school brand facts. Measure final contrast. Use no more than two primary type families and approved authentic media.

### A. Courtyard & Community — recommended

**Character:** grounded, warm and credible across early years through junior learning; warm paper, generous margins, editorial headings and calm photography. **Colours:** forest ink #183F3B for headings/actions; warm chalk #F7F4EB and white #FFFFFF for reading; soft sage #DDE9E2 for section variation; sun gold #E8B353 and clay #B45F42 as small accents. **Type:** Fraunces for short display headings, Manrope for body/UI. **Imagery:** real spaces, teachers, materials and approved learning moments; hero text on a solid panel beside the image. **Motion:** restrained fades and clear hover/focus states, with no essential autoplay or hidden content. **Risk:** may feel quiet without good photography; use genuine detail and a simple graphic motif.

### B. Learning in Colour

**Character:** modular and lively, with age-appropriate energy concentrated in ECDE. Numbered programme cards and coloured wayfinding, not cartoons. **Colours:** deep cobalt #214E87, sky #D8E9F3, white #FFFFFF, tangerine #E8745B, sunflower #F2C14E and graphite #202D37. **Type:** Source Serif 4 for selected headings, Nunito Sans for UI/body. **Imagery:** approved classroom projects, hands at work and stage-specific moments. **Motion:** small card transitions, no essential auto movement, reduced-motion support. **Risk:** too much saturation could make Junior School feel childish; enforce strict colour roles.

### C. Modern Civic

**Character:** documentary and institutionally precise; typographic grid, whitespace, architectural images and factual captions. **Colours:** graphite blue #172B35, ivory #F6F5F0, teal #0F7777, pale stone #E6E3DC, copper #BE7754 and white #FFFFFF. **Type:** IBM Plex Serif and IBM Plex Sans. **Imagery:** actual buildings, educators and documented stories. **Motion:** nearly static, with clear state changes. **Risk:** could feel too formal for ECDE or austere with limited media.

**Recommendation:** A balances warmth and trust, accommodates all confirmed stages, gives genuine photography room and suits modest mobile connections. B may inform an ECDE subsection; C may inform practical pages. Do not combine them indiscriminately. School brand approval, colour contrast, English/Kiswahili font coverage and licensing remain to be checked.

## 7. Proposed homepage architecture

First-screen questions: **Which school is this? What learning is offered? How do I reach it?** Never fill gaps with sample facts.

| Order | Section | Desktop, phone and content gate |
|---:|---|---|
| 1 | Header | Approved name/mark, short menu, direct contact; accessible phone menu keeps contact close. |
| 2 | Welcome hero | Solid chalk text panel beside approved photo; precise approved headline, brief introduction, Explore Learning and Contact/Visit. Stack text first on phones; still is enough. |
| 3 | Learning paths | Three cards for confirmed Pre-Primary, Primary and Junior School; brief approved descriptions and real page links. Stack without horizontal scroll. |
| 4 | Our school | Brief verified introduction and approved image; no invented mission/history/statistics. |
| 5 | Learning in action | One real, dated, approved activity and factual caption; omit if material or permission unavailable. |
| 6 | Family's next step | Level → real joining process → contact; requirements/fees only if applicable and approved. |
| 7 | Notices and school life | Real dated items only with a maintenance owner; omit sample/empty content. |
| 8 | Contact and visit | Verified phone/email, hours, address/gate and truthful enquiry; directions work without map embed. |
| 9 | Footer | Official identity/contact, page links, approved privacy and official socials only. |

Alternate chalk, white and occasional sage; forest ink anchors key moments, gold/clay remain accents. Phone reading order and actions must not rely on hover, video or horizontal scrolling.

## 8. Navigation and page architecture

Routes and labels await official naming and confirmed offerings.

| Route | Purpose | Gate |
|---|---|---|
| / | Identify school, route users, offer contact. | Approved name/copy/media. |
| /our-school | Verified identity, location, history, leadership introduction. | School-approved facts/images. |
| /learning | Confirmed level overview. | Confirm scope/names. |
| /learning/pre-primary | ECDE experience and parent questions. | Confirm provision/terminology. |
| /learning/primary | Primary overview, lower/upper sections if useful. | Confirm grades/curriculum. |
| /learning/junior-school | Junior learning and transitions. | Confirm name/offering. |
| /joining | Actual process, eligibility, requirements, dates, FAQs. | Approved process; label provisional. |
| /contact | Verified channels, hours, location, enquiry. | Real endpoint/gate. |
| /privacy | Approved notice for data collection. | Approval before forms. |

Add /school-life only with approved stories/media; add /news and detail routes only with real dated updates and a staff owner. Add a For Families area when term dates/documents can be maintained. Do not create an empty portal or decorative language switch. A Kiswahili version needs complete reviewed translations and an owner.

**Primary menu:** Our School; Learning and its stage paths; Joining; School Life when ready; Contact. Provide current-page indication, actual links, accessible disclosures and a useful 404. Separate factual content from layout for school review.

## 9. Accessibility, responsiveness and performance

Target **WCAG 2.2 AA principles** and verify in a browser; source inspection is not conformance. See the [W3C standard](https://www.w3.org/TR/WCAG22/).

- **Reading/navigation:** skip link, semantic landmarks/headings, descriptive links, visible focus, meaningful alt text, no hover-only menu or motion-dependent information.
- **Legibility:** measured contrast, readable labels, zoom enabled, persistent form labels/errors. Test enlarged text and reflow at an equivalent 320 CSS-pixel width.
- **Dialog/forms:** prefer a dedicated contact page. If a modal remains, move focus in, contain it, close with Escape and return focus per the [W3C dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Claim delivery only after a real response.
- **Media/motion:** still image carries hero meaning; honour reduced motion; meaningful video needs control and appropriate captions/transcript. No essential text hidden until scroll.
- **Responsive checks:** narrow/large phones, tablets, laptops/wide screens, zoom, keyboard, reduced motion, lower-powered phone and slow connection. Check menu, crop safety, cards, contact and no two-direction scroll.
- **Performance:** target p75 mobile and desktop LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 when field data exists per [Web Vitals](https://web.dev/articles/vitals). These are not current results. Use responsive image sources/dimensions, prioritise the hero still, lazy-load lower media/maps and limit fonts per [responsive-image guidance](https://web.dev/articles/serve-responsive-images).

After implementation, run typecheck/build, route/form smoke tests and accessibility tooling; manually verify keyboard, screen reader, visual design and content.

## 10. Content verification and publication blockers

Use the [approval register](CONTENT_APPROVAL_REGISTER.md). Before public indexing or release: approve official name, level names, brand, history/mission and programme claims; remove or verify statistics, quotation, activities and events; clear genuine media with copyright, learner/guardian and school permissions; verify phone, email, hours, address and exact gate; connect a real school-controlled enquiry route or provide truthful direct contact, with approved privacy notice; ensure dated news has an owner; link only official socials; conduct browser, accessibility, performance, link and metadata checks. Public reporting supports research but does not replace current school approval.

## 11. Phased roadmap and GitHub PR boundaries

This is a **future proposal**. No code, commit, push, PR, merge or deployment was performed for this report. Keep PRs focused and based on an accepted base, with phone/desktop screenshots and test results for UI changes. Obtain separate authorization for Git/release actions. Retain pnpm and the current framework.

| PR | Scope | Gate |
|---:|---|---|
| 1 | Truthful unpublished prototype: remove invented content, false forms, generic links, real-campus claims for generated media and premature indexing. | No deceptive action or unsupported public claim. |
| 2 | Shared architecture: split App.tsx, routes, content layer, layout/navigation, metadata and 404. | Direct routes, phone menu, keyboard paths work. |
| 3 | Approved design system: tokens, type, spacing, controls, image treatment, header/footer. | Contrast, narrow layout, zoom and visual review pass. |
| 4 | Homepage: approved sequence and truthful copy/imagery or unpublished review state. | Parent finds level/contact quickly; no broken CTA. |
| 5 | Learning overview and confirmed level pages. | School approves names, grades, copy/assets. |
| 6 | Joining, contact and privacy with actual process/channel/directions. | Delivery/privacy tested or direct contact works. |
| 7 | School life/news only with content and maintenance owner. | Every story/date/asset approved; omit otherwise. |
| 8 | Release quality: browser/device QA, accessibility, performance and search/release configuration. | Build, preflight, critical journeys, approvals and stakeholder review pass. |

No CMS or framework migration without operational need. A merged PR does not imply deployment approval.

## 12. Recommended first implementation phase

**Phase 1: make the homepage truthful and clearly unpublished** (proposed PR 1). It can proceed before new photography or a form backend arrives.

Scope: remove invented ratio/percentage, quotation and sample events; stop labelling generated media as real campus; remove animated-still footage claim; remove false visit/newsletter success; remove generic Instagram/placeholder privacy actions; prevent review indexing. Preserve a coherent provisional experience without invented replacement copy.

**Acceptance criteria:** all displayed school facts have approval or are excluded; no action implies unsent data was delivered; no generated media is presented as authentic; actions have honest destinations; review remains unpublished/unindexed; typecheck, build and relevant preflight audit pass after implementation; reviewer checks phone/desktop results. Implementation awaits separate authorization.

## 13. Evidence ledger and limitations

| Evidence level | What was established |
|---|---|
| **Directly verified locally** | Branch/clean status at audit time; app source, CSS, packages/assets, project documents; library README/catalog/inbox/Grok/patterns; five specified screenshots and current hero image viewed. |
| **Accessible website text/structure** | Navigation/sections of twelve ranked school sites; NABU/DVIDS school identification; DVIDS, ODPC and Kenya Copyright Board notices. Text does not prove visual design or interaction. |
| **Partial/inaccessible** | Kirawa timed out; Melbourne Girls Grammar inaccessible; KNA direct open timed out; Safaricom Foundation and constituency pages returned errors. Search snippets are weaker evidence. |
| **Not verified** | Reference desktop/mobile visuals/motion; app browser rendering, accessibility, Core Web Vitals; rights to public media; official approval of name, levels, copy, contact, gate or brand. No reusable genuine school video confirmed. |
| **Proposal/inference** | Three visual directions, homepage/routes, PR plan and first phase are recommendations, not school facts or approvals. |

**Change boundary:** this Markdown report is the only authorised repository change. Application code, shared library, dependencies, Git configuration and other documents remain untouched.

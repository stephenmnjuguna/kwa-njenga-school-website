# Kwa Njenga School: rendered reference review

**Inspection date:** 13 November 2026 (Africa/Nairobi)  
**Method:** Microsoft Edge controlled with the installed Playwright CLI in the dedicated `school-research` session. Desktop viewport: **1440 × 900**; narrow mobile viewport: **390 × 844**. Screenshots were opened and examined as images, including the existing Walker captures. Page scrolling, visible menus, overlays, and responsive states were inspected where access allowed. No forms were submitted.  
**Artifact location:** `F:\WebProjects\website-visual-research\`. Every screenshot filename below is relative to this directory. Browser scripts and CLI artifacts remain there too; none were placed in the school application or the shared library.  
**Inputs:** `docs/KWA_NJENGA_DESIGN_AUDIT.md`, `docs/DESIGN_REFERENCE_EVIDENCE.md`, the shared library's `references/INBOX_LINKS.md`, `references/GROK_CANDIDATES_2026-11-13.md`, relevant `CATALOG.md` entries, reference notes, patterns, and accessible image files. The earlier reports largely evaluated source text; observations below are from rendered Edge states unless explicitly labeled as earlier text evidence.

## Decision

Keep the audit's **Courtyard & Community** direction, but make it more specific: an honest, welcoming **school-place editorial** site with clear parent tasks. Lead with a verified photograph of the actual school or pupils, a readable headline on a solid or reliably shaded surface, and immediate **Visit / Enquire** actions. Put learning stages, school life, admissions steps, location, and contact in a conventional **vertical** sequence. Use restrained warm paper, deep teal or ink, and one warm action color; the exact palette must be checked against the school's approved identity. Pair an expressive but readable display face with a simple interface face. Use real, approved photographs with deliberate mobile crops.

This recommendation is grounded in the best accessible examples: Kenya Excellent Centre's locally relevant parent information and learning-stage labels; Testimony's direct Kenyan school pathways; Stepping Stone's warm age-based story; Brentwood's menu disclosure; Sevenoaks' concrete next-step cards; UMS-Wright's human-scale photography; and Rodriguez Musical's text-first split composition. The local prototype already has useful color, type, page rhythm, and a vertical structure. The next design pass should refine that structure and replace unverified material, rather than replace the entire experience. Do **not** turn horizontal scrolling into primary navigation. A small optional carousel should never be the sole way to discover a programme or essential fact.

### Priority design decisions supported by the rendered evidence

1. **Lead with the real school.** The strongest photographs show actual people, place, and activity with enough context to understand the school. The prototype's current hero media is identified in the audit as generated; it cannot serve as evidence of the campus. Obtain approved, verified photography and provide a text-led fallback until available.
2. **Make parent tasks visible early.** Present a short school introduction, learning stages, how to visit or enquire, practical location/contact, and verified admissions information. Kenya Excellent Centre and Testimony show the value of clear programme names; Sevenoaks shows practical next-step cards. Avoid copied claims, statistics, events, quotes, or third-party identity.
3. **Use a compact mobile menu.** Brentwood's accordion shows how to disclose detail, while Stepping Stone's plain menu shows how little navigation can be needed. Kwa Njenga needs a few legible destinations and a persistent way to reach Visit/Enquire; it does not need a large independent-school taxonomy.
4. **Keep content visible without animation.** Walker's motion-heavy desktop export and the local prototype's initially blank full-page exports show how screenshots and, potentially, users can lose sections when content waits for scroll-triggered reveals. Motion should enrich already visible content, honor reduced-motion preferences, and never gate essential information.
5. **Limit interruption.** Several sites lost most of the first mobile viewport to promotional or cookie layers. The primary school message and first action must remain usable. Avoid unverified urgency and stale date-based popups.

## Inspection and evidence limits

The named Edge session was used for live websites. First-screen and full-page captures were attempted at both viewport sizes; a scrolled state was also saved for most accessible sites. Full-page screenshots are **not** a reliable inventory of animation-driven or lazy-loaded content: some exports contain white gaps, repeated frames, or content that appeared only after incremental scrolling. Those cases are called out below. Site access, not a claim of overall site quality, determined how much could be reviewed. No formal keyboard, screen-reader, contrast-ratio, Web Vitals, or network-performance audit was run. Accessibility and performance notes below are visible concerns or measured viewport overflow, not certification results.

### Reference status at a glance

| Reference | Rendered access | Value for Kwa Njenga |
| --- | --- | --- |
| The Walker School | Partial: persistent promotional overlay; motion-heavy export | Learning-stage and family-action ideas, with strong motion cautions |
| Dunham School | Partial: branded loading splash persisted | Limited; underlying page could not be reliably observed |
| International Grammar School Sydney | Restricted by security page | No reliable visual model |
| Testimony School Kenya | Yes after automatic browser check | Strong Kenyan stage and admissions information |
| Brentwood School | Yes | Strong disclosure and responsive menu model |
| Greenhill School | HTTP 403 security check | No reliable visual model |
| Kent College | Partial: event and consent overlays | Age labels and parent shortcuts, with interruption cautions |
| Sevenoaks School | Yes after closing operational notice | Concrete next-step cards and expressive typography |
| Stepping Stone School | Yes | Warm early-years visual structure |
| Worcester Academy | Partial: overlays and broken-looking rendered state | Cautionary rather than suitable visual model |
| Kenya Excellent Centre | Yes | Strong local-context information architecture |
| UMS-Wright | Yes | Human-scale hero and tour action |
| Winchester College | Partial: full-page captures unavailable | Editorial hierarchy and useful diary links |
| New York Preschool and Kids Club | Yes; redirected | Early-years programme cards and clear actions |
| Gordonstoun | Partial: notice and consent layers | Limited; imagery and long-form layout visible |

## School references

All references in this section were inspected on **13 November 2026**. “First” means the 1440 × 900 or 390 × 844 viewport capture; “full” means the browser's full-page export, where it completed. Filenames listed are the key evidence files; additional exploratory captures remain in the same research folder.

### 1. The Walker School

- **URL / destination:** <https://www.thewalkerschool.org/> → same URL. **Status:** accessible, but a “Join us for 2026-27” promotional layer persisted over the first screen; the new mobile full-page export timed out. The earlier `walker-mobile.png` full-page capture was available and visually inspected.
- **Desktop:** The first view has a large children-at-school photograph behind the washed promotional layer. A separate existing capture shows the theatrical “WALKER WORKS” composition: burgundy field, student cutout, large type, and video/image area. The new desktop full export is largely white because the page relies on scroll-driven rendering; it is not evidence that those sections are empty.
- **Mobile:** The earlier full capture shows vertical school-stage cards, activities, school facts, and an admissions area. The new first screen is dominated by the promotion and a cropped photograph. The content hierarchy is more readable when stacked than in the motion-driven desktop state.
- **Navigation / interaction; scroll / motion:** The promotion intercepted an attempted mobile menu click. Escape and an outside click did not close it in this session. A wheel event moved the underlying page while the layer remained. Desktop section transitions and likely horizontal-feeling movement require extra state captures; the full export alone is misleading. No menu structure was verified.
- **Transfer / fit / concerns:** Adapt the idea of distinct learning stages and plain Inquire/Visit family actions. The large overlay and motion-dependent sections would make orientation and content access harder. Preserve ordinary vertical page scrolling for Kwa Njenga.
- **Screenshots:** `walker-desktop-first-new.png`, `walker-desktop-full.png`, `walker-desktop.png`, `walker-mobile-first-new.png`, `walker-mobile.png`, `walker-desktop-wheel1.png`.

### 2. Dunham School

- **URL / destination:** <https://www.dunhamschool.org/> → same URL. **Status:** partial. A white branded splash reading “EDUCATING THE MIND AND THE HEART FOR CHRIST” remained in first-screen and later mobile captures; the mobile full export timed out.
- **Desktop:** The full-page export exposes student cutouts, a “TIGER NATION” area, experience buttons, partner marks, and footer beneath or after the splash. This does not establish that a normal visit reaches them reliably.
- **Mobile:** The splash still occupied the narrow viewport after waiting; the body could not be judged as a normal rendered experience.
- **Navigation / interaction; scroll / motion:** Underlying links were present in page text, but navigation and menu behavior were not visually verified. The splash prevented meaningful scroll and transition assessment. The session reported many browser console errors and warnings; their causes were not established.
- **Transfer / fit / concerns:** A strong identity statement and student-centered images are possible general ideas, but neither the Christian identity nor US school branding suits Kwa Njenga. Treat this as limited evidence, not a preferred model. A persistent splash is a visible access and perceived-performance concern.
- **Screenshots:** `dunham-desktop-first.png`, `dunham-desktop-full.png`, `dunham-mobile-first.png`, `dunham-mobile-later.png`.

### 3. International Grammar School Sydney

- **URL / destination:** <https://www.igssyd.nsw.edu.au/> → same URL. **Status:** restricted. The browser rendered a security message: “We couldn’t verify the security of your connection. Access to this content has been restricted.” No restriction was bypassed.
- **Desktop:** A purple logo/header, navigation, search, and Apply control are visible; the main content is blocked by the security state and a broad blank area.
- **Mobile:** Colored circular navigation links and the blocked-content message are visible. The error text clips at the narrow width. The footer appears beneath an otherwise unreviewable page.
- **Navigation / interaction; scroll / motion:** Normal navigation, page sections, and animation could not be verified. The mobile clipping is a concern for the error state only.
- **Transfer / fit / concerns:** No image, story, or motion treatment should be inferred from this restricted result. Do not use it as design evidence for Kwa Njenga.
- **Screenshots:** `igs-desktop-first.png`, `igs-desktop-full.png`, `igs-mobile-first.png`, `igs-mobile-full.png`.

### 4. Testimony School Kenya

- **URL / destination:** <https://testimonyschool.sc.ke/> → same URL. **Status:** accessible after an automatic “Checking your browser” screen cleared without intervention. Initial desktop captures document that check; later loaded desktop and mobile captures document the site.
- **Desktop:** A white navigation bar carries the school identity, About Us/Academics/Campus Life links, and a red Apply Now button. The loaded hero is a dark navy field with oversized white and blue “Where Faith Meets Excellence” text, a concise statement, Apply for 2026 / Explore Our School actions, and an image of the school building below. The dark-to-light contrast produces a strong hierarchy.
- **Mobile:** The headline and actions stack; numbered learning-stage sections run down the page (Playgroup & ECDE through Senior Secondary), followed by about, facts, and contact material. A privacy panel covers a substantial part of both the first and scrolled mobile viewport.
- **Navigation / interaction; scroll / motion:** The mobile menu opens as a white full-screen list: Home, Admission, Academics, About Us, Campus Life, Events, Blog, Contact. The page scrolls vertically; no primary horizontal navigation was observed. A floating WhatsApp action stays visible. The cookie panel partially obscures menu/actions.
- **Transfer / fit / concerns:** The clearest transferable idea is explicit Kenyan learning-stage and admissions language. Use Kwa Njenga's verified stage names and contacts only. The large consent panel, very large type, faith statement, and 2026 urgency are site-specific or potentially obstructive.
- **Screenshots:** `testimony-desktop-first.png`, `testimony-desktop-full.png`, `testimony-desktop-top-loaded.png`, `testimony-desktop-loaded.png`, `testimony-mobile-first.png`, `testimony-mobile-full.png`, `testimony-mobile-menu.png`.

### 5. Brentwood School

- **URL / destination:** <https://www.bwscampus.com/> → same URL. **Status:** accessible; first views included a cookie panel.
- **Desktop:** A rich blue masthead and large white MENU block sit over school-building photography. Below are a pale introductory section with oversized display lettering, twin activity photographs, testimony/news cards, values, a dark leadership section, and footer. Image-led sections alternate with generous white space.
- **Mobile:** The opening media crops to a child at work; headline and content stack vertically. The consent panel initially covers much of the lower viewport. Subsequent sections retain image emphasis but become long and scroll-based.
- **Navigation / interaction; scroll / motion:** The mobile menu opens as a navy full-screen accordion. About Us, Admissions, Academics, Arts, Athletics, BCIL, Community, Giving, and Alumni appear as large rows. Expanding Admissions reveals West Campus K–5, East Campus 6–12, Affording BWS, and Getting to Campus. Vertical scrolling is conventional; no horizontal primary movement was observed.
- **Transfer / fit / concerns:** The progressive menu is useful if Kwa Njenga later has enough verified pages to warrant nesting. The current school needs far fewer categories. Strong contrast and imagery help orientation; the oversized menu and consent panel consume scarce mobile space.
- **Screenshots:** `brentwood-desktop-first.png`, `brentwood-desktop-full.png`, `brentwood-desktop-scroll.png`, `brentwood-mobile-first.png`, `brentwood-mobile-full.png`, `brentwood-mobile-menu.png`, `brentwood-mobile-admissions-menu.png`.

### 6. Greenhill School

- **URL / destination:** <https://www.greenhill.org/> → same URL. **Status:** HTTP 403 security check. A repeat visit produced the same “Establishing a secure connection” page. The restriction was not bypassed.
- **Desktop / mobile:** Both viewport sizes show the security state rather than school design; the full-page exports likewise show no usable site sections.
- **Navigation / interaction; scroll / motion:** Unverifiable. No menu or normal page behavior was accessible.
- **Transfer / fit / concerns:** No visual recommendation is based on this reference. Its appearance here records the attempted rendered inspection and access limitation.
- **Screenshots:** `greenhill-desktop-first.png`, `greenhill-desktop-full.png`, `greenhill-mobile-first.png`, `greenhill-mobile-full.png`.

### 7. Kent College

- **URL / destination:** <https://www.kentcollege.com/> → <https://kentcollege.com/>. **Status:** accessible but heavily obstructed by an open-event popup and consent panel. The desktop full-page capture timed out; the mobile full export completed but is exceptionally long.
- **Desktop:** A very large pink page title appears above the actual header. Behind the overlays are editorial image/story sections and a useful school-stage header: Garden Cottage Nursery 0–3, Junior 3–11, Senior 11–16, and Sixth Form 16–18. Book a Visit and For Parents are visible shortcuts. The popup has the strongest visual weight, displacing the school's first message.
- **Mobile:** The cookie consent panel fills most of the first screen. After rejecting it, the event popup still obscured the underlying page and menu. The narrow layout has a long, difficult-to-survey page.
- **Navigation / interaction; scroll / motion:** A Menu control was activated, but the event popup remained over it; the actual menu contents could not be read reliably. The site scrolls vertically where accessible. Animation detail could not be isolated from the overlays and very long export.
- **Transfer / fit / concerns:** Clear age labels and parent-specific shortcuts are useful. Copy neither the UK school-stage labels nor the stacked promotional layers. The interruption is a visible mobile usability concern; menu behavior remains unverified.
- **Screenshots:** `kent-desktop-first.png`, `kent-desktop-scroll.png`, `kent-mobile-first.png`, `kent-mobile-full.png`, `kent-mobile-menu.png`, `kent-mobile-menu-uncovered.png`.

### 8. Sevenoaks School

- **URL / destination:** <https://www.sevenoaksschool.org/> → same URL. **Status:** accessible. A dated operational notice about an Outlook outage initially covered the page; its close control worked, allowing clean inspection.
- **Desktop:** The long page uses vivid teal, purple, lime, and red blocks, large editorial display type, generous whitespace, and strong photographic sections. The “Where next?” area presents practical cards for fees, visits/open mornings, and meeting the headmaster. The color and type give sections clear identities.
- **Mobile:** With the notice closed, a large teal editorial message and faint crest occupy the first view. The colored sections and cards become a conventional vertical stack. Large type remains expressive, though some first-screen space is spent before practical information appears.
- **Navigation / interaction; scroll / motion:** The mobile menu opens as a navy full-screen list with large white rows and chevrons, including About, Admissions, Academic, and Pastoral. The page moves vertically; no horizontal primary navigation was observed. The operational notice is a usable pattern only when timely and actively maintained.
- **Transfer / fit / concerns:** Adapt the practical next-step-card idea and confident section hierarchy. The very saturated palette and extensive institutional taxonomy would overpower Kwa Njenga's smaller content set. Time-sensitive notices need ownership and expiry; they should not become permanent overlays.
- **Screenshots:** `sevenoaks-desktop-first.png`, `sevenoaks-desktop-full.png`, `sevenoaks-desktop-scroll.png`, `sevenoaks-mobile-first.png`, `sevenoaks-mobile-full.png`, `sevenoaks-mobile-clean.png`, `sevenoaks-mobile-menu.png`.

### 9. Stepping Stone School

- **URL / destination:** <https://www.steppingstoneschool.com/> → same URL. **Status:** accessible; a cookie panel initially covered the lower mobile view.
- **Desktop:** A warm cream split hero uses a large serif heading with teal emphasis, a direct Programs by Age action, and a lively child/photo collage. Enroll Now and Find a School sit in the header. Below are pastel proof cards, image-and-text curriculum sections, community material, and tour information. The composition feels approachable without sacrificing hierarchy.
- **Mobile:** The split hero stacks cleanly, keeping its display type, age action, and photographs. The rest of the page is a long but orderly vertical series of cards and images. The first screen was crowded by consent controls until they were rejected.
- **Navigation / interaction; scroll / motion:** The mobile menu is a plain white full-screen list: Why, Programs & Curriculum, Camps & Events, Resources, search, and two action buttons. No essential horizontal primary movement was observed. Any photo or card motion was secondary to the vertical document flow.
- **Transfer / fit / concerns:** Strong early-years inspiration: approachable typography, child-scale photography, age-based entry, and spacious stacking. Kwa Njenga should use its own verified stages and single-school context; avoid unverified “#1” or chain-school claims. Check photo crops and consent coverage on mobile.
- **Screenshots:** `steppingstone-desktop-first.png`, `steppingstone-desktop-full.png`, `steppingstone-desktop-scroll.png`, `steppingstone-mobile-first.png`, `steppingstone-mobile-full.png`, `steppingstone-mobile-menu-open.png`.

### 10. Worcester Academy

- **URL / destination:** <https://www.worcesteracademy.org/> → same URL. **Status:** partially rendered under a central event popup and cookie panel; menu access was not reliable in the observed state.
- **Desktop:** The first view showed a blurred/pink-washed page behind an event invitation, with little usable school story. The scroll and full captures showed large blank or washed regions and overlapping content. The popup advertised a May 21 spring session even though the inspection was in November; whether it represented stale production content or a session-specific artifact was not resolved.
- **Mobile:** The event card and consent layer took most of the first screen. Later captures showed a large maroon blank region and text/footer collisions. Measured desktop document width was 1512 px against a 1440 px viewport; mobile document width matched 390 px.
- **Navigation / interaction; scroll / motion:** The overlays prevented dependable menu and transition inspection. Vertical scroll was possible, but the rendered state did not support a confident layout reading.
- **Transfer / fit / concerns:** This is a cautionary example for popup priority, date maintenance, and desktop overflow, not a suitable visual blueprint. The observation does not establish how the site appears to every visitor or browser.
- **Screenshots:** `worcester-desktop-first.png`, `worcester-desktop-full.png`, `worcester-desktop-scroll.png`, `worcester-mobile-first.png`, `worcester-mobile-full.png`, `worcester-mobile-scroll.png`.

### 11. Kenya Excellent Centre

- **URL / destination:** <https://www.keskenya.com/> → same URL. **Status:** accessible with complete desktop and mobile captures.
- **Desktop:** Cream, navy, and orange form a practical system. The top bar exposes contact details, location, and hours; the main header carries broad navigation. A campus-building photograph and dark overlay frame the school name and Apply/Explore actions. Further down are an about section with student imagery, vision and achievement blocks, ECDE/Primary/Junior Secondary/Islamic Curriculum programme tiles, gallery, admissions, contact, and footer.
- **Mobile:** Hero, actions, and four compact stats stack naturally. Programme and benefit cards appear as horizontally swipeable rows, with a partial adjacent card and “Swipe to see more” prompt. Other sections retain a vertical page flow. The narrow menu opens as a right drawer with search, Call Us/WhatsApp, links, and Apply.
- **Navigation / interaction; scroll / motion:** The site uses ordinary vertical document scrolling; horizontal card rows are secondary. The drawer keeps practical contact actions near navigation. No claim is made about unobserved carousel keyboard behavior or performance.
- **Transfer / fit / concerns:** This is one of the best information-architecture references for a Kenyan family: stage names, admissions, location, and direct contact. For Kwa Njenga, place every essential programme in the vertical flow rather than requiring swipe. Do not transfer another school's statistics, imagery, results, curriculum offerings, or details without verification.
- **Screenshots:** `kes-desktop-first.png`, `kes-desktop-full.png`, `kes-desktop-scroll.png`, `kes-mobile-first.png`, `kes-mobile-full.png`, `kes-mobile-menu.png`.

### 12. UMS-Wright Preparatory School

- **URL / destination:** <https://ums-wright.org/> → same URL. **Status:** accessible with desktop, mobile, scroll, and menu captures.
- **Desktop:** A full-width photograph of an educator and pupil supports a large white serif promise, “A Clear Path for Potential,” and a visible Schedule a Tour action. Four foundation words—Mind, Body, Spirit, Character—anchor the lower hero. Scrolling reveals a very large red introductory section and subsequent school stories.
- **Mobile:** The hero crops to the teacher and younger child, keeping human interaction central. The pillars and later content stack vertically. The red introductory block becomes long on a narrow screen; some images appeared blank or delayed in the full export, so the scrolled screenshots are more trustworthy for loaded content.
- **Navigation / interaction; scroll / motion:** The mobile menu opens as a solid red full-screen list of school areas and a denser secondary list. The page follows vertical scrolling. No primary horizontal interaction was seen; the menu's number of destinations is more than Kwa Njenga presently needs.
- **Transfer / fit / concerns:** A real human-scale photo paired with an explicit tour action is highly transferable. Keep text contrast reliable over photography and shorten institutional manifestos for a family scanning on mobile. Do not copy the school's values language or visual identity.
- **Screenshots:** `umswright-desktop-first.png`, `umswright-desktop-full.png`, `umswright-desktop-scroll.png`, `umswright-mobile-first.png`, `umswright-mobile-full.png`, `umswright-mobile-menu.png`.

### 13. Winchester College

- **URL / destination:** <https://www.winchestercollege.org/> → same URL. **Status:** accessible first and scrolled screens; full-page exports did not complete in the research run.
- **Desktop:** A dark cloister photograph with pupils on a lawn carries a large refined serif statement, “ORIGINAL THINKING SINCE 1382.” Admissions and employment shortcuts and small icon controls are visible. The next observed section uses large serif welcome text and an admissions feature. A cookie panel overlaps the initial view.
- **Mobile:** The photograph becomes a tall crop behind the serif statement; the cookie box occupies a notable lower area. The resulting first view is distinctive but dark, with practical information lower down.
- **Navigation / interaction; scroll / motion:** The mobile menu opened as a pale pink full-screen list: Home, Welcome, Admissions, Learning, Extracurricular, School Life & Boarding, Employment, News, Contact, plus diary links such as Term Dates and School Calendar. Vertical scrolling was observed; deeper transitions and the full document were not verified.
- **Transfer / fit / concerns:** Strong editorial type and useful term-date links may inspire a school-specific hierarchy. The historic boarding-school tone, dark hero contrast, and heavy first-screen crop are poorly matched to Kwa Njenga. Dates and diary information should be included only if they can be maintained.
- **Screenshots:** `winchester-desktop-first.png`, `winchester-desktop-scroll.png`, `winchester-mobile-first.png`, `winchester-mobile-menu.png`.

### 14. New York Preschool and Kids Club

- **URL / destination:** <https://nykidsclub.com/> → <https://nypreschoolandkidsclub.com/>. **Status:** accessible; the redirect and resulting title “New York Preschool” were observed in Edge.
- **Desktop:** A white header with a colorful wordmark and Enroll Now/Request Info actions sits over a full-bleed caregiver/child photograph. Bold white and orange hero text, Book a Tour / See Programs buttons, and slideshow controls appear in the opening view. Three photographed programme cards and principle/testimonial sections follow.
- **Mobile:** The photo and text stack into a clear vertical sequence; programme cards and principle blocks remain legible. The first photo crop is emotionally effective, though image-overlay text requires careful contrast testing. Slideshow controls remain visible.
- **Navigation / interaction; scroll / motion:** A simple white mobile menu lists sections/dropdowns and repeats two large actions. Vertical page scrolling is primary; the hero slideshow is a secondary interaction. Measured document width exceeded both viewports by 12 px (1452/1440 desktop and 402/390 mobile), so slight horizontal overflow is visible in the browser measurements.
- **Transfer / fit / concerns:** Useful for ECDE photography, a concise two-action hero, and programme cards. It is an early-years reference, not a template for the full primary/junior-school offering. Avoid copied photography, branding, or chain-school messages; prevent the measured overflow in Kwa Njenga.
- **Screenshots:** `nypreschoolandkidsclub-com-desktop-first.png`, `nypreschoolandkidsclub-com-desktop-full.png`, `nypreschoolandkidsclub-com-desktop-scroll.png`, `nypreschoolandkidsclub-com-mobile-first.png`, `nypreschoolandkidsclub-com-mobile-full.png`, `nypreschoolandkidsclub-com-mobile-scroll.png`, `nypreschool-mobile-menu.png`.

### 15. Gordonstoun

- **URL / destination:** <https://www.gordonstoun.org.uk/> → same URL. **Status:** accessible only as a partially obstructed experience: a Microsoft Outlook notice and consent layer occupied the first views.
- **Desktop:** A very large lavender page title sits above image-led material, including a ship scene. The full export shows a long sequence of outdoor education stories, split image/text layouts, purple callouts, and footer, but also lazy-load or capture artifacts. The notice strongly competes with the page's story.
- **Mobile:** The operational notice and consent controls crowd the opening screen. The long image/story sequence stacks below, with some blank or repeated areas in the export; detailed hierarchy cannot be judged confidently from that file alone.
- **Navigation / interaction; scroll / motion:** The layers prevented a dependable menu inspection. Vertical scrolling exposed long-form sections, but detailed transitions and media playback were not verified. Full-page capture artifacts limit claims about exact section appearance.
- **Transfer / fit / concerns:** Broadly, contextual photography can support a school's values. The maritime/boarding narrative, purple identity, and overloaded first screen are not suitable models for Kwa Njenga. Treat this as partial evidence.
- **Screenshots:** `www-gordonstoun-org-uk-desktop-first.png`, `www-gordonstoun-org-uk-desktop-full.png`, `www-gordonstoun-org-uk-desktop-scroll.png`, `www-gordonstoun-org-uk-mobile-first.png`, `www-gordonstoun-org-uk-mobile-full.png`, `www-gordonstoun-org-uk-mobile-scroll.png`.

## Cross-industry visual checks and the shared library

These live sites were checked on **13 November 2026** at the same viewports. They offer compositional ideas, not school claims or media. The shared library was read only; its images, notes, and index were not changed.

### Rodriguez Musical

- **URL / destination:** <https://rodriguezmusical.com/> → same URL. **Status:** accessible; first, full, and scrolled captures completed at both sizes.
- **Desktop:** A restrained ivory split hero places a large serif promise on the left and supporting copy plus a direct action on the right, followed by a dark performance photograph. The live hero closely matches the accessible saved library screenshot tagged **REF-015**. It uses text and whitespace to establish meaning before the image.
- **Mobile:** The columns become a readable text-first vertical stack, with a wide action and image afterward. This confirms the split idea can survive a narrow viewport without sideways page travel.
- **Navigation / interaction; scroll / motion:** A conventional header and vertical page scroll were observed. The saved **REF-016** screenshot shows a “Three ways to get started” choice section, but that exact state was not confirmed in the current live homepage capture; treat it as a library observation, not live-site behavior.
- **Transfer / fit / concerns:** Adapt the text-first split and a small number of parent choices if they map to real tasks. Stage photography, performance claims, and brand assets are not reusable. Ensure the image does not push the first school action too far down mobile.
- **Screenshots:** `rodriguezmusical-com-desktop-first.png`, `rodriguezmusical-com-desktop-full.png`, `rodriguezmusical-com-desktop-scroll.png`, `rodriguezmusical-com-mobile-first.png`, `rodriguezmusical-com-mobile-full.png`, `rodriguezmusical-com-mobile-scroll.png`. **Library images viewed:** `media/inbox/Screenshot_20261105-191824.jpg` (REF-015) and `media/inbox/Screenshot_20261105-192119.jpg` (REF-016), under `F:\WebProjects\design-inspiration-library\`.

### Village Properties

- **URL / destination:** <https://villagesite.com/> → same URL. **Status:** accessible; first, full, and scrolled captures completed at both sizes.
- **Desktop:** A quiet header, muted beige/teal color, and broad aerial neighborhood photograph create a strong sense of place. Proof/stat cards and local office material appear below. The first image carries little explicit headline or action, leaving the visitor to infer the offer.
- **Mobile:** The photograph dominates the initial viewport, while identity and tasks appear later in a long vertical stack. A cookie layer further reduces visible context.
- **Navigation / interaction; scroll / motion:** The page scrolls conventionally; no horizontal primary flow was observed. The imagery does more orientation work than the visible text, which is risky for a school's admissions task.
- **Transfer / fit / concerns:** The sense of local place could inform an authentic campus-and-community photograph. Property search, real-estate statistics, and a photo-only school opening are unsuitable. If a location image is used, pair it with clear Kwa Njenga identity and a parent action.
- **Screenshots:** `village-desktop-first.png`, `village-desktop-full.png`, `village-desktop-scroll.png`, `village-mobile-first.png`, `village-mobile-full.png`, `village-mobile-scroll.png`.

**Other library/Grok comparisons.** Accessible saved screenshots for **REF-017** (a Duke-themed concept containing placeholder copy), **REF-002** (property-search hero), and **REF-024** (hospitality left rail) were visually examined. They support only general ideas: disciplined editorial spacing, a compact task selector, and a strong image/text rhythm. The Duke-themed item is a concept, not proof of a live school website. The property search controls and hospitality rail should not be copied as school UI, especially where they make the page feel sideways or consume the narrow viewport. Other Grok candidates retained from the earlier evidence report remain text candidates until a rendered state is available. No inference about inaccessible images or behaviors is used to support the recommendation.

## Local Kwa Njenga baseline, before any redesign

- **URL / destination:** <http://localhost:5173/> → same URL. **Status:** Vite server returned HTTP 200 and the prototype rendered in Edge on 13 November 2026. No application source was changed.
- **Desktop:** The site already has a coherent deep-teal and warm-orange identity, compact school header, serif “Grow with purpose” hero, a single-page navigation, and a clear visit action. The moody hero crop gives atmosphere but makes the place less legible. After actual incremental scrolling, the page reveals an introduction, learning-stage cards, school-life imagery, family steps, events, community, map, contact, and footer. The earlier audit identifies the hero/other media provenance and multiple factual claims as unresolved; a rendered image does not verify that it depicts the school.
- **Mobile:** The headline, action, cards, and later content stack vertically without measured document-width overflow at 390 px. The dark-teal mobile menu lists Our story, Learning, Life at Kwanjenga, Admissions, Visit us, and Plan a school visit. Long screenshots show a useful parent sequence, but small labels and broad, dark image areas may reduce scanning clarity on a phone.
- **Navigation / interaction; scroll / motion:** All major content is in a conventional vertical page. The menu links are same-page anchors. Initial full-page exports were mostly blank below the hero because reveal sections had not entered the viewport; after incremental scrolling they became visible in new full-page captures. This is direct evidence that capture tools and potentially some user conditions can miss essential content if opacity/visibility depends on scroll-triggered reveal. The problem merits a targeted accessibility/robustness check before launch; it is not proof of failure for every visitor.
- **Content and trust concerns:** The existing audit and approval register flag generated or unverified school media, numerical claims, events, quote, contacts, and enquiry behavior. Keep these as publication gates. Design polish cannot compensate for false school evidence or a success message that overstates delivery. The redesign should use a content-approved fallback wherever verification is pending.
- **Screenshots:** `kwa-before-desktop-first.png`, `kwa-before-desktop-full.png`, `kwa-before-desktop-after-scroll-full.png`, `kwa-before-desktop-y2800.png`, `kwa-before-mobile-first.png`, `kwa-before-mobile-full.png`, `kwa-before-mobile-after-scroll-full.png`, `kwa-before-mobile-menu.png`, `kwa-before-mobile-y2800.png`, `kwa-before-mobile-y4200.png`, `kwa-before-mobile-y5600.png`, `kwa-before-mobile-y7700.png`.

## Recommended original page direction

This is a design recommendation, **not** an implementation. Keep the existing site's useful identity and vertical flow while making the school easier to evaluate quickly:

| Page area | Recommended treatment | Evidence and guardrail |
| --- | --- | --- |
| First screen | Verified school photo beside or beneath a solid text area; short approved promise; Visit and Enquire actions | Human context at UMS-Wright and Stepping Stone, text-first balance at Rodriguez; preserve readable type and genuine school evidence |
| School snapshot | One plain-language paragraph on who/where the school serves, with verified location and contact | Kenya Excellent Centre's practical context; do not replace this with invented metrics |
| Learning | ECDE, primary, and junior-school pathways as vertically discoverable cards with approved stage names and next actions | Testimony and Kenya Excellent Centre; essential content must not require horizontal swipe |
| School life | A few captioned, approved activity photographs and short specific stories | Brentwood and UMS-Wright; avoid generic stock or unverified pupil imagery |
| Admissions | Simple steps, what a family should bring or expect if confirmed, visit/contact choices, transparent status | Sevenoaks' next-step cards and the clear family actions on several school sites |
| Navigation | Short desktop labels; compact mobile menu with clear Visit/Enquire access | Stepping Stone's plain menu and Brentwood's disclosure only where needed |
| Motion | Subtle transitions on visible content, with reduced-motion support | Walker and the local capture reveal why motion must not control essential visibility |
| Footer | Verified address, map destination, telephone/email or clearly labeled draft-only enquiry, useful school links | Kenyan school references and the local baseline; exact details require owner approval |

The final visual system should feel specific to Kwa Njenga's people and setting: warm, dignified, energetic, and easy for a parent on a phone. It should not borrow another school's crest, faith or boarding identity, photography, proprietary copy, code, or an unsupported statement of academic performance. The strongest improvement is the combination of **authentic evidence + clear learning and visit paths + dependable vertical reading**, with typography and spacing doing much of the visual work.

## Research completion and limitations

- Fifteen school references were attempted in rendered Edge; twelve provided at least some school-page evidence, while IGS Sydney and Greenhill were restricted and Dunham remained under a splash. Several of the twelve were only partially inspectable because of overlays or timed-out exports. Two cross-industry sites and the local prototype were also rendered and visually reviewed.
- Full first-screen and full-page screenshots at both widths were captured for most accessible sites. The exceptions are recorded per reference; “full” captures are interpreted alongside scrolled states where animation or lazy loading makes them unreliable.
- The browser's security checks at IGS Sydney and Greenhill, a temporary automatic check at Testimony, and popups/consent layers at several sites were not bypassed. Menus and transitions are described only where the captured state supported them.
- The research does not establish factual accuracy of any third-party claim, school-media rights, form delivery, content freshness, or launch readiness. Those require the school's own verification and approval.
- No application source, shared-library file, environment configuration, or third-party site data was changed. No software was installed, and no commit, push, merge, or deployment was performed.

### Additional exploratory captures

The per-reference lists above identify the main evidence. The remaining PNGs in the same research directory document scrolled positions, retries, or obstructed states and should be interpreted with the limitations above:

- **Walker:** `walker-desktop-escape.png`, `walker-desktop-outside-click.png`, `walker-desktop-return.png`, `walker-mobile-menu.png` (the promotional layer prevented a verified menu state).
- **Greenhill:** `greenhill-desktop-scroll.png`, `greenhill-mobile-scroll.png` (security state only).
- **Testimony:** `testimony-desktop-scroll.png`, `testimony-mobile-scroll.png`.
- **Brentwood:** `brentwood-mobile-scroll.png`.
- **Kent:** `kent-mobile-scroll.png`.
- **Sevenoaks:** `sevenoaks-mobile-scroll.png`.
- **Stepping Stone:** `steppingstone-mobile-scroll.png`, `steppingstone-mobile-menu.png` (use `steppingstone-mobile-menu-open.png` for the readable menu).
- **Kenya Excellent Centre:** `kes-mobile-scroll.png`.
- **UMS-Wright:** `umswright-mobile-scroll.png`.
- **Local baseline:** `kwa-before-desktop-scroll.png`, `kwa-before-desktop-y1400.png`, `kwa-before-desktop-y4200.png`, `kwa-before-desktop-y5600.png`, `kwa-before-mobile-scroll.png`, `kwa-before-mobile-y1400.png`.

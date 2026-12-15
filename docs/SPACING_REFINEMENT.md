# Kwa Njenga precision spacing refinement

Baseline: feature/school-design-revamp at 167253f. Existing untracked work was preserved. No commit, push, merge, reset, clean, deployment, new imagery, content changes, or dependencies.

## Findings and corrections

The import order is index.css, sections.css, blueprint.css, branding.css, editorial.css, visit-contact.css, typography-footer.css (main.tsx). Styles are global and unlayered. Later rules of equal specificity win; specific stage selectors also affect the cascade.

- Shared sections rendered with 86.4px padding per side at 1440px and 56px at 390px. Contact used 100.8px per side on desktop. Repeated padding declarations existed in index, sections, blueprint and editorial, including a dormant 84px mobile rule. Consolidated section padding in index.css with --space-section: clamp(40px, 4.45vw, 64px), and removed the conflicting declarations. Contact and next-step reuse the token.
- Added --space-composition: clamp(24px, 3.34vw, 48px) and --space-heading: clamp(24px, 2.23vw, 32px). Existing component rules consume these; no new override stylesheet.
- Contact had an 80px desktop gutter, 300.3px of contact rows, spacious heading/intro/note margins, and stacked mobile navigation groups. Reduced row padding from 16 to 12px and surrounding gaps while retaining 44px interactive targets. Link groups use two columns at 360px and above, and one at 320px. Map view remains 320px desktop and 280px at 390px; map metadata uses less padding. Contact columns finish almost together on desktop.
- Interior heroes used a 6:5 desktop image crop, a 40px breadcrumb margin, and an editorial 56px bottom rule that also overrode mobile spacing. The desktop image is now 3:2, breadcrumb margin is 24px desktop/20px mobile, and bottom padding is 40px desktop/32px mobile. Existing mobile image crops and typography are preserved.
- School Life combined a 74px chess offset, a tall 1.25 crop, 64px gutter and large copy/end margins. Retained a subtle 24px offset, used a 1.5 crop and tightened the existing margins.
- Welcome paragraphs stopped at 495px inside a wider column, increasing line count and apparent image separation. They now use up to 560px, with a 48px gutter and top alignment.
- Topic grids used 56px top margins; these now follow the 32/24px heading token. History row padding is 20px instead of 28px. ECDE note padding is 16px.
- Existing stage min-heights are already neutralized by the final editorial rules; the baseline cards were content-sized. Kept their equal-height desktop behavior and automatic CTA alignment. Did not remove intentional image sizes, the cinematic hero height (810px desktop/690px mobile), or the compact footer. Tall community/history sections carry substantial retained content.

## Page heights

Rendered CSS pixels; negative change means shorter. Desktop viewport 1440x900, mobile 390x844.

| Width | Route | Before | After | Change |
| --- | --- | --- | --- | --- |
| 1440 | / | 6567 | 6029 | -538 |
| 1440 | /contact | 1833 | 1583 | -250 |
| 1440 | /learning/ecde | 2311 | 2120 | -191 |
| 1440 | /learning/primary | 2044 | 1780 | -264 |
| 1440 | /learning/junior-school | 1978 | 1745 | -233 |
| 1440 | /our-school | 3700 | 3336 | -364 |
| 1440 | /school-life | 4502 | 4133 | -369 |
| 390 | / | 10265 | 9688 | -577 |
| 390 | /contact | 3118 | 2743 | -375 |
| 390 | /learning/ecde | 2877 | 2749 | -128 |
| 390 | /learning/primary | 2762 | 2642 | -120 |
| 390 | /learning/junior-school | 2658 | 2538 | -120 |
| 390 | /our-school | 5008 | 4776 | -232 |
| 390 | /school-life | 6317 | 6085 | -232 |

## Section heights and responsible rules

| Width | Route | Section | Before | After | CSS cause |
| --- | --- | --- | --- | --- | --- |
| 1440 | / | hero | 810 | 810 | Preserved; intentional hero/footer dimensions |
| 1440 | / | #welcome | 711.5 | 675 | Shared section padding; wider 560px paragraph measure and 48px gutter; top-aligned copy/photo; smaller lead margins |
| 1440 | / | #learning | 927.8 | 865.1 | Shared section padding, 32/24px heading margin, tighter stage padding and copy margin; retain equal desktop cards |
| 1440 | / | #school-life | 1354.1 | 1138.2 | Shared section padding, 48px gutter, chess offset 74 to 24px, chess crop 1.25 to 1.5, smaller copy/end gaps |
| 1440 | / | #community | 1513.7 | 1452.9 | Shared section padding, heading gap/margin, featured copy padding 36 to 28px and paragraph margin |
| 1440 | / | #visit | 970.6 | 809.3 | visit-contact.css: shared section padding, 80 to 48px desktop gutter, tighter title/intro/rows/map chrome; typography-footer.css: two mobile link columns above 359px |
| 1440 | / | site-footer | 195.9 | 195.9 | Preserved; intentional hero/footer dimensions |
| 1440 | /contact | #contact | 970.6 | 809.3 | visit-contact.css: shared section padding, 80 to 48px desktop gutter, tighter title/intro/rows/map chrome; typography-footer.css: two mobile link columns above 359px |
| 1440 | /contact | section container-wide | 583.4 | 494.6 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /contact | site-footer | 195.9 | 195.9 | Preserved; intentional hero/footer dimensions |
| 1440 | /learning/ecde | page-hero | 680.6 | 552.6 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 1440 | /learning/ecde | #learning-in-action | 939.3 | 892.4 | Shared section padding, 48px gutter, 32/24px heading margin, note padding 20/19 to 16px |
| 1440 | /learning/ecde | related-strip | 108 | 92 | blueprint.css: padding 32 to 24px |
| 1440 | /learning/ecde | next-step | 304.1 | 304.1 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 1440 | /learning/ecde | site-footer | 195.9 | 195.9 | Preserved; intentional hero/footer dimensions |
| 1440 | /learning/primary | page-hero | 680.6 | 552.6 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 1440 | /learning/primary | section container-wide | 671.9 | 552.9 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /learning/primary | related-strip | 108 | 92 | blueprint.css: padding 32 to 24px |
| 1440 | /learning/primary | next-step | 304.1 | 304.1 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 1440 | /learning/primary | site-footer | 195.9 | 195.9 | Preserved; intentional hero/footer dimensions |
| 1440 | /learning/junior-school | page-hero | 680.6 | 552.6 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 1440 | /learning/junior-school | section container-wide | 605.9 | 517.1 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /learning/junior-school | related-strip | 108 | 92 | blueprint.css: padding 32 to 24px |
| 1440 | /learning/junior-school | next-step | 304.1 | 304.1 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 1440 | /learning/junior-school | site-footer | 195.9 | 195.9 | Preserved; intentional hero/footer dimensions |
| 1440 | /our-school | page-hero | 680.6 | 552.6 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 1440 | /our-school | section container-wide heritage-narrative | 506.3 | 461.5 | Shared section padding and 48px composition gutter |
| 1440 | /our-school | section history-section | 1303.7 | 1147.8 | Shared section padding; 48px gutter; history row padding 28 to 20px |
| 1440 | /our-school | section container-wide place-grid | 657 | 621.2 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /our-school | next-step | 273.9 | 273.9 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 1440 | /our-school | site-footer | 195.9 | 195.9 | Preserved; intentional hero/footer dimensions |
| 1440 | /school-life | page-hero | 680.6 | 552.6 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 1440 | /school-life | #play | 657 | 621.2 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /school-life | #voices | 657 | 621.2 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /school-life | #chess | 657 | 621.2 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /school-life | #arts | 581.2 | 492.4 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /school-life | #community-initiatives | 593.5 | 548.7 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 1440 | /school-life | next-step | 304.1 | 304.1 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 1440 | /school-life | site-footer | 195.9 | 195.9 | Preserved; intentional hero/footer dimensions |
| 390 | / | hero | 690 | 690 | Preserved; intentional hero/footer dimensions |
| 390 | / | #welcome | 1066.2 | 1022.2 | Shared section padding; wider 560px paragraph measure and 48px gutter; top-aligned copy/photo; smaller lead margins |
| 390 | / | #learning | 1874 | 1818 | Shared section padding, 32/24px heading margin, tighter stage padding and copy margin; retain equal desktop cards |
| 390 | / | #school-life | 1677 | 1587 | Shared section padding, 48px gutter, chess offset 74 to 24px, chess crop 1.25 to 1.5, smaller copy/end gaps |
| 390 | / | #community | 2802.7 | 2742.7 | Shared section padding, heading gap/margin, featured copy padding 36 to 28px and paragraph margin |
| 390 | / | #visit | 1783 | 1456 | visit-contact.css: shared section padding, 80 to 48px desktop gutter, tighter title/intro/rows/map chrome; typography-footer.css: two mobile link columns above 359px |
| 390 | / | site-footer | 295.1 | 295.1 | Preserved; intentional hero/footer dimensions |
| 390 | /contact | #contact | 1783 | 1456 | visit-contact.css: shared section padding, 80 to 48px desktop gutter, tighter title/intro/rows/map chrome; typography-footer.css: two mobile link columns above 359px |
| 390 | /contact | section container-wide | 963.1 | 915.1 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /contact | site-footer | 295.1 | 295.1 | Preserved; intentional hero/footer dimensions |
| 390 | /learning/ecde | page-hero | 648 | 608 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 390 | /learning/ecde | #learning-in-action | 1312.6 | 1256.6 | Shared section padding, 48px gutter, 32/24px heading margin, note padding 20/19 to 16px |
| 390 | /learning/ecde | related-strip | 203.2 | 187.2 | blueprint.css: padding 32 to 24px |
| 390 | /learning/ecde | next-step | 341.6 | 325.6 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 390 | /learning/ecde | site-footer | 295.1 | 295.1 | Preserved; intentional hero/footer dimensions |
| 390 | /learning/primary | page-hero | 648 | 608 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 390 | /learning/primary | section container-wide | 1197.5 | 1149.5 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /learning/primary | related-strip | 203.2 | 187.2 | blueprint.css: padding 32 to 24px |
| 390 | /learning/primary | next-step | 341.6 | 325.6 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 390 | /learning/primary | site-footer | 295.1 | 295.1 | Preserved; intentional hero/footer dimensions |
| 390 | /learning/junior-school | page-hero | 648 | 608 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 390 | /learning/junior-school | section container-wide | 1065.1 | 1017.1 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /learning/junior-school | related-strip | 203.2 | 187.2 | blueprint.css: padding 32 to 24px |
| 390 | /learning/junior-school | next-step | 369.6 | 353.6 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 390 | /learning/junior-school | site-footer | 295.1 | 295.1 | Preserved; intentional hero/footer dimensions |
| 390 | /our-school | page-hero | 695.2 | 655.2 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 390 | /our-school | section container-wide heritage-narrative | 825.5 | 793.5 | Shared section padding and 48px composition gutter |
| 390 | /our-school | section history-section | 1831.6 | 1719.6 | Shared section padding; 48px gutter; history row padding 28 to 20px |
| 390 | /our-school | section container-wide place-grid | 969.8 | 937.8 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /our-school | next-step | 313.6 | 297.6 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 390 | /our-school | site-footer | 295.1 | 295.1 | Preserved; intentional hero/footer dimensions |
| 390 | /school-life | page-hero | 695.2 | 655.2 | blueprint.css: 3:2 desktop crop, smaller breadcrumb margin and bottom padding; editorial.css: removed 56px bottom override |
| 390 | /school-life | #play | 901.8 | 869.8 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /school-life | #voices | 835.8 | 803.8 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /school-life | #chess | 844.7 | 812.7 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /school-life | #arts | 1095.1 | 1047.1 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /school-life | #community-initiatives | 1043.4 | 1011.4 | Shared section padding; applicable topic-grid gaps/margins or composition gutter in blueprint/editorial |
| 390 | /school-life | next-step | 380 | 364 | blueprint.css: shared section token; mobile padding 48 to 40px, desktop already 64px |
| 390 | /school-life | site-footer | 295.1 | 295.1 | Preserved; intentional hero/footer dimensions |

## Evidence and visual review

Evidence root: F:/WebProjects/website-visual-research/kwa-spacing-refinement. before/ and after/ each contain the seven full routes at both widths, section captures, and measurements.json with DOM rectangles, computed padding/margins/gaps/min-height/alignment/type, content, links, decoded local images and font status. comparison/index.html links equal-scale before/after PNG sheets; the PowerShell generator derives homepage section crops from full-page images to exclude sticky-header capture artifacts.

Inspected the actual baseline and revised desktop contact, welcome, learning/ECDE, School Life and mobile contact/home images. Contact/map alignment is more balanced, mobile links are readable, image crops retain subjects, and the learning cards retain their original hierarchy. The full homepage, contact and interior pages preserve their order and composition. Additional Our School and School Life images were inspected during final QA.

Consulted the shared library CATALOG.md, REF-015/068, P-003 and P-010 and inspected the saved REF-015 image. The accessible saved Banda files in kwa-final-design-board/assets are hero/transition captures; banda-section.png is largely unrendered. A separate saved Banda contact screenshot could not be found in the project, library or research files. No observations about unavailable Banda contact pixels are claimed, and no new website research was undertaken.

## Validation

- pnpm.cmd typecheck: passed across workspace libraries, school website, API server, mockup sandbox and scripts.
- PORT=4181 BASE_PATH=/ pnpm.cmd --filter @workspace/school-website build: passed, 1771 modules. Existing non-fatal tooltip.tsx sourcemap warning remains.
- git diff --check: passed.
- Focused installed Edge/Playwright checks: 200 checks, 0 failures. All seven routes at 1440/1100/768/390/320; HTTP/single h1; overflow; text/action bounds; contact alignment and 44px targets; map size; keyboard focus/menu Escape/skip link; reduced motion; hero pause/play; failed-map fallback. Baseline/final text, links and font availability match, and local images decode.
- Existing typography/footer suite: 155 checks, 0 failures. Original user script preserved. comparison/run-existing.cjs adds eager loading and a 10-second image-decode ceiling in memory; this avoids its unbounded lazy-image preparation. Results are under after/existing-qa/.

The initial sandboxed shell/browser and Vite development requests stalled. Reused the installed tools outside the sandbox, captured the unchanged source via the existing Vite development server, then validated the final production output with Vite preview. No tooling was installed.

## Files changed

Application changes are limited to seven existing stylesheets: index.css, sections.css, blueprint.css, branding.css, editorial.css, visit-contact.css and typography-footer.css, all under artifacts/school-website/src/. Added scripts/measure-spacing.cjs and scripts/verify-spacing.cjs for reproducible requested evidence and checks, plus this report. Supporting generators and suite wrapper live only in the external comparison/ evidence directory. Existing untracked files were not overwritten.

## Remaining issues

No layout blockers found at the tested widths. Existing generated media/captions, private preview indexing state, content/contact approvals and third-party map availability were preserved. The long mobile community and history areas reflect retained story content; further shortening would require an editorial scope decision.

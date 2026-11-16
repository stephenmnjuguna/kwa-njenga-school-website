# Homepage consolidation

Implemented the requested hero hierarchy, single Explore Our School heading, two-feature Beyond the Classroom arrangement, and Plan Your Visit copy. Moved Learning in Action into ECDE as How Young Children Learn, replacing the overlapping ECDE overview topics. Existing card images, route data, news stories, dates, sources, contact values and footer navigation are preserved.

The final visit area reuses Contact with an embedded variant and includes the existing OpenStreetMap embed, a visible location fallback, Google Maps actions, telephone and email links. Existing illustrative activity imagery remains labelled accurately; no new school photography was invented.

Validation: school website typecheck passed. Production build passed (with the existing tooltip sourcemap warning). Playwright passed 76 checks at 1440, 1100, 768, 390 and 320px. Browser harness: scripts/verify-consolidation.cjs, using the existing Playwright Core installation and Edge. Captures and results target docs/consolidation-qa. The sandbox browser launch timed out; an outside-sandbox retry was requested.

No commits, pushes or deployments performed. Pre-existing uncommitted work was retained.

Visual review: inspected desktop/mobile hero screenshots and desktop visit screenshot. The original map iframe returned a provider error; replaced it with OpenStreetMap area tiles, which visibly loaded in the production screenshot, with a permanent location fallback and Google Maps actions. Tile load errors remove the tile strip.
Visual correction pass: removed redundant map captions/actions, reduced mobile map gaps, aligned the embedded contact section to the visit grid, corrected map attribution characters and location-label contrast, and tightened footer contact spacing. Section and full-page artifact captures now place the header in document flow for screenshots only, preventing sticky-header overlays; the live navigation remains sticky. Inspected fresh mobile learning, desktop School Life, and mobile visit/map/footer captures. Website typecheck, production build and git diff --check passed; 78 Playwright checks passed, including tile-failure fallback and directions. Existing tooltip sourcemap warning remains non-fatal.

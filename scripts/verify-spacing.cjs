const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const root = 'F:/WebProjects/website-visual-research/kwa-spacing-refinement';
const base = 'http://127.0.0.1:4181';
const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass, ...(detail ? { detail } : {}) });
(async () => {
  const before = JSON.parse(fs.readFileSync(path.join(root, 'before/measurements.json'), 'utf8'));
  const after = JSON.parse(fs.readFileSync(path.join(root, 'after/measurements.json'), 'utf8'));
  check('Capture runs have no application errors', !before.errors.length && !after.errors.length);
  for (const b of before.results) {
    const a = after.results.find(a => a.width === b.width && a.route === b.route);
    check(`${b.width} ${b.route}: text preserved`, a.text === b.text);
    check(`${b.width} ${b.route}: links preserved`, JSON.stringify(a.links) === JSON.stringify(b.links));
    check(`${b.width} ${b.route}: font availability unchanged`, JSON.stringify(a.fonts) === JSON.stringify(b.fonts));
    check(`${b.width} ${b.route}: images decoded`, a.images.every(i => i.loaded));
  }
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(20000);
    page.on('pageerror', e => check('Application error', false, e.message));
    for (const width of [1440, 1100, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ['/', '/contact', '/learning/ecde', '/learning/primary', '/learning/junior-school', '/our-school', '/school-life']) {
        const label = `${width} ${route}`;
        const res = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
        await page.locator('h1').waitFor();
        check(`${label}: HTTP and heading`, res.status() === 200 && await page.locator('h1').count() === 1);
        check(`${label}: no overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const defects = await page.locator('main h1, main h2, main h3, main p, main dd, main a').evaluateAll(els => els.flatMap(el => {
          if (el.closest('.visit-map-tiles')) return [];
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return [];
          const section = el.closest('section'), s = section?.getBoundingClientRect();
          return r.left < -1 || r.right > innerWidth + 1 || (s && (r.top < s.top - 1 || r.bottom > s.bottom + 1)) ? [el.className || el.tagName] : [];
        }));
        check(`${label}: text and actions inside layout`, !defects.length, defects);
        if (route === '/' || route === '/contact') {
          check(`${label}: contact touch targets`, await page.locator('.visit-contact-details a, .visit-contact-links a, .visit-map-actions a').evaluateAll(els => els.every(el => el.getBoundingClientRect().height >= 44)));
          check(`${label}: map visible size`, await page.locator('.visit-map-view').evaluate(el => el.getBoundingClientRect().height >= 280));
          const copy = await page.locator('.visit-contact-copy').boundingBox();
          const map = await page.locator('.visit-map-panel').boundingBox();
          check(`${label}: contact alignment`, width > 780 ? Math.abs(copy.y - map.y) < 1 && map.x >= copy.x + copy.width : map.y >= copy.y + copy.height);
        }
        if (width === 390 && ['/our-school', '/school-life', '/learning/ecde'].includes(route)) {
          await page.locator('footer').scrollIntoViewIfNeeded();
          await page.screenshot({ path: path.join(root, 'after', `qa-${width}-${route.slice(1).replaceAll('/', '-')}-bottom.png`) });
        }
      }
    }
    await page.goto(base + '/contact', { waitUntil: 'domcontentloaded' });
    await page.locator('.visit-phone').focus();
    await page.keyboard.press('Tab');
    check('Contact keyboard focus visible', await page.locator('a[href^="mailto:info"]').evaluate(el => el === document.activeElement && getComputedStyle(el).outlineStyle !== 'none'));
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
    await page.keyboard.press('Escape');
    check('Menu Escape returns focus', await page.getByRole('button', { name: 'Open menu', exact: true }).evaluate(el => el === document.activeElement));
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.keyboard.press('Tab');
    check('Skip link keyboard access', await page.locator('.skip-link').evaluate(el => el === document.activeElement));
    await page.keyboard.press('Enter');
    check('Skip link reaches main', await page.evaluate(() => document.activeElement.id === 'main'));
    check('Reduced motion hero control hidden', await page.locator('.hero-motion-toggle').isHidden());
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Pause hero motion' }).click();
    check('Hero pause', await page.locator('.hero-stage.is-paused').count() === 1);
    await page.getByRole('button', { name: 'Play hero motion' }).click();
    check('Hero play', await page.locator('.hero-stage.is-paused').count() === 0);
    await page.route('https://tile.openstreetmap.org/**', route => route.abort());
    await page.goto(base + '/contact', { waitUntil: 'domcontentloaded' });
    await page.locator('.visit-map-view').scrollIntoViewIfNeeded();
    await page.locator('.visit-map-unavailable').waitFor();
    check('Map outage fallback retains directions', await page.locator('.visit-map-unavailable').isVisible() && await page.getByRole('link', { name: 'Get Directions', exact: true }).isVisible() && await page.getByRole('link', { name: 'Open in Google Maps', exact: true }).isVisible());
    await page.locator('.visit-map-panel').screenshot({ path: path.join(root, 'after/map-fallback.png') });
  } finally {
    await browser.close();
    fs.writeFileSync(path.join(root, 'after/spacing-checks.json'), JSON.stringify(checks, null, 2));
  }
  const failures = checks.filter(c => !c.pass);
  console.log(JSON.stringify({ checks: checks.length, failures }, null, 2));
  if (failures.length) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });

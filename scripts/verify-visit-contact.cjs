const fs = require('node:fs');
process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = '1';
const { chromium } = require('C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const out = 'docs/visit-contact-qa';
const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass, ...(detail ? { detail } : {}) });
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(15000);
    page.setDefaultNavigationTimeout(90000);
    page.on('pageerror', e => check('Application error', false, e.message));
    for (const width of [1440, 1100, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of ['/contact', '/']) {
        const name = `${width} ${route === '/' ? 'home' : 'contact'}`;
        const response = await page.goto(`http://127.0.0.1:4177${route}`, { waitUntil: 'domcontentloaded' });
        const section = page.locator('.visit-contact');
        await section.scrollIntoViewIfNeeded();
        await page.locator('.visit-map-view img').evaluateAll(imgs => Promise.all(imgs.map(img => img.decode().catch(() => {}))));
        check(`${name}: HTTP 200`, response.status() === 200);
        check(`${name}: single page heading`, await page.locator('h1').count() === 1);
        check(`${name}: no horizontal overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const bounds = await page.evaluate(() => {
          const copy = document.querySelector('.visit-contact-copy').getBoundingClientRect();
          const map = document.querySelector('.visit-map-panel').getBoundingClientRect();
          return { copy: { x: copy.x, top: copy.top, right: copy.right, bottom: copy.bottom }, map: { x: map.x, top: map.top, right: map.right } };
        });
        check(`${name}: ${width > 780 ? 'two columns' : 'stacked layout'}`, width > 780 ? bounds.map.x > bounds.copy.right && Math.abs(bounds.map.top - bounds.copy.top) < 2 : bounds.map.top > bounds.copy.bottom);
        check(`${name}: contact destinations`, await section.locator('a[href="tel:+254702237633"]').count() === 1 && await section.locator('a[href="mailto:info@kwanjengaschool.ac.ke"]').count() === 1 && await section.locator('a[href="mailto:admissions@kwanjengaschool.ac.ke"]').count() === 2);
        check(`${name}: map actions`, await section.getByRole('link', { name: 'Get Directions', exact: true }).isVisible() && await section.getByRole('link', { name: 'Open in Google Maps', exact: true }).isVisible());
        check(`${name}: secure external links`, await section.locator('a[target="_blank"]').evaluateAll(links => links.every(a => a.rel.includes('noopener') && a.rel.includes('noreferrer'))));
        check(`${name}: map tiles loaded or fallback`, await page.locator('.visit-map-unavailable').count() > 0 || await page.locator('.visit-map-tiles img').evaluateAll(imgs => imgs.length === 9 && imgs.every(img => img.complete && img.naturalWidth > 0)));
        check(`${name}: all content within section`, await section.evaluate(el => { const r = el.getBoundingClientRect(); return [...el.querySelectorAll('a, h1, h2, h3, dd')].every(child => { const b = child.getBoundingClientRect(); return b.left >= r.left && b.right <= r.right + 1; }); }));
        await section.screenshot({ path: `${out}/${width}-${route === '/' ? 'home' : 'contact'}.png`, timeout: 15000 });
        if (route === '/contact' && (width === 1440 || width === 390)) await page.screenshot({ path: `${out}/${width}-contact-page.png`, fullPage: true, timeout: 15000 });
        console.log(name + ' checked');
      }
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('http://127.0.0.1:4177/contact', { waitUntil: 'domcontentloaded' });
    await page.locator('.visit-phone').focus();
    await page.keyboard.press('Tab');
    check('Keyboard: contact order and visible focus', await page.locator('a[href="mailto:info@kwanjengaschool.ac.ke"]').first().evaluate(el => el === document.activeElement && getComputedStyle(el).outlineStyle !== 'none'));
    await page.locator('.visit-contact-links a[href="#contact-map"]').click();
    check('Find us anchor', new URL(page.url()).hash === '#contact-map' && await page.locator('#contact-map').isVisible());
    await page.locator('.visit-contact-links a[href="/school-life"]').click();
    check('Useful links navigate', new URL(page.url()).pathname === '/school-life' && await page.locator('h1').count() === 1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('http://127.0.0.1:4177/contact', { waitUntil: 'domcontentloaded' });
    check('Reduced motion: no transition', await page.locator('.visit-directions').evaluate(el => getComputedStyle(el).transitionDuration === '0s'));
    await page.setViewportSize({ width: 390, height: 900 });
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
    await page.keyboard.press('Escape');
    check('Mobile menu: Escape returns focus', await page.getByRole('button', { name: 'Open menu', exact: true }).evaluate(el => el === document.activeElement));
    await page.route('https://tile.openstreetmap.org/**', route => route.abort());
    await page.goto('http://127.0.0.1:4177/contact', { waitUntil: 'domcontentloaded' });
    await page.locator('.visit-map-view').scrollIntoViewIfNeeded();
    await page.locator('.visit-map-unavailable').waitFor();
    check('Map failure: useful fallback and actions', await page.locator('.visit-map-unavailable').isVisible() && await page.getByRole('link', { name: 'Get Directions', exact: true }).isVisible() && await page.getByRole('link', { name: 'Open in Google Maps', exact: true }).isVisible());
    await page.locator('.visit-map-panel').screenshot({ path: `${out}/map-unavailable.png` });
  } finally {
    fs.writeFileSync(`${out}/results.json`, JSON.stringify(checks, null, 2));
    await browser.close();
  }
  const failures = checks.filter(c => !c.pass);
  console.log(JSON.stringify({ checks: checks.length, failures }, null, 2));
  if (failures.length) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });

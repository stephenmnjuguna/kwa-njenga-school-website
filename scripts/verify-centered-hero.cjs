const { chromium } = require('C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const out = process.env.QA_OUTPUT || path.resolve('tmp/centered-hero');
const base = process.env.QA_URL || 'http://127.0.0.1:4175';
const routes = ['/', '/our-school', '/learning/ecde', '/learning/primary', '/learning/junior-school', '/school-life', '/stories', '/contact'];
const slugs = ['plastic-bottles-school-garden', 'classroom-expansion', 'reading-together', 'art-for-cleaner-air'];
const historyOnly = process.env.QA_HISTORY_ONLY === '1';
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const report = { checks: [], errors: [] };
  const check = (name, pass, detail) => { report.checks.push({ name, pass, detail }); if (!pass) report.errors.push(name); };
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => report.errors.push(e.message));
    for (const width of [1440, 390, 320, 768]) {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      if (historyOnly) {
        await page.goto(base, { waitUntil: 'domcontentloaded' });
        await page.getByRole('link', { name: 'Discover Our Learning', exact: true }).click();
        await page.waitForFunction(() => document.querySelector('#learning').getBoundingClientRect().top < innerHeight);
        check(`${width} native learning anchor`, true);
        await page.goto(base, { waitUntil: 'domcontentloaded' });
        await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
        await page.waitForTimeout(250);
        await page.locator('footer a[href="/our-school"]').click();
        await page.waitForFunction(() => scrollY === 0 && document.activeElement?.id === 'main');
        await page.goBack();
        await page.waitForTimeout(500);
        check(`${width} browser Back restores scroll`, await page.evaluate(() => location.pathname === '/' && scrollY > 600), await page.evaluate(() => ({ y: scrollY, state: history.state })));
        continue;
      }
      for (const route of [...routes, ...slugs.map(s => `/stories/${s}`)]) {
        const response = await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 60000 });
        await page.locator('h1').waitFor();
        check(`${width} ${route} route`, response.ok() && await page.locator('h1').count() === 1);
        check(`${width} ${route} overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      }
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.locator('.hero-shot-courtyard').evaluate(img => img.decode());
      const alignment = await page.locator('.hero-copy').evaluate(el => {
        const rect = el.getBoundingClientRect();
        return { offset: Math.abs(rect.left + rect.width / 2 - innerWidth / 2), align: getComputedStyle(el).textAlign };
      });
      check(`${width} centered hero`, alignment.offset < 2 && alignment.align === 'center', alignment);
      await page.getByRole('button', { name: 'Pause hero motion' }).click();
      check(`${width} paused animation`, await page.locator('.hero-shot-courtyard').evaluate(el => getComputedStyle(el).animationPlayState === 'paused'));
      await page.getByRole('button', { name: 'Play hero motion' }).click();
      check(`${width} resumed animation`, await page.locator('.hero-shot-courtyard').evaluate(el => getComputedStyle(el).animationPlayState === 'running'));
      await page.getByRole('link', { name: 'Explore Our School', exact: true }).click();
      check(`${width} primary CTA`, new URL(page.url()).pathname === '/our-school');
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.getByRole('link', { name: 'Discover Our Learning', exact: true }).click();
      await page.waitForFunction(() => document.querySelector('#learning').getBoundingClientRect().top < innerHeight, undefined, { timeout: 8000 });
      check(`${width} learning CTA`, await page.locator('#learning').evaluate(el => el.getBoundingClientRect().top < innerHeight));
      if (width > 1100) {
        check('three learning columns', await page.locator('.stage-list').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length === 3));
        await page.getByRole('button', { name: 'Learning', exact: true }).click();
        await page.locator('#learning-navigation').getByRole('link', { name: 'Primary School', exact: true }).click();
        check('desktop learning dropdown', new URL(page.url()).pathname === '/learning/primary');
      } else {
        await page.getByRole('button', { name: 'Open menu', exact: true }).click();
        await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Our School', exact: true }).click();
        check(`${width} mobile navigation`, new URL(page.url()).pathname === '/our-school' && await page.getByRole('button', { name: 'Open menu', exact: true }).count() === 1);
        await page.getByRole('button', { name: 'Open menu', exact: true }).click();
        await page.keyboard.press('Escape');
        check(`${width} menu Escape focus`, await page.getByRole('button', { name: 'Open menu', exact: true }).evaluate(el => el === document.activeElement));
      }
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.locator('.hero-shot-courtyard').evaluate(img => img.decode());
      await page.getByRole('button', { name: 'Pause hero motion' }).click();
      if ([1440, 390].includes(width)) {
        await page.screenshot({ path: path.join(out, `hero-${width}.png`) });
        // Freeze the second scene at its visible phase to review both crops.
        await page.locator('.hero-shot-learning').evaluate(el => { el.style.animation = 'none'; el.style.opacity = '1'; });
        await page.locator('.hero-shot-learning').evaluate(img => img.decode());
        await page.screenshot({ path: path.join(out, `hero-learning-${width}.png`) });
      }
      await page.locator('#community').scrollIntoViewIfNeeded();
      for (const img of await page.locator('#community img').all()) await img.evaluate(i => i.decode());
      check(`${width} four story cards`, await page.locator('#community .news-card').count() === 4);
      if ([1440, 390].includes(width)) {
        const clip = await page.locator('#community').evaluate(el => ({ x: 0, y: el.getBoundingClientRect().top + scrollY, width: innerWidth, height: el.offsetHeight }));
        await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
        await page.screenshot({ path: path.join(out, `news-community-${width}.png`), fullPage: true, clip });
      }
      for (const slug of slugs) {
        await page.goto(base, { waitUntil: 'domcontentloaded' });
        await page.locator(`#community a[href="/stories/${slug}"]`).last().click();
        check(`${width} article link ${slug}`, new URL(page.url()).pathname === `/stories/${slug}` && await page.locator('.article-body').isVisible());
      }
      await page.goto(base + '/contact', { waitUntil: 'domcontentloaded' });
      check(`${width} telephone`, await page.locator('#contact a[href="tel:+254702237633"]').innerText() === '0702 237 633');
      for (const email of ['info@kwanjengaschool.ac.ke', 'admissions@kwanjengaschool.ac.ke']) check(`${width} ${email}`, await page.locator('#contact').getByText(email, { exact: true }).isVisible());
      check(`${width} no mailto`, await page.locator('a[href^="mailto:"]').count() === 0);
      const map = await page.locator('#contact iframe').getAttribute('src');
      const directions = await page.getByRole('link', { name: 'Get Directions', exact: true }).getAttribute('href');
      check(`${width} coordinate map`, map.includes('marker=-1.314848%2C36.884279'));
      check(`${width} coordinate directions`, new URL(directions).searchParams.get('destination') === '-1.314848,36.884279');
      await page.locator('#contact iframe').scrollIntoViewIfNeeded();
      check(`${width} map fallback`, await page.getByRole('link', { name: 'Open area map' }).isVisible());
      await page.route('https://www.openstreetmap.org/**', route => route.abort());
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.locator('.map-fallback').scrollIntoViewIfNeeded();
      check(`${width} blocked map fallback`, await page.getByRole('link', { name: 'Open area map' }).isVisible());
      await page.unroute('https://www.openstreetmap.org/**');
      if (width === 1440) {
        const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Get Directions', exact: true }).click()]);
        check('directions opens Google Maps', popup.url().startsWith('https://www.google.com/maps/dir/'));
        await popup.close();
      }
      if ([1440, 390].includes(width)) {
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.locator('iframe').scrollIntoViewIfNeeded();
        try {
          await page.frameLocator('#contact iframe').locator('canvas, .leaflet-tile-loaded, .olTileImage').first().waitFor({ timeout: 15000 });
        } catch { console.log(`${width}: external tiles slow or unavailable; accessible map fallback retained`); }
        await page.evaluate(() => document.activeElement?.blur());
        await page.screenshot({ path: path.join(out, `visit-contact-${width}.png`), fullPage: true, style: '.site-header { position: static !important; } .skip-link { visibility: hidden !important; }' });
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      check(`${width} reduced motion`, await page.locator('.hero-shot-courtyard').evaluate(el => getComputedStyle(el).animationName === 'none') && !await page.locator('.hero-motion-toggle').isVisible() && !await page.locator('.hero-shot-learning').isVisible());
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
      await page.waitForTimeout(250);
      await page.locator('footer a[href="/our-school"]').click();
      await page.waitForFunction(() => scrollY === 0 && document.activeElement?.id === 'main');
      await page.goBack();
      await page.waitForTimeout(500);
      check(`${width} browser Back restores scroll`, await page.evaluate(() => location.pathname === '/' && scrollY > 600));
    }
  } finally {
    await browser.close();
    fs.writeFileSync(path.join(out, historyOnly ? 'history-report.json' : 'qa-report.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ checks: report.checks.length, errors: report.errors }));
  }
  if (report.errors.length) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });

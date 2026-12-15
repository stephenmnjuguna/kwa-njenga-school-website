const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');

const baseUrl = process.env.REVIEW_URL || 'http://127.0.0.1:4173/';
const outputDir = process.env.REVIEW_OUTPUT || path.join(process.cwd(), 'homepage-review');
const widths = process.env.REVIEW_WIDTHS ? process.env.REVIEW_WIDTHS.split(',').map(Number) : [1440, 1100, 768, 390, 320];

(async () => {
  fs.mkdirSync(outputDir, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: process.env.REVIEW_BROWSER || undefined });
  let failed = false;
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const problems = [];
    const notes = [];
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.locator('#community').scrollIntoViewIfNeeded();
    await page.locator('#learning').scrollIntoViewIfNeeded();
    await page.locator('.stage-media img').first().waitFor({ state: 'visible' });
    await page.waitForFunction(() => [...document.querySelectorAll('.stage-media img, .community-photo')]
      .every((image) => image.complete && image.naturalWidth > 0), { timeout: 15000 });
    await page.locator('#top').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);

    const stageCount = await page.locator('.stage-card').count();
    if (stageCount !== 3) problems.push(`stage cards: ${stageCount}`);
    const photoCount = await page.locator('.community-card .community-photo').count();
    if (photoCount !== 2) problems.push(`community photos: ${photoCount}`);
    const images = await page.locator('.stage-media img, .community-photo').evaluateAll((elements) =>
      elements.map((image) => ({ src: image.getAttribute('src'), loaded: image.complete && image.naturalWidth > 0 }))
    );
    for (const image of images) if (!image.loaded) problems.push(`image failed: ${image.src}`);
    const directionsLink = page.getByRole('link', { name: /Get Directions/i });
    const directions = await directionsLink.getAttribute('href');
    if (!directions?.startsWith('https://www.google.com/maps/dir/?api=1&destination=')) problems.push('directions URL');
    try {
      const [popup] = await Promise.all([page.waitForEvent('popup', { timeout: 5000 }), directionsLink.click()]);
      if (!popup.url().startsWith('https://www.google.com/maps/dir/')) problems.push('directions action');
      await popup.close();
    } catch { problems.push('directions action did not open'); }
    const frame = page.frameLocator('iframe[title="Map of the Mukuru kwa Njenga area around the school"]');
    if (await page.locator('iframe[loading="lazy"]').count() !== 1) problems.push('lazy map iframe');
    try { await frame.locator('body').waitFor({ timeout: 7000 }); }
    catch {
      if (await page.getByRole('link', { name: /Open area map/i }).isVisible()) notes.push('external map frame unavailable; fallback visible');
      else problems.push('map and fallback unavailable');
    }
    const heroButton = page.getByRole('button', { name: 'Pause hero motion' });
    if (await heroButton.count() !== 1) problems.push('hero pause control');
    else {
      await heroButton.click();
      if (await page.getByRole('button', { name: 'Play hero motion' }).count() !== 1) problems.push('hero play control');
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 1) {
      const offenders = await page.evaluate(() => [...document.querySelectorAll('*')]
        .filter((element) => element.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(element).position !== 'absolute')
        .slice(0, 8).map((element) => `${element.tagName.toLowerCase()}.${element.className || ''}`));
      problems.push(`horizontal overflow: ${overflow}px (${offenders.join(', ')})`);
    }
    const unnamed = await page.locator('button').evaluateAll((buttons) =>
      buttons.filter((button) => !(button.getAttribute('aria-label') || button.textContent || '').trim()).length
    );
    if (unnamed) problems.push(`${unnamed} unnamed buttons`);
    await page.screenshot({ path: path.join(outputDir, `homepage-${width}.png`), fullPage: true, animations: 'disabled' });
    console.log(`${width}px: ${problems.length ? problems.join('; ') : 'PASS'}${notes.length ? ` (${notes.join('; ')})` : ''}`);
    failed ||= problems.length > 0;
    await page.close();
  }
  await browser.close();
  if (failed) process.exitCode = 1;
})().catch((error) => { console.error(error); process.exitCode = 1; });

const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.REVIEW_BROWSER || undefined });
  const page = await browser.newPage();
  const dir = path.join(__dirname, '..', 'artifacts', 'school-website', 'public');
  for (const name of ['early-learning-v2', 'primary-learning-v2', 'junior-learning-v2']) {
    const input = fs.readFileSync(path.join(dir, `${name}.png`)).toString('base64');
    const webp = await page.evaluate(async (base64) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', 0.82).split(',')[1];
    }, input);
    const output = path.join(dir, `${name}.webp`);
    fs.writeFileSync(output, Buffer.from(webp, 'base64'));
    console.log(`${name}: ${fs.statSync(output).size} bytes`);
  }
  await browser.close();
})().catch((error) => { console.error(error); process.exitCode = 1; });

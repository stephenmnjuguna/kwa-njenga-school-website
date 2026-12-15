const { chromium } = require('C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Progra~2/Microsoft/Edge/Application/msedge.exe', headless: true });
  const page = await browser.newPage();
  const dir = path.join(__dirname, '..', 'artifacts', 'school-website', 'public');
  for (const name of ['concept-courtyard', 'concept-learning']) {
    const data = fs.readFileSync(path.join(dir, `${name}.png`)).toString('base64');
    const result = await page.evaluate(async (base64) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', 0.84);
    }, data);
    const output = path.join(dir, `${name}.webp`);
    fs.writeFileSync(output, Buffer.from(result.split(',')[1], 'base64'));
    console.log(`${name}: ${fs.statSync(output).size} bytes`);
  }
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });

const {
  chromium,
} = require("C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  });
  const page = await browser.newPage();
  for (const key of ["numeracy", "voices", "chess"]) {
    const name = `artifacts/school-website/public/activity-${key}`;
    const data = fs.readFileSync(name + ".png").toString("base64");
    const out = await page.evaluate(async (data) => {
      const i = new Image();
      i.src = "data:image/png;base64," + data;
      await i.decode();
      const c = document.createElement("canvas");
      c.width = i.naturalWidth;
      c.height = i.naturalHeight;
      c.getContext("2d").drawImage(i, 0, 0);
      return c.toDataURL("image/webp", 0.83).split(",")[1];
    }, data);
    fs.writeFileSync(name + ".webp", Buffer.from(out, "base64"));
    console.log(key, fs.statSync(name + ".webp").size);
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

const {
  chromium,
} = require("C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core");
const fs = require("node:fs");
const path = require("node:path");
const out =
  process.env.QA_OUTPUT || path.resolve("docs/website-implementation-qa");
const base = process.env.QA_URL || "http://127.0.0.1:4175";
const routes = [
  "/",
  "/our-school",
  "/learning/ecde",
  "/learning/primary",
  "/learning/junior-school",
  "/school-life",
  "/stories",
  "/contact",
  "/stories/classroom-expansion",
  "/stories/reading-together",
  "/stories/art-for-cleaner-air",
  "/missing-page",
  "/stories/missing-story",
];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  });
  const report = { routes: [], checks: [], errors: [], external: [] };
  const check = (name, passed, detail) => {
    report.checks.push({ name, passed, detail });
    if (!passed) report.errors.push(name);
  };
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  page.on("pageerror", (e) => report.errors.push(e.message));
  async function load(route) {
    console.log("Checking", page.viewportSize().width, route);
    await page.goto(base + route, { waitUntil: "domcontentloaded" });
    await page.locator("h1").waitFor();
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 650) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    for (const img of await page.locator("main img").all()) {
      if (await img.isVisible()) await img.scrollIntoViewIfNeeded();
      await img.evaluate((i) =>
        Promise.race([
          i.decode().catch(() => {}),
          new Promise((r) => setTimeout(r, 8000)),
        ]),
      );
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }
  for (const width of process.env.QA_FOCUS ? [] : [1440, 1100, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const route of routes) {
      await load(route);
      const data = await page.evaluate(() => ({
        h1: document.querySelectorAll("h1").length,
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        broken: [...document.querySelectorAll("main img")]
          .filter((i) => !i.naturalWidth)
          .map((i) => i.src),
      }));
      report.routes.push({ width, route, ...data });
      check(
        `${width} ${route}`,
        data.h1 === 1 && !data.overflow && !data.broken.length,
        data,
      );
      if ([1440, 390].includes(width) && !route.includes("missing"))
        await page.screenshot({
          path: path.join(
            out,
            `${route === "/" ? "home" : route.slice(1).replaceAll("/", "-")}-${width}.png`,
          ),
          fullPage: true,
          animations: "disabled",
        });
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await load("/");
  const stageBoxes = await page.locator(".stage-card").evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect();
      return { y: r.y, width: r.width };
    }),
  );
  check(
    "Three equal learning cards in one row",
    stageBoxes.length === 3 &&
      stageBoxes.every(
        (b) =>
          Math.abs(b.y - stageBoxes[0].y) < 2 &&
          Math.abs(b.width - stageBoxes[0].width) < 2,
      ),
    stageBoxes,
  );
  for (let i = 0; i < 3; i++) {
    await load("/");
    const link = page.locator(".stage-link").nth(i);
    await link.click();
    check(`Learning card ${i + 1}`, page.url().endsWith(routes[i + 2]));
    check(
      `Learning focus ${i + 1}`,
      await page.locator("main").evaluate((e) => e === document.activeElement),
    );
  }
  await load("/");
  const links = await page
    .locator("a[href]")
    .evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute("href")))]);
  for (const href of links) {
    await load("/");
    if (href.startsWith("#"))
      check(`Homepage anchor ${href}`, (await page.locator(href).count()) > 0);
    else if (href.startsWith("/")) {
      const link = page.locator(`a[href="${href}"]`).first();
      await link.click();
      check(`Homepage link ${href}`, new URL(page.url()).pathname === href);
    }
  }
  await load("/");
  await page.getByRole("button", { name: "Learning", exact: true }).click();
  await page
    .locator("#learning-navigation")
    .getByRole("link", { name: "Pre-Primary / ECDE", exact: true })
    .click();
  check("Desktop dropdown navigation", page.url().endsWith("/learning/ecde"));
  await load("/");
  await page.getByRole("button", { name: "Learning", exact: true }).click();
  await page.keyboard.press("Escape");
  check(
    "Desktop Escape focus",
    await page
      .getByRole("button", { name: "Learning", exact: true })
      .evaluate((e) => e === document.activeElement),
  );
  await load("/");
  await page.getByRole("button", { name: "Pause hero motion" }).click();
  check(
    "Hero pauses",
    await page
      .locator(".hero-stage")
      .evaluate((e) => e.classList.contains("is-paused")),
  );
  await page.screenshot({ path: path.join(out, "hero-paused-1440.png") });
  await page.getByRole("button", { name: "Play hero motion" }).click();
  await page.waitForTimeout(12000);
  await page.screenshot({ path: path.join(out, "hero-second-scene-1440.png") });
  await page.emulateMedia({ reducedMotion: "reduce" });
  check(
    "Reduced motion stable scene",
    (await page
      .locator(".hero-shot-learning")
      .evaluate((e) => getComputedStyle(e).display === "none")) &&
      (await page
        .locator(".hero-shot-courtyard")
        .evaluate((e) => getComputedStyle(e).animationName === "none")),
  );
  await page.screenshot({
    path: path.join(out, "hero-reduced-motion-1440.png"),
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await load("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator(".mobile-learning-toggle").click();
  await page.screenshot({
    path: path.join(out, "mobile-learning-menu-390.png"),
  });
  await page
    .locator("#mobile-learning")
    .getByRole("link", { name: "Junior School" })
    .click();
  check(
    "Mobile learning navigation",
    page.url().endsWith("/learning/junior-school") &&
      !(await page.locator("#mobile-navigation").count()),
  );
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  check(
    "Mobile Escape focus",
    await page
      .getByRole("button", { name: "Open menu" })
      .evaluate((e) => e === document.activeElement),
  );
  await load("/contact");
  await page.getByRole("button", { name: "Load area map" }).click();
  check(
    "Area map loads on request",
    (await page.locator('iframe[title*="Map of"]').count()) === 1,
  );
  const directions = page.getByRole("link", { name: "Get Directions" });
  const href = await directions.getAttribute("href");
  check(
    "Directions uses school text destination",
    href.startsWith("https://www.google.com/maps/dir/?api=1&destination=") &&
      href.includes("Kwa+Njenga"),
  );
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    directions.click(),
  ]);
  report.external.push({ action: "directions", url: popup.url() });
  check(
    "Directions opens map provider",
    popup.url().startsWith("https://www.google.com/maps/"),
  );
  await popup.close();
  const map = page.getByRole("link", { name: "Open in Google Maps" });
  check(
    "Map search URL",
    (await map.getAttribute("href")).startsWith(
      "https://www.google.com/maps/search/?api=1&query=",
    ),
  );
  await load("/");
  await page.evaluate(() => window.scrollTo({ top: 700, behavior: "instant" }));
  await page.waitForTimeout(200);
  await page.locator('footer a[href="/our-school"]').click();
  await page.waitForURL("**/our-school");
  await page.waitForFunction(
    () => document.activeElement?.id === "main" && scrollY === 0,
  );
  await page.goBack();
  await page.waitForTimeout(500);
  check(
    "Back restores scroll",
    await page.evaluate(() => scrollY > 600),
    await page.evaluate(() => ({ y: scrollY, path: location.pathname })),
  );
  fs.writeFileSync(
    path.join(
      out,
      process.env.QA_FOCUS ? "interaction-results.json" : "results.json",
    ),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
  console.log(
    JSON.stringify(
      {
        routeChecks: report.routes.length,
        checks: report.checks.length,
        errors: report.errors,
        output: out,
      },
      null,
      2,
    ),
  );
  if (report.errors.length) process.exitCode = 1;
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

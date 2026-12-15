const {
  chromium,
} = require("C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core");
const fs = require("node:fs");
const path = require("node:path");
const out = process.env.QA_OUTPUT || path.resolve("docs/editorial-qa");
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
  "/stories/plastic-bottles-school-garden",
  "/stories/classroom-expansion",
  "/stories/reading-together",
  "/stories/art-for-cleaner-air",
  "/missing-page",
  "/stories/missing-story",
];
let browser;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  browser = await chromium.launch({
    headless: true,
    executablePath:
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  });
  const report = { checks: [], routes: [], errors: [], layout: [] };
  const check = (name, pass, detail) => {
    report.checks.push({ name, pass, detail });
    if (!pass) report.errors.push(name);
    console.log(pass ? "PASS" : "FAIL", name);
  };
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  page.setDefaultTimeout(60000);
  page.setDefaultNavigationTimeout(90000);
  page.on("pageerror", (e) => report.errors.push(e.message));
  async function load(route) {
    await page.goto(base + route, { waitUntil: "domcontentloaded" });
    await page.locator("h1").waitFor();
  }
  async function images() {
    // Full-page capture does not visit every lazy image's viewport. Request
    // those same assets explicitly for capture; production remains lazy.
    await page
      .locator("main img")
      .evaluateAll((elements) =>
        elements.forEach((image) => (image.loading = "eager")),
      );
    await page.waitForFunction(
      () =>
        [...document.querySelectorAll("main img")].every(
          (image) => image.complete,
        ),
      null,
      { timeout: 45000 },
    );
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((image) => image.decode().catch(() => {})),
      );
      scrollTo({ top: 0, behavior: "instant" });
    });
  }
  async function shot(name, locator) {
    if (locator) {
      await page.evaluate(() => document.activeElement?.blur());
      await locator.scrollIntoViewIfNeeded();
      const style = await page.addStyleTag({
        content: ".site-header,.skip-link{visibility:hidden!important}",
      });
      await locator.screenshot({
        path: path.join(out, name),
        animations: "disabled",
      });
      await style.evaluate((e) => e.remove());
    } else {
      await page.evaluate(() => {
        document.activeElement?.blur();
        scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForTimeout(100);
      await page.screenshot({
        path: path.join(out, name),
        fullPage: true,
        animations: "disabled",
      });
    }
  }
  for (const width of process.env.QA_FOCUS ? [] : [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const route of process.env.QA_CAPTURE ? ["/"] : routes) {
      console.log("Route", width, route);
      await load(route);
      await images();
      const data = await page.evaluate(() => ({
        h1: document.querySelectorAll("h1").length,
        overflow: document.documentElement.scrollWidth - innerWidth,
        broken: [...document.querySelectorAll("main img")]
          .filter((i) => !i.naturalWidth)
          .map((i) => i.src),
      }));
      report.routes.push({ width, route, ...data });
      check(
        `${width} ${route}`,
        data.h1 === 1 && data.overflow <= 1 && !data.broken.length,
        data,
      );
      if (["/", "/our-school", "/school-life", "/contact"].includes(route))
        await shot(
          `${route === "/" ? "homepage" : route.slice(1)}-${width}.png`,
        );
      if (route === "/") {
        const layout = await page.evaluate(() => ({
            viewport: innerWidth,
            documentWidth: document.documentElement.scrollWidth,
            documentHeight: document.documentElement.scrollHeight,
            footerBottom:
              document.querySelector("footer").getBoundingClientRect().bottom +
              scrollY,
            headerWidth: document
              .querySelector("header")
              .getBoundingClientRect().width,
            footerWidth: document
              .querySelector("footer")
              .getBoundingClientRect().width,
            containerWidth: document
              .querySelector(".container-wide")
              .getBoundingClientRect().width,
          }));
        report.layout.push(layout);
        check(
          `${width} full-width page and footer boundary`,
          layout.documentWidth === width &&
            layout.headerWidth === width &&
            layout.footerWidth === width &&
            Math.abs(layout.documentHeight - layout.footerBottom) <= 1,
          layout,
        );
        for (const [name, selector] of [
          ["hero", ".hero"],
          ["heritage", "#welcome"],
          ["learning-in-action", "#learning-in-action"],
          ["beyond-the-classroom", "#school-life"],
          ["news-community", "#community"],
        ])
          await shot(`${name}-${width}.png`, page.locator(selector));
        const boxes = await page.locator(".stage-card").evaluateAll((es) =>
          es.map((e) => {
            const r = e.getBoundingClientRect();
            return { x: r.x, y: r.y, width: r.width };
          }),
        );
        check(
          `${width} pathway arrangement`,
          boxes.length === 3 &&
            (width === 1440
              ? boxes.every((b) => Math.abs(b.y - boxes[0].y) < 2)
              : boxes.every((b, i) => i === 0 || b.y > boxes[i - 1].y)),
          boxes,
        );
      }
    }
  }
  if (process.env.QA_CAPTURE) {
    fs.writeFileSync(
      path.join(out, "capture-results.json"),
      JSON.stringify(report, null, 2),
    );
    await browser.close();
    if (report.errors.length) process.exitCode = 1;
    return;
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await load("/");
  for (let i = 0; i < 3; i++) {
    await page.locator(".stage-link").nth(i).click();
    check(
      `Programme link ${i}`,
      new URL(page.url()).pathname === routes[i + 2],
    );
    await load("/");
  }
  await page
    .getByRole("link", { name: "Explore Our Learning", exact: true })
    .click();
  check(
    "Hero learning CTA",
    new URL(page.url()).hash === "#learning" &&
      (await page.locator("#learning").isVisible()),
  );
  await page
    .getByRole("link", { name: "Discover Our School", exact: true })
    .click();
  check("Hero school CTA", new URL(page.url()).pathname === "/our-school");
  await load("/");
  await page.getByRole("button", { name: "Learning", exact: true }).click();
  await page.locator("#learning-navigation a").first().focus();
  await page.keyboard.press("Enter");
  check(
    "Keyboard learning dropdown",
    new URL(page.url()).pathname === "/learning/ecde",
  );
  await load("/");
  await page.getByRole("button", { name: "Learning", exact: true }).click();
  await page.keyboard.press("Escape");
  check(
    "Dropdown Escape focus",
    await page
      .getByRole("button", { name: "Learning", exact: true })
      .evaluate((e) => e === document.activeElement),
  );
  await page.getByRole("button", { name: "Pause hero motion" }).click();
  check(
    "Hero pause",
    await page
      .locator(".hero-stage")
      .evaluate((e) => e.classList.contains("is-paused")),
  );
  await page.getByRole("button", { name: "Play hero motion" }).click();
  await page.waitForTimeout(11000);
  check(
    "Second cinematic scene",
    await page
      .locator(".hero-shot-learning")
      .evaluate((e) => parseFloat(getComputedStyle(e).opacity) > 0.5),
  );
  await shot("hero-second-scene-1440.png", page.locator(".hero"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  check(
    "Reduced motion",
    (await page
      .locator(".hero-shot-courtyard")
      .evaluate((e) => getComputedStyle(e).animationName === "none")) &&
      !(await page.locator(".hero-shot-learning").isVisible()),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await load("/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  check(
    "Skip link",
    await page.locator("main").evaluate((e) => e === document.activeElement),
  );
  await page.evaluate(() => scrollTo({ top: 700, behavior: "instant" }));
  await page.waitForTimeout(200);
  await page.locator('footer a[href="/our-school"]').click();
  await page.waitForURL("**/our-school");
  await page.goBack();
  await page
    .waitForFunction(
      () => location.pathname === "/" && scrollY > 600,
      {},
      { timeout: 10000 },
    )
    .catch(() => {});
  check(
    "Back restores scroll",
    await page.evaluate(() => location.pathname === "/" && scrollY > 600),
    await page.evaluate(() => ({
      y: scrollY,
      state: history.state,
      path: location.pathname,
    })),
  );
  await load("/");
  await page.getByRole("link", { name: "Meet the chess initiative" }).click();
  await page.waitForTimeout(400);
  check(
    "Activity deep link",
    await page
      .locator("#chess")
      .evaluate((e) => Math.abs(e.getBoundingClientRect().top) < 180),
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await load("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator(".mobile-learning-toggle").click();
  await page.locator("#mobile-learning a").last().click();
  check(
    "Mobile learning navigation",
    new URL(page.url()).pathname === "/learning/junior-school" &&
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
  for (const width of [320, 768, 1100]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/our-school", "/school-life", "/contact"]) {
      await load(route);
      check(
        `Additional responsive ${width} ${route}`,
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      );
    }
  }
  await page.route("**/www.openstreetmap.org/**", (r) => r.abort());
  await load("/contact");
  check(
    "Map fallback without external tiles",
    (await page.locator(".map-preview").isVisible()) &&
      (await page.locator("iframe").count()) === 0,
  );
  check(
    "Area map action",
    await page
      .getByRole("link", { name: "View area map", exact: true })
      .getAttribute("href")
      .then((h) => h.startsWith("https://www.google.com/maps/")),
  );
  await shot("contact-map-fallback.png");
  check(
    "Telephone action",
    (await page.locator(".contact-phone").getAttribute("href")) ===
      "tel:+254702237633",
  );
  check(
    "Contact emails preserved",
    await page
      .locator(".contact-panel")
      .innerText()
      .then(
        (t) =>
          t.includes("info@kwanjengaschool.ac.ke") &&
          t.includes("admissions@kwanjengaschool.ac.ke"),
      ),
  );
  for (const name of ["Get Directions", "Open in Google Maps"])
    check(
      name,
      !!(
        await page.getByRole("link", { name, exact: true }).getAttribute("href")
      )?.startsWith("https://www.google.com/maps/"),
    );
  fs.writeFileSync(
    path.join(out, "results.json"),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
  console.log(
    JSON.stringify({
      checks: report.checks.length,
      routeChecks: report.routes.length,
      errors: report.errors,
      output: out,
    }),
  );
  if (report.errors.length) process.exitCode = 1;
})().catch(async (e) => {
  console.error(e);
  await browser?.close();
  process.exitCode = 1;
});

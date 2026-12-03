// Full-page screenshots of the given pages at phone and desktop widths, for design review.
//
//   node scripts/screenshots.mjs <output-folder>
//   BASE_URL=https://... PAGES=/,/styleguide WIDTHS=390,1440 node scripts/screenshots.mjs out
//
// Also reports any sideways scroll, which the brief forbids at 390 px and 1440 px (B02).
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const base = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const out = process.argv[2] ?? "screens";
const pages = (process.env.PAGES ?? "/,/styleguide").split(",").map((p) => p.trim()).filter(Boolean);
const widths = (process.env.WIDTHS ?? "390,1440").split(",").map(Number);

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const report = [];

for (const width of widths) {
  const context = await browser.newContext({
    viewport: { width, height: width < 768 ? 844 : 900 },
    deviceScaleFactor: 1,
    isMobile: width < 768,
    hasTouch: width < 768,
  });
  const page = await context.newPage();
  for (const route of pages) {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(base + route, { waitUntil: "load", timeout: 60_000 });
    // Scroll through once so lazy images load, then return to the top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });
    // Next.js keeps prefetching linked routes, so "networkidle" may never come; give it a moment.
    await page.waitForLoadState("networkidle", { timeout: 5_000 }).catch(() => {});
    await page.waitForTimeout(800);
    const name = `${route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "-")}-${width}.png`;
    await page.screenshot({ path: path.join(out, name), fullPage: true });
    const { overflow, culprits } = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const culprits = [];
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > vw + 1) {
          const label = `${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 4).join(".")}`;
          culprits.push(`${label} (right edge ${Math.round(r.right)}px): ${(el.textContent || "").trim().slice(0, 40)}`);
        }
      }
      return { overflow: document.documentElement.scrollWidth - vw, culprits: culprits.slice(0, 8) };
    });
    const row = { page: route, width, status: res?.status() ?? null, sidewaysScrollPx: overflow, culprits: overflow > 0 ? culprits : [], errors };
    report.push(row);
    console.log(JSON.stringify(row));
    page.removeAllListeners("pageerror");
  }
  await context.close();
}

await browser.close();
await writeFile(path.join(out, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
if (report.some((r) => r.status !== 200 || r.sidewaysScrollPx > 0 || r.errors.length)) process.exitCode = 1;

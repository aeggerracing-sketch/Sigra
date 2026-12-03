import { expect, test } from "@playwright/test";

// The smoke test CLAUDE.md asks for at the start of every session.
// SMOKE_REQUIRE_DB=1 (set by CI and init.sh) also requires the local Supabase stack to answer.

// Next.js prefetches linked routes in the background (URLs carrying `_rsc=`). While Phase 1
// is under way some linked pages do not exist yet, so those prefetches 404; that is not an
// error on the page under test. Every other console error or failed load still fails.
function isBackgroundPrefetch(url: string): boolean {
  return url.includes("_rsc=");
}

function collectErrors(page: import("@playwright/test").Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    if (m.text().startsWith("Failed to load resource") && isBackgroundPrefetch(m.location().url)) return;
    errors.push(`${m.text()} ${m.location().url}`.trim());
  });
  return errors;
}

test("the home page loads without errors", async ({ page }) => {
  const errors = collectErrors(page);
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gain the Victory Today");
  await expect(page.getByRole("link", { name: /Sigra Race Development, home/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test("the style guide loads without errors", async ({ page }) => {
  const errors = collectErrors(page);
  const response = await page.goto("/styleguide");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Style guide");
  expect(errors).toEqual([]);
});

test("the health endpoint answers", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.status).toBe("ok");
  if (process.env.SMOKE_REQUIRE_DB === "1") expect(body.database).toBe("ok");
});

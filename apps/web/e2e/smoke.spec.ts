import { expect, test } from "@playwright/test";

// The smoke test CLAUDE.md asks for at the start of every session.
// SMOKE_REQUIRE_DB=1 (set by CI and init.sh) also requires the local Supabase stack to answer.

function collectErrors(page: import("@playwright/test").Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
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

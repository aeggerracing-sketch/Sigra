import { expect, test } from "@playwright/test";

// The smoke test CLAUDE.md asks for at the start of every session.
// SMOKE_REQUIRE_DB=1 (set by CI and init.sh) also requires the local Supabase stack to answer.

test("the home page loads without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sigra Race Development");
  expect(errors).toEqual([]);
});

test("the health endpoint answers", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.status).toBe("ok");
  if (process.env.SMOKE_REQUIRE_DB === "1") expect(body.database).toBe("ok");
});

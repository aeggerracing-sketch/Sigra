import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests run with no credentials and no network (CLAUDE.md). Stub Stripe, Mux
// and email at the module boundary; end-to-end tests live in e2e/ and use Playwright.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["**/*.test.ts", "**/*.test.tsx"],
    exclude: ["node_modules/**", ".next/**", "e2e/**"],
  },
});

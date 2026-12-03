import { describe, expect, it, vi } from "vitest";
import { checkDatabase } from "./health";

const env = {
  NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321/",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test",
};

describe("checkDatabase", () => {
  it("reports 'not configured' and makes no request when the URL or key is missing", async () => {
    const fetchImpl = vi.fn();
    expect(await checkDatabase({}, fetchImpl)).toBe("not configured");
    expect(await checkDatabase({ NEXT_PUBLIC_SUPABASE_URL: env.NEXT_PUBLIC_SUPABASE_URL }, fetchImpl)).toBe(
      "not configured",
    );
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("calls the Auth health endpoint with the publishable key and reports 'ok'", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true });
    expect(await checkDatabase(env, fetchImpl)).toBe("ok");
    expect(fetchImpl).toHaveBeenCalledWith(
      "http://127.0.0.1:54321/auth/v1/health",
      expect.objectContaining({ headers: { apikey: "sb_publishable_test" } }),
    );
  });

  it("reports 'unreachable' on an error status or a network failure", async () => {
    expect(await checkDatabase(env, vi.fn().mockResolvedValue({ ok: false }))).toBe("unreachable");
    expect(await checkDatabase(env, vi.fn().mockRejectedValue(new Error("ECONNREFUSED")))).toBe("unreachable");
  });
});

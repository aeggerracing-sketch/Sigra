// Health check used by /api/health and the smoke test.
//
// The app must run with no Supabase configured (the Hostinger preview has none in
// phase 0), so a missing configuration is reported, not treated as a failure.

export type DatabaseHealth = "ok" | "unreachable" | "not configured";

export type HealthEnv = {
  NEXT_PUBLIC_SUPABASE_URL?: string;
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
};

type FetchLike = (input: string, init?: { headers?: Record<string, string>; signal?: AbortSignal }) => Promise<{ ok: boolean }>;

/** Asks Supabase Auth's health endpoint whether the stack answers. */
export async function checkDatabase(
  env: HealthEnv,
  fetchImpl: FetchLike = fetch,
  timeoutMs = 3000,
): Promise<DatabaseHealth> {
  const url = env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return "not configured";

  try {
    const res = await fetchImpl(`${url.replace(/\/+$/, "")}/auth/v1/health`, {
      headers: { apikey: key },
      signal: AbortSignal.timeout(timeoutMs),
    });
    return res.ok ? "ok" : "unreachable";
  } catch {
    return "unreachable";
  }
}

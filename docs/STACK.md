# Stack

Installed versions and the documentation each part relies on. Session 0, part 2 fills in every "confirm" line from the package's own docs before using it.

## Versions

| Part | Version | Status |
|---|---|---|
| Node.js | 22 LTS or newer | confirm the Node version the Hostinger web app runs and match it |
| Next.js | 16.3.x (Active LTS line as of Sep 2026) | confirm the newest patch; a scheduled security release is set for Dec 15, 2026 |
| sharp | 0.35.5 or later | required by the Oct 14, 2026 Next.js security update |
| React, TypeScript, Tailwind, ESLint | — | confirm |
| @supabase/supabase-js, @supabase/ssr, Supabase CLI | — | confirm; use publishable and secret keys, not anon and service_role |
| stripe (Node), Stripe CLI | — | confirm; pin the API version in code |
| Mux Node SDK and player | — | confirm |
| Vitest, Playwright | — | confirm |
| Python | 3.12 | |
| uv, Typer, numpy, Pillow, pytest | — | confirm |
| libxrk | 0.14.1 (released Nov 14, 2026) | MIT; wheels for Windows x86-64, macOS arm64 and Linux, Python 3.10 to 3.14 |
| ffmpeg | — | confirm on both target machines |
| actions/checkout, actions/setup-node, astral-sh/setup-uv | v4, v4, v6 as written | confirm current major versions |

## Facts relied on so far

- Next.js moved to a scheduled monthly security release in July 2026; nextjs.org/blog/security lists each one.
- Supabase is deprecating the legacy anon and service_role keys by the end of 2026. Row level security policies are still written for the anon and authenticated roles; secret keys bypass them.
- libxrk stores most analog, IMU and CAN channels as float16; cast before arithmetic. Laps are `log.laps` with num, start_time and end_time.
- GoPro: GPS5 at about 18 Hz on the HERO5; GPS9 at about 10 Hz from the HERO11; the HERO12 has no GPS receiver (gpmf-parser README).
- Hostinger Business web hosting runs Node.js web apps from GitHub or a .zip, with automatic builds on push.
- Claude Code: a Stop hook that exits 2 sends Claude back to work; `stop_hook_active` is true when Claude is already continuing because of a stop hook. `/goal` keeps the permission mode, and its checker reads only the conversation.

## Measured

- Telemetry render speed on Windows with NVIDIA: not measured yet.
- Telemetry render speed on Apple Silicon: not measured yet.

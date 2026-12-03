# Stack

Installed versions and the documentation each part relies on.

## Versions

Confirmed 2026-12-02 from each project's release tags on GitHub (this session could not reach the npm registry). Direct dependencies are pinned exactly in package.json; there is no lockfile yet (see "Open" below), so transitive versions resolve at install time.

| Part | Version | Where pinned | Notes |
|---|---|---|---|
| Node.js | 22 (CI); `>=22.12` in engines | apps/web/package.json, check.yml | Hostinger offers 18, 20, 22 (its default) and 24. 22.12+ is needed by Vitest 5 and for require(esm) |
| Next.js | 16.5.0 (released 2026-12-02) | apps/web | Newest stable; previous line 16.4.6 (2026-11-09). Check nextjs.org/blog/security each session; a scheduled security release is due 2026-12-15 |
| eslint-config-next | 16.5.0 | apps/web | Matches Next.js |
| React, React DOM | 19.3.1 | apps/web | The version create-next-app 16.5.0 installs |
| sharp | 0.35.6 | apps/web | Next.js 16.5.0 asks for ^0.35.6; the brief's floor is 0.35.5 |
| TypeScript | 5.9.3 | apps/web | create-next-app still asks for ^5; TypeScript 6 and 7 exist but are not adopted |
| Tailwind CSS, @tailwindcss/postcss | 4.3.3 | apps/web | create-next-app pins 4.3.3: 4.3.4's CommonJS build fails on Node without require(esm). 4.3.5 exists; revisit |
| ESLint | 10.16.0 | apps/web | |
| Vitest | 5.1.2 | apps/web | Needs Vite as a peer; Node ^22.12 or ^24 |
| Vite | 8.4.1 | apps/web | Peer of Vitest |
| Playwright (@playwright/test) | 1.65.2 | apps/web | Next.js peer range ^1.51.1 |
| @types/node, @types/react, @types/react-dom | ^22, ^19, ^19 | apps/web | Ranges, as create-next-app writes them; exact versions resolve at install |
| Supabase CLI (npm `supabase`) | 3.5.0 | package.json (repo root) | v3 is a rewrite: `supabase init` writes supabase/config.jsonc (TOML still read); ships per-platform binaries as optional npm packages, no download at install |
| @supabase/supabase-js | 2.120.0 (latest) | not installed yet | Phase 2 adds it with @supabase/ssr 0.12.7 |
| Postgres (local) | 17 | supabase/config.jsonc | `db.major_version`; match the hosted project when it is created |
| Python | 3.12 | tools/overlay/.python-version | requires-python >=3.12 |
| uv | 0.13.12 latest; uv_build >=0.13.12,<0.14 | tools/overlay/pyproject.toml | |
| Typer | >=0.29.3 | tools/overlay | Latest 0.29.3 |
| pytest | >=9.2.0 | tools/overlay (dev group) | |
| numpy, Pillow, libxrk | not installed yet | | Phase 6. libxrk 0.14.1 (2026-11-14), MIT, wheels for Windows x86-64, macOS arm64 and Linux, Python 3.10 to 3.14 |
| Stripe, Mux, email SDKs | not installed yet | | Phases 3 to 5; pin the Stripe API version in code |
| ffmpeg | not checked | | Phase 6, on both target machines |
| actions/checkout | v7 (7.0.1) | check.yml | |
| actions/setup-node | v7 (7.2.0) | check.yml | |
| astral-sh/setup-uv | v10.4.1 | check.yml | No floating major tags after v7, so pinned to the release |
| actions/upload-artifact | v7 (7.0.2) | check.yml | |

## Open

- **Lockfiles.** apps/web/package-lock.json, package-lock.json and tools/overlay/uv.lock do not exist yet. init.sh runs `npm install` / `uv sync` when they are missing, which creates them. The first session that can install packages runs `./scripts/init.sh --ci` and commits all three; init.sh then switches to `npm ci` by itself.
- **npm peer warnings.** CI's install prints three `npm warn ERESOLVE overriding peer dependency` lines in apps/web. The install and every check pass; find the package with `npm ls --all` once a lockfile exists.

## Facts relied on so far

- create-next-app 16.5.0 (packages/create-next-app/templates/app-tw/ts in vercel/next.js at tag v16.5.0): tsconfig, eslint.config.mjs (flat config via `eslint/config`, `eslint-config-next/core-web-vitals` and `/typescript`), postcss.config.mjs with `@tailwindcss/postcss`, `lint: "eslint"` script. apps/web copies these; the page, layout and fonts differ (no Google font download at build).
- `next typegen` (Next.js 16 CLI docs) generates route types without a build, so `typecheck` is `next typegen && tsc --noEmit`.
- Next.js picks the workspace root by looking for a lockfile; with one at the repository root it guessed wrong in CI, so next.config.ts sets `turbopack.root` and `outputFileTracingRoot` to apps/web (turbopack config docs, 16.5.0).
- Supabase CLI 3.5.0 (supabase/cli at tag v3.5.0, apps/cli/docs): `supabase status -o env` prints API_URL, PUBLISHABLE_KEY and SECRET_KEY (and the legacy ANON_KEY, SERVICE_ROLE_KEY); `supabase start -x` takes service names such as studio, imgproxy, logflare, vector; `supabase test db` enables pgTAP, runs pg_prove on supabase/tests, and drops it again; `db reset` applies migrations then supabase/seed.sql. `--local`, `--linked` and `--db-url` are deprecated for `--remote` and go away in v4.
- Supabase is deprecating the legacy anon and service_role keys by the end of 2026. Row level security policies are still written for the anon and authenticated roles; secret keys bypass them. The app reads NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY and SUPABASE_SECRET_KEY.
- Hostinger Node.js web apps (docs.hostinger.com/node.js): build settings include Root directory (we use apps/web), framework preset, Node version (18, 20, 22, 24), build script and output directory; the package manager is detected from the lockfile; monorepo apps deploy from a subfolder. Seen in the first builds (2026-12-03): Node 22 with npm 10.9.9, a plain `npm install` (dev dependencies included), auto-deployment on push, and a build sandbox that refuses loopback TCP connections, hence `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` (Next.js 16.5.0 config docs; it falls back to child processes on Node 24.13.1+).
- Claude Code permissions (code.claude.com/docs/en/permissions): Read and Edit rules use gitignore patterns; a bare `.env` matches only the current directory, `/` anchors at the project, a deny rule cannot be carved out by an allow rule, and a Read deny also blocks Edit and Write. Hence `Read(/**/.env.local)` and friends, with no rule that matches .env.example.
- Next.js moved to a scheduled monthly security release in July 2026; nextjs.org/blog/security lists each one.
- libxrk stores most analog, IMU and CAN channels as float16; cast before arithmetic. Laps are `log.laps` with num, start_time and end_time.
- GoPro: GPS5 at about 18 Hz on the HERO5; GPS9 at about 10 Hz from the HERO11; the HERO12 has no GPS receiver (gpmf-parser README).
- Claude Code: a Stop hook that exits 2 sends Claude back to work; `stop_hook_active` is true when Claude is already continuing because of a stop hook. `/goal` keeps the permission mode, and its checker reads only the conversation.

## Measured

- CI (ubuntu-latest), first green run: install and Supabase start, check.sh, db reset and the smoke test (next build, next start) together finish in a few minutes.
- Telemetry render speed on Windows with NVIDIA: not measured yet.
- Telemetry render speed on Apple Silicon: not measured yet.

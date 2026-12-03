# Decisions

Newest first. Each entry says what was decided, why, and who decided.

## 2026-12-03 · Phase 1, part 1

### Palette from the logo plus the current site (Claude)

Sampled the logo: navy #1a1f5d, orange #ff5e04, black, white. Kept the current site's surfaces (#1d1e20 page, #0d141a panels, #dadce0 light band) and its darker orange #d85e1a for hover. Dropped the current site's blue #176be0: it is the website builder's default link colour, not in the logo. Orange text on dark and dark text on orange both pass AA; white text on orange does not, so primary buttons use dark text.

### Type: Barlow Condensed and Montserrat (Claude)

The brief asks for a condensed display face for numbers and lap times. Barlow Condensed (open licence, Google Fonts via next/font, self-hosted at build) has tabular figures and reads well in caps. Montserrat stays for body text because the current site uses it.

### Previews per pull request (Claude)

Hostinger's web app builds a preview link for each pull request into the branch it tracks. While it tracks `phase-0`, Phase 1 work goes in PR #2 into `phase-0`, which gives the owner a separate preview without changing the web app's settings. Hostinger reacted only once the pull request was opened (it had been retargeted from `main`, then closed and reopened). After PR #1 merges, the web app tracks `main` and phase pull requests target `main`.

### Screenshots and site capture run on GitHub (Claude)

Claude's shell cannot reach gainthevictory.com or hostingersite.com, so two workflows do it: capture-site-images (on demand) and screenshots (on every push to a phase branch, published to the `screenshots` branch, replaced each run).

### Prefetch 404s are not smoke-test failures, for now (Claude)

Next.js prefetches linked routes; until Phase 1 builds them, /go-racing, /shop and the rest 404. The smoke test ignores failed background prefetches (URLs with `_rsc=`) but still fails on any other console error. B11 to B13 check every link once the pages exist.

## 2026-12-02 · Session 0, part 2 (GitHub reachable, no package installs)

### Scaffolds written by hand, verified in CI (Claude)

This session could reach GitHub but not the npm registry, PyPI or Docker. So apps/web was written from create-next-app 16.5.0's own template files (read from vercel/next.js at tag v16.5.0), supabase/config.jsonc was copied from the template inside Supabase CLI 3.5.0, and versions were confirmed from release tags. CI installs, builds and tests everything; the first CI run on the scaffold passed every step. No lockfile exists yet (docs/STACK.md, "Open").

### Repository layout for tooling (Claude)

apps/web is a self-contained npm project (its own package.json, later its own lockfile), so the Hostinger web app can build it with Root directory = apps/web and never installs repository tooling. The Supabase CLI is a dev dependency of a small package.json at the repository root, because scripts call `npx supabase` from there. No npm workspaces.

### Skeleton choices (Claude)

- No Google font in the skeleton: phase 1 picks the type, and a font download at build time is one more thing that can break a Hostinger build.
- `/api/health` reports `database: "not configured"` instead of failing when Supabase variables are absent, because the Hostinger preview has no Supabase project in phase 0.
- The skeleton page sets `robots: noindex` so the temporary preview address is not indexed.
- Supabase config is JSONC because that is what CLI 3.5.0's `supabase init` writes. init.sh, check.sh and CI accept config.toml too.

### First migration builds no feature tables (Claude)

Phase 0 has no tables to protect, so the baseline migration adds a `private` schema (for canAccess() and other policy helpers, not exposed by the API) and `private.unprotected_relations()` (named `tables_without_rls()` before the review below). The pgTAP test `supabase/tests/rls_enabled.test.sql` fails if anything in `public` can be read around row level security, so every later migration is held to CLAUDE.md's rule automatically. The seed file is empty until phase 2 adds the two test families and the coach.

### Deny rules rewritten (Claude)

The part 1 rules (`Read(.env)`, `Read(.env.*)`, `Read(!.env.example)`) matched only the repository root, and a deny rule cannot carry a `!` exception, so `.env.*` would also have blocked .env.example. They now name each secret file pattern under `/**/` (`.env`, `.env.local`, `.env.*.local`, `.env.development`, `.env.production`, `.env.test`, `.env.keys`, `secrets/**`) and leave .env.example readable. Entry A10 checks it in a Claude Code session; this chat session does not load the repository's settings, so it could not.

### Branch protection on main (Claude, owner asked for it in the progress list)

Set in GitHub's settings page (the session's API access cannot write protection): pull request required, zero approvals (a solo owner cannot approve their own pull request), status check `check` required, rules apply to administrators, no force pushes or deletions. GitHub Free enforces branch protection only on public repositories; the brief asked for a private repository, and the repository is public today. If it is made private on the Free plan, this protection stops being enforced.

### Site images captured by a script, not by hand (Claude)

The shell cannot reach gainthevictory.com, and the browser tool withholds the image addresses from Claude. scripts/capture-site-images.mjs does the capture in one command wherever the site is reachable. Its extraction was run inside the live site in the browser: 14 pages give 1 logo, 1 site-wide graphic, 19 team photos (all 20 downloadable, 27.5 MB), 10 template stock images, 4 placeholder product images and 3 YouTube thumbnails. Placeholders and thumbnails are listed in images.json but not downloaded.

### Phase 0 review: what was fixed and what was not (Claude)

The read-only reviewer agent reviewed the phase-0 branch. Fixed:

- The features guard skipped the comparison whenever `git show` failed, so a shallow clone or a missing origin/main switched it off. It now fails when the baseline ref does not exist; only a main that exists without features.json (before the first merge) gets the format-only check. CI also runs main's copy of the guard, so a pull request that weakens the guard is still checked by the old one.
- `--open <phase>` counted entries without validating, so marking entries passing with no evidence could satisfy a `/goal`. It now runs the full guard first and exits 1 on any problem.
- The row level security check missed views (which run as their owner unless `security_invoker` is set), materialized views and foreign tables. `private.unprotected_relations()` replaces `private.tables_without_rls()` and covers them; the policy test probes a table, a view and a materialized view.
- check.sh skipped policy tests when the local stack was down. It now fails instead; `CHECK_SKIP_DB=1` skips on purpose and says so in the output.
- The capture script could save a placeholder product image as a team photo if it also appeared on the home page, could overwrite files with the same name, and treated any header image with "logo" in its alt as the logo. All three fixed and tested.
- Deny rules and .gitignore now also cover `.env.staging`, `.env.ci`, `.envrc` and supabase/signing_keys.json.

Left for later, with reasons:

- The Stop hook always lets the second stop through. That is the brief's design (section 3), so Opus can stop to ask for things only the owner can give.
- A pull request can still edit check.yml itself. Closing that needs a GitHub ruleset that requires a workflow from main, which GitHub offers on paid plans; the owner reviews workflow changes in each pull request instead.
- `/api/health` reports the database as "ok" when Supabase Auth answers, not Postgres itself. Good enough for a smoke test; phase 2 can query a table once one exists.
- supabase/config.jsonc keeps the CLI defaults (site_url 127.0.0.1:3000, email confirmations off, 6-character passwords). They only affect the local stack; phase 2 sets the auth rules, and the hosted project is configured separately.
- Build-time packages (TypeScript, Tailwind) stay devDependencies, as create-next-app writes them: Hostinger's build runs a plain `npm install`, which installs them (384 packages in the first build).

### Turbopack runs PostCSS in worker threads (Claude)

Hostinger's build sandbox refuses loopback TCP connections, and Turbopack's default is to run PostCSS in child processes that talk to it over one. The first Hostinger build failed with "Node.js worker processes could not connect to Turbopack". next.config.ts sets `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` (Next.js 16.5.0), which needs no socket, so `next build` stays plain and dev and build both use Turbopack. On Node 24.13.1 and newer, Next.js falls back to child processes because of a Node bug; if the web app is moved to such a version, change the build script to `next build --webpack`.

### Preview web app tracks phase-0 until the first merge (owner)

The owner chose to create the Hostinger preview now from the phase-0 branch. After the phase 0 pull request is merged, switch the web app's branch to main in hPanel (Deployments → Deployment settings).

## 2026-12-02 · Session 0, part 1 (no network)

### Hosting moves to a Hostinger Node.js web app (owner)

The owner chose to host on the existing Hostinger Business plan instead of Vercel. The plan runs Node.js web apps (up to five) and rebuilds them from GitHub on every push. One preview web app tracks main on a temporary hostingersite.com address; a second can track the open phase branch. gainthevictory.com stays on the Website Builder site until launch. The Business plan's current term ends 2027-03-12; the domain renews automatically on 2027-03-18.

Consequences: no per-pull-request previews; environment variables live in hPanel; scheduled work runs from Supabase Cron, not a host scheduler; the app must keep running with plain `next build` and `next start`.

### Brief revision 1 (Claude, after review; owner to confirm)

Changes from the original Dec 2 brief, all in docs/BRIEF.md:

1. Hosting: decision 2, section 5 table and notes, section 7A, Session 0 step 7 and section 11 now describe a Hostinger web app. Added "Why Hostinger by default" under section 2.
2. Section 1: added the steps to connect GitHub and allow package installs before Session 0, and to connect the repo to a Hostinger web app after it.
3. Stop hook: lets the turn end when `stop_hook_active` is true, so Opus can stop to ask for things only the owner can give. check.sh must pass with no credentials or network (also a new CLAUDE.md rule).
4. Features guard: compares with main's copy, refuses additions as well as removals and rewording, and refuses `passes: true` without evidence. Added `--open <phase>` for the goal condition.
5. Unattended runs: start in auto mode; the `/goal` condition asks Opus to print the proof, because the goal checker reads only the conversation.
6. Invariant 3: assigned coaches and admins can play footage without the driver holding a membership; membership gates guardians and drivers only.
7. New invariant 11: a driver login cannot start a checkout, create a listing or use classifieds messages. Roles table, Minors, workstreams D and I, Session 0 prompt and the access review updated; "ten invariants" became "eleven".
8. Decision 8: classifieds posting needs a verified adult account (follows from invariant 11).
9. Next.js note: replaced the past August 26 release with the monthly security release rule and sharp 0.35.5 or later.
10. GoPro GPS: older cameras write GPS5 (about 18 Hz on the HERO5), HERO11 and HERO13 write GPS9 at about 10 Hz; the adapter reads either and resamples.
11. Telemetry upload: resumable chunks, since a 12-minute file is about 720 MB.
12. Video retention: added a session star (workstream F) and a retention job (workstream J) so the after-launch rule has something behind it.
13. Products (owner request): every product and variant carries a SKU and its own photos; a catalogue import pairs photos by SKU file name and reports mismatches before publishing; admin refuses products without them. Added to decision tables, workstream D, the phase 3 gate, the launch review, CLAUDE.md and the section 11 catalogue line.
14. Redirects: added the four old product addresses (/sodi-kart-masterpiece, /sodi-kart-model-x, -1, -4) to /sodi.
15. "What exists today" now describes the store as it was found (four placeholder products sharing one image).
16. Deny rules described as best-effort, with the real protection being no live keys on the build machine.

### Package manager: npm (Claude)

npm is the mainstream choice and what Hostinger's Node.js builds expect by default. Revisit only if the build needs workspaces that npm handles badly.

### features.json written before the app exists (Claude)

156 entries: every "Done when" line in section 7, every section 8 test, the eleven invariants (invariant 10 split into webhooks, secrets and video; invariant 11 into store and classifieds), and the build items that a person can check. Ids are the workstream letter and a number (D04), or INV-nn for invariants. Two operations entries sit in the phase that builds their feature: D22 (order email) and F15 (retention job).

### Content capture without image files (Claude)

The current site's copy was captured by browsing it. Image addresses could not be exported in this session, so the next session downloads them; content-migration/README.md says how.

### Earlier Hostinger sites left alone (Claude)

The account also holds a WordPress site (gainthevictory-com-772756.hostingersite.com) and an AI Builder app (grey-lobster-411639.hostingersite.com, "Athletic Performance Management" sign-in). Neither holds products or content the rebuild needs; nothing was changed. The owner can retire them.

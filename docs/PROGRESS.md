# Progress

## 2026-12-03 · Phase 1, part 1: style guide and home page draft (look approval pending)

This chat session could reach GitHub and the owner's Chrome, but not npm or the preview sites from its shell, so builds, tests and screenshots ran on GitHub Actions and Hostinger.

### Done

- Branch `phase-1` from `phase-0` (PR #1 is not merged yet: the merge is the owner's). PR #2 (`phase-1` into `phase-0`) gets its own Hostinger preview: **https://desired-yellowgreen-dove-46.hostingersite.com**.
- A14: the current site's photos, logo and images.json captured by a new workflow on GitHub (`.github/workflows/capture-site-images.yml`), since Claude's shell cannot reach gainthevictory.com.
- Design tokens (app/globals.css, lib/tokens.ts): logo navy, orange, black, white, plus the current site's asphalt, pit, light band and hover orange. Every text pairing is AA or better, unit-tested.
- Type: Barlow Condensed for display, buttons and lap times; Montserrat for body.
- Components: header with mobile menu and skip link, footer, buttons (square corners), fields, photo tiles, section heading with the arrow rule, owner marker.
- /styleguide (B01) and the home page (B02) with the team's photos and migrated copy.
- Screenshot workflow (`.github/workflows/screenshots.yml`): builds like Hostinger, takes full-page shots at 390 and 1440 px, reports sideways scroll and page errors, publishes to the `screenshots` branch.
- Smoke test now checks the home page and the style guide; background prefetches of pages not built yet are ignored.
- features.json: A14, B01, B02 pass with evidence.

### CI

PR #2, workflow `check`, green on a3b8762 (types, lint, unit tests, policy tests, db reset, smoke on next build/start). Screenshots workflow green on a3b8762: all four views status 200, no sideways scroll, no page errors.

### Next

1. Owner approves the look (or names what to change) on the PR #2 preview. That is the phase 1 gate in section 9; no other page is built until then.
2. Then: Team, Go Racing, SODI, Contact and legal shells (B03 to B07), forms with Turnstile and the database (B08 to B10), redirects, metadata, sitemap and structured data (B11 to B14), Lighthouse and keyboard checks (B15, B16), placeholder sweep (B17), error monitoring (B18).
3. After PR #1 merges: retarget PR #2 to `main`, switch the Hostinger web app to `main`, pass A15.

### Owner actions waiting

- Merge PR #1 on GitHub (the Phase 0 sign-off). This session's attempt to merge it was blocked; merges stay with the owner.
- Look at the draft and approve it or say what to change.
- Answer the Phase 1 questions in docs/CONTENT_NEEDED.md ("Phase 1 questions").

## 2026-12-02 · Session 0, part 2 (GitHub and the owner's Chrome; no package installs)

This session could reach GitHub (clone, push, CI logs) and drive the owner's Chrome, but npm, PyPI, Docker and gainthevictory.com were blocked from its shell. Scaffolds were written from the official templates and verified by CI, which installs, builds and tests everything.

### Done

- apps/web: Next.js 16.5.0 skeleton (TypeScript strict, Tailwind 4, App Router) with `typecheck`, `lint`, `test:unit` (Vitest 5), `test:e2e` and `smoke` (Playwright). `/api/health` reports the database state. next.config.ts pins the app root.
- Repository root package.json with the Supabase CLI 3.5.0 as a dev dependency.
- supabase/: config.jsonc as `supabase init` writes it, baseline migration (private schema, `private.unprotected_relations()`), empty seed, pgTAP test that fails on any table, view or materialized view in public that can be read around row level security.
- scripts/init.sh writes apps/web/.env.local from `supabase status -o env`; installs the Playwright browser; `--ci` skips unused Supabase services.
- tools/overlay: uv project (`gtv-overlay --version`, Typer, pytest).
- CI: actions bumped to current majors; adds `supabase db reset` and the smoke test against `next build` / `next start`.
- scripts/capture-site-images.mjs plus unit tests (check.sh runs them). Extraction checked inside the live site; see content-migration/README.md.
- Deny rules rewritten to cover nested .env files and secrets/ while leaving .env.example readable.
- Branch protection on main: PR required, check `check` required, applies to admins, no force pushes or deletions.
- docs/STACK.md (versions and the docs relied on), DECISIONS.md (part 2 entries), CLAUDE.md commands.
- Phase review by the read-only reviewer agent; its correctness and security findings fixed (DECISIONS.md, "Phase 0 review").
- features.json: A03, A05, A06, A07, A08, A09, A11, A12, A13, A16 pass with evidence.

### CI

PR #1, workflow `check`, every step green on each push of this session (install and start stack, check.sh, db reset, smoke test). check.sh output from CI is in `.review/check.txt` when a review runs; the CI log has it under the "Check" step.

### Still open in phase 0

| Entry | Why it is open | Who / what closes it |
|---|---|---|
| A01 fresh clone, one command | Needs a machine with Docker; CI runs `init.sh --ci` and the smoke test, which is close but not the step as written | Next session on a machine with Docker, or the owner |
| A02 check.sh with no network | This sandbox has no installed dependencies, so check.sh cannot pass here; CI runs it with network on | Next session with installs: run it with the network off |
| A04 Stop hook blocks a broken type | This chat session does not run the repository's hooks | A Claude Code session in the repository |
| A10 deny rules | This chat session does not load .claude/settings.json (the dummy files were readable) | A Claude Code session in the repository |
| A14 site images | The shell cannot reach the site and the browser tool withholds image addresses | Anyone with Node 22 and internet: `node scripts/capture-site-images.mjs`, then commit |
| A15 Hostinger preview | Live from phase-0; the entry needs a rebuild from main | Owner merges PR #1; then switch the web app to main (see below) |

### Hostinger preview

**Preview URL: https://quaint-seashell-elephant-49.hostingersite.com** (temporary Hostinger address; the page sets noindex).

Created 2026-12-03 in hPanel with the owner's approval: Web App from GitHub (aeggerracing-sketch/Sigra, branch phase-0, auto-deployment on), framework Next.js, Node 22.x, root directory apps/web, npm, build `npm run build`, output `.next`, no environment variables. The first build failed: Hostinger's build sandbox refuses Turbopack's loopback connections for PostCSS. Commit b408572 switched that work to worker threads; the push redeployed automatically (b408572, completed in 1m 37s). Checked in the browser: the home page returns 200 and shows the skeleton heading, with no console errors; `/api/health` returns `{"status":"ok","database":"not configured"}`.

A15 stays open: its steps ask for a rebuild from main. After PR #1 is merged, switch the web app's branch to main (Deployments, deployment settings), push or redeploy, and check the page again.

### Next session

1. Run `./scripts/init.sh --ci` and commit package-lock.json, apps/web/package-lock.json and tools/overlay/uv.lock (docs/STACK.md, "Open").
2. Close A01, A02, A04, A10 and A14 as described above.
3. Run the smoke test against the preview: `cd apps/web && BASE_URL=https://quaint-seashell-elephant-49.hostingersite.com npm run smoke`.

### Owner actions waiting

- Review and merge PR #1. Merging makes features.json on main the baseline the guard compares against; that is the phase 0 gate. Then switch the Hostinger web app's branch from phase-0 to main.
- Decide whether the repository stays public. The brief says private, but on GitHub Free branch protection is only enforced on public repositories.
- Confirm the brief revision listed in DECISIONS.md.
- Start gathering docs/CONTENT_NEEDED.md, the product sheet first.

## 2026-12-02 · Session 0, part 1 (Claude in a chat with no package installs)

This session could browse but could not install packages, push to GitHub, or run Docker images. It did everything Session 0 can do without those, and left the rest below.

### Done

- docs/BRIEF.md: the brief as Markdown, revision 1 (see DECISIONS.md).
- CLAUDE.md, .claude/settings.json (deny rules, Stop hook), .claude/hooks/stop-check.mjs, .claude/agents/reviewer.md.
- scripts/guard-features.mjs: tested against a baseline on main for removal, rewording, addition, passing without evidence, and `--open`.
- scripts/check.sh: runs the guard now; runs web, database and overlay checks as each part appears.
- scripts/init.sh: dependency install and Supabase start; unrun (no network).
- .github/workflows/check.yml: unrun until the repo is on GitHub.
- features.json: 156 entries, all failing.
- content-migration/: copy of every page, product inventory, brand colours and type. No image files yet.
- docs: DECISIONS, STACK, CONTENT_NEEDED, BACKLOG.

### Not done then (part 2 above picked these up)

1. Scaffold apps/web with create-next-app (Next.js 16, TypeScript strict, Tailwind, App Router), and add npm scripts `typecheck`, `lint`, `test:unit` (Vitest) and Playwright.
2. Add the Supabase CLI as a dev dependency, run `supabase init`, and write the first migration and seed. Finish the TODO in scripts/init.sh that writes apps/web/.env.local, and add a smoke test.
3. Scaffold tools/overlay as a uv project with pytest so check.sh picks it up.
4. Confirm current versions of every dependency and GitHub action; record them in docs/STACK.md.
5. Download the current site's images and logo into content-migration/ (see its README).
6. Push main and the phase-0 branch, set branch protection on main, open the pull request, and see CI pass.
7. Ask the owner, then create the Hostinger Node.js web app from the repo on a temporary address; record the preview URL here.
8. Pass entries A01 to A16.

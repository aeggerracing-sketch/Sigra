# Progress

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
| A15 Hostinger preview | See below | |

### Hostinger preview

The owner said yes to creating it from the phase-0 branch. Started in hPanel (Create site → Web App → temporary domain quaint-seashell-elephant-49.hostingersite.com → Import Git repository). Waiting on the owner to approve Hostinger's GitHub connection in the window GitHub opened. Settings to use: framework Next.js, branch phase-0, Node 22, root directory apps/web, build `npm run build`, default start. After PR #1 merges, switch the branch to main in Deployments → Deployment settings.

### Next session

1. Run `./scripts/init.sh --ci` and commit package-lock.json, apps/web/package-lock.json and tools/overlay/uv.lock (docs/STACK.md, "Open").
2. Close A01, A02, A04, A10 and A14 as described above.
3. Finish the Hostinger preview if it is not live, run the smoke test against it with `BASE_URL=https://<preview> npm run smoke`, and record the URL here.

### Owner actions waiting

- Approve the Hostinger GitHub connection (then the preview can be finished).
- Review and merge PR #1. Merging makes features.json on main the baseline the guard compares against; that is the phase 0 gate.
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

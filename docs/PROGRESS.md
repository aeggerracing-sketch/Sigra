# Progress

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

### Not done: finish these in Session 0, part 2

1. Scaffold apps/web with create-next-app (Next.js 16, TypeScript strict, Tailwind, App Router), and add npm scripts `typecheck`, `lint`, `test:unit` (Vitest) and Playwright.
2. Add the Supabase CLI as a dev dependency, run `supabase init`, and write the first migration and seed. Finish the TODO in scripts/init.sh that writes apps/web/.env.local, and add a smoke test.
3. Scaffold tools/overlay as a uv project with pytest so check.sh picks it up.
4. Confirm current versions of every dependency and GitHub action; record them in docs/STACK.md.
5. Download the current site's images and logo into content-migration/ (see its README).
6. Push main and the phase-0 branch, set branch protection on main, open the pull request, and see CI pass.
7. Ask the owner, then create the Hostinger Node.js web app from the repo on a temporary address; record the preview URL here.
8. Pass entries A01 to A16.

### Owner actions waiting

- Connect GitHub to the Claude session, and allow package installs in the network settings.
- Confirm the brief revision listed in DECISIONS.md.
- Start gathering docs/CONTENT_NEEDED.md, the product sheet first.

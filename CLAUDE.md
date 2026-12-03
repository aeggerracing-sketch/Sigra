# GTV: gainthevictory.com

Kart racing team site for Sigra Race Development: store, courses, driver portal,
Wired to Win academy and classifieds, plus a Python tool that burns telemetry
onto GoPro footage. The specification is docs/BRIEF.md. Read the sections for
the phase you are on, not the whole file.

## Commands
Needs Node 22.12+, Docker (running) and uv. CI runs the same scripts.
- Install:             ./scripts/init.sh --ci   (installs, starts Supabase, writes apps/web/.env.local)
- Start local stack:   ./scripts/init.sh        (the same, then runs the dev server on :3000)
- Smoke test:          cd apps/web && SMOKE_REQUIRE_DB=1 npm run smoke   (starts or reuses the dev server)
- Fast check:          ./scripts/check.sh   (features guard, types, lint, unit tests, policy tests, overlay tests)
- Open entries:        node scripts/guard-features.mjs --open <phase> --verbose
- One test file:       cd apps/web && npx vitest run <file>
- End-to-end tests:    cd apps/web && npm run test:e2e   (BASE_URL=<url> to run against the preview)
- Reset local database: npx supabase db reset
- Policy tests:        npx supabase test db
- Python tool tests:   cd tools/overlay && uv run pytest

## Each session
1. Read docs/PROGRESS.md, features.json and git log --oneline -20.
2. Run ./scripts/init.sh and the smoke test before changing anything.
   If it fails, fix that first.
3. Work on one phase, one features.json entry at a time. Commit after each.
4. Before stopping: update docs/PROGRESS.md, leave the tree clean, push the
   phase branch.

## Rules you cannot infer from the code
- features.json is the definition of done. Change only `passes` and `evidence`.
  Set passes to true only after you used the feature in a running browser, or
  ran the CLI on a fixture, and saw it work. Never delete, add or reword an
  entry. Propose changes to the list in docs/DECISIONS.md.
- Stripe is test mode only. You never hold live keys. Going live is the
  owner's step.
- Never invent business facts: prices, names, SKUs, policies, results, legal
  text. Put a visible [[OWNER: ...]] marker and list it in
  docs/CONTENT_NEEDED.md.
- Every product and variant on sale has its own SKU and its own photos. Never
  reuse one product's photo for another.
- Video bytes never pass through this app or Supabase Storage. Only provider
  IDs do.
- Every table gets row level security before any page reads it, with a test
  proving a second user is refused.
- check.sh must pass with no credentials and no network. Stub Stripe, Mux and
  email in unit tests.
- Hosting is a Hostinger Node.js web app built from GitHub. The app must run
  with plain `next build` and `next start`; use no host-only APIs.
- Your examples for Next.js, Supabase and Stripe are probably older than the
  installed versions. Read the installed version's docs before using an API
  and note what you relied on in docs/STACK.md.
- Stay inside the brief. Park other ideas in docs/BACKLOG.md.

## Asking
Ask at the start of a phase, all questions in one message. After that, decide,
record the decision in docs/DECISIONS.md and continue. Stop only for: spending
money, credentials you lack, production or DNS changes, deleting data, legal
wording.

## Reporting
End each session with: the features.json ids now passing, the command output
or screenshot that shows each, what is unverified and why, and what the owner
must do next.

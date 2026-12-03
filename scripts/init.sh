#!/usr/bin/env bash
# One command from a fresh clone to a running local stack.
#   ./scripts/init.sh        install dependencies, start local Supabase, start the web app
#   ./scripts/init.sh --ci   install dependencies and start Supabase only
#
# Written before the app was scaffolded (see docs/PROGRESS.md). Session 0 must
# finish it: write apps/web/.env.local from the local stack's keys, and add the
# smoke test that CLAUDE.md asks for.
set -euo pipefail
cd "$(dirname "$0")/.."

ci=0
[ "${1:-}" = "--ci" ] && ci=1

need() {
  command -v "$1" >/dev/null 2>&1 || { echo "init: missing $1 ($2)"; exit 1; }
}
need node "Node.js 22 LTS or newer"
need git "git"

if [ -f apps/web/package.json ]; then
  echo "== installing web dependencies"
  npm --prefix apps/web ci
fi

if [ -f tools/overlay/pyproject.toml ]; then
  need uv "https://docs.astral.sh/uv/"
  echo "== installing overlay tool"
  (cd tools/overlay && uv sync)
fi

if [ -f supabase/config.toml ]; then
  need docker "Docker is required for the local Supabase stack"
  echo "== starting local Supabase"
  npx --no-install supabase start
  # TODO(Session 0): write apps/web/.env.local from `npx supabase status -o env`,
  # mapping its URL, publishable key and secret key onto the variable names the app reads.
fi

if [ "$ci" = "0" ] && [ -f apps/web/package.json ]; then
  echo "== starting the web app on http://localhost:3000"
  exec npm --prefix apps/web run dev
fi

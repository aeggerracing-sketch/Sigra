#!/usr/bin/env bash
# One command from a fresh clone to a running local stack.
#   ./scripts/init.sh        install dependencies, start local Supabase, start the web app
#   ./scripts/init.sh --ci   install dependencies and start Supabase only (CI, or before the smoke test)
#
# Needs Node.js 22.12 or newer, Docker (running) and uv.
set -euo pipefail
cd "$(dirname "$0")/.."

ci=0
[ "${1:-}" = "--ci" ] && ci=1

need() {
  command -v "$1" >/dev/null 2>&1 || { echo "init: missing $1 ($2)"; exit 1; }
}
need node "Node.js 22.12 or newer"
need git "git"

# npm ci when a lockfile is committed, npm install otherwise (it then writes one: commit it).
install_npm() {
  if [ -f "$1/package-lock.json" ]; then
    npm --prefix "$1" ci
  else
    echo "init: no package-lock.json in $1 yet; running npm install, which creates it. Commit it."
    npm --prefix "$1" install
  fi
}

if [ -f package.json ]; then
  echo "== installing repository tooling (Supabase CLI)"
  install_npm .
fi

if [ -f apps/web/package.json ]; then
  echo "== installing web dependencies"
  install_npm apps/web
  echo "== installing the Playwright browser"
  (cd apps/web && npx --no-install playwright install chromium)
fi

if [ -f tools/overlay/pyproject.toml ]; then
  need uv "https://docs.astral.sh/uv/"
  echo "== installing overlay tool"
  (cd tools/overlay && uv sync)
fi

if [ -f supabase/config.jsonc ] || [ -f supabase/config.toml ]; then
  need docker "Docker is required for the local Supabase stack"
  docker info >/dev/null 2>&1 || { echo "init: Docker is installed but not running; start it and run this again"; exit 1; }
  echo "== starting local Supabase"
  if [ "$ci" = "1" ]; then
    # Services no test uses yet; skipping them makes CI start faster.
    npx --no-install supabase start -x studio,imgproxy,logflare,vector
  else
    npx --no-install supabase start
  fi

  if [ -f apps/web/package.json ]; then
    echo "== writing apps/web/.env.local from the local stack"
    status_env="$(npx --no-install supabase status -o env)"
    value() {
      printf '%s\n' "$status_env" | sed -n "s/^$1=//p" | head -n 1 | sed -e 's/^"//' -e 's/"$//'
    }
    api_url="$(value API_URL)"
    publishable_key="$(value PUBLISHABLE_KEY)"
    secret_key="$(value SECRET_KEY)"
    if [ -z "$api_url" ] || [ -z "$publishable_key" ] || [ -z "$secret_key" ]; then
      echo "init: 'supabase status -o env' did not give API_URL, PUBLISHABLE_KEY and SECRET_KEY"
      exit 1
    fi
    (
      umask 077
      cat > apps/web/.env.local <<EOF
# Written by ./scripts/init.sh from the local Supabase stack. Local keys only; never commit.
NEXT_PUBLIC_SUPABASE_URL=$api_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=$publishable_key
SUPABASE_SECRET_KEY=$secret_key
EOF
    )
  fi
fi

if [ "$ci" = "0" ] && [ -f apps/web/package.json ]; then
  echo "== starting the web app on http://localhost:3000"
  exec npm --prefix apps/web run dev
fi

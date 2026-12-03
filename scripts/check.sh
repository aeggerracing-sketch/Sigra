#!/usr/bin/env bash
# Fast check: features guard, then types, lint and unit tests for each part that exists.
# Runs locally, in the Stop hook and in CI. It must pass with no credentials and no
# network: unit tests stub Stripe, Mux and email.
#
# Policy tests need the local Supabase stack (./scripts/init.sh starts it; it runs
# offline once its images are pulled). A stack that is down fails the check, so row level
# security tests cannot be skipped by accident. CHECK_SKIP_DB=1 skips them on purpose,
# for a machine without Docker; the output says so.
set -uo pipefail
cd "$(dirname "$0")/.."

failed=()
run() {
  local name="$1"; shift
  echo "== $name"
  if ! "$@"; then failed+=("$name"); fi
}

run "features guard" node scripts/guard-features.mjs
run "scripts: unit tests" node --test 'scripts/*.test.mjs'

if [ -f apps/web/package.json ]; then
  if [ -d apps/web/node_modules ]; then
    run "web: types" npm --prefix apps/web run --silent typecheck
    run "web: lint" npm --prefix apps/web run --silent lint
    run "web: unit tests" npm --prefix apps/web run --silent test:unit
  else
    echo "== web: dependencies missing, run ./scripts/init.sh"
    failed+=("web: dependencies")
  fi
else
  echo "-- apps/web is not scaffolded yet, skipping web checks"
fi

if [ -d supabase/tests ]; then
  if [ ! -d node_modules/supabase ]; then
    echo "== database: Supabase CLI missing, run ./scripts/init.sh"
    failed+=("database: CLI")
  elif npx --no-install supabase status >/dev/null 2>&1; then
    run "database: policy tests" npx --no-install supabase test db
  elif [ "${CHECK_SKIP_DB:-0}" = "1" ]; then
    echo "-- SKIPPED: policy tests (CHECK_SKIP_DB=1); row level security is unchecked in this run"
  else
    echo "== database: local stack is not running; start it with ./scripts/init.sh --ci"
    failed+=("database: stack down")
  fi
fi

if [ -f tools/overlay/pyproject.toml ]; then
  run "overlay: tests" bash -c 'cd tools/overlay && uv run --offline pytest -q -m "not slow"'
else
  echo "-- tools/overlay is not scaffolded yet, skipping"
fi

if [ ${#failed[@]} -gt 0 ]; then
  echo
  echo "check.sh FAILED: ${failed[*]}"
  exit 1
fi
echo
echo "check.sh ok"

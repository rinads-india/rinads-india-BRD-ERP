#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "Bootstrapping BRD ONE from $ROOT_DIR"

if ! command -v pnpm >/dev/null 2>&1; then
  echo "pnpm is required. Install pnpm 10.x and rerun this script." >&2
  exit 1
fi

if [[ ! -f .env && -f .env.example ]]; then
  cp .env.example .env
  echo "Created .env from .env.example"
elif [[ -f .env ]]; then
  echo ".env already exists; leaving it unchanged"
else
  echo "No .env.example found; skipping .env creation"
fi

pnpm install

cat <<'NEXT_STEPS'

Bootstrap complete.

Next steps:
  1. Review .env and set DATABASE_URL if you plan to run migrations locally.
  2. Generate migrations with: pnpm db:generate
  3. Count schema tables with: pnpm db:count-tables
  4. Run checks with: pnpm typecheck && pnpm test
  5. Start the web app with: pnpm dev
NEXT_STEPS

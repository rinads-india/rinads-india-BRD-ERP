#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
COMPOSE_FILE="$ROOT_DIR/infra/docker/docker-compose.yml"

docker compose -f "$COMPOSE_FILE" up -d postgres

cat <<'MSG'

Postgres is starting for BRD ONE local development.

Use:
  export DATABASE_URL=postgres://brd_one:brd_one@localhost:5432/brd_one
  export JWT_SECRET=brd-one-local-development-jwt-secret-change-before-prod
  pnpm db:migrate
  pnpm db:seed

RLS session variable check:
  psql "$DATABASE_URL" -c "select set_config('app.tenant_id', '<tenant-uuid>', true);"

Start the web app after migrations/seed:
  pnpm --filter @brd-one/web dev

MSG

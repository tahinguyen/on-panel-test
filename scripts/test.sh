#!/usr/bin/env bash
# Runs every SQL test file against the database in Docker.
set -euo pipefail
cd "$(dirname "$0")/.."
for f in tests/*.sql; do
  echo "== $f"
  docker compose exec -T db psql -U postgres -d onpanel -v ON_ERROR_STOP=1 -q -f "/tests/$(basename "$f")"
done
echo "All tests passed."

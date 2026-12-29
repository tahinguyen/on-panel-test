#!/usr/bin/env bash
# Throws the database away and rebuilds it from db/*.sql.
set -euo pipefail
cd "$(dirname "$0")/.."
docker compose down -v
docker compose up -d --wait
echo "Database rebuilt."

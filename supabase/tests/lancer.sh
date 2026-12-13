#!/usr/bin/env bash
# Exécute les migrations puis les tests SQL sur un Postgres jetable.
set -euo pipefail
export LC_ALL="${LC_ALL:-fr_FR.UTF-8}"
export PGOPTIONS="-c client_min_messages=warning"
ICI="$(cd "$(dirname "$0")" && pwd)"
PG_BIN="${PG_BIN:-/opt/homebrew/opt/postgresql@17/bin}"
TRAVAIL="$(mktemp -d)"
PORT="${PORT:-55433}"
arreter() { "$PG_BIN/pg_ctl" -D "$TRAVAIL/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$TRAVAIL"; }
trap arreter EXIT
"$PG_BIN/initdb" -D "$TRAVAIL/data" -U postgres -A trust >/dev/null
"$PG_BIN/pg_ctl" -D "$TRAVAIL/data" -o "-p $PORT -k $TRAVAIL" -l "$TRAVAIL/log" start -w >/dev/null
PSQL=("$PG_BIN/psql" -h "$TRAVAIL" -p "$PORT" -U postgres -d postgres -v ON_ERROR_STOP=1 -q -o /dev/null)
"${PSQL[@]}" -f "$ICI/socle_supabase.sql"
for f in "$ICI"/../migrations/*.sql; do "${PSQL[@]}" -f "$f"; done
for t in "$ICI"/*_test.sql; do echo "— $(basename "$t")"; "${PSQL[@]}" -f "$t"; done
echo "Tests SQL : tout est vert"

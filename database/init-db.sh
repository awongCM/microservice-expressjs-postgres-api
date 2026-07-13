#! /bin/bash
set -e

# POSTGRES_DB in database/.env already creates shared_db_service on first boot.
# This script is reserved for optional seed data or extensions.
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
  SELECT 'shared_db_service ready';
EOSQL

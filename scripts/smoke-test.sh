#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost}"
EMAIL="smoke-$(date +%s)@example.com"

echo "==> Registering customer"
curl -sf -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Smoke Test\",\"email\":\"$EMAIL\",\"password\":\"secret123\"}"

echo
echo "==> Logging in"
LOGIN_RESPONSE=$(curl -sf -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"secret123\"}")

TOKEN=$(echo "$LOGIN_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin)['data']['token'])")
echo "Token acquired"

echo "==> Fetching profile"
curl -sf "$BASE_URL/auth/me" -H "Authorization: Bearer $TOKEN"
echo

echo "==> Opening checking account"
ACCOUNT_RESPONSE=$(curl -sf -X POST "$BASE_URL/accounts/register" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"accountTypeId":1,"initialBalance":1000}')
ACCOUNT_ID=$(echo "$ACCOUNT_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin)['account']['id'])")
echo "Account id: $ACCOUNT_ID"

echo "==> Fetching account"
curl -sf "$BASE_URL/accounts/$ACCOUNT_ID" -H "Authorization: Bearer $TOKEN"
echo

echo "==> Opening personal loan"
LOAN_RESPONSE=$(curl -sf -X POST "$BASE_URL/loans/register" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"loanTypeId":1,"amount":5000}')
LOAN_ID=$(echo "$LOAN_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin)['loan']['id'])")
echo "Loan id: $LOAN_ID"

echo "==> Fetching loan"
curl -sf "$BASE_URL/loans/$LOAN_ID" -H "Authorization: Bearer $TOKEN"
echo

echo "==> Smoke test passed"

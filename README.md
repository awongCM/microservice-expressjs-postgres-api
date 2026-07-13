# microservice-expressjs-postgres-api

A learning sandbox: Express.js microservices for a fictitious banking app.

## Architecture

| Service | Port | Responsibility |
|---------|------|----------------|
| **gateway** | 80 | nginx API gateway with JWT auth delegation |
| **auth** | 3001 | Customer registration, login, token validation |
| **accounts** | 3003 | Bank accounts and balances |
| **loans** | 3002 | Loan products and customer loans |
| **db-service** | 5432 | Shared PostgreSQL database |

## Quick start

1. Copy environment files:

```bash
cp database/.env.example database/.env
cp auth/.env.example auth/.env
cp accounts/.env.example accounts/.env
cp loans/.env.example loans/.env
```

2. Start all services:

```bash
docker compose up --build
```

3. Run the smoke test (optional):

```bash
./scripts/smoke-test.sh
```

4. Run unit tests (optional):

```bash
cd auth && npm test
cd ../accounts && npm test
cd ../loans && npm test
```

> **Security note:** Change `JWT_SECRET` and database credentials in the `.env` files before any non-local use. Passwords must be at least 8 characters. JWTs expire after 24 hours by default.

## API examples

All requests go through the gateway at `http://localhost`.

### Register a customer

```bash
curl -s -X POST http://localhost/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"secret123"}'
```

### Login

```bash
curl -s -X POST http://localhost/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"secret123"}'
```

Save the `token` from the response.

### Get current user

```bash
curl -s http://localhost/auth/me \
  -H "Authorization: Bearer <token>"
```

### Open a checking account (type id 1)

```bash
curl -s -X POST http://localhost/accounts/register \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"accountTypeId":1,"initialBalance":1000}'
```

Account types (seeded on startup): `1` = checking, `2` = savings.

### Get an account

```bash
curl -s http://localhost/accounts/1 \
  -H "Authorization: Bearer <token>"
```

### Open a personal loan (type id 1)

```bash
curl -s -X POST http://localhost/loans/register \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"loanTypeId":1,"amount":5000}'
```

Loan types (seeded on startup): `1` = personal, `2` = mortgage.

### Get a loan

```bash
curl -s http://localhost/loans/1 \
  -H "Authorization: Bearer <token>"
```

## Learnings

Inspired by:

- [Designing microservices with Express.js](https://itnext.io/designing-microservices-with-expressjs-eb23e4f02192)
- [API Gateway pattern (nginx)](https://www.nginx.com/blog/building-microservices-using-an-api-gateway/)
- [Bank account database design](https://stackoverflow.com/questions/23811912/database-of-bank-accounts)
- [Shared database pattern](https://microservices.io/patterns/data/shared-database.html)

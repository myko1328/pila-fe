# Pila API

The Pila API is a standalone Node.js and Express service. During the frontend-reproduction phase it exposes only operational endpoints and has no database dependency.

## Development

From the repository root:

```bash
pnpm dev:api
```

The API listens on port `4000` by default.

## Environment configuration

Copy `.env.example` to `.env` when local overrides are needed. `API_HOST` defaults to `0.0.0.0`, `PORT` defaults to `4000`, and `NODE_ENV` accepts only `development`, `production`, or `test`. Invalid values stop the API before it starts listening.

## Health check

```http
GET /health
```

Example response:

```json
{
  "status": "ok",
  "service": "pila-api",
  "timestamp": "2026-11-16T00:00:00.000Z"
}
```

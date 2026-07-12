# Sprint 0 · Prompt 04 — MongoDB & Redis Local Setup

## Task
Add local MongoDB and Redis via docker-compose, and wire a Mongoose
connection + Redis client into `apps/api`.

## Requirements
- `docker-compose.yml` at repo root: `mongo` and `redis` services with
  named volumes
- `apps/api/src/lib/db.ts`: Mongoose connection with retry-on-failure and
  clear startup logging
- `apps/api/src/lib/redis.ts`: Redis client (ioredis), exported singleton
- `.env.example` documenting `MONGODB_URI`, `REDIS_URL`
- Healthcheck route extended to report DB + Redis connectivity

## Out of scope
- No Mongoose models yet (Sprint 3).

## Definition of done
`docker-compose up -d && pnpm --filter api dev` connects successfully;
`GET /api/v1/health` reports both services as up.

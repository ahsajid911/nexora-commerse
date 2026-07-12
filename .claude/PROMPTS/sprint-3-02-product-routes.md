# Sprint 3 · Prompt 02 — Products Module (Routes/Controller/Service)

## Task
Build the `products` API module: list with filters, get-by-slug.

## Requirements
- `GET /api/v1/products` — query params: `category`, `material`,
  `minPrice`, `maxPrice`, `room`, `sortBy` (`price`|`newest`), `order`
  (`asc`|`desc`), `page`, `limit` (default 24, max 60)
- `GET /api/v1/products/:slug` — 404 with a clean error shape if not found
  or `isActive: false`
- Thin controller, all query logic in `products.service.ts`
- Response caching: list endpoint cached in Redis for 60s per unique
  query-string key, invalidated on any admin product write
- Input validation via the Zod schemas from `packages/types`

## Out of scope
- Admin write endpoints (Sprint 7)
- Full-text search relevance tuning (basic text index match is enough for MVP)

## Definition of done
Both endpoints tested (integration test with an in-memory MongoDB),
returns correctly shaped, paginated JSON; cache hit verified on repeat
identical query.

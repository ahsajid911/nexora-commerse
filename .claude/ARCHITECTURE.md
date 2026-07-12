# ARCHITECTURE.md

## High-Level System

```
                         ┌─────────────────────┐
                         │      Cloudflare      │  CDN / WAF / DNS
                         └──────────┬───────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
     ┌────────▼────────┐  ┌─────────▼────────┐  ┌────────▼─────────┐
     │  storefront      │  │  admin           │  │  api             │
     │  Next.js (RSC)   │  │  Next.js         │  │  Express         │
     │  Vercel           │  │  Vercel           │  │  Node container   │
     └────────┬────────┘  └─────────┬────────┘  └────────┬─────────┘
              │                     │                     │
              └──────────────┬──────┴──────────────┬──────┘
                              │                     │
                     ┌────────▼────────┐   ┌────────▼────────┐
                     │    MongoDB      │   │      Redis       │
                     │  (Atlas)        │   │  (cache/session) │
                     └─────────────────┘   └─────────────────┘

     External: Stripe (payments) · SES/Resend (email) ·
               NVIDIA NIM / OpenAI-compatible LLM (AI assistant) ·
               Cloudinary/S3 (media)
```

## Apps

**`apps/storefront`** — customer-facing Next.js app. Server Components for
data-heavy pages (PLP/PDP), Client Components only for interactive islands
(cart drawer, filters, AI chat widget). Talks to `apps/api` over REST;
no direct DB access from this app.

**`apps/admin`** — internal dashboard, same Next.js conventions. Gated
behind auth + role check (`admin`, `merchandiser`, `support`). Talks to the
same API with elevated-scope tokens.

**`apps/api`** — Express REST API, the single source of truth for data.
Owns all MongoDB/Redis access. Structured as:

```
apps/api/src/
├── modules/
│   ├── auth/
│   ├── products/
│   ├── categories/
│   ├── cart/
│   ├── orders/
│   ├── users/
│   └── content/          # CMS
├── middleware/            # auth, rate-limit, error handler, validation
├── lib/                   # db connection, redis client, stripe client
└── app.ts
```

Each module: `*.routes.ts`, `*.controller.ts`, `*.service.ts`, `*.model.ts`,
`*.validation.ts` (Zod schemas). Controllers stay thin — business logic
lives in services, never in routes or controllers.

## Data Flow Principles

- **No client-side app talks to MongoDB directly.** Everything goes through `apps/api`.
- **Server Components fetch through the API**, not by importing service
  code directly, to keep a clean boundary that also works if the API is
  ever split into its own deploy target (it already is).
- **Redis** used for: session/refresh-token storage, cart persistence for
  guest users, product-list caching (short TTL), rate limiting.
- **Stripe** webhooks land on `apps/api`; order status is only ever updated
  from a verified webhook event, never from the client confirming payment.

## Auth Model

- JWT access token (short-lived, ~15 min) + refresh token (httpOnly cookie,
  rotated on use, stored hashed in Redis).
- Roles: `customer`, `support`, `merchandiser`, `admin`. Role checks live in
  API middleware, never trusted from the client.

## AI Shopping Assistant

- Runs as its own module in `apps/api` (`modules/assistant`), calling an
  OpenAI-compatible endpoint (NVIDIA NIM or equivalent).
- Grounded on product catalogue data (structured context injected per
  request, not a general web-search agent) to avoid hallucinated dimensions
  or materials.
- Rate-limited per session; falls back to a "talk to support" CTA on
  repeated low-confidence answers.

## Environments

| Env | Frontend | API | DB |
|---|---|---|---|
| Local | `localhost:3000` / `3001` | `localhost:4000` | local MongoDB + Redis (docker-compose) |
| Preview | Vercel preview URL | Railway/Render preview | Atlas dev cluster |
| Production | Vercel | Railway/Render (or containerized) | Atlas production cluster |

## Non-Functional Targets

- Lighthouse Performance ≥ 90 on PDP/PLP
- p95 API response time < 300ms for catalogue reads
- WCAG 2.1 AA across storefront
- Core checkout flow works with JS disabled degraded but non-broken (progressive enhancement)

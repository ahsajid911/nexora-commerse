# PROJECT.md — Nexora Commerce

## Vision

Nexora is a premium UK furniture ecommerce platform for people who treat
furniture as a long-term investment, not a disposable purchase. The
experience should feel closer to a design magazine than a typical online
store: editorial photography, generous whitespace, considered typography,
and zero friction between "I love this" and "it's on its way."

## Business Goals

1. Launch a storefront that converts high-intent, higher-AOV shoppers
   (target average order value: £400+).
2. Reduce cart abandonment through a fast, trustworthy checkout (guest
   checkout, transparent delivery windows, clear returns policy).
3. Give the internal team (merchandising, ops, support) an admin dashboard
   that doesn't require engineering support for day-to-day changes.
4. Use an AI Shopping Assistant to reduce pre-sale support tickets
   ("will this fit my space", "what wood is this", "when will it arrive")
   and lift conversion on high-consideration items.
5. Ship a CMS so non-engineers can publish lookbooks, collection pages, and
   seasonal campaigns without a deploy.

## User Personas

**Priya, 34 — Considered Buyer**
Furnishing a first house. Compares 4–5 sites before buying. Cares about
material quality, delivery timelines, and return policy. Will abandon cart
if delivery date isn't visible before checkout.

**James, 41 — Repeat Customer**
Has bought from Nexora before. Wants a fast re-order path, saved addresses,
order history, and proactive delivery updates. Low tolerance for friction.

**Aisha, 27 — Gift Buyer**
Buying a single statement piece as a gift. Needs clear dimensions, lead
time, and gift-wrap/delivery-note options. High interest in the AI
assistant for quick reassurance ("will this arrive by the 20th?").

**Internal: Meera — Merchandiser (Admin user)**
Manages product listings, pricing, and homepage campaigns. Not technical.
Needs a dashboard, not a CMS with a learning curve.

## Core Features (MVP)

**Storefront**
- Category browsing with faceted filters (material, price, room, lead time)
- Product detail pages: gallery, dimensions, material/care info, delivery
  estimate, related products
- Cart + guest checkout (Stripe)
- Account: order history, saved addresses, wishlists
- AI Shopping Assistant (chat widget): product Q&A, sizing help, order status

**Admin Dashboard**
- Product CRUD (variants, stock, pricing, images)
- Order management (status, refunds, notes)
- Basic sales/inventory reporting
- Discount/campaign management

**CMS**
- Landing/collection page builder (blocks: hero, grid, editorial copy, banner)
- Homepage campaign scheduling
- Blog/lookbook content type

**Shared UI Library**
- Design-token-driven component set (`packages/ui`) consumed by storefront
  and admin

**REST API**
- Auth (JWT access + refresh)
- Products, categories, cart, orders, users, content
- Rate-limited, versioned (`/api/v1`)

## Out of Scope for MVP

- Multi-currency / international shipping
- Marketplace / third-party sellers
- Native mobile app
- Loyalty/rewards program

## Roadmap

| Phase | Focus | Target |
|---|---|---|
| Sprint 0 | Repo, tooling, CI, design tokens | Week 1 |
| Sprint 1–2 | Shared UI library, core storefront layout | Week 2–3 |
| Sprint 3–4 | Product catalogue, PDP, search/filter | Week 4–5 |
| Sprint 5 | Cart + checkout (Stripe) | Week 6 |
| Sprint 6 | Accounts, order history | Week 7 |
| Sprint 7 | Admin dashboard (products, orders) | Week 8–9 |
| Sprint 8 | CMS (landing pages, blog) | Week 10 |
| Sprint 9 | AI Shopping Assistant | Week 11 |
| Sprint 10 | Hardening, a11y audit, performance pass | Week 12 |
| Sprint 11 | Beta launch | Week 13 |

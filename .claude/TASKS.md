# TASKS.md

Work through sprints top to bottom. Do not start a task from a later sprint
before the current sprint's checklist is complete, unless explicitly told
to jump ahead.

## Sprint 0 — Foundation

- [ ] Initialize monorepo (pnpm workspaces or Turborepo)
- [ ] Scaffold `apps/storefront`, `apps/admin`, `apps/api`, `packages/ui`, `packages/config`, `packages/types`
- [ ] Configure TypeScript (strict) across all workspaces, shared base `tsconfig`
- [ ] Configure Tailwind CSS v4 with design tokens from `DESIGN_SYSTEM.md`
- [ ] Configure shadcn/ui in `packages/ui`
- [ ] Configure ESLint + Prettier (shared config in `packages/config`)
- [ ] Configure Husky + lint-staged (pre-commit: lint + typecheck on staged files)
- [ ] Configure CI (GitHub Actions: install → lint → typecheck → build → test)
- [ ] Set up MongoDB (local via docker-compose) + Mongoose connection in `apps/api`
- [ ] Set up Redis (local via docker-compose)
- [ ] Write root `README.md` with setup instructions

## Sprint 1 — Shared UI Library

- [ ] Design tokens as Tailwind theme extension (colors, type, spacing)
- [ ] `Button` component (variants, sizes, loading, disabled)
- [ ] `Input`, `Label`, `FormField` (with inline validation states)
- [ ] `Card`, `Badge`, `Skeleton`
- [ ] `Modal` / `Drawer` (focus-trapped, accessible)
- [ ] Storybook set up for `packages/ui`, stories for all of the above

## Sprint 2 — Storefront Shell

- [ ] Global layout: header, footer, mobile nav
- [ ] Homepage skeleton (hero, featured collections, editorial block)
- [ ] Responsive breakpoints verified (375 / 768 / 1280 / 1920)

## Sprint 3 — Product Catalogue (API + Data)

- [ ] `Product`, `Category` Mongoose models
- [ ] `products` module: list, get-by-slug, filter/sort query params
- [ ] Seed script with realistic sample furniture data

## Sprint 4 — PLP / PDP (Storefront)

- [ ] Category/PLP page with faceted filters (material, price, room, lead time)
- [ ] PDP: gallery, dimensions, material/care copy, delivery estimate, related products
- [ ] SEO metadata (dynamic per product/category)

## Sprint 5 — Cart & Checkout

- [ ] `Cart` module (API) — guest cart in Redis, merges into user cart on login
- [ ] Cart drawer (storefront UI)
- [ ] Stripe integration, checkout flow, order confirmation
- [ ] Order webhook handling (source of truth for payment status)

## Sprint 6 — Accounts

- [ ] Auth (JWT access + refresh, httpOnly refresh cookie)
- [ ] Account pages: order history, saved addresses, wishlist

## Sprint 7 — Admin Dashboard

- [ ] Admin auth + role gating
- [ ] Product CRUD UI
- [ ] Order management UI
- [ ] Basic sales/inventory reporting

## Sprint 8 — CMS

- [ ] Content blocks model (hero, grid, editorial copy, banner)
- [ ] Landing/collection page builder (admin)
- [ ] Homepage campaign scheduling
- [ ] Blog/lookbook content type

## Sprint 9 — AI Shopping Assistant

- [ ] Assistant API module, grounded on catalogue data
- [ ] Chat widget (storefront)
- [ ] Order-status lookup capability
- [ ] Fallback-to-support flow on low confidence

## Sprint 10 — Hardening

- [ ] Full accessibility audit (axe + manual keyboard pass)
- [ ] Performance pass (Lighthouse ≥ 90 on PLP/PDP)
- [ ] Load test API (`orders`, `products` endpoints)
- [ ] Security review (rate limiting, input validation, dependency audit)

## Sprint 11 — Beta Launch

- [ ] Production environment provisioned
- [ ] Monitoring/alerting (errors + uptime)
- [ ] Launch checklist signed off (see `docs/QA_CHECKLIST.md`)

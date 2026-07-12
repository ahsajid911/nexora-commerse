# QA Checklist — Nexora Commerce

Use this before merging any feature PR, and in full before a release cut.

## Per-PR Checklist

- [ ] Build passes
- [ ] Lint passes (zero warnings)
- [ ] Typecheck passes (zero `any`, no unexplained `@ts-ignore`)
- [ ] Unit tests pass, new logic has coverage
- [ ] Responsive at 375 / 768 / 1280 / 1920px
- [ ] Keyboard-only pass: can complete the flow with Tab/Shift+Tab/Enter/Esc
- [ ] No console errors/warnings in dev tools
- [ ] No hardcoded colors/spacing (tokens only)
- [ ] No duplicated logic vs. `packages/ui` or existing services

## Pre-Release Checklist

**Functional**
- [ ] Guest checkout end-to-end (browse → cart → pay → confirmation email)
- [ ] Authenticated checkout end-to-end
- [ ] Stripe webhook correctly transitions order status (test mode)
- [ ] Cart persists across guest → login merge
- [ ] Search/filter combinations return correct, paginated results
- [ ] Admin: product CRUD reflects immediately on storefront (cache invalidation verified)
- [ ] Admin: order status changes trigger correct customer-facing state
- [ ] AI assistant: answers grounded in actual product data, degrades
      gracefully to "talk to support" on low confidence

**Accessibility**
- [ ] Automated axe scan clean on PLP, PDP, cart, checkout, account pages
- [ ] Manual screen reader pass (VoiceOver or NVDA) on checkout flow
- [ ] Color contrast verified on all text/background combinations
- [ ] Focus order is logical on every page

**Performance**
- [ ] Lighthouse Performance ≥ 90 on PLP and PDP (mobile + desktop)
- [ ] No layout shift on product image load (CLS < 0.1)
- [ ] API p95 response time < 300ms on catalogue reads (measured under load)

**Security**
- [ ] Rate limiting verified on `/auth/*` and `/assistant/message`
- [ ] All write endpoints validate input server-side (never trust client)
- [ ] Dependency audit clean (`pnpm audit`) or exceptions documented
- [ ] Stripe webhook signature verification tested with an invalid signature (must reject)
- [ ] No secrets committed; `.env.example` up to date

**Content/SEO**
- [ ] Meta titles/descriptions present on all public pages
- [ ] Open Graph images set for homepage, collections, PDPs
- [ ] Sitemap and robots.txt correct
- [ ] 404 and 500 pages styled and on-brand

**Cross-browser**
- [ ] Chrome, Safari, Firefox, Edge — latest two versions
- [ ] iOS Safari, Android Chrome on real or emulated devices

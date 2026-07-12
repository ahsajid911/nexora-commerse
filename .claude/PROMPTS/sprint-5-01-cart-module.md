# Sprint 5 · Prompt 01 — Cart Module (API)

## Task
Build the `cart` API module supporting both guest and authenticated carts.

## Requirements
- Guest cart: identified by a signed, httpOnly `cartId` cookie, stored in
  Redis with a 30-day TTL
- Authenticated cart: stored against the user in MongoDB, guest cart merges
  into it on login (existing quantities summed, not overwritten)
- Endpoints: `GET /api/v1/cart`, `POST /api/v1/cart/items`,
  `PATCH /api/v1/cart/items/:itemId`, `DELETE /api/v1/cart/items/:itemId`
- Price is always recalculated server-side from the current product price
  at read time — never trust a client-sent price
- Stock check on add: reject with a clear error if requested quantity
  exceeds available stock for that variant

## Out of scope
- Stripe/checkout (next prompt)
- Discount codes (follow-up)

## Definition of done
Integration tests cover: add item, update quantity, remove item, guest→user
merge on login, stock-exceeded rejection.

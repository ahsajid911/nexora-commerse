# API Specification — Nexora Commerce

Base URL: `/api/v1`
Auth: Bearer JWT access token in `Authorization` header, except where noted.
All error responses share this shape:

```json
{ "error": { "code": "PRODUCT_NOT_FOUND", "message": "No product with that slug." } }
```

## Auth

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | none | Create account |
| POST | `/auth/login` | none | Returns access token, sets refresh cookie |
| POST | `/auth/refresh` | refresh cookie | Rotates refresh token, returns new access token |
| POST | `/auth/logout` | refresh cookie | Revokes refresh token |

## Products

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/products` | none | List, filterable/sortable/paginated |
| GET | `/products/:slug` | none | Single product |
| POST | `/products` | admin/merchandiser | Create |
| PATCH | `/products/:id` | admin/merchandiser | Update |
| DELETE | `/products/:id` | admin | Soft delete (`isActive: false`) |

## Categories

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/categories` | none | List (tree or flat via `?flat=true`) |
| POST | `/categories` | admin | Create |
| PATCH | `/categories/:id` | admin | Update |

## Cart

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/cart` | guest or user | Current cart |
| POST | `/cart/items` | guest or user | Add item |
| PATCH | `/cart/items/:itemId` | guest or user | Update quantity |
| DELETE | `/cart/items/:itemId` | guest or user | Remove item |

## Orders

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/orders/checkout` | guest or user | Create Stripe checkout session |
| POST | `/orders/webhook` | Stripe signature | Stripe webhook receiver — source of truth for order status |
| GET | `/orders` | user | Own order history |
| GET | `/orders/:id` | user or admin | Single order |
| PATCH | `/orders/:id/status` | admin/support | Update status, add note |
| POST | `/orders/:id/cancel` | user (own, pre-fulfillment) or admin | Cancel order |

## Users

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/users/me` | user | Own profile |
| PATCH | `/users/me` | user | Update profile |
| GET | `/users/me/addresses` | user | Saved addresses |
| POST | `/users/me/addresses` | user | Add address |

## Content (CMS)

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/content/pages/:slug` | none | Published landing/collection page |
| POST | `/content/pages` | admin | Create |
| PATCH | `/content/pages/:id` | admin | Update, including publish/schedule |
| GET | `/content/posts` | none | Blog/lookbook list |

## Assistant

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/assistant/message` | guest or user, rate-limited | Send a chat message, returns assistant reply grounded on catalogue context |

## Conventions

- Pagination: `?page=1&limit=24`, response includes `{ data, page, limit, total }`.
- Money is always an integer in pence/smallest currency unit — never a float.
- Timestamps are ISO 8601 UTC.
- Rate limits: 100 req/min per IP on public reads, 20 req/min on
  `/assistant/message`, 10 req/min on `/auth/*`.

# Database Schema — Nexora Commerce (MongoDB)

## `users`
```
_id
email             string, unique, indexed
passwordHash      string
firstName         string
lastName          string
role              enum: customer | support | merchandiser | admin
addresses         [{ label, line1, line2, city, postcode, isDefault }]
createdAt / updatedAt
```

## `categories`
```
_id
name              string
slug              string, unique, indexed
description       string
parentCategoryId  ObjectId | null  (ref: categories)
createdAt / updatedAt
```

## `products`
```
_id
name              string
slug              string, unique, indexed
categoryId        ObjectId  (ref: categories, indexed)
description       string
material          string
dimensions        { widthCm, heightCm, depthCm }
pricePence        int
images            [{ url, alt }]
variants          [{ sku, label, priceModifierPence, stock }]
leadTimeDays      int
isActive          boolean, default true
createdAt / updatedAt

indexes: slug (unique), categoryId, text(name, description)
```

## `carts`
```
_id
userId            ObjectId | null   (null = guest cart, matched by Redis cartId)
items             [{ productId, variantSku, quantity }]
createdAt / updatedAt
```
Guest carts live in Redis (`cart:{cartId}`, 30-day TTL) with the same
shape; only persisted to MongoDB once attached to a user.

## `orders`
```
_id
userId            ObjectId | null   (null = guest checkout)
orderNumber       string, unique, indexed   (human-readable, e.g. NX-100234)
items             [{ productId, variantSku, name, unitPricePence, quantity }]
subtotalPence     int
shippingPence     int
totalPence        int
status            enum: pending | paid | processing | shipped | delivered | cancelled | refunded
shippingAddress   { line1, line2, city, postcode }
stripePaymentIntentId  string
notes             [{ authorId, text, createdAt }]   (internal ops notes)
createdAt / updatedAt

indexes: orderNumber (unique), userId, status
```

## `contentPages`
```
_id
slug              string, unique, indexed
title             string
type              enum: landing | collection | blogPost
blocks            [{ type, data }]    (type: hero | grid | editorialCopy | banner)
status            enum: draft | scheduled | published
publishAt         datetime | null
createdAt / updatedAt
```

## Relationships Summary

- `products.categoryId` → `categories._id`
- `categories.parentCategoryId` → `categories._id` (self-referencing, one level deep for MVP)
- `orders.userId` → `users._id` (nullable for guest checkout)
- `carts.userId` → `users._id` (nullable for guest cart)

## Notes

- All money fields are integers in pence — no floating point currency
  math, anywhere.
- Soft deletes only for `products` (`isActive: false`); hard deletes are
  not exposed via the API for any resource that appears in historical
  orders, to keep order history accurate.

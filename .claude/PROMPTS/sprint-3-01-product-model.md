# Sprint 3 · Prompt 01 — Product & Category Models

## Task
Build Mongoose models for `Product` and `Category` in `apps/api`.

## Requirements
- `Category`: name, slug (unique, indexed), description, parentCategoryId
  (nullable, for subcategories)
- `Product`: name, slug (unique, indexed), categoryId, description,
  material, dimensions ({widthCm, heightCm, depthCm}), price (integer
  pence, never a float), images (array of {url, alt}), variants (array of
  {sku, label, priceModifierPence, stock}), leadTimeDays, isActive
- Zod validation schemas mirrored to the Mongoose schema shape, exported
  from `packages/types` so the frontend can import the same types
- Indexes on `slug`, `categoryId`, and a text index on `name` + `description`
  for basic search

## Out of scope
- No routes/controllers yet — next prompt.
- No reviews/ratings (not in MVP scope per `PROJECT.md`).

## Definition of done
Models compile, Zod schemas validate a realistic sample document, indexes
are created on connection.

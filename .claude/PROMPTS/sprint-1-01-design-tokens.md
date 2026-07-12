# Sprint 1 · Prompt 01 — Design Tokens as Tailwind Theme

## Task
Implement the color, typography, and spacing tokens from `DESIGN_SYSTEM.md`
as a Tailwind v4 theme extension in `packages/config`.

## Requirements
- All colors from `DESIGN_SYSTEM.md` as CSS variables + Tailwind theme colors
- Font families (`display`, `body`) registered with `next/font`
- Type scale and spacing scale as Tailwind theme extensions, matching the
  documented values exactly
- Consumed identically by `apps/storefront` and `apps/admin` (single
  source of truth, no duplication)

## Out of scope
- No components yet.

## Definition of done
A test page in `apps/storefront` renders each color swatch and type size
correctly from the theme, not from hardcoded values.

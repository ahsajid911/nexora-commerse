# Sprint 1 · Prompt 04 — Modal & Drawer

## Task
Build `Modal` and `Drawer` (slide-in from right, used later for the cart)
components in `packages/ui`.

## Requirements
- Focus trapped while open, focus restored to trigger element on close
- `Esc` closes; clicking backdrop closes
- `aria-modal="true"`, `role="dialog"`, labelled by a required `title` prop
- Framer Motion enter/exit per `DESIGN_SYSTEM.md` motion rules; respects
  `prefers-reduced-motion`
- Body scroll locked while open

## Out of scope
- Cart-specific content (Sprint 5 builds on top of `Drawer`)

## Definition of done
Keyboard-only user can open, navigate, and close both components without a
mouse; no axe violations.

# Sprint 1 · Prompt 02 — Button Component

## Task
Build the shared `Button` component in `packages/ui`.

## Requirements
- TypeScript, strict
- Tailwind v4, uses design tokens (no hardcoded colors)
- Variants: `primary`, `outline`, `text`
- Sizes: `sm`, `md`, `lg`
- States: default, `:hover`, `:focus-visible`, `disabled`, `loading`
  (spinner replaces label, button stays same width)
- Fully keyboard accessible, visible focus ring
- Storybook story covering every variant × size × state combination
- Unit tests (React Testing Library): renders, disabled prevents onClick,
  loading prevents onClick, correct variant class applied

## Out of scope
- Icons inside the button (add as a follow-up if needed)
- Form submission wiring
- Routing/link variant (that's a separate `LinkButton` if ever needed)

## Definition of done
Passes `DESIGN_SYSTEM.md` component rules; Storybook renders all states;
tests pass; typecheck/lint clean.

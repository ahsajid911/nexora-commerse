# Sprint 1 · Prompt 03 — Input, Label, FormField

## Task
Build `Input`, `Label`, and a composed `FormField` component in `packages/ui`.

## Requirements
- Top-aligned label (never placeholder-as-label, per `DESIGN_SYSTEM.md`)
- `FormField` composes `Label` + `Input` + optional helper text + error message
- Inline validation state: `error` prop shows red border + message,
  validates on blur (parent controls when to set it — component is
  presentational, not opinionated about validation library)
- Accessible: `<label htmlFor>` correctly associated, `aria-invalid` and
  `aria-describedby` wired when in error state
- Storybook stories: default, focused, error, disabled

## Out of scope
- Select, textarea, checkbox, radio (separate follow-up prompts)
- Form-level validation logic (React Hook Form / Zod wiring happens at the
  app level, not in this shared component)

## Definition of done
Storybook shows all states; passes accessibility checks (no axe violations).

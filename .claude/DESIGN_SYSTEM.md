# DESIGN_SYSTEM.md

Design direction: **Premium · Minimal · Editorial · Elegant.** Think
Heal's, The Conran Shop, Made.com at its best — not a generic SaaS
dashboard. When in doubt, remove an element rather than add one.

## Color Tokens

```css
:root {
  /* Neutrals — the backbone of the palette */
  --color-bg: #FAF9F7;          /* warm off-white, not pure white */
  --color-surface: #FFFFFF;
  --color-ink: #1C1B19;         /* near-black, warm undertone */
  --color-ink-muted: #6B6863;

  /* Brand */
  --color-primary: #2E3B2F;     /* deep sage/forest — furniture, natural materials */
  --color-primary-hover: #23301F;
  --color-accent: #B08968;      /* warm walnut/tan accent */

  /* Feedback */
  --color-success: #3C6E47;
  --color-error: #A13D3D;
  --color-warning: #B8860B;

  /* Borders */
  --color-border: #E5E1DB;
  --color-border-strong: #C9C3B8;
}
```

Never hardcode hex values in components — always reference tokens (Tailwind
theme extension or CSS variables).

## Typography

- **Display/headings:** a high-contrast serif (e.g. "Fraunces" or "Canela"
  equivalent) — used sparingly, for hero copy and section titles only.
- **Body/UI:** a clean grotesk (e.g. "Inter" or "Söhne" equivalent) for
  everything else — product info, nav, buttons, forms.

```
--font-display: "Fraunces", serif;
--font-body: "Inter", sans-serif;

--text-xs:   0.75rem;   /* 12px */
--text-sm:   0.875rem;  /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg:   1.125rem;  /* 18px */
--text-xl:   1.375rem;  /* 22px */
--text-2xl:  1.75rem;   /* 28px */
--text-3xl:  2.5rem;    /* 40px */
--text-4xl:  3.5rem;    /* 56px — hero only */
```

Line height: 1.5 for body, 1.15–1.2 for display sizes. Letter-spacing:
slightly tight (-0.01em) on display type for an editorial feel.

## Spacing

8px base scale — no arbitrary spacing values in components.

```
--space-1: 4px   --space-2: 8px   --space-3: 12px  --space-4: 16px
--space-5: 24px  --space-6: 32px  --space-7: 48px  --space-8: 64px
--space-9: 96px  --space-10: 128px
```

Whitespace is a design tool here, not wasted space — err generous,
especially around product photography.

## Component Rules

- **Buttons:** solid primary for the single main action per screen, outline
  for secondary, text-only for tertiary. Always have visible `:hover`,
  `:focus-visible`, `:disabled`, and loading states.
- **Cards (product cards, etc.):** image dominant, minimal copy on the
  card itself (name, price, maybe material). Details live on the PDP, not
  crammed onto the card.
- **Forms:** floating or top-aligned labels (never placeholder-as-label).
  Inline validation on blur, not on every keystroke.
- **Imagery:** always real aspect-ratio containers (no layout shift),
  lazy-loaded below the fold, `next/image` throughout.

## Motion (Framer Motion)

- Purposeful only — motion should clarify state change, not decorate.
- Standard transition: `duration: 0.2–0.3s`, `ease: [0.4, 0, 0.2, 1]`.
- Page/section entrances: subtle fade + 8–12px upward slide, staggered for
  grids (40–60ms stagger).
- Respect `prefers-reduced-motion` — disable non-essential motion when set.

## Accessibility

- Color contrast: body text ≥ 4.5:1, large text ≥ 3:1 against its background.
- All interactive elements reachable and operable by keyboard, with a
  visible focus ring (never `outline: none` without a replacement).
- Every image has meaningful `alt` text (or `alt=""` if purely decorative).
- Form inputs have associated `<label>` elements — no label-less inputs.
- Modals/drawers trap focus and restore focus on close; `Esc` closes them.
- Semantic HTML first (`<button>`, `<nav>`, `<main>`, headings in order);
  ARIA only fills genuine gaps.

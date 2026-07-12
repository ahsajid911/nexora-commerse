# Sprint 0 · Prompt 02 — Scaffold Apps & Packages

## Task
Scaffold the five workspaces: `apps/storefront`, `apps/admin`, `apps/api`,
`packages/ui`, `packages/config`, `packages/types`.

## Requirements
- `apps/storefront` and `apps/admin`: Next.js (App Router), TypeScript,
  Tailwind v4 installed but not yet themed
- `apps/api`: Express + TypeScript, `src/app.ts` with a single healthcheck
  route (`GET /api/v1/health`)
- `packages/ui`: empty component library skeleton with a working build
  (tsup or equivalent), no components yet
- `packages/config`: shared ESLint config, shared Tailwind config, shared
  `tsconfig.json` base
- `packages/types`: empty package, ready to hold shared API contract types
- All workspaces reference `packages/config` for lint/tsconfig, not
  duplicated config

## Out of scope
- No design tokens, no UI components, no database connection yet.

## Definition of done
`pnpm turbo run build lint typecheck` passes across all workspaces.

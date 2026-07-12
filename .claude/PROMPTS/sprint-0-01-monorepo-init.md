# Sprint 0 · Prompt 01 — Initialize Monorepo

## Task
Initialize a pnpm-workspaces monorepo for Nexora Commerce.

## Requirements
- Root `package.json` with `workspaces` covering `apps/*` and `packages/*`
- `pnpm-workspace.yaml`
- Root-level `tsconfig.base.json` with strict mode enabled, referenced by
  each workspace's own `tsconfig.json`
- `.gitignore` (node_modules, .next, dist, .env*, .turbo)
- `.nvmrc` pinning Node LTS
- Turborepo configured (`turbo.json`) with pipelines for `build`, `lint`,
  `typecheck`, `test`, `dev`

## Out of scope
- Do not scaffold app code yet — that's the next prompt.
- Do not install UI or backend dependencies yet.

## Definition of done
Running `pnpm install` succeeds with no workspaces yet populated beyond
placeholder `package.json` files, and `pnpm turbo run build` exits cleanly
(no-op is fine at this stage).

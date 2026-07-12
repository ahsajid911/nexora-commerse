# Sprint 0 · Prompt 03 — Lint, Format, Git Hooks, CI

## Task
Wire up ESLint, Prettier, Husky, lint-staged, and GitHub Actions CI.

## Requirements
- ESLint: shared config in `packages/config`, extended by each app,
  TypeScript-aware, import-order rule enabled
- Prettier: single root config, no per-app overrides
- Husky pre-commit hook running `lint-staged` (eslint --fix + prettier
  --write on staged files only)
- GitHub Actions workflow (`.github/workflows/ci.yml`): on PR to `develop`
  or `main`, run install → lint → typecheck → build → test, using pnpm
  cache

## Out of scope
- No deployment workflow yet (that's a later sprint).

## Definition of done
A deliberately bad-formatted file gets auto-fixed on commit; a deliberately
broken PR fails CI.

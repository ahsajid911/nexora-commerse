# Nexora Commerce

A premium UK furniture ecommerce platform. This repo is set up to be
developed with **Claude Code** using the AI Development Kit in `.claude/`.

## AI Development Kit

Claude Code reads `.claude/CLAUDE.md` first — that's the master
instruction file. It in turn points to:

| File | Purpose |
|---|---|
| `.claude/CLAUDE.md` | Master instruction — engineering principles, code standards, workflow |
| `.claude/PROJECT.md` | Vision, personas, features, roadmap |
| `.claude/STANDARDS.md` | Naming conventions, folder structure, git workflow |
| `.claude/ARCHITECTURE.md` | System architecture, data flow, auth model |
| `.claude/DESIGN_SYSTEM.md` | Colors, typography, spacing, component & motion rules |
| `.claude/TASKS.md` | Sprint board — the current backlog |
| `.claude/PROMPTS/` | Ready-to-run, scoped prompts for individual tasks |
| `docs/API_SPEC.md` | REST API reference |
| `docs/DATABASE_SCHEMA.md` | MongoDB collections and relationships |
| `docs/QA_CHECKLIST.md` | Per-PR and pre-release QA checklist |
| `docs/DEPLOYMENT.md` | Environments, hosting, release process |
| `docs/LAUNCH_CHECKLIST.md` | Beta launch checklist |

## How to work with this kit

1. Open `.claude/TASKS.md`, find the next unchecked item in the current sprint.
2. If a matching prompt exists in `.claude/PROMPTS/`, hand that file to
   Claude Code directly. If not, write one following the same format
   (Task / Requirements / Out of scope / Definition of done) — specificity
   is what makes Claude Code perform well; never just say "build the cart."
3. Review the PR against `docs/QA_CHECKLIST.md` before merging.
4. Check the box in `TASKS.md`, move to the next item.

Recommended split: keep product/architecture decisions and code review as
your own responsibility; let Claude Code own implementation, refactoring,
tests, and repetitive engineering work — driven strictly from `TASKS.md`
and the scoped prompts, not open-ended requests.

## Tech Stack

**Frontend:** Next.js, React, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion
**Backend:** Express, MongoDB, Mongoose, Redis, JWT
**Tooling:** Turborepo, pnpm workspaces, ESLint, Prettier, Husky

## Monorepo Structure

```
nexora-commerce/
├── apps/
│   ├── storefront/        # Next.js customer-facing app (port 3000)
│   ├── admin/             # Next.js admin dashboard (port 3001)
│   └── api/               # Express REST API (port 4000)
├── packages/
│   ├── ui/                # Shared design-token-driven components
│   ├── config/            # Shared ESLint, Prettier, tsconfig
│   └── types/             # Shared TypeScript types
├── docs/                  # API spec, DB schema, QA checklist, deployment
└── .claude/               # AI development kit
```

## Prerequisites

- Node.js 20+ (`nvm use` to switch)
- pnpm 9+ (`corepack enable` to activate)
- Docker (for MongoDB + Redis)

## Getting Started

```bash
# Install dependencies
pnpm install

# Start MongoDB + Redis
docker-compose up -d

# Seed database
pnpm --filter @nexora/api seed

# Start all apps in dev mode
pnpm turbo run dev

# Or start individual apps
pnpm --filter @nexora/storefront dev    # http://localhost:3000
pnpm --filter @nexora/admin dev         # http://localhost:3001
pnpm --filter @nexora/api dev           # http://localhost:4000
```

## Production Deployment

```bash
# Build and run with Docker Compose
docker-compose -f docker-compose.prod.yml up -d

# Or build API Docker image
cd apps/api
docker build -t nexora-api .
docker run -p 4000:4000 --env-file .env nexora-api
```

See `docs/DEPLOYMENT.md` for full deployment guide.
See `docs/LAUNCH_CHECKLIST.md` for beta launch checklist.

## Available Scripts

| Command | Description |
|---|---|
| `pnpm turbo run dev` | Start all apps in development mode |
| `pnpm turbo run build` | Build all apps and packages |
| `pnpm turbo run lint` | Lint all workspaces |
| `pnpm turbo run typecheck` | Type-check all workspaces |
| `pnpm turbo run test` | Run all tests |
| `pnpm format` | Format all files with Prettier |
| `pnpm format:check` | Check formatting without writing |
| `pnpm --filter @nexora/api seed` | Seed database with sample data |
| `pnpm --filter @nexora/api loadtest` | Run API load tests |

## Environment Variables

Copy `.env.example` to `apps/api/.env`:

```bash
cp .env.example apps/api/.env
```

| Variable | Default | Description |
|---|---|---|
| `PORT` | `4000` | API server port |
| `MONGODB_URI` | `mongodb://localhost:27017/nexora` | MongoDB connection string |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection string |
| `JWT_ACCESS_SECRET` | `access-secret` | JWT access token secret |
| `JWT_REFRESH_SECRET` | `refresh-secret` | JWT refresh token secret |
| `STRIPE_SECRET_KEY` | - | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | - | Stripe webhook secret |
| `FRONTEND_URL` | `http://localhost:3000` | Frontend URL for CORS |

See `docs/DEPLOYMENT.md` for production environment variables and deployment.

# STANDARDS.md

## Monorepo Layout

```
Nexora-Commerce/
├── apps/
│   ├── storefront/        # Next.js customer-facing app
│   ├── admin/              # Next.js admin dashboard
│   └── api/                 # Express REST API
├── packages/
│   ├── ui/                  # Shared design-token-driven components
│   ├── config/              # Shared eslint/tsconfig/tailwind config
│   └── types/                # Shared TypeScript types (API contracts)
├── docs/
├── assets/
└── .claude/
```

## Folder Naming

- All folders: `kebab-case` (`product-card/`, not `ProductCard/`)
- Route folders follow Next.js App Router conventions (`(storefront)/`,
  `[slug]/`, `@modal`, etc.)

## File Naming

| Type | Convention | Example |
|---|---|---|
| Component file | `PascalCase.tsx` | `ProductCard.tsx` |
| Hook | `useCamelCase.ts` | `useCart.ts` |
| Utility | `camelCase.ts` | `formatPrice.ts` |
| Type file | `camelCase.types.ts` | `product.types.ts` |
| Test | `*.test.ts(x)` co-located with source | `ProductCard.test.tsx` |
| Story | `*.stories.tsx` co-located with source | `ProductCard.stories.tsx` |

## Component Naming

- Component name = file name, `PascalCase`, named export.
- Props type: `{ComponentName}Props`.
- Boolean props read as questions: `isLoading`, `hasError`, `disabled` (not `loading`, `error`).
- Event handler props: `onX` (`onSubmit`), internal handlers: `handleX` (`handleSubmit`).

## API Naming

- Base path: `/api/v1`
- Resources are plural nouns: `/api/v1/products`, `/api/v1/orders`
- Nested resources for ownership only: `/api/v1/orders/:orderId/items`
- Actions that aren't CRUD use a verb sub-route: `/api/v1/orders/:id/cancel`
- Query params: `camelCase` (`?sortBy=price&order=asc`)

## Database Naming (MongoDB)

- Collections: plural, `camelCase` (`products`, `orderItems`)
- Fields: `camelCase`
- Foreign references: `{resource}Id` (`categoryId`, `userId`)
- Timestamps: `createdAt`, `updatedAt` (via Mongoose `timestamps: true`)
- Booleans: `is`/`has` prefix (`isActive`, `hasVariants`)

## Git Workflow

```
main
 ↑
develop
 ↑
feature/<short-description>
```

- Branch names: `feature/product-card`, `fix/cart-total-rounding`,
  `chore/upgrade-tailwind`
- No direct commits to `main` or `develop` — PR required.
- Squash-merge feature branches into `develop`; merge-commit `develop` → `main` at release cuts.

## Commit Format (Conventional Commits)

```
<type>(<scope>): <short summary>

[optional body]
```

Types: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `style`, `perf`

Examples:
- `feat(ui): add Button component with loading state`
- `fix(api): correct tax calculation on discounted items`
- `refactor(storefront): extract useCart hook from CartPage`

## Pull Request Checklist

Every PR must satisfy:

- [ ] Build passes
- [ ] Lint passes
- [ ] Typecheck passes
- [ ] Mobile responsive (375px verified)
- [ ] Keyboard accessible
- [ ] No duplicated logic
- [ ] Component/function is reusable where applicable
- [ ] Documented (JSDoc / README update if behavior changed)

---
description: "Use when writing React, TypeScript, or Vite code for the storefront: components, hooks, routing, TanStack Query data fetching, cart state, checkout forms, styling."
applyTo: "src/onlineshop.storefront/**/*.{ts,tsx,css}"
---
# React Storefront Standards

## Structure

```
src/
  api/          axios client + typed endpoint functions
  components/   presentational, reusable, no data fetching
  features/     catalog/ product/ cart/ checkout/ — feature-owned components + hooks
  hooks/        cross-feature hooks
  types/        shared TypeScript models mirroring backend DTOs
  routes/       route definitions
```

## Components

- Function components with typed props. No `React.FC`; declare `function ProductCard({ product }: ProductCardProps)`.
- One exported component per file, named after the file.
- Keep components under ~150 lines; extract subcomponents or hooks past that.
- Presentational components receive data via props and never call the API directly.

## Data Fetching

- All server state goes through TanStack Query. Never `useEffect` + `useState` for fetching.
- Query keys are structured arrays: `['products', { page, categoryId, search }]`.
- Every list/detail view handles three states explicitly: loading, error, empty.
- Mutations invalidate the affected query keys in `onSuccess`.
- The API base URL comes from `import.meta.env.VITE_API_BASE_URL`. Never hard-code hosts.

## Types

- `types/` mirrors backend DTOs exactly. `strict: true` in `tsconfig`. No `any`; use `unknown` plus narrowing.
- Money arrives as `number` and is formatted with `Intl.NumberFormat` at the render boundary only.

## Cart

- Cart lives in a `CartContext` backed by `localStorage`, keyed by product id with quantity.
- Cart never trusts client-side prices — the checkout API re-prices every line from the database.
- "Buy Now" creates a single-line transient cart and routes straight to `/checkout`.

## Forms

- React Hook Form + Zod resolver. Zod schemas live next to the form.
- Disable the submit button while the mutation is pending; surface server validation errors per field.

## Accessibility & UX

- Semantic elements; every image has meaningful `alt`; interactive elements are focusable.
- Debounce the search input by 300ms and sync the term to the URL query string so results are shareable.
- Render skeletons instead of layout-shifting spinners for grids.

## Prohibited

- No `dangerouslySetInnerHTML`.
- No secrets or admin-only endpoints in the storefront bundle.
- No direct DOM manipulation outside `useRef` escape hatches.

# End-to-End Tests

Playwright suite covering the critical user journeys against a running stack.

## Required Journeys

1. Admin signs in, creates a category, creates a product, edits it, deletes it.
2. Shopper searches, filters by category, opens a product detail page.
3. Shopper adds to cart, updates quantity, checks out, sees an order confirmation.
4. Shopper attempts to buy more than the available stock and is blocked.

## Layout

```
specs/     Test specs, one file per journey
pages/     Page objects — no raw selectors inside specs
fixtures/  Seeded test data and auth state
```

## Running

```powershell
docker compose -f deploy/docker-compose.yml up -d
npm --prefix src/onlineshop.storefront run test:e2e
```

Override the target with `E2E_BASE_URL`. Never use `waitForTimeout` — rely on web-first assertions.

---
description: "Use when writing or reviewing tests: xUnit unit tests, EF Core integration tests, Vitest component tests, Playwright end-to-end tests, test data builders, coverage rules."
applyTo: "tests/**, src/onlineshop.storefront/**/*.{test,spec}.{ts,tsx}"
---
# Testing Standards

## Test Pyramid

| Level | Project | Scope |
|-------|---------|-------|
| Unit | `tests/OnlineShop.UnitTests` | Domain rules + Application services with mocked dependencies. |
| Integration | `tests/OnlineShop.IntegrationTests` | API endpoints through `WebApplicationFactory` against SQL Server in Testcontainers. |
| Component | `src/onlineshop.storefront` | Vitest + Testing Library + MSW. |
| E2E | `tests/OnlineShop.E2ETests` | Playwright against a Docker Compose stack. |

## Backend (xUnit + FluentAssertions + Moq)

- Naming: `MethodName_Scenario_ExpectedOutcome`.
- Arrange / Act / Assert with blank-line separation.
- Assert with FluentAssertions: `result.Should().BeEquivalentTo(expected)`.
- Build entities with test data builders (`new ProductBuilder().WithStock(0).Build()`), not inline object literals.
- Mock only interfaces you own. Never mock `DbContext` — use the integration project with a real database.
- Integration tests are independent and self-seeding; use a fresh database or a transaction rolled back per test.

## Frontend (Vitest + Testing Library)

- Query by accessible role or label, never by class name or test id unless nothing else works.
- Mock the network at the HTTP boundary with MSW, not by stubbing the axios module.
- Use `userEvent`, not `fireEvent`.
- Assert what the user sees, not internal state.

## E2E (Playwright)

Cover these flows at minimum:
1. Admin logs in, creates a category, creates a product, edits it, deletes it.
2. Shopper searches, filters by category, opens a product detail page.
3. Shopper adds to cart, updates quantity, checks out, and sees an order confirmation.
4. Shopper attempts to buy more than the available stock and is blocked.

- Use page objects in `tests/OnlineShop.E2ETests/Pages`.
- No `waitForTimeout`; use web-first assertions and auto-waiting locators.

## Required Coverage

- Every Application service method has unit tests for happy path, validation failure, and not-found.
- Every API endpoint has an integration test for success plus its documented failure codes.
- Every bug fix adds a regression test that fails before the fix.
- Minimum line coverage gate in CI: 70% on `Domain` and `Application`.

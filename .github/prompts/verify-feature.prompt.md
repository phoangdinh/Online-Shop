---
description: "Generate and run the test suite for a feature, map every acceptance criterion to a test, and report defects and coverage gaps."
name: "Verify Feature"
agent: "qa-engineer"
argument-hint: "Feature to verify, e.g. 'cart and checkout'"
---
Verify the feature: ${input:feature}

1. Locate the acceptance criteria for this feature in `docs/requirements/` and list every AC id.
2. Map each AC to an existing test, or write the missing test at the cheapest sufficient level.
3. Add coverage for: happy path, validation failure, not found, unauthorised, empty result, pagination boundary, and out-of-stock or concurrency where applicable.
4. Run the suites:
   - `dotnet test --collect:"XPlat Code Coverage"`
   - `npm --prefix src/onlineshop.storefront run test -- --run`
   - `npx playwright test --config tests/OnlineShop.E2ETests/playwright.config.ts`
5. Triage every failure as product defect or test defect. Do not change production code to make a test pass.

Report using your test summary format, including the AC coverage table and any defects found.

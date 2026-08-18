# 04. Cart, Buy Now, and Checkout

## Goal

Shoppers collect products in a cart, review and adjust it, and place an order through checkout. The order captures a price snapshot and decrements stock atomically.

## Actors

| Actor | Description |
|-------|-------------|
| Shopper | Anonymous visitor, guest checkout allowed |
| Customer | Authenticated shopper, order linked to their account |

## User Stories

### US-4.1 — Manage the cart

As a Shopper, I want to review and adjust my cart, so that I order exactly what I want.

**Acceptance Criteria**
- AC-1 — Given items in the cart, When I open `/cart`, Then each line shows image, name, unit price, quantity, line total, and a remove action, plus an order subtotal.
- AC-2 — Given I change a quantity, When it commits, Then the line total and subtotal recalculate immediately and the value is clamped to 1..min(stock, 10).
- AC-3 — Given I set a quantity to 0 or click remove, When it commits, Then the line is removed and the totals update.
- AC-4 — Given the cart is empty, When I open `/cart`, Then an empty state with a link to the catalogue is shown and Checkout is unavailable.
- AC-5 — Given I reload or return later in the same browser, When the cart loads, Then its contents are restored from `localStorage`.
- AC-6 — Given a cart item was unpublished or deleted, When the cart loads, Then that line is flagged as unavailable and excluded from the subtotal until removed.

### US-4.2 — Buy Now

As a Shopper, I want to buy a single product immediately, so that I can skip the cart.

**Acceptance Criteria**
- AC-1 — Given I click Buy Now on a product, When it succeeds, Then I go straight to `/checkout` with only that product and quantity.
- AC-2 — Given I already had a cart, When I use Buy Now, Then my existing cart is preserved and restored if I abandon the Buy Now checkout.
- AC-3 — Given the product is out of stock, When I click Buy Now, Then the action is blocked with an availability message.

### US-4.3 — Complete checkout

As a Shopper, I want to enter my details and place the order, so that I receive the products.

**Acceptance Criteria**
- AC-1 — Given a non-empty cart, When I open `/checkout`, Then I see an order summary and a form for full name, email, phone, address line 1 and 2, city, postal code, and country.
- AC-2 — Given I submit with missing or malformed fields, When validation runs, Then per-field errors are shown and no request is sent.
- AC-3 — Given valid details, When I place the order, Then the server re-prices every line from the database, validates stock, creates the order, decrements stock, and returns an order number.
- AC-4 — Given the order succeeds, When the response arrives, Then I land on `/order-confirmation/{orderNumber}` showing the number, lines, totals, and delivery address, and the cart is cleared.
- AC-5 — Given the submit button was clicked, When the request is in flight, Then the button is disabled to prevent duplicate submissions.
- AC-6 — Given I retry the same request after a network timeout, When the server processes it, Then the idempotency key prevents a duplicate order.
- AC-7 — Given I am an authenticated Customer, When the order is created, Then it is linked to my account and appears in my order history.

### US-4.4 — Handle checkout failures

As a Shopper, I want clear feedback when checkout cannot complete, so that I know what to do next.

**Acceptance Criteria**
- AC-1 — Given a line exceeds available stock at submission, When the server validates, Then it returns `409` naming the product and available quantity, and no order or stock change occurs.
- AC-2 — Given a server price differs from the cart price, When the server re-prices, Then the order uses the server price and the confirmation shows the corrected total.
- AC-3 — Given the cart is empty at submission, When the server validates, Then it returns `400` and no order is created.
- AC-4 — Given any failure mid-transaction, When it is handled, Then the whole transaction rolls back — no partial order, no partial stock decrement.

## Business Rules

- BR-1 — The server is the sole authority on price and stock. Client-supplied prices and totals are ignored.
- BR-2 — Order lines snapshot `UnitPrice` and `ProductName` at placement; later catalogue changes never alter historical orders.
- BR-3 — Order total = sum of line totals. No tax, shipping, or discounts in v1.
- BR-4 — Stock is validated and decremented inside a single transaction with a row-version concurrency check. Stock never goes negative.
- BR-5 — New orders are created with status `PendingPayment`.
- BR-6 — Order numbers are human-readable, non-sequential, and non-guessable, e.g. `ORD-20260818-7F3A9C`.
- BR-7 — Guest checkout is allowed; the order is keyed by email with no account created.
- BR-8 — Maximum 10 units per line and 50 lines per order.

## Edge Cases & Error Handling

| Scenario | Expected behaviour |
|----------|--------------------|
| Two shoppers buy the last unit simultaneously | One succeeds; the other gets `409` with no stock change |
| Product deleted between cart and checkout | `409` naming the product; user removes the line and retries |
| Duplicate submit (double-click or retry) | Idempotency key returns the original order, no duplicate |
| `localStorage` unavailable or full | Cart falls back to in-memory for the session with a warning |
| Corrupt cart data in `localStorage` | Cart resets safely rather than crashing the app |
| Quantity tampered in the request | Server-side validation rejects it with `400` |
| Session expires mid-checkout for a Customer | Order proceeds as guest or prompts re-login without losing form data |

## API Contract (indicative)

```
POST /api/orders
Headers: Idempotency-Key: <guid>
Body:  { customer: { fullName, email, phone },
         shippingAddress: { line1, line2, city, postalCode, country },
         items: [ { productId, quantity } ] }        // no prices accepted
→ 201 OrderConfirmationDto { orderNumber, placedAt, lines[], total, status }
→ 400 ValidationProblemDetails
→ 409 ProblemDetails  { code: "InsufficientStock", productId, available }

GET /api/orders/{orderNumber}     // owner or admin only
→ 200 OrderDto | 403 | 404
```

## Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Correctness | Order creation is atomic and idempotent; stock never negative |
| Security | Rate-limited; server-side re-pricing; order lookup restricted to owner or `Admin` |
| Privacy | Addresses and contact details redacted from logs |
| Performance | Checkout completes in under 1s at p95 for a 10-line cart |
| Accessibility | Form fully keyboard-navigable with labelled inputs and announced errors |

## Out of Scope

- Real payment processing, shipping rates, tax calculation, coupons, order cancellation or returns, email notifications.

## Open Questions

- [ ] Should stock be reserved for a period at checkout start, or only committed at placement?
- [ ] Is a confirmation email required in v1, or deferred with payment integration?

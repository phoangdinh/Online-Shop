# 05. Workshop MVP Shopping Journey

## Goal

Enable a visiting customer to browse products, manage a persistent cart, and place an order in a single journey that can be demonstrated in approximately five minutes. This document defines only the agreed workshop MVP and supersedes broader catalogue and checkout behavior for this demo slice.

## Actors

| Actor | Description |
|---|---|
| Customer | A visitor who browses products, manages a cart, and checks out without creating an account. |

## User Stories

### US-5.1 - Browse products

As a Customer, I want to browse available products, so that I can choose products to add to my cart.

**Required Fields**

| Field | Purpose |
|---|---|
| Product identifier | Identifies the selected product for cart actions. |
| Product name | Lets the customer recognise the product. |
| Product price | Lets the customer assess the product before adding it to the cart. |
| Availability status | Informs the customer whether the product is available; it is display-only in this MVP. |

**Acceptance Criteria**

- AC-5.1.1 - Given product data is available, When the Customer opens the product list, Then each product shows its name, price, availability status, and an Add to Cart action.
- AC-5.1.2 - Given the Customer selects Add to Cart for a product, When the action is processed, Then the selected product is passed to cart management.
- AC-5.1.3 - Given no product data is available, When the Customer opens the product list, Then a clear empty-state message is shown.

**Business Rules**

- BR-5.1.1 - Product availability is informational only; no special handling is required when a product becomes unavailable after it has been added to the cart.
- BR-5.1.2 - Product detail pages, searching, filtering, sorting, recommendations, reviews, and wishlists are not part of this story.

**Important Edge Cases**

| Scenario | Expected Behaviour |
|---|---|
| No products are available | Show the empty-state message and no product rows. |
| A product becomes unavailable after being added to the cart | No special cart behavior is required for the workshop MVP. |

**Dependencies**

- Product data must be available to the application; the technical data source is TBD.
- This story supplies the selected product to US-5.2.

### US-5.2 - Manage shopping cart

As a Customer, I want to add products to, update, and remove products from my cart, so that I can control the items I intend to order.

**Required Fields**

| Field | Purpose |
|---|---|
| Cart item product identifier | Identifies the product represented by the cart item. |
| Product name | Lets the customer recognise the cart item. |
| Product price | Supports review of the cart item and calculation of its line total. |
| Quantity | States how many units of the product the customer intends to order. |
| Line total | Shows the product price multiplied by the quantity. |

**Acceptance Criteria**

- AC-5.2.1 - Given a product is not in the cart, When the Customer adds it from the product list, Then the cart shows one item with quantity `1` and a line total equal to its product price.
- AC-5.2.2 - Given a product is already in the cart with a quantity below `100`, When the Customer adds it again, Then the existing cart item quantity increases by `1` and its line total is recalculated.
- AC-5.2.3 - Given a product is already in the cart with a quantity of `100`, When the Customer adds it again, Then its quantity remains `100`.
- AC-5.2.4 - Given a cart item exists, When the Customer sets its quantity to a whole number from `1` through `100`, Then the cart shows the updated quantity and recalculated line total.
- AC-5.2.5 - Given a cart item exists, When the Customer enters a quantity less than `1`, greater than `100`, or not a whole number, Then the cart quantity is not updated and a validation message is shown.
- AC-5.2.6 - Given a cart item exists, When the Customer removes it, Then it no longer appears in the cart.
- AC-5.2.7 - Given the cart contains items, When the Customer refreshes the page, Then the same items and quantities are restored.
- AC-5.2.8 - Given the cart contains no items, When the Customer views the cart, Then an empty-cart message is shown and checkout is unavailable.

**Business Rules**

- BR-5.2.1 - A cart item quantity must be a whole number from `1` through `100`.
- BR-5.2.2 - Adding a product already in the cart increases the existing cart item rather than creating another line.
- BR-5.2.3 - A cart item cannot exceed a quantity of `100`.
- BR-5.2.4 - Line total equals product price multiplied by quantity.
- BR-5.2.5 - Cart contents and quantities persist after a page refresh.

**Important Edge Cases**

| Scenario | Expected Behaviour |
|---|---|
| Customer adds the same product repeatedly | Increase its existing quantity until it reaches `100`; do not create duplicate lines. |
| Customer attempts to exceed `100` | Keep the quantity at `100`. |
| Customer removes the final cart item | Show the empty-cart state and make checkout unavailable. |
| Customer refreshes with a populated cart | Restore the same cart items and quantities. |

**Dependencies**

- Requires a product selected through US-5.1.
- Provides the non-empty cart required by US-5.3.

### US-5.3 - Checkout and place an order

As a Customer, I want to provide my checkout details and place an order, so that I receive confirmation that my order was submitted.

**Required Fields**

| Field | Purpose |
|---|---|
| Full name | Identifies the customer placing the order. |
| Email address | Provides the customer's contact detail for the order. |
| Cart item product identifier | Identifies each product included in the order. |
| Cart item quantity | States the quantity of each ordered product. |

**Acceptance Criteria**

- AC-5.3.1 - Given the cart contains one or more items, When the Customer starts checkout, Then fields for full name and email address are shown.
- AC-5.3.2 - Given the Customer leaves full name or email address empty, When the Customer submits checkout, Then the order is not placed and a field-level validation message is shown.
- AC-5.3.3 - Given the Customer enters an email address that is not in a valid email format, When the Customer submits checkout, Then the order is not placed and a field-level validation message is shown.
- AC-5.3.4 - Given the cart is empty, When the Customer attempts to start checkout, Then checkout is unavailable and no order is placed.
- AC-5.3.5 - Given the cart contains one or more items and the Customer provides a non-empty full name and valid email address, When the Customer submits checkout, Then the order is placed, the cart is cleared, and a small success popup is shown.

**Business Rules**

- BR-5.3.1 - Checkout requires full name and email address only.
- BR-5.3.2 - An order cannot be placed from an empty cart.
- BR-5.3.3 - A successful order placement clears the cart.
- BR-5.3.4 - A successful order placement displays a small success popup.
- BR-5.3.5 - Order-submission failure and retry flows are not required for the workshop MVP.

**Important Edge Cases**

| Scenario | Expected Behaviour |
|---|---|
| Empty cart at checkout | Make checkout unavailable and do not place an order. |
| Full name is empty | Prevent order placement and show a field-level validation message. |
| Email address is empty or invalid | Prevent order placement and show a field-level validation message. |
| Successful checkout | Clear the cart and show the small success popup. |

**Dependencies**

- Requires the non-empty cart managed by US-5.2.
- Requires validation of full name and email address before an order is placed.

## Cross-Story Business Rules

- BR-5.4.1 - The MVP has exactly three core customer capabilities: browse products, manage a shopping cart, and checkout/place an order.
- BR-5.4.2 - Product price is displayed on the product list and cart; line total is calculated per cart item only.
- BR-5.4.3 - Customer registration, sign-in, profiles, and order history are not required.

## Non-Functional Requirements

| Category | Requirement |
|---|---|
| Demo usability | A Customer can complete the browse, cart, checkout, and success-popup journey in approximately five minutes. |
| Scope control | The implementation must not add capabilities listed as out of scope. |

## Out of Scope

- Product detail pages, image galleries, search, filters, sorting, recommendations, reviews, and wishlists.
- Product, category, and inventory administration.
- Customer accounts, authentication, profiles, and order history.
- Payment processing, tax, shipping calculation, coupons, discounts, and notifications.
- Multi-currency, multi-language, product variants, advanced inventory handling, and special handling for products that become unavailable after they are in the cart.
- Order-submission failure and retry flows.

## Open Questions

- [ ] No blocking functional questions remain for the workshop MVP. Technical implementation choices remain TBD in the product brief.

## Traceability

| Source | Requirement Coverage |
|---|---|
| `docs/product-brief.md` - Browse products | US-5.1 |
| `docs/product-brief.md` - Manage shopping cart | US-5.2 |
| `docs/product-brief.md` - Checkout and place an order | US-5.3 |
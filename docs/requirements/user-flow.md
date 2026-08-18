# Workshop MVP Customer Flow

## Purpose

This flow describes the end-to-end Customer journey for the approved workshop MVP. It supports a five-minute demonstration of browsing products, managing a cart, and placing an order.

## Scope Note

The requested **View product** step means viewing a product's name, price, and availability in the product list. A separate product-detail page is explicitly out of scope.

## Entry Point

The Customer opens the application and arrives at the product list.

## Main Happy Path

```mermaid
flowchart TD
    A[Customer opens product list] --> B[View product name, price, and availability]
    B --> C[Add product to cart]
    C --> D[Review and manage cart]
    D --> E[Start checkout]
    E --> F[Enter full name and email]
    F --> G[Submit checkout]
    G --> H[Place order]
    H --> I[Clear cart]
    I --> J[Show small success popup]
```

| Step | Customer action | System outcome | Requirement reference |
|---|---|---|---|
| 1 | Open the application | Show the product list. | AC-5.1.1 |
| 2 | View a product | Show product name, price, availability status, and Add to Cart action. | AC-5.1.1 |
| 3 | Add a product | Add a new cart item with quantity `1`. | AC-5.2.1 |
| 4 | Review the cart | Show product name, price, quantity, and line total for each cart item. | US-5.2 required fields |
| 5 | Update or remove cart items | Recalculate the affected line total, or remove the item. | AC-5.2.4, AC-5.2.6 |
| 6 | Start checkout | Show full name and email address fields when the cart is not empty. | AC-5.3.1 |
| 7 | Enter valid checkout details and submit | Place the order. | AC-5.3.5 |
| 8 | View order confirmation | Clear the cart and show a small success popup. | AC-5.3.5 |

## Important Alternative Paths

| Trigger | Flow | Outcome | Requirement reference |
|---|---|---|---|
| Customer adds a product already in the cart | Add product again | Increase the existing quantity by `1` and recalculate the line total, up to `100`. | AC-5.2.2 |
| Customer adds a product already at quantity `100` | Add product again | Keep the quantity at `100`. | AC-5.2.3 |
| Customer removes the final cart item | View cart | Show the empty-cart state and make checkout unavailable. | AC-5.2.8 |
| Customer refreshes the page with cart items | Reload application | Restore the same cart items and quantities. | AC-5.2.7 |
| No product data is available | Open product list | Show the product-list empty state. | AC-5.1.3 |
| A product becomes unavailable after it is in the cart | Continue normal journey | No special handling is required for the workshop MVP. | BR-5.1.1 |

## Error and Validation Paths

| Trigger | System response | Requirement reference |
|---|---|---|
| Quantity is less than `1`, greater than `100`, or not a whole number | Do not update the quantity; show a validation message. | AC-5.2.5 |
| Customer attempts checkout with an empty cart | Keep checkout unavailable; do not place an order. | AC-5.3.4 |
| Full name or email address is empty | Do not place the order; show a field-level validation message. | AC-5.3.2 |
| Email address is not in a valid format | Do not place the order; show a field-level validation message. | AC-5.3.3 |

Order-submission failure and retry flows are outside the workshop MVP and are intentionally not shown in this flow.

## Exit Points

| Exit | Condition | Customer outcome |
|---|---|---|
| Successful order confirmation | Checkout succeeds | The cart is cleared and a small success popup confirms the order. |
| Empty product list | No product data is available | The Customer sees the product-list empty state. |
| Empty cart | The Customer removes all cart items | The Customer sees the empty-cart state and cannot start checkout. |
| Leave or refresh before checkout | Cart contains items | Cart items and quantities persist after page refresh. |

## Traceability

| Source | Coverage |
|---|---|
| `docs/product-brief.md` | Approved three-feature workshop MVP and demo journey. |
| `docs/requirements/05-workshop-mvp-shopping-journey.md` | US-5.1, US-5.2, US-5.3 and their acceptance criteria. |
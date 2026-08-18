# Shopping Web App - Workshop MVP Product Brief

## Overview

The workshop MVP enables a visiting customer to browse products, manage a shopping cart, and place an order. The complete journey must be demonstrable in approximately five minutes: browse products, add or update cart items, check out, and view an order confirmation.

## Target Users

| User | Need |
|---|---|
| Customer visiting the app | Find products, control the contents of a cart, and submit an order through a simple online journey. |

## Core Features

The MVP contains exactly three core features.

| # | Feature | Customer outcome |
|---|---|---|
| 1 | Browse products | View a small product list with enough information to select a product. |
| 2 | Manage shopping cart | Add products, change quantities, remove products, and review the current cart. |
| 3 | Checkout and place an order | Provide the required checkout details, submit the order, and see an order confirmation. |

## Demo Journey

1. Customer browses the product list.
2. Customer adds one or more products to the cart.
3. Customer updates a quantity or removes an item and reviews the cart.
4. Customer checks out and sees an order confirmation.

## MVP Business Rules

- Checkout requires the customer's full name and email address only.
- Each cart item quantity must be a whole number from 1 through 100.
- The cart must persist when the customer refreshes the page.
- After a successful order placement, the cart is cleared and a small success popup is shown.
- All seeded MVP products are available to add to the cart.
- The MVP does not require special handling when a product becomes unavailable after it has been added to the cart.

## Out of Scope

- Product detail pages, including product image galleries.
- Product search, filtering, sorting, recommendations, reviews, and wishlists.
- Product, category, or inventory administration.
- Customer registration, sign-in, user profiles, and order history.
- Payment gateway integration, tax, shipping calculations, coupons, and discounts.
- Email or other order notifications.
- Multi-currency, multi-language, product variants, and advanced inventory handling.
- Order-submission failure and retry flows.

## Technology Stack

Technical implementation decisions have not been agreed for this workshop.

| Area | Decision |
|---|---|
| Frontend | TBD |
| Backend or API | TBD |
| Data storage | TBD |
| Cart persistence | Required after page refresh; implementation TBD. |
| Order persistence | TBD |
| Authentication | TBD; not required for the agreed MVP scope |
| Hosting and deployment | TBD |
| Testing approach | TBD |

## Workshop Scope Check

| Requirement | Status |
|---|---|
| No more than three core MVP features | Met: browse products, manage shopping cart, and checkout/place an order. |
| Demonstrable in approximately five minutes | Met: the demo journey is browse, cart management, checkout, and confirmation. |
| Avoid unnecessary complexity | Met: advanced catalogue, account, payment, fulfilment, and administration capabilities are explicitly excluded. |
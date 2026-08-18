# Online-Shop — Product Vision & Scope

## Goal

An online sales website where administrators manage a product catalogue and shoppers browse, search, and purchase products. The system must be correct about money and stock, secure by default, and deployable through an automated pipeline.

## Actors

| Actor | Description | Access |
|-------|-------------|--------|
| Administrator | Manages categories and products | Authenticated, `Admin` role, Razor admin area |
| Shopper | Anonymous visitor | Public catalogue, cart, guest checkout |
| Customer | Registered shopper | Everything a Shopper can do, plus order history |

## Feature Set

| # | Feature | Requirement doc |
|---|---------|-----------------|
| 1 | Admin CRUD on categories and products | [01-admin-catalog-management.md](01-admin-catalog-management.md) |
| 2 | Product catalogue with categories, search, filtering | [02-product-catalogue.md](02-product-catalogue.md) |
| 3 | Product detail page with images, price, stock | [03-product-detail.md](03-product-detail.md) |
| 4 | Cart, Buy Now, and checkout | [04-cart-and-checkout.md](04-cart-and-checkout.md) |

## Ubiquitous Language

| Term | Meaning |
|------|---------|
| Category | A named grouping of products. Flat, single level. |
| Product | A sellable item with a price, stock quantity, images, and one category. |
| Slug | URL-safe unique identifier derived from a name. |
| Cart | Client-held collection of product ids and quantities. Not persisted server-side. |
| Order | A confirmed purchase. Immutable snapshot of lines, prices, and totals. |
| Order Line | One product, quantity, and the unit price captured at order time. |
| Stock Quantity | Units available to sell. Decremented atomically at order placement. |

## Global Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | Catalogue page responds in under 2s at p95 with 10,000 products. API list endpoints under 500ms at p95. |
| Scalability | All list endpoints are paged; page size capped at 100. |
| Security | OWASP Top 10 addressed. HTTPS enforced. Admin actions require the `Admin` role. |
| Availability | Stateless web tier so instances can scale horizontally. |
| Accessibility | WCAG 2.1 AA on the storefront. |
| Browsers | Latest two versions of Chrome, Edge, Firefox, Safari. |
| Observability | Structured logs with correlation ids; `/health` endpoint. |
| Data integrity | Money is `decimal(18,2)`. Stock never goes negative. |

## Out of Scope (v1)

- Real payment gateway integration (checkout records an order with `PendingPayment`).
- Shipping rate calculation, tax engines, coupons, wishlists, reviews.
- Multi-language, multi-currency, multi-tenant.
- Nested category hierarchies, product variants (size/colour).

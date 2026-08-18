# 03. Product Detail Page

## Goal

Shoppers open a product page showing images, description, price, and live stock availability, and can add the product to the cart or buy it immediately.

## Actors

| Actor | Description |
|-------|-------------|
| Shopper | Anonymous visitor |
| Customer | Authenticated shopper |

## User Stories

### US-3.1 — View product details

As a Shopper, I want a detail page for a product, so that I can decide whether to buy it.

**Acceptance Criteria**
- AC-1 — Given a published product, When I open `/products/{slug}`, Then I see its name, full description, category, formatted price, stock status, and image gallery.
- AC-2 — Given the slug does not exist or the product is `Draft` or deleted, When I open the URL, Then a 404 page with a link back to the catalogue is shown.
- AC-3 — Given the page is loading, When it renders, Then a skeleton layout matching the final structure is shown.
- AC-4 — Given the product's category, When I click it, Then I land on the catalogue filtered to that category.
- AC-5 — Given the product slug changed, When I open the old slug, Then I am 301-redirected to the current one.

### US-3.2 — Browse product images

As a Shopper, I want to view multiple images, so that I can inspect the product.

**Acceptance Criteria**
- AC-1 — Given a product has images, When the page renders, Then the primary image is shown large with the rest as thumbnails.
- AC-2 — Given I select a thumbnail, When it activates, Then the main image swaps without a page reload.
- AC-3 — Given a product has no images, When the page renders, Then a placeholder image with `alt="No image available"` is shown.
- AC-4 — Given an image fails to load, When the error occurs, Then the placeholder replaces it and the layout does not break.
- AC-5 — Given I use the keyboard, When I tab through the gallery, Then thumbnails are focusable and selectable with Enter or Space.

### US-3.3 — See price and availability

As a Shopper, I want accurate price and stock information, so that I am not surprised at checkout.

**Acceptance Criteria**
- AC-1 — Given a price, When it renders, Then it is formatted with the store currency and exactly 2 decimal places.
- AC-2 — Given `stockQuantity > 10`, When the badge renders, Then it reads "In stock".
- AC-3 — Given `1 ≤ stockQuantity ≤ 10`, When the badge renders, Then it reads "Only N left".
- AC-4 — Given `stockQuantity = 0`, When the page renders, Then it reads "Out of stock" and Add to Cart and Buy Now are disabled.
- AC-5 — Given the stock changed since the page loaded, When I attempt to add to cart, Then the server-validated quantity wins and I see the updated availability.

### US-3.4 — Choose quantity and act

As a Shopper, I want to pick a quantity and add to cart or buy now, so that I can purchase the product.

**Acceptance Criteria**
- AC-1 — Given available stock, When the quantity selector renders, Then it allows 1 to `min(stockQuantity, 10)` and defaults to 1.
- AC-2 — Given I try to exceed the maximum, When I increment or type, Then the value is clamped and a message explains the limit.
- AC-3 — Given I click Add to Cart, When it succeeds, Then the item is added at the chosen quantity, the header cart count updates, and a confirmation appears without leaving the page.
- AC-4 — Given the product is already in the cart, When I add it again, Then quantities are merged and still capped at available stock.
- AC-5 — Given I click Buy Now, When it succeeds, Then a single-line cart is created for this product and I am routed to `/checkout`.

## Business Rules

- BR-1 — Only published, non-deleted products are addressable.
- BR-2 — Maximum 10 units of a single product per order line.
- BR-3 — The displayed price is informational; the server re-prices at checkout.
- BR-4 — Adding to cart does not reserve stock. Stock is only committed at order placement.

## Edge Cases & Error Handling

| Scenario | Expected behaviour |
|----------|--------------------|
| Product unpublished while the page is open | Next action returns 404 with a redirect to the catalogue |
| Stock drops to 0 while the page is open | Add to Cart returns 409 and the badge refreshes to "Out of stock" |
| Price changes while the page is open | Checkout uses the server price and surfaces the difference before confirmation |
| Very long description | Clamped with a "Read more" toggle |
| Direct navigation to an out-of-stock product | Page renders fully with actions disabled |

## API Contract (indicative)

```
GET /api/products/{slug}
→ 200 ProductDetailDto { id, name, slug, description, price, stockQuantity,
                          category: { id, name, slug }, images: [{ url, alt, isPrimary, sortOrder }] }
→ 404 ProblemDetails
```

## Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | Page interactive within 2s on a 3G-fast profile; images lazy-loaded below the fold |
| Accessibility | WCAG 2.1 AA; gallery keyboard-operable; stock status conveyed as text, not colour alone |
| SEO | Slug URL, unique title and meta description, `Product` structured data |
| Resilience | Missing image assets never break the layout |

## Out of Scope

- Reviews and ratings, related products, stock notifications, zoom or 360° views, variant selection.

## Open Questions

- [ ] Is the 10-unit-per-line cap a business rule or configurable per product?
- [ ] Should out-of-stock products remain browsable or be hidden from the catalogue entirely?

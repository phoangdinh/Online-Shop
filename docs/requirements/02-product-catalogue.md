# 02. Product Catalogue — Categories, Search, and Filtering

## Goal

Shoppers browse the published catalogue in the React storefront, narrow it by category, price, and availability, and find products by keyword.

## Actors

| Actor | Description |
|-------|-------------|
| Shopper | Anonymous visitor |
| Customer | Authenticated shopper |

## User Stories

### US-2.1 — Browse the catalogue

As a Shopper, I want a paged grid of products, so that I can see what is for sale.

**Acceptance Criteria**
- AC-1 — Given published products exist, When I open `/products`, Then I see a grid of cards with primary image, name, formatted price, and stock badge, 12 per page.
- AC-2 — Given more than 12 results, When I paginate, Then the page number is reflected in the URL and browser back/forward works.
- AC-3 — Given the API is loading, When the grid renders, Then skeleton placeholders are shown without layout shift.
- AC-4 — Given the API returns an error, When the grid renders, Then an error message with a retry action is shown.
- AC-5 — Given a product is `Draft` or soft-deleted, When the catalogue renders, Then it never appears.

### US-2.2 — Filter by category

As a Shopper, I want to filter by category, so that I only see relevant products.

**Acceptance Criteria**
- AC-1 — Given categories exist, When the catalogue loads, Then a category list is shown with a product count per category.
- AC-2 — Given I select a category, When results refresh, Then only that category's published products are listed and `categoryId` appears in the URL.
- AC-3 — Given a category filter is active, When I clear it, Then the full catalogue returns and the parameter leaves the URL.
- AC-4 — Given I open a URL with a category filter already applied, When the page loads, Then the filter is pre-selected and applied.

### US-2.3 — Search by keyword

As a Shopper, I want to search by keyword, so that I can find a product by name.

**Acceptance Criteria**
- AC-1 — Given I type a term, When I stop typing for 300ms, Then results refresh without a page reload and `search` appears in the URL.
- AC-2 — Given a term matches product names or descriptions case-insensitively, When results render, Then all matches are shown, paged.
- AC-3 — Given no product matches, When results render, Then "No products found for '<term>'" is shown with a clear-filters action.
- AC-4 — Given a term shorter than 2 characters, When I type it, Then no request is issued.
- AC-5 — Given a term containing SQL or HTML metacharacters, When it is submitted, Then it is treated as literal text and no injection occurs.

### US-2.4 — Refine with filters and sorting

As a Shopper, I want price, availability, and sort controls, so that I can narrow results further.

**Acceptance Criteria**
- AC-1 — Given I set a min and/or max price, When results refresh, Then only products in that inclusive range are shown.
- AC-2 — Given min price is greater than max price, When I apply, Then a validation message is shown and no request is issued.
- AC-3 — Given I enable "In stock only", When results refresh, Then only products with `stockQuantity > 0` are shown.
- AC-4 — Given I choose a sort option, When results refresh, Then products are ordered by newest, price ascending, price descending, or name — and nothing else is accepted by the API.
- AC-5 — Given several filters are active, When results refresh, Then all filters apply together (AND) and pagination resets to page 1.
- AC-6 — Given I click "Clear all", When it completes, Then every filter resets and the full catalogue is shown.

## Business Rules

- BR-1 — Only `Published`, non-deleted products with a live category are visible.
- BR-2 — Default sort is newest first.
- BR-3 — Page size is fixed at 12 in the storefront; the API caps any requested page size at 100.
- BR-4 — Sort and filter fields are validated against a server-side allow-list.
- BR-5 — Filter state lives in the URL query string so results are shareable.

## Edge Cases & Error Handling

| Scenario | Expected behaviour |
|----------|--------------------|
| Zero products in the system | Friendly empty state, no error |
| Requested page beyond the last | Return an empty page with correct `totalCount`; UI offers to go to page 1 |
| Invalid `categoryId` | `400` with a validation message |
| Negative or non-numeric price filter | `400`; UI blocks before sending |
| Unknown sort value | `400`, never interpolated into SQL |
| Slow network | Skeletons remain; previous results stay visible during refetch |
| Product goes out of stock while browsing | Card shows "Out of stock" on next refetch; add-to-cart is disabled |

## API Contract (indicative)

```
GET /api/products?page=1&pageSize=12&categoryId=&search=&minPrice=&maxPrice=&inStockOnly=&sort=newest
→ 200 PagedResult<ProductListItemDto>
→ 400 ValidationProblemDetails

GET /api/categories
→ 200 CategoryDto[]  (id, name, slug, productCount)
```

## Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | p95 under 500ms with 10,000 products; index on `(Status, CategoryId, CreatedAt)` |
| Efficiency | Server-side paging and projection; no N+1 queries; no unbounded results |
| Accessibility | Grid navigable by keyboard; every image has `alt`; result count announced to screen readers |
| SEO | Product URLs use slugs |
| Caching | Category list cached for 5 minutes and invalidated on admin write |

## Out of Scope

- Faceted search with counts per filter, full-text relevance ranking, autocomplete suggestions, recommendations.

## Open Questions

- [ ] Should search also match the category name, not just product fields?
- [ ] Is infinite scroll preferred over numbered pagination on mobile?

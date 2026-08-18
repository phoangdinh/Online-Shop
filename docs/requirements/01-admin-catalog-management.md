# 01. Admin Catalogue Management (Categories & Products CRUD)

## Goal

Administrators maintain the catalogue through the ASP.NET Core MVC Razor admin area: create, read, update, and delete categories and products, including images, pricing, and stock.

## Actors

| Actor | Description |
|-------|-------------|
| Administrator | Authenticated user in the `Admin` role |

## User Stories

### US-1.1 — List categories

As an Administrator, I want a paged, searchable list of categories, so that I can find one quickly.

**Acceptance Criteria**
- AC-1 — Given categories exist, When I open `/Admin/Categories`, Then I see name, slug, product count, and status, 20 rows per page.
- AC-2 — Given I type a keyword in search, When I submit, Then only categories whose name contains the keyword (case-insensitive) are listed.
- AC-3 — Given no category matches, When results render, Then an empty-state message is shown instead of an empty table.
- AC-4 — Given I am not in the `Admin` role, When I request the page, Then I receive `403 Forbidden`.

### US-1.2 — Create a category

As an Administrator, I want to create a category, so that products can be grouped.

**Acceptance Criteria**
- AC-1 — Given valid input (name 2–200 chars), When I submit, Then the category is saved, a unique slug is generated from the name, and I am redirected to the list with a success message.
- AC-2 — Given a name that already exists, When I submit, Then the form redisplays with the error "A category with this name already exists" and nothing is saved.
- AC-3 — Given an empty name, When I submit, Then a required-field validation error is shown on both client and server.
- AC-4 — Given a POST without a valid anti-forgery token, When it is received, Then the request is rejected with `400`.

### US-1.3 — Edit a category

As an Administrator, I want to edit a category, so that I can correct its name or description.

**Acceptance Criteria**
- AC-1 — Given an existing category, When I open Edit, Then the form is pre-populated with current values.
- AC-2 — Given I change the name, When I save, Then the record updates and the slug is regenerated while the old slug 301-redirects.
- AC-3 — Given the category id does not exist, When I open Edit, Then I get `404`.

### US-1.4 — Delete a category

As an Administrator, I want to delete an unused category, so that the catalogue stays tidy.

**Acceptance Criteria**
- AC-1 — Given a category with zero products, When I confirm deletion, Then it is soft-deleted and disappears from the list.
- AC-2 — Given a category that still has products, When I attempt deletion, Then it is blocked with "Reassign or remove the N products in this category first".
- AC-3 — Given I open the delete page, When it renders, Then an explicit confirmation step is required before the destructive POST.

### US-1.5 — List and search products

As an Administrator, I want a paged product list with search and category filter, so that I can manage a large catalogue.

**Acceptance Criteria**
- AC-1 — Given products exist, When I open `/Admin/Products`, Then I see thumbnail, name, category, price, stock, and status, 20 rows per page.
- AC-2 — Given I filter by category and search by keyword, When I submit, Then both filters apply together and persist in the query string across pagination.
- AC-3 — Given a product has stock 0, When it renders in the list, Then it is visually flagged as out of stock.

### US-1.6 — Create a product

As an Administrator, I want to create a product with images, price, and stock, so that shoppers can buy it.

**Acceptance Criteria**
- AC-1 — Given name, category, price, and stock are valid, When I submit, Then the product is created as `Draft` with a unique slug.
- AC-2 — Given price ≤ 0 or more than 2 decimal places, When I submit, Then a validation error is shown and nothing is saved.
- AC-3 — Given stock is negative or not an integer, When I submit, Then a validation error is shown.
- AC-4 — Given I upload images, When they are accepted, Then only `.jpg .jpeg .png .webp` files up to 5 MB each are stored, renamed to a random filename, and the first is set as primary.
- AC-5 — Given I upload a disallowed file type or an oversized file, When I submit, Then the upload is rejected with a specific message and no file is written.
- AC-6 — Given no category is selected, When I submit, Then a validation error is shown.

### US-1.7 — Edit and publish a product

As an Administrator, I want to edit a product and control its visibility, so that I can manage what shoppers see.

**Acceptance Criteria**
- AC-1 — Given an existing product, When I open Edit, Then all fields including current images are pre-populated.
- AC-2 — Given I set status to `Published`, When I save, Then the product becomes visible in the storefront catalogue.
- AC-3 — Given I set status to `Draft`, When I save, Then the product disappears from the storefront but remains in the admin list.
- AC-4 — Given another administrator saved the same product after I loaded it, When I save, Then I get a concurrency conflict message and my changes are not silently overwritten.
- AC-5 — Given I remove an image, When I save, Then it is deleted from storage and the primary image is reassigned if needed.

### US-1.8 — Delete a product

As an Administrator, I want to delete a product, so that discontinued items are removed.

**Acceptance Criteria**
- AC-1 — Given a product never ordered, When I confirm deletion, Then it is soft-deleted and hidden from admin and storefront.
- AC-2 — Given a product referenced by an existing order, When I delete it, Then it is soft-deleted only and historical order lines still render its name and price.

## Business Rules

- BR-1 — Category and product slugs are globally unique within their type; collisions get a numeric suffix.
- BR-2 — Deletion is always soft delete (`IsDeleted = true`). Records are never physically removed.
- BR-3 — A product belongs to exactly one category.
- BR-4 — Only `Published` products with a category appear in the storefront.
- BR-5 — Price must be greater than 0 and stored as `decimal(18,2)`.
- BR-6 — Stock quantity is a non-negative integer.

## Edge Cases & Error Handling

| Scenario | Expected behaviour |
|----------|--------------------|
| Duplicate name on create/edit | 400 with field-level error, no write |
| Non-existent id | 404 page in admin area |
| Concurrent edit of the same product | 409 conflict message, changes preserved for retry |
| Delete category with products | Blocked with a count and remediation message |
| Image upload fails mid-request | Transaction rolled back, no orphan file or half-created product |
| Session expires while editing | Redirect to login, return to the edit form after sign-in |
| Page number beyond the last page | Clamp to the last page rather than showing an error |

## Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Security | `[Authorize(Roles = "Admin")]` on every action; anti-forgery on every POST; over-posting prevented via view models |
| Performance | Admin list renders in under 1s with 10,000 products |
| Auditability | `CreatedAt`, `CreatedBy`, `UpdatedAt`, `UpdatedBy` on categories and products |
| Usability | Validation errors appear inline; success and failure surfaced via `TempData` banners |

## Out of Scope

- Bulk import/export, nested categories, product variants, scheduled publishing.

## Open Questions

- [ ] Are product images stored on local disk or in Azure Blob Storage for production?
- [ ] Is there a second admin role (e.g. `CatalogEditor`) with reduced permissions?

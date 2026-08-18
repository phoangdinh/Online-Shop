---
description: "Use when handling authentication, authorization, input validation, secrets, payment or checkout security, and OWASP Top 10 concerns in the Online-Shop application."
---
# Security Requirements

## Authentication & Authorization

- ASP.NET Core Identity with cookie auth for the Admin area; JWT bearer for storefront API calls that need a user.
- Roles: `Admin` (full CRUD), `Customer` (order own data), anonymous (browse catalogue only).
- `[Authorize(Roles = "Admin")]` on every admin controller and every write API endpoint for catalogue data.
- Object-level checks: a customer may only read an order where `order.CustomerId == currentUserId`. Never trust an id from the request body.
- Password policy: minimum 12 characters, lockout after 5 failed attempts for 15 minutes.

## Input Validation

- Validate on the server for every request, regardless of client-side validation.
- Bind to explicit view models / DTOs. Never bind directly to EF entities (over-posting).
- Sort and filter parameters are matched against an allow-list enum before reaching the query layer.
- Image uploads: allow-list `.jpg .jpeg .png .webp`, verify magic bytes, cap at 5 MB, generate a new random filename.

## Injection & Output

- Parameterised queries only. If raw SQL is unavoidable, use `FromSqlInterpolated`, never string concatenation.
- Razor auto-encoding stays on. `@Html.Raw` is forbidden for any user-supplied value.
- React: no `dangerouslySetInnerHTML`.

## Transport & Headers

- HTTPS enforced with HSTS. `UseHttpsRedirection` in all non-development environments.
- Security headers: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`.
- CORS allows only the configured storefront origin. Never `AllowAnyOrigin` with credentials.
- Anti-forgery tokens on all Razor form posts.

## Checkout Integrity

- Server re-prices every cart line from the database at checkout. Client-supplied prices and totals are ignored.
- Stock is validated and decremented inside the order transaction with a row-version concurrency check.
- Checkout requests carry an idempotency key so retries do not create duplicate orders.

## Secrets & Data

- Connection strings and keys come from user-secrets locally and environment variables / Key Vault in deployed environments.
- Never log passwords, tokens, full card data, or full addresses. Redact PII in structured logs.
- Rate limit authentication and checkout endpoints.

# ADR-001 — Layered Architecture with a Razor Admin Area and a React Storefront

- **Status**: Accepted
- **Date**: 2026-08-18

## Context

Online-Shop needs two distinct user experiences with different requirements:

- **Administrators** need form-heavy CRUD over categories and products. This work is server-rendered friendly, benefits from built-in model binding, validation, and anti-forgery, and has no need for rich client-side interactivity.
- **Shoppers** need a fast, interactive catalogue with instant search, filtering, a client-side cart, and a smooth checkout. This benefits from a SPA.

The stack was fixed up front: ASP.NET Core MVC Razor, Entity Framework Core, SQL Server, and React.

## Decision

Use a single ASP.NET Core MVC application that serves both:

1. `Areas/Admin` — Razor Views and MVC controllers for administrator CRUD, protected by cookie authentication and the `Admin` role.
2. `Controllers/Api` — JSON endpoints consumed by the React storefront.

Structure the backend into four projects with strictly inward dependencies:

```
Web ─────► Application ─────► Domain
Infrastructure ─────► Application ─────► Domain
```

The React storefront is a separate Vite application in `src/onlineshop.storefront`, deployed as static assets behind nginx and pointed at the API via `VITE_API_BASE_URL`.

## Alternatives Considered

| Option | Why rejected |
|--------|--------------|
| React SPA for both admin and storefront | Duplicates validation and auth work for form-heavy CRUD that Razor handles natively; more code for no user benefit. |
| Razor Pages for the storefront too | Loses the interactive filtering, instant search, and client-side cart the requirements call for; React was a fixed constraint. |
| Single-project (no layering) | Business logic drifts into controllers and views, making it untestable and violating the project's non-negotiable rules. |
| Separate microservices for catalogue and ordering | Operational complexity far exceeds the needs of a v1 with no scale pressure; a transactional stock decrement is simpler in one database. |

## Consequences

**Positive**
- Each UI uses the tool best suited to it; admin CRUD stays cheap to build.
- The Application layer is shared by both entry points, so business rules exist once and are unit-testable without HTTP or EF.
- Domain and Application have no framework dependencies, so tests are fast.
- Stock decrement and order creation stay in a single database transaction.

**Negative**
- Two deployment artifacts and two build pipelines.
- Requires explicit CORS configuration between the storefront origin and the API.
- DTO shapes must be mirrored manually in `src/types/`; drift is possible and must be caught by integration tests.
- Two authentication mechanisms coexist: cookies for admin, bearer tokens for authenticated storefront calls.

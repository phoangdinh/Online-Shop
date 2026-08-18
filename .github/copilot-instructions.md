# Online-Shop — Agent Instructions

Online sales website. Monorepo containing an ASP.NET Core MVC (Razor) backend and a React storefront.

## Architecture

| Layer | Project | Responsibility |
|-------|---------|----------------|
| Domain | `src/OnlineShop.Domain` | Entities, value objects, domain rules. No framework dependencies. |
| Application | `src/OnlineShop.Application` | Use cases, DTOs, validation, service interfaces. |
| Infrastructure | `src/OnlineShop.Infrastructure` | EF Core `DbContext`, migrations, repositories, external services. |
| Web | `src/OnlineShop.Web` | ASP.NET Core MVC Razor. `Areas/Admin` = Razor CRUD UI. `Controllers/Api` = JSON API for the storefront. |
| Storefront | `src/onlineshop.storefront` | React 19 + TypeScript + Vite. Catalog, search, product detail, cart, checkout. |

Dependency direction is strictly inward: `Web → Application → Domain`, `Infrastructure → Application → Domain`.

## Feature Scope

1. Admin CRUD on categories and products (Razor Views, `Areas/Admin`).
2. Product catalogue with categories, keyword search, and filtering (React + API).
3. Product detail page with images, price, stock availability.
4. Cart / Buy Now and checkout with order placement.

## Tech Stack

- .NET 9, ASP.NET Core MVC, Entity Framework Core 9, SQL Server 2022.
- React 19, TypeScript, Vite, React Router, TanStack Query.
- xUnit + FluentAssertions + Moq (backend), Vitest + Testing Library (frontend), Playwright (E2E).
- Docker Compose for local infra, GitHub Actions for CI/CD.

## Non-Negotiable Rules

- Never put business logic in controllers or Razor views. Controllers orchestrate; Application services decide.
- Never expose EF entities over HTTP. Map to DTOs in `OnlineShop.Application/Dtos`.
- All schema changes go through EF Core migrations. Never edit the database by hand.
- Every write endpoint validates input and enforces authorization. Admin endpoints require the `Admin` role.
- Money is `decimal(18,2)`. Never `float`/`double`.
- Secrets live in user-secrets / environment variables. Never in `appsettings.json` committed to git.
- New behaviour ships with tests. Bug fixes ship with a regression test.

## Delivery Workflow

Work follows four phases. Delegate to the matching agent in `.github/agents/`:

1. **Requirements** → `requirements-analyst` — user stories + acceptance criteria in `docs/requirements/`.
2. **Design** → `solution-architect` — data model, API contract, ADRs.
3. **Coding** → `backend-engineer` / `frontend-engineer`, reviewed by `code-reviewer`.
4. **Testing** → `qa-engineer`. **Deployment** → `devops-engineer`.

Use `delivery-orchestrator` to run an end-to-end feature slice.

## Common Commands

```powershell
dotnet build Online-Shop.sln
dotnet test
dotnet ef migrations add <Name> -p src/OnlineShop.Infrastructure -s src/OnlineShop.Web
dotnet ef database update -p src/OnlineShop.Infrastructure -s src/OnlineShop.Web
dotnet run --project src/OnlineShop.Web
npm --prefix src/onlineshop.storefront run dev
npm --prefix src/onlineshop.storefront run test
docker compose -f deploy/docker-compose.yml up -d
```

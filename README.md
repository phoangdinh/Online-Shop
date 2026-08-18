# Online-Shop

Online sales website: ASP.NET Core MVC (Razor) + EF Core + SQL Server backend, React + TypeScript storefront.
Built with a GitHub Copilot **agent harness** that drives the full delivery lifecycle — requirements, design, coding, testing, deployment.

## Features

1. Admin CRUD on categories and products (Razor admin area).
2. Product catalogue with categories, keyword search, and filtering.
3. Product detail page with images, price, and stock availability.
4. Cart / Buy Now and checkout with order placement.

## Repository Layout

```
.github/
  copilot-instructions.md      Always-on project rules
  instructions/                File-scoped standards (backend, EF Core, React, testing, security, deployment)
  agents/                      SDLC specialist agents
  prompts/                     Reusable slash-command workflows
  workflows/                   CI and CD pipelines
docs/
  requirements/                Vision, user stories, acceptance criteria
  design/                      Technical designs, data models, API contracts
  adr/                         Architecture decision records
src/
  OnlineShop.Domain/           Entities and domain rules
  OnlineShop.Application/      Use cases, DTOs, validation
  OnlineShop.Infrastructure/   EF Core, migrations, repositories
  OnlineShop.Web/              MVC Razor admin area + JSON API
  onlineshop.storefront/       React + TypeScript + Vite storefront
tests/
  OnlineShop.UnitTests/
  OnlineShop.IntegrationTests/
  OnlineShop.E2ETests/
deploy/
  docker-compose.yml, Dockerfile.web, Dockerfile.storefront, nginx.conf
```

## The Agent Harness

### Agents (`.github/agents/`)

| Agent | Phase | Responsibility |
|-------|-------|----------------|
| `requirements-analyst` | Requirements | User stories + Given/When/Then acceptance criteria |
| `solution-architect` | Design | Data model, API contract, ADRs |
| `backend-engineer` | Coding | Domain, Application, EF Core, MVC, Razor |
| `frontend-engineer` | Coding | React storefront |
| `code-reviewer` | Review | Read-only review for layering, security, performance, tests |
| `qa-engineer` | Testing | Unit, integration, component, and E2E coverage |
| `devops-engineer` | Deployment | Docker, CI/CD, migrations, release |
| `delivery-orchestrator` | All | Runs the pipeline and enforces phase gates |

### Prompts (`.github/prompts/`)

Type `/` in Copilot Chat:

| Prompt | Does |
|--------|------|
| `/deliver-feature` | End-to-end feature slice through all seven phases |
| `/write-requirements` | Stories + acceptance criteria into `docs/requirements/` |
| `/scaffold-admin-crud` | Full admin CRUD stack for an entity |
| `/review-changes` | Pre-merge review of the working diff |
| `/verify-feature` | Map every AC to a test and run the suites |
| `/prepare-release` | Pre-release checklist, migration script, rollback plan |

### Instructions (`.github/instructions/`)

Auto-attached by file glob: `backend-aspnet`, `efcore-data`, `frontend-react`, `testing`, `deployment`. `security` loads on demand.

## Getting Started

```powershell
# 1. Database
docker compose -f deploy/docker-compose.yml up -d sqlserver

# 2. Configure secrets (never commit these)
dotnet user-secrets set "ConnectionStrings:DefaultConnection" `
  "Server=localhost,1433;Database=OnlineShop;User Id=sa;Password=<your-password>;TrustServerCertificate=True" `
  --project src/OnlineShop.Web

# 3. Backend
dotnet build Online-Shop.sln
dotnet ef database update -p src/OnlineShop.Infrastructure -s src/OnlineShop.Web
dotnet run --project src/OnlineShop.Web

# 4. Storefront
npm --prefix src/onlineshop.storefront install
npm --prefix src/onlineshop.storefront run dev
```

## Testing

```powershell
dotnet test --collect:"XPlat Code Coverage"
npm --prefix src/onlineshop.storefront run test -- --run
npm --prefix src/onlineshop.storefront run test:e2e
```

## Suggested Build Order

Run `/deliver-feature` once per slice, in this order:

1. Category CRUD (admin) — establishes the vertical slice and layering.
2. Product CRUD with image upload (admin).
3. Catalogue API + React grid with search and filters.
4. Product detail page.
5. Cart and checkout with atomic stock decrement.

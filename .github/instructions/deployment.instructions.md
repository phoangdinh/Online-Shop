---
description: "Use when working on Docker, Docker Compose, GitHub Actions workflows, environment configuration, database migration deployment, or releasing the Online-Shop application."
applyTo: "deploy/**, .github/workflows/**, **/Dockerfile*"
---
# Build & Deployment Standards

## Environments

| Environment | Purpose | Database |
|-------------|---------|----------|
| Development | Local `dotnet run` + `vite dev` | SQL Server in Docker |
| Staging | Full stack via Compose or Azure App Service slot | Dedicated staging DB |
| Production | Azure App Service / container host | Azure SQL, geo-backup enabled |

Configuration precedence: `appsettings.json` → `appsettings.{Environment}.json` → environment variables → Key Vault. Committed files contain no secrets.

## Containers

- `deploy/Dockerfile.web`: multi-stage — `sdk` build → `aspnet` runtime, non-root user, `EXPOSE 8080`.
- `deploy/Dockerfile.storefront`: node build stage → nginx serve stage, static assets only.
- Pin base image tags to a specific version. Never `:latest` in a build stage.
- Add a `/health` endpoint and wire it to the container `HEALTHCHECK`.

## CI (`.github/workflows/ci.yml`)

Runs on every PR, in order, failing fast:
1. `dotnet restore` / `dotnet build --no-restore -c Release`
2. `dotnet test --no-build -c Release --collect:"XPlat Code Coverage"`
3. `npm ci` and `npm run lint`, `npm run test -- --run`, `npm run build`
4. Publish test results and coverage as artifacts.

## CD (`.github/workflows/cd.yml`)

Runs on `main` after CI passes:
1. Build and push both images tagged with the commit SHA.
2. Apply EF Core migrations as a discrete, gated step using an idempotent script:
   `dotnet ef migrations script --idempotent -o migrate.sql`
3. Deploy the web image, then the storefront image.
4. Smoke-test `/health` and the catalogue endpoint; roll back on failure.

## Migration Policy

- Migrations run as a deployment step, never automatically at application startup.
- Schema changes are backward compatible for one release so a rollback does not break the running version.
- Take a database backup before any destructive migration.

## Release Checklist

- [ ] CI green, coverage gate met.
- [ ] Migrations reviewed and reversible.
- [ ] Secrets present in the target environment.
- [ ] `VITE_API_BASE_URL` and CORS origins match the target environment.
- [ ] Logging and health checks verified after deploy.
- [ ] Rollback plan documented in the release notes.

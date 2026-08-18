---
description: "Run the pre-release checklist for Online-Shop: verify CI, migrations, configuration, and produce release notes with a rollback plan."
name: "Prepare Release"
agent: "devops-engineer"
argument-hint: "Target environment, e.g. 'staging'"
---
Prepare a release to: ${input:environment}

1. Confirm CI is green on `main` and the coverage gate is met.
2. List the pending EF Core migrations and generate the idempotent script:
   `dotnet ef migrations script --idempotent -o artifacts/migrate.sql -p src/OnlineShop.Infrastructure -s src/OnlineShop.Web`
   Review each migration for reversibility and destructive operations.
3. Verify environment configuration: connection string, `VITE_API_BASE_URL`, CORS origins, allowed hosts, and every required secret.
4. Build both container images locally to confirm they succeed.
5. Complete the release checklist in the deployment instructions.

Output:
- Release notes: features, fixes, schema changes.
- Manual steps the operator must perform.
- Rollback plan, including how to revert the schema.

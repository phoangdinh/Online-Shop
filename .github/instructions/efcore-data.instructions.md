---
description: "Use when working with Entity Framework Core, the OnlineShop DbContext, entity configurations, migrations, seeding, queries, or SQL Server schema changes."
applyTo: "src/OnlineShop.Infrastructure/**/*.cs"
---
# EF Core & SQL Server Data Access

## DbContext

- Single `OnlineShopDbContext` in `Infrastructure/Persistence`.
- No fluent mapping inside `OnUpdatingModel` bodies — use one `IEntityTypeConfiguration<T>` per entity in `Persistence/Configurations`, applied via `ApplyConfigurationsFromAssembly`.
- `DbSet` names are plural: `Products`, `Categories`, `Orders`, `OrderItems`, `ProductImages`.

## Mapping Rules

- Money: `builder.Property(p => p.Price).HasColumnType("decimal(18,2)")`.
- Strings have explicit `HasMaxLength`. `Name` 200, `Slug` 220, `Description` 4000.
- Unique index on `Product.Slug` and `Category.Slug`.
- Non-clustered index on `Product.CategoryId` and a covering index for catalogue queries.
- Concurrency: `Product.RowVersion` as `IsRowVersion()` to guard stock updates.
- Soft delete via `IsDeleted` + global query filter; never hard-delete products referenced by orders.

## Queries

- Read paths are `AsNoTracking()`.
- Project to DTOs with `Select(...)` before `ToListAsync()` — never materialize entities to map them in memory.
- Always paginate: `Skip((page - 1) * pageSize).Take(pageSize)` with `pageSize` clamped to a max of 100.
- Search uses `EF.Functions.Like(p.Name, $"%{term}%")` on a sanitised term; filters compose conditionally on `IQueryable` before execution.
- Never call `.ToList()` mid-pipeline. Never use `Include` on a paged projection query.

## Stock & Orders

- Decrement stock inside the same transaction as order creation.
- Re-check `StockQuantity >= requested` inside the transaction and throw `InsufficientStockException` on failure.
- Use `Database.BeginTransactionAsync` with `IsolationLevel.ReadCommitted` for checkout.

## Migrations

```powershell
dotnet ef migrations add <DescriptiveName> -p src/OnlineShop.Infrastructure -s src/OnlineShop.Web
dotnet ef database update -p src/OnlineShop.Infrastructure -s src/OnlineShop.Web
```

- One migration per logical schema change, named in PascalCase (`AddProductRowVersion`).
- Review generated `Up`/`Down` before committing; ensure `Down` is a true inverse.
- Never edit an applied migration. Add a new one instead.
- Never call `EnsureCreated()`. Never run `Database.Migrate()` on app start in production — migrations run as a deployment step.

## Seeding

- Idempotent seeding in `Persistence/Seed/DataSeeder.cs`, guarded by existence checks.
- Seed the `Admin` role and a development admin user from configuration, never from hard-coded credentials.

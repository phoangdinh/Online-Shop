---
description: "Scaffold full admin CRUD for an entity: domain entity, EF configuration and migration, Application service with validation, MVC controller, and Razor views."
name: "Scaffold Admin CRUD"
agent: "backend-engineer"
argument-hint: "Entity name, e.g. 'Category'"
---
Scaffold complete admin CRUD for the entity: ${input:entity}

Create, in this order:

1. **Domain** — entity in `src/OnlineShop.Domain/Entities` with invariants enforced in the constructor and behaviour methods. No EF attributes.
2. **Application** — `Dtos/` create, update, list, and detail DTOs; FluentValidation validators; `I${input:entity}Service` and its implementation with `GetPagedAsync`, `GetByIdAsync`, `CreateAsync`, `UpdateAsync`, `DeleteAsync`, all async with `CancellationToken`.
3. **Infrastructure** — `IEntityTypeConfiguration<${input:entity}>` with explicit lengths, `decimal(18,2)` for money, unique slug index, and soft-delete filter. Add the `DbSet` and generate the migration.
4. **Web** — `Areas/Admin/Controllers/${input:entity}Controller` guarded by `[Authorize(Roles = "Admin")]`, with `Index` (paged, searchable), `Details`, `Create` GET/POST, `Edit` GET/POST, `Delete` GET/POST. Anti-forgery on every POST, PRG after success, `TempData` status messages.
5. **Views** — `Areas/Admin/Views/${input:entity}/` Index, Create, Edit, Details, Delete. Strongly typed, tag helpers, client and server validation, `_AdminLayout`.
6. **Tests** — xUnit coverage for create, update, delete, not-found, and validation failure.

Then run `dotnet build` and `dotnet test` and report the results.

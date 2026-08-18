---
description: "Use when writing or reviewing C# code in the ASP.NET Core MVC backend: controllers, Razor views, Application services, DTOs, validation, dependency injection."
applyTo: "src/OnlineShop.*/**/*.{cs,cshtml}"
---
# ASP.NET Core MVC Backend Standards

## Layering

- `Domain`: POCO entities, enums, domain exceptions. No `using Microsoft.EntityFrameworkCore`.
- `Application`: `I<Feature>Service` + implementation, DTOs, FluentValidation validators, mapping profiles.
- `Infrastructure`: `OnlineShopDbContext`, `IEntityTypeConfiguration<T>` classes, repository implementations, migrations.
- `Web`: thin controllers, view models, Razor views, API contracts.

## Controllers

- One responsibility per action. Delegate to an Application service in a single call.
- MVC actions return `IActionResult`; API actions return `ActionResult<T>` with explicit `[ProducesResponseType]`.
- Always `async` with `CancellationToken` threaded through to EF Core.
- Use `[ValidateAntiForgeryToken]` on all Razor POST actions.
- Use PRG (Post/Redirect/Get) after successful Razor mutations; carry status via `TempData`.

```csharp
[HttpPost]
[ValidateAntiForgeryToken]
public async Task<IActionResult> Create(ProductCreateViewModel model, CancellationToken ct)
{
    if (!ModelState.IsValid) { await PopulateCategoriesAsync(model, ct); return View(model); }

    var id = await _productService.CreateAsync(model.ToDto(), ct);
    TempData["Success"] = "Product created.";
    return RedirectToAction(nameof(Details), new { id });
}
```

## API Controllers

- Route prefix `api/`, kebab-free plural nouns: `api/products`, `api/categories`, `api/orders`.
- Return `404` for missing resources, `400` for validation failures with a `ValidationProblemDetails` body, `409` for concurrency/stock conflicts.
- List endpoints are paged and return `PagedResult<T> { Items, Page, PageSize, TotalCount }`. Never return unbounded collections.

## Error Handling

- Global exception middleware maps `NotFoundException` → 404, `ValidationException` → 400, `DomainException` → 409, everything else → 500 with a correlation id.
- Never leak stack traces or SQL errors to clients.

## Dependency Injection

- Register services in feature-scoped extension methods: `services.AddCatalogModule()`, `services.AddOrderingModule()`.
- Services are `Scoped` by default. Never inject `DbContext` into a singleton.

## Razor Views

- Strongly-typed views only — `@model ProductListViewModel`. No `ViewBag` for data, only for page titles.
- Use tag helpers (`asp-for`, `asp-action`, `asp-validation-for`) instead of raw HTML attributes.
- Never build HTML with string concatenation; the Razor encoder must stay in the path.
- Share layout via `Areas/Admin/Views/Shared/_AdminLayout.cshtml`; extract repeated markup into partials or view components.

## Security

- Admin area is protected with `[Authorize(Roles = "Admin")]` on the area-level base controller.
- Validate and whitelist sort/filter fields against an allow-list before passing them to the query layer.
- Enforce file-type and size limits on product image uploads; store outside the web root or in blob storage.

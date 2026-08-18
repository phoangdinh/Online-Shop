# Technical Design

Designs live here, one file per feature slice, produced by the `solution-architect` agent.

| File | Covers |
|------|--------|
| `01-admin-catalog-management-design.md` | Category and Product entities, admin controllers and views |
| `02-product-catalogue-design.md` | Catalogue query API, filtering, paging, indexes |
| `03-product-detail-design.md` | Product detail projection, image handling |
| `04-cart-and-checkout-design.md` | Order aggregate, transactional stock decrement, idempotency |

Each design must contain: requirements covered, data model, API contract, layer responsibilities, key flows as Mermaid diagrams, cross-cutting decisions, and risks.

Generate one with:

```
/deliver-feature <feature name>
```

or by selecting the `solution-architect` agent directly.

Architecture decision records live in [../adr](../adr).

---
description: "Deliver an Online-Shop feature end to end through requirements, design, implementation, review, testing, and deployment."
name: "Deliver Feature"
agent: "delivery-orchestrator"
argument-hint: "Feature to deliver, e.g. 'category CRUD in the admin area'"
---
Deliver the following feature end to end: ${input:feature}

Run the full pipeline defined in your instructions. For each phase:

1. Delegate to the owning specialist agent.
2. Verify the exit gate yourself before advancing.
3. Record the artifacts produced.

Constraints for this run:
- Stay within the four agreed features: admin category/product CRUD, catalogue with search and filtering, product detail, cart and checkout.
- Do not introduce new frameworks or infrastructure without an ADR.
- Do not advance past a failing gate.

Finish with the phase table, gate results, and remaining work.

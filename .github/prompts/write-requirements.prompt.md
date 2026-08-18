---
description: "Write user stories and Given/When/Then acceptance criteria for an Online-Shop feature into docs/requirements/."
name: "Write Requirements"
agent: "requirements-analyst"
argument-hint: "Feature to specify, e.g. 'product search and filtering'"
---
Write the requirements for: ${input:feature}

Produce a new numbered file under `docs/requirements/` following the template in your instructions.

Must include:
- Actors: Administrator, Shopper (anonymous), Customer (authenticated).
- One user story per distinct capability, each with numbered Given/When/Then acceptance criteria.
- Explicit edge cases: empty search results, out-of-stock, concurrent stock changes, invalid input, unauthorised access, pagination boundaries, deleted or unpublished products.
- Non-functional requirements: catalogue page under 2s on a warm cache, WCAG 2.1 AA, evergreen browsers, OWASP Top 10.
- Out of scope and open questions.

Do not write any code.

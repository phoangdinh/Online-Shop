---
description: "Review a code change or pull request for layering, security, performance, and test coverage before merge."
name: "Review Changes"
agent: "code-reviewer"
argument-hint: "What to review, e.g. 'the checkout service changes'"
---
Review: ${input:scope}

Start by running `git diff --stat` and `git diff` to see exactly what changed, then read the affected files in full for context.

Apply your full checklist, with extra scrutiny on:
- Business logic leaking into controllers or Razor views.
- EF entities crossing the HTTP boundary.
- Missing `[Authorize]` or object-level ownership checks.
- Unpaged or N+1 queries.
- Client-supplied prices or stock trusted at checkout.
- New behaviour shipped without tests.

Report using your verdict format. Do not edit any files.

---
title: Matt Pocock's "7 Phases of AI Development" (with the tracer bullets article)
type: raw
summary: The author's earlier phase model (research, prototype, PRD, kanban, execution, QA) and his case for end-to-end slices.
tags: [planning, task-decomposition, human-review]
source: https://www.aihero.dev/my-7-phases-of-ai-development
accessed: 2026-12-28
published: unknown
---

# Seven phases and tracer bullets

Source: <https://www.aihero.dev/my-7-phases-of-ai-development> (read as `.md`), accessed 2026-12-28. Published: unknown (page states updated 2026-03-16). Also read: <https://www.aihero.dev/tracer-bullets> (updated 2026-12-21). Applies to: the March page predates the current skill names (`write-a-prd`, `prd-to-issues`).

## Summary

Background reasoning behind the spec and ticket design.

## Key evidence

- Phases: idea, research, prototype, PRD, kanban board with blocking relationships, execution (Ralph loops), QA. ^e1
- The PRD describes "the end state, not the journey", not implementation details. The current `to-spec` template does include implementation decisions. ^e2
- Research files live only for the feature, since they go stale and can mislead. ^e3
- QA: the agent writes a QA plan, the human tests and reviews, new tickets follow, and phases 5 to 7 repeat. ^e4
- "Most times, a sequential agent working through each ticket is sufficient" (from his use). ^e5
- Tracer bullets: build one thin end-to-end slice first, get feedback, then expand, because agents otherwise build layers without feedback. The article gives an example issue, no measurement. ^e6

## Limits

Opinion from use; no measurements.

---
title: Om Mishra, superpowers vs agent-skills experiment
type: raw
summary: A single-task, single-run comparison of the two frameworks on Claude Sonnet 4.6, reporting planning time and validation differences.
tags: [addyosmani-agent-skills, agent-evals, planning, superpowers]
source: https://www.linkedin.com/pulse/superpowers-vs-agent-skills-faster-shipping-safer-reasoning-om-mishra-dzakf/
accessed: 2026-12-28
published: 2026-06-20
---

# Om Mishra, superpowers vs agent-skills experiment

Source: <https://www.linkedin.com/pulse/superpowers-vs-agent-skills-faster-shipping-safer-reasoning-om-mishra-dzakf/>, accessed 2026-12-28. Published: 2026-06-20 (as the page states). Version or date it applies to: framework versions not stated; predates Superpowers v6.3.0 and `/build auto`'s later guards.

## Summary

One developer ran the same prompt once per framework. Both finished in about 22 minutes; agent-skills coded sooner and validated more broadly; Superpowers resolved more design up front.

## Key evidence

- Setup: Claude Code, Claude Sonnet 4.6, medium reasoning, all permissions, sub-agentic mode, same existing codebase and prompt, independent worktrees; one feature, one run each. ^e1
- Skills used: brainstorming-plan, writing-plans, TDD, verification-before-completion versus spec-driven-development, planning-and-task-breakdown, TDD, incremental-implementation, build. ^e2
- First code change at about 8 minutes (agent-skills) versus 12 (Superpowers); both about 22 minutes total (measured, n=1). ^e3
- Superpowers produced one dense plan and resolved architecture questions first; agent-skills a spec then task breakdown. ^e4
- Validation passes 7 versus 5; agent-skills' full 446-test run exposed a compatibility issue outside the feature; tests added 8 versus 7. ^e5
- Both replanned exactly once and recorded zero context rereads (as reported; how measured is not stated). ^e6
- The author gives agent-skills the edge on this task but keeps Superpowers as daily driver (opinion). ^e7

## Limits

- No repeated runs, no quality grading, metrics method not described; a comment on the page raises run-to-run variance. Secondary source.

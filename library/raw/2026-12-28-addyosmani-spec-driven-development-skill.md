---
title: agent-skills spec-driven-development skill and /spec command
type: raw
summary: The spec that feeds agent-skills planning, its approval gates, how it stays current, and delta specs for changes.
tags: [addyosmani-agent-skills, planning, plan-review, specifications]
source: https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/skills/spec-driven-development/SKILL.md
accessed: 2026-12-28
published: unknown
---

# agent-skills spec-driven-development skill and /spec command

Source: <https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/skills/spec-driven-development/SKILL.md>, accessed 2026-12-28. Also read `.claude/commands/spec.md` at the same commit. Published: unknown. Version or date it applies to: commit `702dac3b`, release 0.6.21.

## Summary

Specify, then plan plus tasks, then implement, each gated by human review. The spec is versioned, committed, updated before the code when decisions change, and changed features get delta specs.

## Key evidence

- Spec contents: objective, commands, project structure, code style, testing strategy, boundaries (always/ask first/never); template adds tech stack, success criteria, out of scope, open questions. ^e1
- Assumptions are listed for the human to correct before writing. ^e2
- After saving the spec the agent ends its turn; planning starts only after approval in a later turn. ^e3
- "Phases 2 and 3 share one review: present the plan and the task list together, and wait for approval before Phase 4." ^e4
- The phase diagram also shows human review at implement. ^e5
- Large requests bundling independent capabilities get a capability map (`spec/capability-map.md`), reviewed by the human, then one spec per module. ^e6
- Plan goes to `tasks/plan.md`, tasks to the task list target; the planning skill takes precedence on divergence. ^e7
- Spec is a living document: "update the spec first, then implement"; commit it; reference it in PRs ("Link back to the spec section that each PR implements"). ^e8
- Out-of-scope ideas mid-build are parked under Deferred; changes to shipped features get `SPEC-<change>.md` with a `Status:` line. ^e9
- Asserted: "A 15-minute spec prevents hours of rework." Unmeasured. ^e10

## Limits

- "Each PR" implies possibly several PRs; the skill states no one-PR rule. Silent on unattended behaviour.

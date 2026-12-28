---
title: agent-skills planning-and-task-breakdown skill and /plan command
type: raw
summary: Plan and task-list template, sizing rules, storage, overwrite guard and human review in Addy Osmani's planning skill.
tags: [addyosmani-agent-skills, planning, plan-review]
source: https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/skills/planning-and-task-breakdown/SKILL.md
accessed: 2026-12-28
published: unknown
---

# agent-skills planning-and-task-breakdown skill and /plan command

Source: <https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/skills/planning-and-task-breakdown/SKILL.md>, accessed 2026-12-28. Also read `.claude/commands/plan.md` at the same commit and the file's commit history. Published: unknown. Version or date it applies to: commit `702dac3b`, release 0.6.21 (2026-12-22).

## Summary

Planning is read-only. It produces `tasks/plan.md` (decisions, phased task list, risks, open questions) and `tasks/todo.md` (or tracker items) with acceptance criteria, verification and dependencies per task, reviewed by the human before implementation.

## Key evidence

### Contents

- Process: read-only mode, dependency graph, vertical slicing, write tasks, order with checkpoints. ^e1
- Plan template: `Source spec:` path; Overview (one paragraph); Architecture Decisions with rationale; Task List in phases with checkpoints; Risks and Mitigations table; Open Questions for the human. ^e2
- Each task: Description; Acceptance criteria; Verification (focused test command, build command, manual check); Dependencies; Files likely touched; Estimated scope. ^e3
- Ordering: dependencies first, each task leaves the system working, checkpoints every 2-3 tasks, high-risk early. The sample checkpoint includes "Review with human before proceeding". ^e4

### Detail

- Tasks are prose and criteria, not code or signatures; the template asks for no interfaces (silent on code-level detail). ^e5
- Size: XS 1 file to L 5-8 files; L or larger should be split; "An agent performs best on S and M tasks" (asserted). ^e6
- Split when over one focused session ("roughly 2+ hours of agent work"), over 3 acceptance bullets, two independent subsystems, or "and" in the title. ^e7

### Where kept

- Plan in `tasks/plan.md`; tasks in `tasks/todo.md` by default, or one external tracker item per task if project rules or the user designate one, with the plan keeping an index of IDs. ^e8
- "**Never overwrite an incomplete plan.**" Replanning the same work updates in place; different work means stop and ask, since unchecked tasks "may be mid-build in another session". Added for reported data loss (issue #518, commit 8300e1bb, 2026-08-28). ^e9

### Review

- Verification before implementing includes "The human has reviewed and approved the plan"; `/plan` ends by presenting it for human review. No agent reviewer of the plan is described. ^e10

### Resume and change

- Written plans are claimed to "survive session boundaries and compaction" (asserted). Updating the plan when it proves wrong is covered only for user-requested revision; otherwise silent. ^e11
- Blocked or unattended execution, executor and PR: silent. ^e12
- Parallelism: independent slices are safe across agents or sessions; migrations, shared state and dependency chains are sequential; shared contracts are defined first. ^e13

### Claims

- "10 minutes of planning saves hours." Asserted. ^e14
- Without planning, work becomes "a tangled mess and rework". Asserted. ^e15
- Stops when the spec already has well-defined tasks or for single-file obvious changes. ^e16

## Limits

- The referenced definition-of-done checklist was not read.

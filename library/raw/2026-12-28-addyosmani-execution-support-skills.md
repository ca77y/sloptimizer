---
title: agent-skills context-engineering, doubt-driven-development, debugging and git-workflow skills
type: raw
summary: The parts of four supporting agent-skills skills that bear on session restart, unattended runs, failures and pull requests.
tags: [addyosmani-agent-skills, agent-execution, context-management, long-running-agents]
source: https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/skills/context-engineering/SKILL.md
accessed: 2026-12-28
published: unknown
---

# agent-skills supporting execution skills

Source: <https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/skills/context-engineering/SKILL.md>, accessed 2026-12-28. Also read at the same commit `skills/doubt-driven-development/SKILL.md`, `skills/debugging-and-error-recovery/SKILL.md`, `skills/git-workflow-and-versioning/SKILL.md`. Published: unknown. Version or date it applies to: commit `702dac3b`, release 0.6.21.

## Summary

context-engineering defines what to persist before restarting a session. Doubt-driven and debugging cover risky decisions and failures. git-workflow favours short branches and small PRs.

## Key evidence

- "A fresh session is safe at a completed task boundary, not at an arbitrary token count." Persist first: accepted scope and decisions; task status and next task; changed files and tree state; verification commands and outcomes; open questions, risks, approvals. ^e1
- A fresh session reads rules, spec, plan, task status and `git status`, re-verifies where needed, and does not infer approval unless the durable artifact records it. ^e2
- An external harness may automate restarts; process supervision belongs to the harness, not the skill. ^e3
- Asserted: compact before the host limit; cites lost-in-the-middle (Liu et al., 2023) for ordering context. ^e4
- Where the spec does not cover a case and no precedent exists, "stop and ask"; do not invent requirements. ^e5
- Doubt-driven: fresh-context adversarial reviewer for non-trivial decisions, at most 3 cycles then escalate; in non-interactive contexts the cross-model step is skipped and announced. ^e6
- Debugging: stop the line, preserve evidence, fix root cause, guard with a test, resume only after verification passes. ^e7
- git-workflow: short-lived branches merged in 1-3 days; about 100 lines per commit or PR, split over about 1000. It states no one-PR-per-plan rule. ^e8

## Limits

- Only the sections bearing on long runs are captured.

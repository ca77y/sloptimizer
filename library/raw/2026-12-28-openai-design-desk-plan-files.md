---
title: "design-desk plans.md and implement.md (companion to the 25-hour Codex run)"
type: raw
summary: "The actual milestone plan and runbook from the OpenAI long-horizon post: per-milestone scope, files, acceptance and commands, with an implementation and decision log appended."
tags: [codex, planning, long-running-agents, verification]
source: https://github.com/derrickchoi-openai/design-desk
accessed: 2026-12-28
published: unknown
---

# design-desk plan files

Source: <https://github.com/derrickchoi-openai/design-desk> (`docs/plans.md`, `docs/implement.md`), accessed 2026-12-28. Published: unknown (the plan's last verification is dated 2026-01-26). Version or date it applies to: end state of the run on `main`. A repository under the post author's account, linked from the OpenAI blog.

## Summary

Shows what the finished plan looked like after the run.

## Key evidence

- `plans.md` sections: title and guiding principles; a "Verification checklist (kept current)"; 24 milestones (heading asks for at least 14); risk register with mitigations; 3 minute demo script; architecture overview; "Implementation notes and decision log (updated as we go)". ^e1
- Each milestone has Scope, Key files/modules, Acceptance criteria, Verification commands, and a done mark. ^e2
- Decisions appear both inline in milestone scope ("Decision: ...") and in per-milestone implementation notes, including deviations such as a pinned dependency and replaced design choices. ^e3
- `implement.md`: "Do not stop after a milestone to ask me questions or wait for confirmation." ^e4
- "Treat `plans.md` as the source of truth. If anything is ambiguous, make a reasonable decision and record it in `plans.md` before coding." ^e5
- After each milestone: run checks, fix all failures, add tests, commit referencing the milestone. For a found bug: failing test, fix, confirm, note in `plans.md`. ^e6
- Completion criteria are listed explicitly ("do not stop until all are true"): every milestone checked off, features working, checks passing, docs accurate. ^e7

## Limits

One run's artifact; shows the end state, not how the plan changed over time or whether anyone reviewed it. Uses checklists and lists heavily, unlike the prose-first ExecPlan spec. `prompt.md` and `documentation.md` were not read.

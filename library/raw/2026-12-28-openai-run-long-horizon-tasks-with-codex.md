---
title: "Run long horizon tasks with Codex (OpenAI developer blog)"
type: raw
summary: "A 25-hour Codex run driven by four Markdown files: spec, milestone plan with validations, runbook and status log."
tags: [codex, planning, long-running-agents, session-handoff, verification]
source: https://developers.openai.com/blog/run-long-horizon-tasks-with-codex
accessed: 2026-12-28
published: 2026-02-23
---

# Run long horizon tasks with Codex

Source: <https://developers.openai.com/blog/run-long-horizon-tasks-with-codex>, accessed 2026-12-28. Published: Feb 23, 2026, by Derrick Choi. Version or date it applies to: GPT-5.3-Codex at Extra High reasoning.

## Summary

One experiment building a design tool from a blank repo. The plan is split across files; it does not use the ExecPlan single-document format.

## Key evidence

- `Prompt.md` (spec): goals and non-goals, hard constraints, deliverables, "Done when" checks and demo flow; meant to freeze the target. ^e1
- `Plan.md` (repo file `docs/plans.md`): "Milestones small enough to complete in one loop", acceptance criteria and validation commands per milestone, a stop-and-fix rule, decision notes to avoid oscillation, intended architecture. ^e2
- `Implement.md`: runbook making the plan the source of truth, validating after each milestone, keeping diffs scoped, updating docs. ^e3
- `Documentation.md`: milestone status (done, next), decisions and why, how to run and demo, known issues; "shared memory and audit log" so the author can step away and still understand. ^e4
- The initial prompt had Codex treat the spec as the full specification and generate the milestone plan. ^e5
- "I wrote the spec, plan, constraints, and status in markdown files that Codex could revisit repeatedly. That prevented drift and kept a stable definition of \"done.\"" (reported from one run) ^e6
- A note points to a native `/plan` mode to produce a reviewable step sequence and align before changes. The post does not say a human reviewed this run's generated plan. ^e7
- Reported for one run, no control: about 25 hours uninterrupted, about 13M tokens, about 30k lines; verification (tests, lint, typecheck) per milestone; result "not perfect or production-ready, but it was real and testable". ^e8
- Executor: a single Codex run. ^e9

## Limits

Silent on a plan that proves wrong with nobody present (only stop-and-fix for failed validation and decision notes), and on resumption after a session restart. No baseline without the files.

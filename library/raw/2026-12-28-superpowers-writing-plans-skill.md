---
title: Superpowers writing-plans skill
type: raw
summary: What a Superpowers implementation plan contains, how detailed it is, where it is saved, and how it is reviewed before execution.
tags: [planning, plan-review, superpowers]
source: https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md
accessed: 2026-12-28
published: unknown
---

# Superpowers writing-plans skill

Source: <https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md>, accessed 2026-12-28. Published: unknown. Version or date it applies to: commit `522986da`; latest release at access was v7.1.0.

## Summary

The plan is written for a capable engineer who knows neither the codebase nor the spec, and records the decisions they cannot make alone. A header (goal, architecture, tech stack, spec path, global constraints, review focus) is followed by per-task blocks with files, interfaces and checkbox TDD steps. The author reviews it with a checklist, then the human reviews it and picks an executor.

## Key evidence

### What goes in the plan

- Before tasks, the author maps the files to create or modify and each one's responsibility; this is where decomposition is locked in. ^e1
- Every plan must start with a header: a note naming the executor skills (subagent-driven-development or executing-plans) and checkbox syntax; Goal (one sentence); Architecture (2-3 sentences); Tech Stack; Spec (path to the design doc; "executors read both"). ^e2
- Header section Global Constraints: the spec's project-wide requirements, one line each, exact values copied verbatim; every task implicitly includes them. ^e3
- Header section Review Focus: five input classes or failure modes the spec implies but no task's tests exercise, most likely first, each then pinned by a test added to the owning task. ^e4
- Each task has: Files (create, modify, test, exact paths); Interfaces (Consumes and Produces with exact signatures); checkbox steps for failing test, run to see it fail, implement, run to see it pass, commit with the git commands. ^e5
- The Interfaces block exists because "A task's implementer sees only their own task". ^e6
- The template has no sections for risks, rollback, dependency graph, open questions or estimates (silent). ^e7

### Detail

- The assumed reader "has not seen this codebase or this spec" but writes idiomatic code once given the exact interface and test. ^e8
- Detail bar: "A step is done when the implementer can write exactly one reasonable thing from it" ("unambiguous, not complete"). ^e9
- A test step gives name and assertions as code; a code step gives the exact signature, file and spec values, with a body only for an algorithm the signature and tests do not determine or for fixed copy; a verification step gives the command and passing output. ^e10
- Named failures: "A plan longer than the code it describes has written the code instead"; and lines that decide nothing ("TBD", "handle edge cases"). Both are asserted, with no measurement in this file. ^e11
- A task is "the smallest unit that carries its own test cycle and is worth a fresh reviewer's gate". ^e12
- Several independent subsystems should become separate plans, each producing working software. ^e13

### Where it is kept

- Saved to `docs/superpowers/plans/YYYY-MM-DD-<feature-name>.md`; user preference overrides. The skill does not say to commit the plan (silent). ^e14

### Review

- Self-review is "a checklist you run yourself — not a subagent dispatch": spec coverage, step scan, type consistency, Review Focus, proportion to spec length. Issues are fixed inline with no re-review. ^e15
- Human review is required before implementation: the agent links the plan, asks the partner to review it, and offers Subagent-driven or Native execution with a recommendation and a stated cost, unless a method was already supplied. ^e16
- Claimed (asserted, not measured here): subagent-driven is "Most thorough; costs a fresh context per task and per review"; Native is "Cheapest and fastest; no independent review until the end" and "Runs well with a mid-tier session model, since the plan carries the design." ^e17

## Limits

- Silent on keeping the plan current during execution, on resuming, on blockers and on PRs; those are in the executor skills.

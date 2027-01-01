---
title: "Using PLANS.md for multi-hour problem solving (OpenAI cookbook, ExecPlans)"
type: raw
summary: "OpenAI's PLANS.md spec for Codex ExecPlans: a self-contained, living design document with fixed sections, maintained by the agent as it implements without prompting the user."
tags: [codex, planning, long-running-agents, session-handoff]
source: https://developers.openai.com/cookbook/articles/codex_exec_plans
accessed: 2026-12-28
published: 2025-10-07
---

# Using PLANS.md for multi-hour problem solving (ExecPlans)

Source: <https://developers.openai.com/cookbook/articles/codex_exec_plans>, accessed 2026-12-28. Published: Oct 7, 2025. Author: Aaron Friel (OpenAI). Version or date it applies to: the page recommends `gpt-5.2-codex` (later than the publish date, so it was revised after publishing) and is marked "This archived recipe is read-only. It may use outdated models or APIs."

## Summary

An `AGENTS.md` rule tells Codex to use an ExecPlan (spec in `.agent/PLANS.md`) "from design to implementation" for complex features or significant refactors. The ExecPlan is one Markdown design document that must let a novice with only the working tree and that file deliver working, observable behaviour. The agent authors it, researches and prototypes, then implements milestone by milestone while keeping it current.

## Key evidence

### Trigger, storage
- `AGENTS.md` sets when to plan: "When writing complex features or significant refactors, use an ExecPlan (as described in .agent/PLANS.md) from design to implementation." `PLANS.md` is added to the repository. ^e1
- The spec assumes each ExecPlan is a Markdown file or one fenced `md` block; it says a checked-in prior ExecPlan may be incorporated by reference, so plans can be checked in but need not be. It names no required path for individual ExecPlans. ^e2
- "Treat the reader as a complete beginner to this repository: they have only the current working tree and the single ExecPlan file you provide." ^e3

### Sections (skeleton, in order)
- Title, then a preamble naming the living sections and referencing the repo's `PLANS.md`. ^e4
- `Purpose / Big Picture`: what a user gains and how to see it working. ^e5
- `Progress`: timestamped checkbox list, mandatory, updated at every stopping point, splitting partial tasks into done and remaining; timestamps "to measure rates of progress". ^e6
- `Surprises & Discoveries` (observation plus evidence), `Decision Log` (decision, rationale, date/author), `Outcomes & Retrospective` (achieved, remaining, lessons, at major milestones or completion). ^e7
- `Context and Orientation`: current state for a reader who knows nothing; key files by full path; terms defined. ^e8
- `Plan of Work` (prose sequence of edits by file and location) and `Concrete Steps` (exact commands, working directory, expected output; updated as work proceeds). ^e9
- `Validation and Acceptance` (behaviour with specific inputs and outputs), `Idempotence and Recovery` (safe retry or rollback), `Artifacts and Notes` (transcripts, diffs), `Interfaces and Dependencies` (libraries, types, function signatures that must exist). ^e10
- Milestones are narrative (goal, work, result, proof), each independently verifiable; kept distinct from `Progress`. Explicit prototyping milestones are encouraged to de-risk, with criteria to promote or discard. ^e11

### Detail level
- "Every ExecPlan must be fully self-contained": all knowledge a novice needs, every term of art defined, no pointers to external docs or blogs, assumptions repeated. ^e12
- Names full repo-relative paths, functions, exact commands, expected outputs, signatures. Yet: "Err on the side of over-explaining user-visible effects and under-specifying incidental implementation details." ^e13
- Ambiguities are resolved in the plan with the reason; "Do not outsource key decisions to the reader." ^e14
- Prose first: checklists only in `Progress`; avoid tables and long lists. ^e15

### Review and human involvement
- The user "can use these documents to verify the approach that Codex will take before it begins a long implementation process." This is offered as a capability; the spec defines no approval step, gate, reviewer role or review timing. ^e16
- During implementation: "do not prompt the user for \"next steps\"; simply proceed to the next milestone." ^e17

### Staying true, resuming
- Contributors must revise the plan "as progress is made, as discoveries occur, and as design decisions are finalized"; each revision stays self-contained. A revision must be reflected across all sections, with a note at the bottom saying what changed and why. ^e18
- "it should always be possible to restart from _only_ the ExecPlan and no other work." ^e19
- The implementer is told to commit frequently and keep all sections up to date; the author to re-read `PLANS.md` if it has left context. ^e20

### When the plan is wrong and nobody is there
- "Resolve ambiguities autonomously"; on a change of course, record why in the `Decision Log` and reflect it in `Progress`. ^e21
- Silent: no stop, escalation or ask-the-human condition; nothing on a wrong goal or infeasible requirement beyond prototyping milestones that test whether "the user's proposal is feasible". ^e22

### Executor
- One coding agent both authors and implements; the bar is that "a single, stateless agent -- or a human novice" can follow it. Silent on separate planner and executor models, subagents or parallel workers. ^e23

### Claimed benefits and failure modes
- Reported from use, no setup or numbers beyond the duration: a `PLANS.md` "very similar" to the published one "has enabled Codex to work for more than seven hours from a single prompt." ^e24
- Asserted, not measured: the prompting "provide[s] significant amounts of feedback to users" and guides the model "to implement precisely what a plan specifies"; a stateless agent following it produces working, observable results. ^e25
- Asserted failure modes to avoid: undefined jargon; describing a feature so narrowly that code compiles but does nothing; leaving key decisions to the reader. ^e26

## Limits

No evaluation, comparison against planless runs, or numbers. Silent on cost, plan length, and plan-quality checks by another agent. "Plan.md" variants used elsewhere at OpenAI differ from this spec.

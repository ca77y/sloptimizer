---
title: Superpowers release notes and README, planning changes
type: raw
summary: Why Superpowers changed plan writing, plan review and execution from v4 to v7.1.0, with the measurements the project reports.
tags: [agent-execution, agent-evals, planning, plan-review, superpowers]
source: https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md
accessed: 2026-12-28
published: 2026-12-11
---

# Superpowers release notes and README, planning changes

Source: <https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md>, accessed 2026-12-28. Also read `README.md` at the same commit. Published: newest entry v7.1.0, 2026-12-11 (GitHub release 2026-12-12). Version or date it applies to: entry versions are given per fact.

## Summary

The project moved from subagent plan-review loops to self-review, from full-code plans to decision-only plans, and from stopping on conflicts to recorded rulings. Numbers below are the vendor's own; the setups are only as described here.

## Key evidence

### Plan review

- v5.0.0 (2026-03-09) added subagent review loops for specs and plans (up to 5 iterations). v5.0.4 cut them to 3 and one whole-plan pass. ^e1
- v5.0.6 (2026-03-24), measured: the subagent review loop "doubled execution time (~25 min overhead) without measurably improving plan quality"; "Regression testing across 5 versions with 5 trials each showed identical quality scores". Replaced with inline self-review. ^e2
- v5.0.6, measured without stated setup: self-review catches 3-5 real bugs per run in about 30s, with comparable defect rates. ^e3
- v6.4.1 (2026-09-18): the human reviews the saved plan before anything runs; approving an idea no longer counts. ^e4

### Plan detail

- v6.4.2 (2026-09-25): plans record decisions instead of code, because some frontier models (Opus 5.5 named) would try to implement the project while planning. On reproducing that report the scratch builds went away and plans took a quarter of the time and about a third of the tokens (measured, one reproduction). ^e5
- v6.4.2, measured: every plan from the new skill "executed 9/9 against planted-defect probes on Sonnet 5, the same result as full-code plans". ^e6
- v6.4.2: the assumed reader changed from "zero context, questionable taste" to a capable engineer; steps from "2-5 minutes" to one action with a checkable result. ^e7
- The README at the same commit still describes plans as fit for "an enthusiastic junior engineer with poor taste, no judgement, no project context", which contradicts the current skill. ^e8
- v6.4.1: Review Focus added because "In evals, every implementer shipped the same crash on an input the spec implied but never named". ^e9
- v6.0.0 (2026-06-16): Global Constraints and Interfaces blocks added; "In testing, a plan written this way needed one round of fixes where the control needed two to four — and the control shipped a real bug." Sample size not given. ^e10
- v6.3.0 (2026-08-12): plans carry a `Spec:` pointer so conflicts resolve against the design. v7.1.0: task templates drop line numbers because earlier tasks make them stale; each task brief includes goal and global constraints because implementers missed them. ^e11

### Execution, state, blockers

- v5.0.0: executing-plans stopped batching 3 tasks then pausing. v6.4.1: rebuilt as inline "Native" execution; the old 64-line stub "measured the same as running with no plugin at all". ^e12
- v6.3.0, from use: non-catastrophic conflicts get a ruling; "One donated session had sat blocked for almost nine hours on a question the controller could have decided." ^e13
- v6.2.0, from use and evals: workspace made plan-scoped after a follow-up plan read the previous ledger as its own; refusing foreign ledgers had cost 6-13 tool calls per resume. ^e14
- v7.0.1 (2026-10-21), from use: after compaction Claude Code re-attaches a skill cut at 20,000 characters; one session lost the five-round limit and ran 18 fix rounds on one task. ^e15
- v7.1.0, measured: Cursor CLI executing-plans committed to `main` without permission in 21 of 21 runs on v7.0.2 and 0 of 21 with new instructions. ^e16
- v6.4.1, measured: controller run as a nested mid-tier subagent cost about half the money and wall clock (opt-in). ^e17
- v6.0.0, measured without setup: similar quality, roughly twice as fast, almost 50% fewer tokens after moving to one task reviewer. ^e18
- v6.0.0: controllers coached reviewers to skip findings and flaws shipped (from use); suppressing and pre-rating were banned. ^e19
- README claim, asserted: "It's not uncommon for your agent to work autonomously for a couple hours at a time without deviating from the plan". ^e20

### Design gate

- v7.0.1, measured: in one scenario the agent skipped the design doc without asking in 24 of 24 runs before the change and 3 of 24 after. ^e21

## Limits

- Underlying eval data lives outside the release notes and was not read.

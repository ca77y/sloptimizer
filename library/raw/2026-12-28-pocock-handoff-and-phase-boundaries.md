---
title: Matt Pocock's handoff skill, phase boundaries and the ask-matt router
type: raw
summary: How context moves between sessions (continue, clear, handoff, subagent, compact) and how the main planning-to-build flow is routed.
tags: [agent-skills, context-management, planning]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/ask-matt/PHASE-BOUNDARIES.md
accessed: 2026-12-28
published: unknown
---

# handoff, phase boundaries, ask-matt

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/ask-matt/PHASE-BOUNDARIES.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7` (2026-12-27). Also read: `skills/engineering/ask-matt/SKILL.md`, `skills/productivity/handoff/SKILL.md`, and <https://www.aihero.dev/skills-handoff> (page states updated 2026-08-24).

## Summary

Main flow: `grill-with-docs`, then (multi-session) `to-spec`, `to-tickets`, then `implement` per ticket or `implement-spec`, then `code-review` and `retro`. `wayfinder` joins at `to-spec`.

## Key evidence

- Keep grilling, spec and tickets "in **one unbroken context window**"; each `/implement` starts fresh from ticket and spec. ^e1
- The "smart zone" is put at about 150k tokens; near it before `to-tickets`, `/compact` at a phase boundary (asserted; the CHANGELOG shows the figure was about 120k before). ^e2
- At a boundary, first yes wins: continue; `/clear`; `/handoff`; subagent; `/compact` (the default). "Compacting mid-phase makes the agent lose the thread." ^e3
- `/handoff` is only for a new harness, a new directory, a colleague, or a side task forked mid-phase. ^e4
- Every move except continuing turns a primary source into a lossy summary. ^e5
- handoff writes a document to the OS temp directory, dated, telling the next agent every claim "may have moved on: check any state (branches, PRs, issues) before acting on it"; it references specs, plans, ADRs, issues and diffs by path instead of copying them, names suggested skills, and redacts secrets. ^e6
- Page: temp files can vanish between sessions or on reboot (reported for Codex), and a belief written as fact can become a false premise (asserted). ^e7
- ask-matt: after a wayfinder map clears, `to-spec` "collapses the map's linked decisions into a buildable plan"; going straight to `implement` is only for efforts that turned out small. ^e8

## Limits

Handoff is not used by `implement-spec` or `wayfinder` for resuming: their state lives in the tracker and branches (inference from those skill files). No measurements.

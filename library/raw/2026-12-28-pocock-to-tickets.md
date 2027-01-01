---
title: Matt Pocock's to-tickets skill and its docs page
type: raw
summary: How to-tickets splits a spec into vertical-slice tickets with blocking edges, has the user approve them, and publishes them.
tags: [agent-skills, planning, task-decomposition]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-tickets/SKILL.md
accessed: 2026-12-28
published: unknown
---

# to-tickets

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-tickets/SKILL.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7` (2026-12-27). Also read: [docs/engineering/to-tickets.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/docs/engineering/to-tickets.md).

## Summary

`/to-tickets` turns a spec, plan or conversation into tickets, each with its blocking edges. It merged the older `to-plan` and `to-issues` (v1.1).

## Key evidence

What a ticket holds

- Issue template: optional Parent, "What to build" (end-to-end behaviour from the user's view, not a layer list), Acceptance criteria checkboxes, Blocked by (omitted when native edges exist). The local file adds `Status: ready-for-agent`. ^e1
- No file paths or code snippets ("they go stale fast"), except a decision-rich prototype snippet. ^e2

Size and shape

- Each slice is "a narrow but COMPLETE path through every layer", demoable or verifiable on its own, "sized to fit in a single fresh context window"; prefactoring goes first. ^e3
- Wide mechanical refactors use expand, migrate in batches, contract; if batches cannot stay green alone they share an integration branch with a final integrate-and-verify ticket. ^e4

Where kept and who reviews

- Tracker issues with native blocking and sub-issues, or one file per ticket under `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered blockers-first. ^e5
- Human review before publishing: the user is asked about granularity, blocking edges and merges or splits, and the skill iterates "until the user approves the breakdown". No agent reviews the breakdown. ^e6
- The skill is told not to close or modify the parent issue. It stops at the artifact; dispatch is manual unless `implement-spec` is used. ^e7
- Staying current, resuming, and behaviour when a ticket is wrong or blocked: the skill is silent. ^e8

Claimed failure modes and benefits

- Reported, with numbers, from one unnamed team (setup not given beyond this, no link): a 26-ticket stack sliced by layer got about twenty agent runs per closed ticket, about three quarters of them rework; their post-mortem traced every failure class to horizontal slicing. ^e9
- Reported: over-decomposition ("twelve tickets for a three-line change") is the most reported problem; the skill still sometimes produces one ticket per layer. ^e10
- Reported: acceptance criteria that cannot fail (already true at base, only satisfiable by another ticket, or restating the request); advice is to confirm each fails at the starting commit, by hand. ^e11
- Reported: `implement` does not reliably close or check off tickets. ^e12
- Reported and fixed: GitHub sub-issues not created ([issue #554](https://github.com/mattpocock/skills/issues/554)); "Blocked by" written as body text ([issue #513](https://github.com/mattpocock/skills/issues/513)). ^e13
- Adding a "demo path" line per ticket is reported by some users to push toward vertical slices. ^e14

## Limits

The issues linked were not opened. The 26-ticket figure is second-hand and uncontrolled.

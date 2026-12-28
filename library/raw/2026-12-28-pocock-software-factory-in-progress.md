---
title: Matt Pocock's in-progress software-factory skill
type: raw
summary: Beta vocabulary for unattended agent runs, where runs never wait for a human and memory lives in the tracker and git host.
tags: [agent-skills, long-running-agents, human-review]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/in-progress/software-factory/SKILL.md
accessed: 2026-12-28
published: unknown
---

# software-factory (beta)

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/in-progress/software-factory/SKILL.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7`; `skills/in-progress/` skills "can change or disappear without warning".

## Summary

A design language, not an executor; it is the repo's clearest statement on unattended work.

## Key evidence

- "A run never waits for a human: it ends, and the human's later change to the ticket tracker or git host triggers a new run." ^e1
- A run's only memory of earlier runs is the ticket tracker, git host and orchestrator. ^e2
- Three brakes: automated checks, automated review by a separate cold run, human review before merge. Start with human review on every PR, and "cap every loop of runs at a few tries before a human." ^e3
- This is separate from `implement-spec`, `to-spec` and `wayfinder`, none of which cite it. ^e4

## Limits

Beta; no claims of results.

---
title: AI Hero announcement of skills v1.3 (implement-spec, pr, retro)
type: raw
summary: The author's rationale for implement-spec (agent loop versus deterministic loop), pr and retro, and their rough edges.
tags: [agent-skills, multi-agent, human-review]
source: https://www.aihero.dev/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md
accessed: 2026-12-28
published: unknown
---

# v1.3 announcement

Source: <https://www.aihero.dev/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md> (read as `.md`), accessed 2026-12-28. Published: unknown (page states updated 2026-10-05). Applies to: v1.3.x.

## Summary

First-party explanation of the build half of the flow.

## Key evidence

- Three ways to work tickets: a manual loop; a deterministic script loop, "what I recommend for most people" (same every time, reliable, cheap, takes tuning); and the agent loop, `implement-spec`. ^e1
- "The agent loop is worse than a deterministic loop. But it is a good way to start with AFK work before your software factory is dialled in" (asserted, not measured). ^e2
- It is possible because subagents can spawn their own subagents. ^e3
- Rough edges: "The result is **one big branch**, and there is no good answer to that yet"; worktrees move collisions to merge time. Treat it as a basic version to build on. ^e4
- "PRs are still the main bottleneck"; `pr` exists to make human review fast, and Merge Danger tells the reviewer where to spend time. The author reports it loads reliably on Opus 5.5. ^e5
- `retro` suggests environment changes after a session, is human-in-the-loop, and he advises against automating it (asserted: automated retro chases false positives). ^e6

## Limits

No measurements.

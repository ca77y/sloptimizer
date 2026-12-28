---
title: Scaling long-running autonomous coding (Cursor)
type: raw
summary: "Cursor's experience running many agents for weeks. A shared coordination file with self-claiming failed; separate planners, workers and fresh restarts worked better."
tags: [coding-agents, long-running-agents, planning]
source: https://cursor.com/blog/scaling-agents
accessed: 2026-12-28
published: 2026-01-14
---

# Scaling long-running autonomous coding

Source: <https://cursor.com/blog/scaling-agents>, accessed 2026-12-28. Published: 2026-01-14, Wilson Lin. Version or date it applies to: experiments with GPT-5.2, GPT-5.1-Codex and Opus 4.5.

## Summary

First-hand engineering report, reported from use with no controlled comparison.

## Key evidence

- Cursor first expected up-front planning to be too rigid and used dynamic coordination. ^e1
- Agents self-coordinating through a shared file with locks, then optimistic concurrency, failed: locks held or forgotten, and agents avoided hard tasks, churning without progress. ^e2
- What worked: planners that continuously explore and create tasks, workers that only execute them, and a judge deciding whether to start another fresh cycle. ^e3
- "We still need periodic fresh starts to combat drift and tunnel vision." ^e4
- "The right amount of structure is somewhere in the middle." ^e5
- GPT-5.2 held focus and avoided drift better than Opus 4.5 in their runs; they assert prompts matter more than harness and models. ^e6
- Outputs cited: about a week-long browser build (over 1M lines), and a three-week Solid-to-React migration (+266K/-193K) passing CI that "still needs careful review". ^e7

## Limits

- Multi-agent scale far beyond a single overnight run ending in one PR.
- Planning here is continuous task generation, not an approved plan.
- No success metrics or baselines; vendor account.

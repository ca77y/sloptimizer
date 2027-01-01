---
title: Expanding our long-running agents research preview (Cursor)
type: raw
summary: Cursor's vendor report that its long-running agents propose a plan, wait for approval, and produce much larger pull requests with merge rates comparable to other agents.
tags: [coding-agents, long-running-agents, human-review, planning, pull-requests]
source: https://cursor.com/blog/long-running-agents
accessed: 2026-12-28
published: 2026-02-12
---

# Expanding our long-running agents research preview

Source: <https://cursor.com/blog/long-running-agents>, accessed 2026-12-28. Published: 2026-02-12, Cursor team. Version or date it applies to: Cursor long-running agents research preview.

## Summary

First-hand vendor announcement. Mostly reported from use and asserted; one chart-backed claim with no numbers in the text.

## Key evidence

- Claim (chart, no figures, sample or method in the text): "long-running agents produced substantially larger PRs with merge rates comparable to other agents." ^e1
- Design, asserted rationale: agents "propose a plan and wait for approval instead of immediately jumping into execution", because "a slightly wrong assumption can turn into a completely incorrect solution by the end." ^e2
- Asserted: frontier models on long tasks forget the big picture, lose track or stop at partial completion; Cursor counters with a plan plus multiple agents checking each other. ^e3
- Reported runs: 36 hours (chat platform), 30 hours (mobile app), 25 hours (auth and RBAC refactor); a participant reports a 52-hour task ending in a 151k-line PR. ^e4
- Reported from internal use: a ten-thousand-line PR with few issues under a large test suite; follow-up was mainly changes not specified in the request. ^e5

## Limits

- Vendor marketing for its own product; no ablation of plan approval, so its contribution is unmeasured.
- Testimonials are selected. A merged 150k-line PR says nothing about defects or review depth.
- Planning and multi-agent checking are bundled.

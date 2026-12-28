---
title: "Harness engineering: leveraging Codex in an agent-first world (OpenAI)"
type: raw
summary: "OpenAI team practice: execution plans with progress and decision logs checked into the repo, a short AGENTS.md as map, mechanical checks and mostly agent-to-agent review."
tags: [codex, planning, harness-design, long-running-agents]
source: https://openai.com/index/harness-engineering/
accessed: 2026-12-28
published: 2026-02-11
---

# Harness engineering

Source: <https://openai.com/index/harness-engineering/>, accessed 2026-12-28. Published: Feb 11, 2026, by Ryan Lopopolo. Version or date it applies to: an internal product built from late August 2025 over five months with Codex.

## Summary

Plans are one kind of versioned repository knowledge; the post says little about their internal format and points to the ExecPlans cookbook.

## Key evidence

- "Ephemeral lightweight plans are used for small changes, while complex work is captured in execution plans with progress and decision logs that are checked into the repository." ^e1
- Layout: `docs/exec-plans/active/`, `docs/exec-plans/completed/`, `tech-debt-tracker.md`, plus `docs/PLANS.md`; co-locating them lets agents work without external context. ^e2
- `AGENTS.md` is about 100 lines, a table of contents. A single large file failed: it crowded out context, diluted guidance, rotted and could not be checked (reported from use). ^e3
- Linters and CI validate the knowledge base; a recurring doc-gardening agent opens fixes for stale docs (no mention that this targets plans specifically). ^e4
- "Humans may review pull requests, but aren't required to." Review is pushed mostly agent-to-agent, looping until agent reviewers are satisfied. Humans prioritise, translate feedback into acceptance criteria and validate outcomes. ^e5
- The end-to-end loop escalates "to a human only when judgment is required"; the post gives no criteria. ^e6
- Single Codex runs often exceed six hours on one task (reported, no data). ^e7
- Team-level figures, not attributable to plans: about a million lines, about 1,500 merged PRs, 3.5 PRs per engineer per day; "about 1/10th the time" of hand writing is an estimate. ^e8
- The authors say the behaviour depends on this repository's investment and should not be assumed to generalise; long-term architectural coherence is unknown. ^e9

## Limits

Silent on plan sections, detail level, plan review, resumption mechanics and wrong plans.

---
title: An Empirical Study of Harness Design for Coding Agents
type: raw
summary: "Ablation of planning, tools and context management. A task plan the model keeps raises accuracy for the weakest model; for the other three accuracy changes little, and the two strongest get about 30% cheaper."
tags: [coding-agents, planning, context-management, harness-design]
source: https://arxiv.org/html/2609.20804
accessed: 2026-12-28
published: 2026-09-17
---

# An Empirical Study of Harness Design for Coding Agents

Source: <https://arxiv.org/html/2609.20804>, accessed 2026-12-28. Published: 2026-09-17 (v1), Fan et al. Version or date it applies to: Nemotron-3 30B/120B/550B and Mistral-Medium-3.5-128B.

## Summary

Measured. One custom ReAct harness with planning, tool set and context management toggled separately. "Planning" is a task plan the model keeps with an update_plan tool, injected into each turn outside the history.

## Key evidence

- Setup: SWE-bench Verified (500) and Terminal-Bench 2.1 (89), at most 300 steps per task; planning is ablated only at a 128k window with the full context-management strategy; paired McNemar tests with false-discovery correction. ^e1
- SWE-bench success with plan vs without: 30B 25.2 vs 13.6 (significant), 120B 44.0 vs 46.6, 550B 65.8 vs 67.8, Mistral 68.6 vs 69.0 (percent). ^e2
- Cost per task with plan vs without on SWE-bench: 30B $0.09 vs $0.02, 120B $0.34 vs $0.25, 550B $2.33 vs $3.31, Mistral $3.14 vs $4.65. Strong models got about 30% and 32% cheaper. ^e3
- Terminal-Bench success with plan vs without: 13.48 vs 8.99, 28.09 vs 28.09, 44.94 vs 46.07, 37.08 vs 39.33; none of these differences is marked significant. ^e4
- Mechanism: for the weak model, planning kept runs alive until an edit (runs ending with no edit fell from 68.6% to 27.8%); for strong models it mainly cut redundant verification after the edit (median turns 108 to 74, and 68 to 53). ^e5
- Authors' takeaway: "Planning shifts from an accuracy scaffold for weaker models to a cost saver for stronger models, with little change in accuracy." ^e6
- Context management beat none by 35.7, 15.9, 5.5 and 2.7 points on SWE-bench at 32k, 64k, 96k and 128k windows, mostly by preventing overflow. ^e7
- Making elided context recoverable on demand gave no accuracy gain; models rarely called the recall tool. ^e8

## Limits

- Read only the abstract, design, setup, results and the start of the analysis (not the appendices or related work).
- The plan is in-context state for a single run, not a file that survives a session, and no human sees it.
- Models are not the strongest frontier coding models; tasks are short (median tens of turns), not overnight.
- The less-verification effect saves cost in benchmarks; its effect on PR quality is not measured.

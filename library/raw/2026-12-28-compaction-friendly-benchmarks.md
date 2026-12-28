---
title: Benchmarks Are Surprisingly Compaction-Friendly
type: raw
summary: "Changing the compaction threshold barely moves long-task scores for two 1M-context models, which the authors explain by progress staying on disk; summaries drop constraints that exist only in context, and some summarising strategies cost up to 20 points."
tags: [coding-agents, context-management, long-running-agents]
source: https://arxiv.org/html/2610.31778v2
accessed: 2026-12-28
published: 2026-11-20
---

# Benchmarks Are Surprisingly Compaction-Friendly

Source: <https://arxiv.org/html/2610.31778v2>, accessed 2026-12-28. Published: v1 2026-10-22, v2 2026-11-20, Salle et al. Version or date it applies to: OpenCode scaffold with Claude Opus 4.6, GPT-5.3-Codex, GPT-5.4, Gemini 3.1 Pro Preview.

## Summary

Measured. Controlled compaction experiments on PaperBench, ProgramBench and PostTrainBench, plus an analysis of compactions in real user sessions. The finding bears directly on persistent files: what is on disk is recovered, what is only in the conversation can be lost.

## Key evidence

- Setup: compaction thresholds swept from 160k to 380k tokens, five strategies, two runs per task and configuration, a few tasks per benchmark. The abstract says three models; the body reports four. ^e1
- Threshold had no measurable effect for the two 1M-context models; GPT-5.3-Codex (400k) scored 0.38 on PaperBench at 160k and about 0.60 at 260k and above. ^e2
- No strategy beat default self-summarization, including writing the full pre-compaction context to a file; summarizing with a smaller model or dropping reasoning cost some models up to 20 points. ^e3
- On ProgramBench, three integrity rules stated once in the first message eroded: about 0.92 of 3 dropped at the first compaction, 1.93 by the 10th, 2.65 by the 30th, though the summary prompt asks to keep constraints. Mean rules dropped per compaction, of 3: GPT-5.3-Codex 2.73, GPT-5.4 1.76, Claude Opus 4.6 0.51. ^e4
- In 44 real sessions (269 user constraints), 19% of constraints were dropped at the next compaction (24.5% under a second judge): feature requirements 6.2%, process instructions 35.9%, scope exclusions 36.8%. ^e5
- Dropped rules were broken about twice as often, but the counts are small and not significant (p=0.33 on ProgramBench, p=0.28 on real sessions); the authors do not claim causation. ^e6
- Authors' explanation: benchmarks have a fixed objective and a persistent filesystem, so "most of what compaction discards can be recovered, except constraints that don't exist anywhere else." ^e7

## Limits

- LLM judges measure constraint retention (human-validated for the ProgramBench rules, kappa 0.80 to 0.96).
- Does not test a plan or progress file against its absence; that files make runs compaction-tolerant is an explanation, not an ablation.
- Few tasks per benchmark, one scaffold, preprint.

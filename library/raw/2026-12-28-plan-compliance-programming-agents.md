---
title: Evaluating Plan Compliance in Autonomous Programming Agents
type: raw
summary: "16,991 SWE-agent runs with a generic workflow plan in the prompt, not a task plan. The standard plan resolves more than none, a subpar one less than none, extra phases can hurt, and a reminder every five steps helps."
tags: [coding-agents, planning, plan-compliance]
source: https://arxiv.org/html/2604.12147v2
accessed: 2026-12-28
published: 2026-04-28
---

# Evaluating Plan Compliance in Autonomous Programming Agents

Source: <https://arxiv.org/html/2604.12147v2>, accessed 2026-12-28. Published: 2026-04-28 (v2), arXiv 2604.12147, Liu et al. (UIUC, IBM). Version or date it applies to: SWE-agent with GPT-5 mini, DeepSeek-V3, DeepSeek-R1, Devstral-small.

## Summary

Measured. The "plan" here is a fixed four-phase workflow (navigate, reproduce, patch, validate) written into the system prompt, not a task-specific plan document. The study varies it (removed, shortened, extended, reordered, re-injected) and scores both resolve rate and how closely trajectories follow it.

## Key evidence

- Setup: 16,991 trajectories, four models, eight plan settings, all 500 SWE-bench Verified instances, plus Python SWE-bench Pro instances (266, cut to the 31 that at least one model solved under the standard plan). Standard-plan runs repeated three times. ^e1
- Removing the plan lowered resolve rate for all four models. Drops were minor for Devstral-small and GPT-5 mini and substantial for the DeepSeek models. ^e2
- Without any plan, models still partly followed the same workflow from training; the authors call those internal workflows often incomplete, overfit or inconsistently applied. ^e3
- Plan quality: "A subpar plan hurts performance even more than no plan at all." Removing one phase (reproduction or validation) is the subpar plan in question. ^e4
- Adding reasonable phases did not reliably help: early regression-test phases degraded some models (DeepSeek-V3 most), and a final change-summary phase had little effect. "augmenting a plan with additional task-relevant phases in the early stage can degrade performance". ^e5
- Reordering (patch before reproduce) barely mattered after removing nondeterminism (38.3% to 38%); some agents overrode the ordering. ^e6
- Re-inserting the plan every five steps improved success rates consistently across models and reduced drift into irrelevant sub-goals. The plan is otherwise only advisory; the authors name context-window pressure as a cause of deviation (their speculation, tested by the reminder). ^e7
- Compliance correlates with success for Devstral-small (p=1e-5) and DeepSeek-R1 (p=0.032), weakly for DeepSeek-V3 (p=0.60), and slightly negatively for GPT-5 mini (p=0.285), which adapts to difficulty. ^e8
- Plan-induced failure: where the model could not write a correct reproduction test, the mandated reproduce step trapped it in patch-test loops, and the no-plan run produced the correct patch (the authors note possible benchmark contamination). ^e9
- On SWE-bench Pro, plan compliance fell 13% on average, and the authors read the high-level standard plan as no longer effective there. ^e10

## Limits

- A generic workflow prompt, not a per-task plan, a plan file or a human-reviewed plan.
- One scaffold, older and mid-size models, single issue-fix tasks of far less than overnight length.
- Absolute success rates are in figures and were not captured.
- Contamination of SWE-bench Verified is raised by the authors themselves.

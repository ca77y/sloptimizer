---
title: Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub
type: raw
summary: Across 33,596 agent-authored pull requests, unmerged ones were somewhat larger, touched more files and failed CI more; many closed for abandonment or duplication.
tags: [coding-agents, pull-requests]
source: https://arxiv.org/html/2601.15195
accessed: 2026-12-28
published: 2026-01-21
---

# Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub

Source: <https://arxiv.org/html/2601.15195>, accessed 2026-12-28. Published: 2026-01-21 (v1), MSR 2026, Ehsani et al. Version or date it applies to: AIDev-pop dataset (repositories above 100 stars), Codex, Copilot, Devin, Cursor, Claude Code.

## Summary

Measured, observational. Compares merged and unmerged agent pull requests and hand-codes why 600 were rejected.

## Key evidence

- Setup: 33,596 agentic PRs, 71.48% merged; 600 rejected PRs sampled for qualitative coding, 562 still accessible (kappa 0.91 on the first 100). ^e1
- Unmerged PRs skew larger: Cliff's delta 0.17 for lines changed and 0.10 for files changed, described by the authors as small-to-medium. Failed CI checks show delta 0.24, and each extra failed check cuts merge odds by about 15%. ^e2
- Review comments and revisions barely differ (delta 0.05 and 0.03) and are not significant in the regression. ^e3
- Rejection reasons, as the paper counts them (its percentages divide by the 600 sampled, not the 562 accessible; the list here is not exhaustive): reviewer abandonment, meaning no meaningful human review, 228 (38%), duplicate PR 142 (23%), CI or test failure 99 (17%), unwanted feature 24 (4%), incorrect implementation 19 (3%), incomplete 15 (2%), ignoring reviewer instructions 9 (1%). ^e4
- Merge rate varies by task type: documentation 84%, CI 79%, build 74%, fix 64%, performance 55%. ^e5

## Limits

- Correlation only; task type, repository and agent confound size, and Codex dominates the sample (21,799).
- Says nothing about plans; it bears on the size and shape of the one PR an overnight run ends in.
- Data from 2025 agents and open-source maintainers.

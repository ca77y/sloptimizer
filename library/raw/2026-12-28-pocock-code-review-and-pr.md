---
title: Matt Pocock's code-review and pr skills
type: raw
summary: The two-axis agent review of a diff against standards and spec, its reported problems, and the PR body template.
tags: [agent-skills, code-review, human-review]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/docs/engineering/code-review.md
accessed: 2026-12-28
published: unknown
---

# code-review and pr

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/docs/engineering/code-review.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7` (2026-12-27). Also read: `skills/engineering/code-review/SKILL.md`, `skills/engineering/pr/SKILL.md`, `.out-of-scope/subagent-recursion.md`.

## Summary

The agent review that closes a build, and the PR body meant to speed human review.

## Key evidence

- Two parallel fresh sub-agents: Standards (repo standards plus twelve Fowler smells) and Spec (missing or partial requirements, scope creep, wrong implementation, quoting the spec line). Findings are not merged or reranked; the skill does not fix anything. ^e1
- It reviews the code against the spec; it does not review the spec or plan itself. ^e2
- Docs: an agent reviewing in the authoring session is biased; prefer a fresh session (asserted). ^e3
- Docs: findings are "a hypothesis, not evidence" and are not re-verified; "There is no convergence guarantee" and it should not be looped until clean. ^e4
- Docs report sub-agents recursively invoking `code-review`, "One report reached more than 50 agents", and call it an open bug. The repo's out-of-scope file says skills will not add guards, leaving this to the harness. ^e5
- pr: Summary (smallest diagram, diff sketch or tree), Evidence (before and after), Merge Danger (one-way or two-way door, blast radius). Adapted in part from Dex Horthy's `show-me`. ^e6

## Limits

No measurements of review accuracy.

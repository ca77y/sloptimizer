---
title: Matt Pocock's grilling, grill-with-docs, domain-modeling, research and prototype skills
type: raw
summary: The planning inputs the spec and map depend on, namely the interview, glossary and ADRs, research files and throwaway prototypes.
tags: [agent-skills, planning]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/grilling/SKILL.md
accessed: 2026-12-28
published: unknown
---

# Skills that feed the plan

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/grilling/SKILL.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7` (2026-12-27). Also read at that commit: the SKILL.md of `engineering/grill-with-docs`, `domain-modeling`, `research`, `prototype`, and the changeset `adr-when-a-decision-changes.md`.

## Summary

Grilling settles decisions with the user, domain-modeling writes the durable vocabulary and ADRs, research and prototype answer open questions.

## Key evidence

- Grilling works a design tree in rounds, asking the whole frontier with a recommended answer each. "Finding _facts_ is your job" (by fresh sub-agent); "The _decisions_ are the user's: put each to them and wait." ^e1
- Done when the frontier is empty, "nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding." ^e2
- `grill-with-docs` is only a call to `grilling` and `domain-modeling`. ^e3
- domain-modeling keeps `GLOSSARY.md` (terms only, "totally devoid of implementation details") updated as terms resolve, and `docs/adr/`. ADRs only when hard to reverse, surprising without context, and a real trade-off. ^e4
- Unreleased change: code is the source of truth; a reversal gets a new ADR naming the dropped approach and the old one is deleted; the Status field is removed because it went stale. ^e5
- It cross-checks the user's claims against the code and surfaces contradictions. ^e6
- research: a fresh background agent, primary sources, one cited Markdown file saved where the repo keeps notes. ^e7
- prototype: throwaway code answering one design question; if the user is unreachable and the branch is ambiguous, pick by surrounding code and state the assumption; capture it on a throwaway branch with a pointer on the implementation issue, keeping only the decision on main. ^e8

## Limits

No claims of measured benefit in these files.

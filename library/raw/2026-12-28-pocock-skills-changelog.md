---
title: mattpocock/skills CHANGELOG, versions 1.0.0 to 1.3.2
type: raw
summary: Renames, removals and design rationale for the planning and execution skills.
tags: [agent-skills, planning]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/CHANGELOG.md
accessed: 2026-12-28
published: unknown
---

# CHANGELOG

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/CHANGELOG.md>, accessed 2026-12-28. Published: unknown (entries carry no dates). Applies to: released 1.3.2 and earlier; `.changeset/` at commit `a4351dd7` holds unreleased changes.

## Summary

The history behind the current planning flow.

## Key evidence

- Renames: `decision-mapping` to `wayfinder`, `to-prd` to `to-spec`; `to-plan` and `to-issues` merged into `to-tickets` (1.1.0). ^e1
- Removed: `request-refactor-plan` (to `to-spec` and `improve-codebase-architecture`), `design-an-interface`, `qa`, others (1.2.0); `resolving-merge-conflicts`, with no replacement (1.3.0). `CONTEXT.md` renamed `GLOSSARY.md` (1.3.0). ^e2
- 1.1.0: grilling got a confirmation gate and a facts versus decisions split, after agents could read the old wording as licence to answer decisions themselves. ^e3
- 1.1.0: wayfinder moved from a local file to the tracker, gained Destination, fog and out-of-scope sections, human versus AFK tickets (the latter to fix reports of it grilling itself). ^e4
- 1.1.0: `tdd` became reference only and lost its refactor stage, which moved to review. ^e5
- 1.2.0: grilling went from one question at a time to rounds; "Same 13 questions land in ~3 rounds instead of 13" (stated, no setup). ^e6
- 1.3.0: `implement-spec` graduated; its goal became the integration branch rather than a PR; implementers use `tdd` and merge the integration tip first. ^e7
- 1.3.x: subagents start with fresh context, because some harnesses (Codex) fork the parent by default; GitHub template tells agents not to file into the upstream repo after agents had done so (#541 to #550). ^e8

## Limits

Read in full as served. Linked PRs and issues not opened.

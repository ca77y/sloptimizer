---
title: "Waypoint: Collaborative Planning and Authorising with Coding Agents"
type: raw
summary: "Study by the tool's authors of human plan review (10 interviews, 16 developers). A structured plan drew more review and more accepted commitments were implemented, at more time and cost; ticket tests did not separate any condition, no-plan included."
tags: [coding-agents, planning, human-review, plan-compliance]
source: https://arxiv.org/html/2611.36197v1
accessed: 2026-12-28
published: 2026-11-26
---

# Waypoint: Collaborative Planning and Authorising with Coding Agents

Source: <https://arxiv.org/html/2611.36197v1>, accessed 2026-12-28. Published: 2026-11-26 (v1), Felder, Cena and Chen (TU Munich). Version or date it applies to: Claude Code 2.1.211 with claude-sonnet-5, Codex CLI 0.147.0 with gpt-5.6-sol.

## Summary

Compares the authors' structured, commentable repository plan file against each agent's native plan mode. Participants only planned; all 32 accepted plans were then implemented with no human present, which is close to an unattended run. The authors built the tool they evaluate.

## Key evidence

- Setup: 16 professional or student developers, two feature tickets in one unfamiliar web app (Karakeep), counterbalanced; plus 16 no-plan implementations as a reference. ^e1
- Interview report (10 practitioners): plan review is often shallow; six described skimming, time-capping or passing through, five had accepted plans they did not fully understand. One estimated a skipped section would have saved 30 minutes at deployment. ^e2
- Interview report: "An accepted plan does not bind its implementation"; one participant saw an agent restate requirements correctly and then omit them. ^e3
- Every implementation passed every ticket test, including all 16 no-plan references. The tests did not cover UI or background workers. ^e4
- Of review requests that entered accepted plans as implementable commitments, Waypoint runs followed 31 of 33 and native runs 11 of 18; six of the seven native misses were planned tests, final verification or incremental delivery that never happened. ^e5
- Passing tests hid gaps: one native run passed all tickets tests while omitting the planned web and mobile work and failing type checking. ^e6
- Waypoint vs native: tests added 7.6 vs 3.3 per run, type check passed 15/16 vs 13/16, newly failing tests in 0 vs 2 runs, 21.7 vs 15.0 minutes and US$4.15 vs US$3.29 per implementation. ^e7
- Review and revision took 18.0 vs 8.2 minutes (p=.001), with the same number of revision rounds (21 each). ^e8
- Reviewers reported more control and readiness to authorise; a comprehension quiz showed no significant difference, and perceived correctness did not differ. ^e9
- Plan features used: assumptions tagged with their evidence, decisions with rejected alternatives, per-phase gates naming the command and expected result, human-only gates the agent cannot close, and evidence recorded per criterion. ^e10

## Limits

- Bundled workflows differ in generation, format, review and execution instructions, so no single feature is isolated.
- Small sample, two tasks, one repository, preprint; commitment pools differ in size between conditions and are reported descriptively.
- Agent-marked gate completion was not independently verified.
- Tasks ran about 15 to 22 minutes, not overnight.

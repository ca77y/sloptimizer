---
title: AI Hero announcement of skills v1.1 (wayfinder, to-spec, to-tickets, grilling)
type: raw
summary: "The author's rationale for wayfinder, for renaming the PRD to a spec, and for the grilling fixes."
tags: [agent-skills, planning]
source: https://www.aihero.dev/skills/skills-changelog-v1-1-wayfinder-to-spec-to-tickets-grilling-improvements
accessed: 2026-12-28
published: unknown
---

# v1.1 announcement

Source: <https://www.aihero.dev/skills/skills-changelog-v1-1-wayfinder-to-spec-to-tickets-grilling-improvements>, accessed 2026-12-28. Published: unknown (no date on the page as fetched). Applies to: v1.1; parts are superseded.

## Summary

First-party design explanation at the time wayfinder shipped.

## Key evidence

- "PRD" became "spec" because non-product material leaked in; a spec may be technical, non-technical or both. It "defines your destination". ^e1
- wayfinder is for planning that would leave the smart zone or hit the context limit, and was "designed to replace `/grill-with-docs` in many situations". The current docs call it a situational on-ramp, not the default. ^e2
- When tickets close the information is on the map with tickets as primary sources; sessions are just closed and reopened per ticket, with state in GitHub, shareable with a team. ^e3
- Prototyping is advised before a spec to raise the fidelity of discussion; he recommends wayfinder for front-end work. ^e4
- Grilling fixes: a confirmation gate after reports of sessions jumping into implementation; the facts versus decisions split after self-grilling. "significantly reduced the weird issues" (asserted). ^e5
- The code smells in review were "outrageously useful" over a couple of weeks of his testing (from use, unmeasured). ^e6

## Limits

Superseded in parts: it shows a local `tickets.md` (now one file per ticket) and one-question grilling (now rounds).

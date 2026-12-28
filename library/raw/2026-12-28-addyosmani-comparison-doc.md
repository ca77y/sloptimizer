---
title: agent-skills comparison doc and README claims about planning and autonomy
type: raw
summary: The agent-skills project's own comparison with Superpowers and its claims about /build auto.
tags: [addyosmani-agent-skills, agent-execution, superpowers]
source: https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/docs/comparison.md
accessed: 2026-12-28
published: unknown
---

# agent-skills comparison doc and README claims

Source: <https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/docs/comparison.md>, accessed 2026-12-28. Also read `README.md` at the same commit. Published: unknown. Version or date it applies to: commit `702dac3b`. It is a vendor comparing itself with a competitor.

## Summary

agent-skills positions itself as lifecycle coverage with human checkpoints and Superpowers as autonomous reasoning-heavy runs. Claims are assertions except a cited third-party experiment.

## Key evidence

- README: `/build auto` "generates the plan and implements every task in a single approved pass"; it pauses on failures or risky steps. ^e1
- It says agent-skills keeps "a human checkpoint at each phase"; Superpowers "minimizes mid-run check-ins on purpose". ^e2
- It recommends Superpowers for "A big, ambiguous chunk you want to hand off and walk away from" (asserted). ^e3
- "None of these has solved **durable cross-session memory** well yet" (asserted). ^e4
- It says agent-skills has less of a single opinionated "run" than Superpowers. ^e5
- It summarizes Om Mishra's one-task experiment and calls it "not a benchmark". See [[raw/2026-12-28-om-mishra-superpowers-vs-agent-skills]]. ^e6
- It quotes Superpowers plans as for "an enthusiastic junior engineer with poor taste and no context", which is outdated against the current writing-plans skill. ^e7

## Limits

- Other comparison content (catalog size, hosts, evals) is not captured.

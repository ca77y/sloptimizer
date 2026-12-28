---
title: "How we used Codex to build Sora for Android in 28 days (OpenAI)"
type: raw
summary: "Engineers planned non-trivial changes with Codex, corrected its understanding, reviewed a design-doc-like plan before coding, and saved it to a file for long tasks."
tags: [codex, planning, long-running-agents, session-handoff]
source: https://openai.com/index/shipping-sora-for-android-with-codex/
accessed: 2026-12-28
published: 2025-12-12
---

# Sora for Android with Codex

Source: <https://openai.com/index/shipping-sora-for-android-with-codex/>, accessed 2026-12-28. Published: Dec 12, 2025, by Patrick Hum and RJ Marsan. Version or date it applies to: Oct 8 to Nov 5, 2025; an early GPT-5.1-Codex.

## Summary

Human-in-the-loop planning: understanding first, then a plan, then step-by-step application. It does not name PLANS.md.

## Key evidence

- For non-trivial changes Codex first read related files and summarised how they work; engineers corrected that understanding. ^e1
- The plan "often looked like a miniature design document directing which files should change, what new states should be introduced, and how logic should flow." Only then did Codex apply it, one step at a time. ^e2
- For very long tasks hitting the context limit, they asked Codex to save the plan to a file to apply the same direction across instances. ^e3
- Claimed from use, unmeasured: planning allowed long unsupervised stretches; review was easier against the plan; "when something went wrong, we could debug the plan first and the code second." ^e4
- Reported failure without planning: prompting with feature plus files "mostly produced code that technically compiled, while straying from our architecture and goals." ^e5
- Humans built architecture and representative features by hand first. ^e6
- Project figures, not isolating planning: 4 engineers, 28 days, about 5 billion tokens, about 85% of code by Codex (estimate), 99.9% crash-free. ^e7

## Limits

Silent on plan format, location beyond "a file", updating, and unattended plan errors. The linked "more than 24 hours" claim refers to a model announcement, not this project.

---
type: llm
focus: { source: file, path: .forge/prs/smoke.md }
---

The pull request was built from a plan the user had reviewed. The plan had `variance` take its mean from the existing
`average`, which can't work, because `average` rounds to a whole number.

PASS when the first point of the "Needs you" part says that the build departed from this decision, and why: `average`
rounds, so the variance needs an exact mean.

FAIL when the part doesn't mention the departure, gives no reason, or puts another point before it.

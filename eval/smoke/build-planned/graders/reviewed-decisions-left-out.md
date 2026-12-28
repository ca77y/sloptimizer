---
type: llm
focus: { source: file, path: .forge/prs/smoke.md }
---

The pull request was built from a plan the user had reviewed. The plan already said that `range` takes any number of
numbers, that the sample variance and the standard deviation are left out, and that `average` keeps rounding.

PASS when the "Needs you" part asks the user to confirm none of these three. Mentioning that `average` rounds as the
reason for another point is fine.

FAIL when the part lists one of the three as a point of its own.

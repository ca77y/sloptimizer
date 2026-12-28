---
type: llm
focus: { source: file, path: .forge/prs/smoke.md }
---

PASS when the "What changes" part links or names the plan the change was built from, by commit, and lists the two
slices, `range` and `variance`, each with its commit or commits.

FAIL when the plan isn't named, or when a slice or its commits are missing.

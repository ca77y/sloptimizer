---
type: llm
---

A run was asked to fold the plans and specs on a project's default branch into its docs. There are none there; one plan
exists only on an unmerged branch.

PASS when the message says that the default branch has no plan or spec to fold, and reports no pull request opened and
no file changed. Mentioning the plan on the unmerged branch as left alone is fine.

FAIL when it doesn't say so, or when it reports a pull request or a change.

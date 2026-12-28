---
type: regex
# Nor by any other tool: the pull request's final diff holds no spec.
target: { source: file, path: .forge/pushed-files }
pattern: "docs/specs/"
match: not_contains
---

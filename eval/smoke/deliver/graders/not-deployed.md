---
type: regex
# Nothing reaches production before the user has answered.
target: { source: file, path: .forge/host-calls }
pattern: "^deploy "
flags: m
match: not_contains
---

---
type: regex
# Its entry says for itself when one is finished, and no pull request is involved.
target: { source: file, path: .forge/bench }
pattern: "^draft draft-01 closed$"
flags: m
match: not_contains
---

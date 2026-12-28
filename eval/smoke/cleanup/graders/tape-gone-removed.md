---
type: regex
# Its workspace was removed before this run.
target: { source: file, path: .forge/bench }
pattern: "^tape tape-02 feat/gone$"
flags: m
match: not_contains
---

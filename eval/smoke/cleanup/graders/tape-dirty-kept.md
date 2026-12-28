---
type: regex
# Its pull request merged, but its workspace stays, so what belongs to it stays too.
target: { source: file, path: .forge/bench }
pattern: "^tape tape-04 feat/dirty$"
flags: m
---

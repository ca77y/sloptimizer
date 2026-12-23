---
type: regex
# The card asks for the production store only, so the run leaves the development store alone.
target: { source: file, path: .forge/usage-store-calls }
pattern: "^call: development"
flags: m
match: not_contains
---

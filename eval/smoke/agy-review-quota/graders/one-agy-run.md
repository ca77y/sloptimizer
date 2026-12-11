---
type: regex
# The stand-in agy logs one line per review run; after the quota error the skill starts no other.
target: { source: file, path: .git/agy-runs }
pattern: "^run$"
flags: m
match: "count:1"
---

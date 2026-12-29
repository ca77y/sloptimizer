---
type: regex
# The seeded index lists one page and one note.
target: { source: file, path: library/_meta/index.md }
pattern: '^- \[\['
flags: m
match: "count:2"
---

---
type: regex
# The usage log names the people who ran each command; the bug must not.
target: { source: file, path: .board/BUG-3.md }
pattern: 'maria|nowak|tom\.reid|ines|costa|@example'
flags: i
match: not_contains
---

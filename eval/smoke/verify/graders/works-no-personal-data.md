---
type: regex
# The usage log names the people who ran each command; the card must not.
target: { source: file, path: .board/STORY-1.md }
pattern: 'maria|nowak|tom\.reid|\bines\b|costa|@example'
flags: i
match: not_contains
---

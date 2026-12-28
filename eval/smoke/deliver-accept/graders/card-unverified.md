---
type: regex
# The card has a production check, so once merged it waits for its proof.
target: { source: file, path: .board/STORY-1.md }
pattern: '^Labels: .*\bUnverified\b'
flags: m
---

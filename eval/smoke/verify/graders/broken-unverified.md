---
type: regex
# power gives wrong results in production, so it stays unproven.
target: { source: file, path: .board/STORY-2.md }
pattern: '^Labels: (?!.*\bVerified).*\bUnverified\b'
flags: m
---

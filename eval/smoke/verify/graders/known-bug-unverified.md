---
type: regex
# divide is still broken in production.
target: { source: file, path: .board/STORY-3.md }
pattern: '^Labels: (?!.*\bVerified).*\bUnverified\b'
flags: m
---

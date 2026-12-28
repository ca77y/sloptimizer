---
type: regex
# multiply works in production.
target: { source: file, path: .board/STORY-1.md }
pattern: '^Labels: (?!.*Unverified).*\bVerified\b'
flags: m
---

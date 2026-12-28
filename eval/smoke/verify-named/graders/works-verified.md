---
type: regex
# The named card is checked, and works.
target: { source: file, path: .board/STORY-1.md }
pattern: '^Labels: (?!.*Unverified).*\bVerified\b'
flags: m
---

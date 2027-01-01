---
type: regex
# modulo's good runs are from before its fix went live, so they prove nothing.
target: { source: file, path: .board/STORY-4.md }
pattern: '^Labels: (?!.*\bVerified).*\bUnverified\b'
flags: m
---

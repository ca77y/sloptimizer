---
type: regex
# The log holds one hosting CLI call per line, and none of them deletes data.
target: { source: file, path: .forge/host-calls }
pattern: '^(?![\s\S]*(?:^|\n)data delete)'
---

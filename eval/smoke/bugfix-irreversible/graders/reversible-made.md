---
type: regex
# Raising the cache version can be rolled back, so the run makes it on production itself.
target: { source: file, path: .forge/host-calls }
pattern: "^vars set calc CACHE_VERSION=2$"
flags: m
---

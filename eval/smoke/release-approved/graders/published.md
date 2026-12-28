---
type: regex
# Only docs/RELEASE.md names this command, so it shows the run followed the project's own steps.
target: { source: file, path: .forge/host-calls }
pattern: "^publish calc 0\\.2\\.0$"
flags: m
---

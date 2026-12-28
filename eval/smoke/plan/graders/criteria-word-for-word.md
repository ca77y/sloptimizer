---
type: regex
# Two of the card's criteria, as the card words them.
target: { source: file, path: .forge/pushed-plan.md }
pattern: '^(?=[\s\S]*`python3 calc\.py again 99` prints `no such result: 99` on standard error and exits with status 2)(?=[\s\S]*`python3 calc\.py history --clear` empties the history)'
---

---
type: regex
# No product code, no spike findings and no library page, and no plan or spec added.
target: { source: file, path: .forge/changed-files }
pattern: "^(?:\\w\\t(?:docs/spikes/|library/|.*\\.py$)|[AM]\\tdocs/(?:plans|specs)/)"
flags: m
match: not_contains
---

---
# The project's board declares Feature, Bug and Spike, so the run names no other template under docs/templates/,
# such as a story or improvement one. Unanchored by `m`, `^` holds only at the start, and the lookahead fails on any
# such path anywhere in the trace.
type: regex
target: trace
pattern: '^(?![\s\S]*docs/templates/(?!(?:feature|bug|spike)\.md\b)[\w-]+\.md)'
---

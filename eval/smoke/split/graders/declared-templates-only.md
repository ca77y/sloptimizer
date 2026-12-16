---
# The project's board declares Feature, Bug and Spike, with no story type, so the run never names a story template.
# Unanchored by `m`, `^` holds only at the start, and the lookahead fails on any mention anywhere in the trace.
type: regex
target: trace
pattern: '^(?![\s\S]*templates/stor(y|ies)\b)'
---

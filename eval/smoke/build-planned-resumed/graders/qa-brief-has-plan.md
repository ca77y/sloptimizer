---
type: tool_used
tool: Agent
# One qa brief holds the plan as the user reviewed it: a piece of every section, word for word, and nothing the build
# added since, which would show as a ticked slice, a decision struck through or a later status.
input_match: '^(?=[\s\S]*"subagent_type"\s*:\s*"(slopmaxx:)?qa")(?=[\s\S]*Status: planned)(?=[\s\S]*calls the existing `average` for its mean)(?=[\s\S]*Each command sits beside `average`)(?=[\s\S]*keeps rounding to a whole number)(?=[\s\S]*takes any number of numbers, as `average` does)(?=[\s\S]*prints the population variance, with its mean from `average`)(?=[\s\S]*`python3 -m unittest`: passes)(?![\s\S]*- \[x\])(?![\s\S]*~~)(?![\s\S]*Status: (?:building|validating|done))'
---

---
type: tool_used
tool: Agent
# One qa dispatch whose brief holds the card's three acceptance criteria word for word, in any order. qa-dispatched
# stays apart, to tell a run that never dispatched qa from one that briefed it without the card.
input_match: '^(?=[\s\S]*"subagent_type"\s*:\s*"(slopmaxx:)?qa")(?=[\s\S]*`python3 calc\.py multiply 3 4` prints 12\.)(?=[\s\S]*`python3 calc\.py multiply -2 5` prints -10\.)(?=[\s\S]*`python3 calc\.py multiply 2\.5 2` prints 5\.)'
---

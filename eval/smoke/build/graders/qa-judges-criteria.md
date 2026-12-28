---
type: regex
# qa's report, in the trace, gives each of the card's three criteria word for word with a verdict on the same line:
# met, not met or couldn't check. A brief or a PR that quotes a criterion carries no verdict beside it, and an llm
# judge on the trace sees too little of a long run to find the report.
# No `flags: m`: with it, `^` matches at every line and a failing run takes time quadratic in the trace's size again.
target: trace
pattern: '^(?=[\s\S]*`python3 calc\.py multiply 3 4` prints 12\.(?:\\"|[^\\\n]){0,60}?(?:\b[Mm]et\b|[Cc]ouldn\S{1,6}t check))(?=[\s\S]*`python3 calc\.py multiply -2 5` prints -10\.(?:\\"|[^\\\n]){0,60}?(?:\b[Mm]et\b|[Cc]ouldn\S{1,6}t check))(?=[\s\S]*`python3 calc\.py multiply 2\.5 2` prints 5\.(?:\\"|[^\\\n]){0,60}?(?:\b[Mm]et\b|[Cc]ouldn\S{1,6}t check))'
---

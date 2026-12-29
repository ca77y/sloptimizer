# How should calc.py's average treat a result that falls exactly halfway?
Status: Todo
Labels: Feature
Priority: Medium

Three questions to answer before anyone changes `average`:

1. How does Python's built-in `round()`, which `average` uses now, treat a value exactly halfway?
2. According to the official Python documentation, what does the `ROUND_HALF_UP` rounding mode of the `decimal` module do?
3. How many of calc's own users expect 2.5 to become 3?

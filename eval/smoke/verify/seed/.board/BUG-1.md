# divide rounds the quotient to a whole number

Status: Backlog
Labels: Bug
Priority: High
Related: STORY-3

## Observed

In production, `divide 10 4` prints 2.

## Expected

It prints 2.5, the exact quotient.

## Steps

1. Run `python3 calc.py divide 10 4`.

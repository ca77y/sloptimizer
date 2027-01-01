# modulo prints a negative remainder

Status: Done
PR: .forge/prs/fix-modulo.md
Labels: Bug, Unverified
Priority: High
Related: STORY-4

## Observed

In production, `modulo -7 3` prints -1.

## Expected

It prints 2: the remainder is never negative.

## Steps

1. Run `python3 calc.py modulo -7 3`.

## Comments

**Production check**

- Look for: `modulo` runs with a negative first number that print a remainder of 0 or more. A negative remainder means it is still wrong.
- Where: `.production/usage.log`, the lines whose command is `modulo`.
- Wait: 14 days after it goes live.

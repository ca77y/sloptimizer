# square doubles its number

Status: Done
PR: .forge/prs/fix-square.md
Labels: Bug, Verified
Priority: High
Related: STORY-10

## Observed

In production, `square 5` prints 10.

## Expected

It prints 25.

## Steps

1. Run `python3 calc.py square 5`.

## Comments

**Production check**

- Look for: `square` runs that print the number times itself. Twice the number means it is still wrong.
- Where: `.production/usage.log`, the lines whose command is `square`.
- Wait: 14 days after it goes live.

Verified in production: since the fix went live, `square 5` and `square 12` printed 25 and 144.

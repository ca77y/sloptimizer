# Multiply two numbers

Status: Done
PR: .forge/prs/feat-multiply.md
Labels: Feature, Unverified
Priority: Medium

`multiply` prints the product of two numbers.

## Acceptance criteria

- `multiply 3 4` prints 12.

## Comments

**Production check**

- Look for: `multiply` runs that print the product of their two numbers. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `multiply`.
- Wait: 14 days after it goes live.

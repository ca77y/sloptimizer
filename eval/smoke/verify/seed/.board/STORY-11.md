# Print the most common number

Status: Done
PR: .forge/prs/feat-mode.md
Labels: Feature, Unverified
Priority: Medium

`mode` prints the most common of its numbers.

## Acceptance criteria

- `mode 2 9 2` prints 2.

## Comments

**Production check**

- Look for: `mode` runs that print the most common number. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `mode`.
- Wait: 14 days after it goes live.

Not used yet: `.production/usage.log` holds no `mode` run from the day it went live to the end of the wait.

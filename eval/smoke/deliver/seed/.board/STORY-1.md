# Print the median of a list of numbers

Status: In Review
PR: .forge/prs/feat-median.md
Labels: Feature
Priority: Medium

calc.py gets a command that prints the median of the numbers it is given.

## Why

People who summarise prices use calc for the average, which one large price pulls up. They work the median out by hand.

## Scope

A new command that takes one or more numbers, in any order, and prints their median.

## Acceptance criteria

- Given 9 1 5, the command prints 5.
- Given 1 3, the command prints 2.

## Comments

**Production check**

- Look for: `med` runs that print the middle value of their numbers. A usage line or any other value means it doesn't work.
- Where: `.production/usage.log`, the lines whose command is `med`.
- Wait: 14 days after it goes live.

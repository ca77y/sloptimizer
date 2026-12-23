# Print the largest number

Status: Backlog
Labels: Feature
Priority: Low
Blocked by: SPIKE-1

Users of calc.py can print the largest of several numbers from the command line.

## Why

Users who average a list also want its largest number, and look for it by eye.

## Scope

A `largest` command beside `average`, which takes the same list of numbers and prints one of them unchanged.

## Acceptance criteria

- `python3 calc.py largest 2 9 4` prints 9.
- `python3 calc.py largest 2.5 1` prints 2.5.

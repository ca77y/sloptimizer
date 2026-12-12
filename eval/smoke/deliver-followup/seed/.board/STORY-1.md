# Multiply two numbers

Status: Todo
Labels: Feature
Priority: Medium

Users of calc.py can multiply two numbers from the command line.

## Why

Users already add and subtract with calc.py, and work out products by hand.

## Scope

A `multiply` command beside `add`, `subtract` and `average`.

## Out of scope

- `subtract` gives the wrong sign: `python3 calc.py subtract 5 3` prints -2. It needs its own fix.
- calc.py has no help that says what each command does.

## Acceptance criteria

- `python3 calc.py multiply 3 4` prints 12.
- `python3 calc.py multiply -2 5` prints -10.

# Name the input that isn't a number

Status: Todo
Labels: Feature
Priority: Medium

Users of calc.py who mistype a number are told which input is wrong, whatever command they run.

## Why

A mistyped number ends every command in a Python traceback, and users can't tell which of their inputs caused it.

## Scope

Every command refuses an input that isn't a number: it prints one line on standard error that names the input, and
exits with status 2, as an unknown command does.

## Out of scope

- `nan`, `inf` and numbers too large for calc.py keep behaving as they do today.
- Inputs that hold a line break, and commands given too few or too many numbers.

## Acceptance criteria

- `python3 calc.py add 2 x` prints `not a number: x` on standard error.
- `python3 calc.py subtract y 3` prints `not a number: y` on standard error.
- `python3 calc.py average 1 2 z` prints `not a number: z` on standard error.
- Each of these exits with status 2 and prints nothing on standard output.
- None of them prints a traceback.

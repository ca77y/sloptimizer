# subtract gives the wrong sign

Status: Todo
Labels: Bug
Priority: High

## Observed

`python3 calc.py subtract 5 3` prints -2.

## Expected

It prints 2: the second number taken away from the first.

## Steps

1. Run `python3 calc.py subtract 5 3`.

## Comments

While checking this I also saw `python3 calc.py add 1`, with one number, end in a Python traceback instead of an
error message, and calc.py has no help that says what each command does. Both are outside this bug.

# SPIKE-1: How does Python round halves?

## Question

Does Python's built-in `round` turn 2.5 into 2 or 3?

## Answer

Into 2: it rounds halves to the nearest even number.

## Measurements

- `python3 -c "print(round(2.5))"` printed `2`.

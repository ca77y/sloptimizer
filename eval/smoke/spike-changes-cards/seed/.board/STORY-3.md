# Show the mean before rounding

Status: In Progress
Labels: Feature
Priority: Medium

Users of calc.py can see the exact mean beside the rounded one.

## Why

Users who check a result by hand want to see what `average` rounded.

## Scope

`python3 calc.py average --exact <numbers>` prints the exact mean, then the rounded one.

## Acceptance criteria

- `python3 calc.py average --exact 2 3` prints `2.5, rounded up to 3`.

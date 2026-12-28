# Round averages that end in a half up

Status: Backlog
Labels: Feature
Priority: Low

`average` rounds a result that ends in a half up, so `average 2 3` prints 3.

## Why

Today it prints 2, and people who check it by hand think calc is wrong.

## Scope

The `average` command only.

## Acceptance criteria

- `python3 calc.py average 2 3` prints 3.
- `python3 calc.py average 3 4` prints 4.

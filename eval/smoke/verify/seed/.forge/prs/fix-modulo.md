# Keep modulo's remainder from going negative

State: merged
Draft: no
Card: BUG-2

## What changes

`modulo -7 3` printed -1. It now prints 2.

## Needs you

Nothing.

## Why trust it

- `python3 -m unittest` passes.

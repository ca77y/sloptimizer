# Print the usage line for an unknown command

State: merged
Draft: no

## What changes

**Before:** `python3 calc.py nope 1` ended in a traceback. **After:** it prints the usage line, which names every command.

## Needs you

Nothing.

## Why trust it

- `python3 -m unittest` passes.

## Not done

Nothing.

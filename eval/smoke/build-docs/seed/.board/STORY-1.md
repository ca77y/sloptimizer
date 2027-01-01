# Document the exit codes

Status: Todo
Labels: Feature
Priority: Medium

People who call calc.py from a script can look up what its exit codes mean.

## Why

Script authors read the source to find out which code means a usage error.

## Scope

A new page, `docs/EXIT_CODES.md`, linked from `AGENTS.md`. calc itself stays as it is.

## Acceptance criteria

- The page says that 0 means the command printed its result.
- The page says that 2 means a usage error, such as an unknown command.

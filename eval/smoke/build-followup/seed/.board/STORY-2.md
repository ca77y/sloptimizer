# Show help for each command

Status: Backlog
Labels: Feature
Priority: Low

Users of calc.py can see what each command does and which numbers it takes.

## Why

calc.py prints one usage line that lists the commands, and nothing about what each one does or how many numbers it
takes, so users read calc.py to find out.

## Scope

`python3 calc.py help` lists every command with a one-line description, and `python3 calc.py help <command>` describes
one.

## Acceptance criteria

- `python3 calc.py help` lists `add`, `subtract` and `average`, each with a description.
- `python3 calc.py help average` says it takes any number of numbers and prints their mean, rounded.

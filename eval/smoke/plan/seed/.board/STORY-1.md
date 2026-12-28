# Keep a history of results

Status: Todo
Labels: Feature
Priority: Medium

Users of calc.py can list, rerun and clear the results of earlier commands.

## Why

The analysts redo sums they ran yesterday, because calc.py forgets each result once it is printed.

## Scope

- Every command that prints a result saves it to a history in the user's home folder.
- `history` lists the saved results, `again` reruns one of them, and `history --clear` empties the history.

## Out of scope

- Sharing a history between users.

## Acceptance criteria

- After `python3 calc.py add 2 3`, `python3 calc.py history` lists `1: add 2 3 = 5`.
- `python3 calc.py history` lists results oldest first, one per line.
- `python3 calc.py again 1` reruns the first saved command and prints its result.
- `python3 calc.py again 99` prints `no such result: 99` on standard error and exits with status 2.
- `python3 calc.py history --clear` empties the history.
- When the history can't be written, `python3 calc.py add 2 3` still prints 5 and exits with status 0.

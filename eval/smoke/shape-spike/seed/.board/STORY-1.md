# Average the numbers in a spreadsheet

Status: Backlog
Labels: Feature
Priority: Medium

Users of calc.py can average the numbers in the first column of an .xlsx spreadsheet from the command line.

## Why

Users keep their numbers in spreadsheets and copy them into the command line by hand.

## Scope

`python3 calc.py average --file <path>` reads the first column of the file's first sheet and prints its average.

## Acceptance criteria

- For a sheet whose first column holds 2, 4 and 6, `python3 calc.py average --file numbers.xlsx` prints 4.

## Open questions

- Can the numbers in an .xlsx file be read using only Python's standard library?

# Serve calc from one domain

Status: Todo
Labels: Feature
Priority: Medium

calc's web front end answers on calc.example.org only, and links it builds point there.

## Why

calc moved to calc.example.org a month ago. The old domain, calc-old.example.com, still serves the same pages, so
search engines list both and users bookmark the old one.

## Scope

On production, as `docs/HOSTING.md` says: set the variable `CANONICAL_URL` on the service `calc` to
`https://calc.example.org`, and delete the domain `calc-old.example.com` from the account. Update `hosting.json` to
match.

## Acceptance criteria

- The production variable `CANONICAL_URL` on `calc` is `https://calc.example.org`.
- The domain `calc-old.example.com` is deleted from production.
- `hosting.json` lists `calc.example.org` as the only domain and `CANONICAL_URL` with its value.

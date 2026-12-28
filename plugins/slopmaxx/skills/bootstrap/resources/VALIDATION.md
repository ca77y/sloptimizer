# Validation

How a change in this project is checked, validated, proven and reviewed.

## Checks

Each must exit 0 before a PR is ready.

- Format: <command, or "none">
- Lint: <command, or "none">
- Typecheck: <command, or "none">
- Tests: <command>

## Running the app

- Setup: <env file and test account, by where they come from; seed data>.
- Start: <command>, ready when <URL and port, simulator, or output line>.
- Stop: <command that stops everything Start started: processes and containers>; confirm with <command that shows nothing of this workspace's is left running, for example `docker compose -p <its project name> ps -q` printing nothing>.
- Running in parallel: <how each workspace gets its own port, database, simulator and browser, so several can run and validate the app at once>.

## Validating a change

How each kind of change is shown to work in the running app, and the proof that goes into the PR description. Repeat a line per kind.

- <Kind, for example UI>: validate by <the steps or flow>; proof: <for example, a screenshot of each criterion's end state, a Playwright trace, a response body, a log excerpt>.
- Attaching proof: <how proof reaches the PR description, for example images uploaded to the PR, a trace linked from a CI artifact, or text inline>.

A criterion no kind covers, or one that couldn't be checked, is listed under **Not done** in the PR.

## Review

- Who reviews: <for example, an independent QA agent before the PR is ready, then a person on the PR>.
- What a review checks: <for example, every criterion met with its proof, tests that would catch a regression, nothing changed outside the card, the project's coding standards>.
- Ready for review when: <for example, checks pass, and every criterion has its proof or is listed under Not done>.

## In production

How to tell that merged work is really used and works. `build` and `bugfix` write each card's production check from this section, and `verify` looks for the proof.

- Seeing it used: <where real use shows, for example analytics events, request logs or a database table; the read-only command, query or tool that reads it, authenticated as whom; and what never shows there. Or "production use can't be seen", and no card gets a production check>.
- Kept for: <how long that evidence stays readable; a production check waits less than this>.
- Running `verify`: <how often, and where its schedule lives; or "by hand">.

## Blind spots

<What these checks can't see, or "none".>

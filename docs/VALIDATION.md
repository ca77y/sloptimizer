# Validation

How a change in this repo is checked, validated, proven and reviewed.

## Checks

Each passes when it exits 0. `make check` runs them all; CI runs `make lint` and `make test`, and the
pre-commit hook runs `make lint`.

- Format: Prettier, in `make lint`; `make format` rewrites files.
- Lint: `make lint`: markdownlint, ESLint, knip, jscpd, pinned dev tools, and `claude plugin validate --strict`, which fails on a warning.
- Typecheck: `make typecheck`, also in `make lint`.
- Tests: `make test`, or `node --test <file>` for one file.

Tests live in `test/`. They call no model and no network service; they use fixtures.

## Running the app

There is no app. The plugins run through two evals, which call models through the Claude Code login of whoever runs
them, never in CI.

- Smoke: `make smoke`. Runs every case under `eval/smoke/` through `claude plugin eval`: each starts one skill the
  way a user does, in a small project of its own, and runs it to the end. `CASE=<glob>` runs some cases, `MODEL=<model>`
  another model, `RUNS=<n>` more than one run per case. Results and the HTML report go to `.eval/smoke/`.
- Full: `make install-eval` once, then `make eval`, hours, with Docker. Runs SWE-bench Pro tasks through the plugin
  and through plain Claude Code, as [`eval/swepro/README.md`](../eval/swepro/README.md) says. `make eval-grader`
  checks its grader. Reports go to `.eval/runs/`, each compared with the newest release under `eval/results/`.
  `make eval-release` keeps a run there as the report for the plugin's version, or for the one `VERSION=` names.

## Validating a change

- Scripts, tests and tooling: validate by `make check`; proof: its output and the names of the tests that prove it.
- Skill, agent or reference text: validate by `make check`, then `make smoke` when the user asks; proof: each case's
  pass or fail and its report.
- Cost, accuracy or quality across versions: validate by `make eval`, when the user asks and in a slopmaxx release, as `docs/RELEASE.md` says; proof: the run's
  `report.md`, with its comparison against the release before.
- Attaching proof: inline in the PR description.

## Smoke cases

- Smoke covers every skill but `bootstrap`; a case's tag names its plugin, `smoke` for slopmaxx and `gslop-smoke` for gslop. The full eval covers the skills whose work hidden tests can grade: `build`, `bugfix`
  and `shape`.
- A case is a folder `eval/smoke/<skill>/`, or `eval/smoke/<skill>-<variant>/` for a second case of one skill, holding `case.yaml`, `prompt.md`, `scaffold.sh`, `graders/` and, when the
  skill needs a card to start from, `seed/`. A case can add `work/`, files laid over the seed commit and left uncommitted as a change in progress, and `bin/`, which `make smoke` puts on PATH for stand-ins of outside commands.
- `prompt.md` starts the skill as a user does and lets it run to the end: by its command, `/<plugin>:<skill> …`, or in
  plain words, with a grader that checks the model started the skill itself.
- Every case runs in the same project, `eval/smoke/project/`: a small calculator with a board and a forge that are
  folders (`.board/`, `.forge/`), so a run reaches no real tracker or forge. `fixture.sh` builds it, adds the
  plugin's own library templates and the case's `seed/`, and commits it as one commit on `main`.
- Graders judge what the skill produced: the card, the pull request file, the code, the answer. A grader checks that
  an agent was dispatched only where its independence is the point. No grader can run a command, so "the feature
  works" is judged by reading the file.
- An `llm` grader states its PASS and FAIL conditions, and is judged by `opus`: the default small judge fails
  correct answers on their format.

## Review

- Who reviews: Claude Code Review (`.github/workflows/claude-code-review.yml`) on every PR, then the user, who merges it or asks for it to be delivered.
  Before the PR opens, only the build skill's own `simplify` and `qa` steps review the change, so a build runs the
  same in a cloud session as on the user's machine.
- How a review is requested and its findings read: the steps under Pull request in `docs/GIT.md`.
- What a review checks: the change does what was asked, `make check` passes, and every rule a project using the
  plugin must follow is in the plugin.
- Ready for review when: `make check` passes and every criterion has its proof or is listed under **Not done** in the PR.

## In production

Production is the user's own Claude Code sessions with the plugins. The evals and the tests are a separate environment, covered above.

- Seeing it used: the telemetry `docs/TELEMETRY.md` describes, all of which counts as production use. On the user's Mac, read `~/.claude/otel/*.jsonl`, where an event's `skill.name` names the skill that ran, and the session transcripts under `~/.claude/projects/`, which show what it did. Elsewhere, read the copies in `gs://sloptimizer-telemetry/`, with the access that doc gives. A transcript's `Base directory for this skill:` line holds the plugin's version, as in `sloptimizer/slopmaxx/0.11.0/skills/`. Cloud sessions and other people's use of the plugins never show there.
- Kept for: 30 days. A production check waits 21 days at most.
- Running `verify`: by hand.

## Blind spots

- `bootstrap` has no smoke case: it works through its files with the user. Its questions, such as the offer to schedule `verify` and what runs leave behind, are checked only by a live session.
- No smoke case answers a question: an eval session has no `AskUserQuestion` tool, so the `deliver` cases check the questions written out in the message and a request that accepts every recommendation. Asking them one at a time and acting on separate answers is checked only by a live session.
- `agy-review` has no smoke case that runs the real `agy`: `claude plugin eval` runs shell commands in a sandbox that can't read the home folder or open a local port, and `agy` needs both to sign in and start. Its one case, `agy-review-quota`, replays a captured `agy` quota error through a stand-in, so a review that succeeds is checked only by a live run.
- The `deliver` cases merge on the local forge and deploy through a stand-in CLI that always succeeds, so a failed deploy, a rollback and a review that comes back after a push are checked only by a live run.
- The `verify` cases read a usage log and a deploy log in local files, so evidence behind a real analytics, log or database tool is checked only by a live run.
- The `release` cases publish to the local forge and a stand-in CLI, so a release step that fails, and this repo's own `docs/RELEASE.md`, are checked only by a real release.
- The `research-ephemeral` cases can't see a file left outside the project, a worktree, or a branch by another name than the project's own, and none stops halfway, so what an ephemeral run leaves there is checked only by reading a kept run folder.
- Smoke cases never reach a real tracker or forge, and no grader runs the code a skill wrote. A tracker that moves a card by itself is a stand-in, in `bugfix-board-automation`, so when Linear really acts, and that its setting stops it, is checked only by real use.
- The `cleanup` case works on clones and on kinds of leftovers its own docs make up, listed and removed by a stand-in command: the eval's sandbox keeps `.git/worktrees` read-only, so removing real worktrees, containers or volumes is checked only by a live run.
- Smoke runs once on one model unless asked otherwise, without a run of plain Claude Code to compare with.

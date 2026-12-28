# Sloptimizer

Claude Code plugins under `plugins/`, listed by the `sloptimizer` marketplace in
`.claude-plugin/`.

- **`plugins/<plugin>/`** — one plugin: its manifest, skills and agents.
- **eval/** — the evals, which call models: `smoke/`, one case per skill, `swepro/`, the SWE-bench Pro comparison, and `results/`, its report for each plugin version.
- **scripts/** — repo tooling, run through the `Makefile`; `telemetry/` holds what the telemetry facts are computed with.
- **.claude/skills/** — skills for working on this repo, shipped in no plugin: `telemetry-audit` studies how the plugins behaved.
- **test/** — static tests.
- **telemetry/** and **terraform/** — the laptop's telemetry collector and GCS sync, and the GCP project they ship to.
- **docs/** — architecture, design, git, board, card templates, spikes.
- **library/** — persistent store of research and knowledge; evidence, never implementation authority.

`make help` lists the targets. `make lint` runs every static check and the
pre-commit hook runs it; `make test` runs the unit tests; `make check` is what CI
runs; `make smoke` and `make eval` call models.

## Rules

- Work on `master` in the root checkout: create no branch or worktree, and commit
  only when the user asks. Only a request for work that ends in a PR, such as a
  build or a bug fix, creates a branch in its own worktree.
- Write TypeScript, not JavaScript, wherever the runtime allows it.
- Release only when the user asks, by the steps in `docs/RELEASE.md`. A
  plugin's `version` changes only in a release.
- Run a check that calls models only when the user asks. A build request
  with a criterion that needs one counts as asking, and so does a request for a
  release, which runs the full eval.
- A rule that governs what happens in a project using a plugin must be encoded
  where that project gets it: the skill, agent or reference under `plugins/`.
  `docs/` explains a rule; it never enforces one, because a project using the
  plugin never sees it.
- In skills, agents and references, state the behaviour you want, not what to
  avoid; a prohibition puts the unwanted behaviour in context. Keep a "don't"
  only for a hard guardrail with no positive form, and pair it with the
  target.

## Where to look

Read a file when the task reaches what it covers:

- `docs/GIT.md` — before creating a branch or worktree, committing, pushing or
  opening a PR: naming, isolation, commit convention, PR commands, what agents
  never do in git.
- `docs/BOARD.md` — before reading, filing, updating or moving a Linear card:
  the bindings, card types and which moves belong to the user.
- `docs/templates/<type>.md` — before writing a card of that type: its fields,
  layout and checklist.
- `docs/RELEASE.md` — before releasing a plugin: the steps, what waits for the
  user, and what a failure leaves. `docs/CHANGELOG.md` holds each version's
  changes; only a release writes to it.
- `docs/VALIDATION.md` — before calling a change done, or when adding an eval case:
  the checks, how each kind of change is validated and proven, and review.
- `docs/ARCHITECTURE.md` — when changing how plugins, skills or agents are built,
  or what they read from a project.
- `docs/DESIGN.md` and `docs/BEST_PRACTICES.md` — before writing or changing a
  skill, agent or reference, and again to check the change before calling it
  done: the principles they are designed against, and the outside rules, by id,
  to check the wording against.
- `docs/TELEMETRY.md` — when changing, installing or reading the telemetry: how
  Claude Code's telemetry and transcripts reach the GCS bucket, how to check it,
  and how a window of it becomes facts.
- `library/_meta/librarian.md` — before adding to or answering from the library:
  its conventions.

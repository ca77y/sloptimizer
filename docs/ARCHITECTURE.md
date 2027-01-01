# Architecture

How the repo and its plugins are built. The principles they are designed against are in [`DESIGN.md`](DESIGN.md), and the rules that always apply are in the root `AGENTS.md`.

## Distribution

- The repo is the `sloptimizer` Claude Code marketplace, listed in `.claude-plugin/marketplace.json`. The plugins are written for Claude Code and installed only through it, so a skill can rely on its plugin's agents and on Claude Code's own features.
- Each plugin is a folder under `plugins/` with its manifest in `.claude-plugin/plugin.json`, its skills in `skills/`, and its agents in `agents/`. It ships no eval cases; those live in `eval/`.
- `slopmaxx` takes work from an idea to production: `shape` and `split` write cards, `plan` writes the plan for a long build, `build` and `bugfix` open pull requests, `deliver` merges and deploys them, `release` publishes a version, `verify` checks in production that merged work does what it should, `fold` carries what still holds from the plans and specs of merged builds into the project's docs. `gslop` holds `agy-review` on its own, so a project installs the Antigravity dependency only when it wants that review.

## Skills and agents

- A skill is an entry point: `skills/<name>/SKILL.md`, with `name` equal to the folder and a `description` that says when to use it. Its `references/` hold what only the skill needs, such as `split`'s bar for its parts or `build`'s spec template, and `resources/` hold files it copies into a project, such as `bootstrap`'s templates for project files.
- The model starts a skill when a request matches its description, and the user can start it by typing its name, so a person asking in plain words and an autonomous session with no one to type a command get the same skill. `bootstrap` is the exception: it sets `disable-model-invocation`, so only the user starts it, because it sets a project up together with the user.
- A skill may name another skill for the user to run next, as `split` names `shape`, and `shape` suggests `split` or `plan`. No agent holds the `Skill` or `Agent` tool, so an agent starts neither.
- `agy-review`, the only skill in `gslop`, is the one skill that reaches outside Claude Code: it runs Google's Antigravity CLI, `agy`, headless, so the review comes from a different tool and model. It is a skill, not an agent, because `agy` is already the independent reviewer and judging its findings needs the main session's context. It needs `agy` installed and signed in on the user's machine, and reports when it isn't.
- The main session does the work. An agent exists only where independence or a clean context is the point, and each skill decides when to dispatch it:

| Agent       | Model  | Does                                                                                                                       | Dispatched by                             |
| ----------- | ------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `qa`        | opus   | reproduces a bug from the report alone, or checks a change against its card; writes only under `qa/` in the scratch folder | `build`, `bugfix`                         |
| `reviewer`  | sonnet | reviews a draft card, plan or document against a checklist; report-only                                                    | `shape`, `split`, `plan`, `spike`, `fold` |
| `librarian` | sonnet | answers from the existing library; read-only                                                                               | `ask`, `research`, `spike`                |
| `scout`     | sonnet | fetches sources for one sub-question and saves raw notes, in the library or a folder its brief names                       | `research`, `spike`                       |
| `scribe`    | sonnet | writes and revises wiki pages from raw notes, with the index and taxonomy                                                  | `research`                                |
| `clerk`     | sonnet | checks pages or an answer against their citations; report-only                                                             | `research`, `ask`, `spike`                |

- Every agent but `scout` lists the tools it has. `scout` names the ones it lacks instead (edits, other agents and skills), so it can search and fetch with whatever web tools the session has, such as an MCP server's where the built-in ones are denied. That also gives it the session's other MCP tools.
- `scout` and `clerk` hold the shell, `scout` to search the library's raw notes and append to them, `clerk` to see which files a branch changed. A shell can write anywhere, so what an agent that holds one may write, `qa` included, is limited by its instructions alone. For `scout`, which reads the open web, that is a deliberate exception to rule X2 in [`BEST_PRACTICES.md`](BEST_PRACTICES.md).

## The project contract

A skill knows nothing about a project until it reads the project's own files, and treats them as ground truth. `bootstrap` writes them with the user; every other skill only reads them, except `fold`, which may edit them, like any durable doc, in a pull request the user reviews.

| File                 | What the skills read from it                                                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/BOARD.md`      | how the tracker is reached, each operation's binding, the card types, statuses, when a card moves to each, and the labels that say whether merged work is proven    |
| `docs/templates/`    | one template per card type: tracker fields in frontmatter, the description layout, the bar before writing, the checklist                                            |
| `docs/GIT.md`        | how each run's work is isolated, what runs leave behind, branches, commits, pushes, PRs, merging, deploying, telling a change is live, and restrictions             |
| `docs/RELEASE.md`    | the steps of a release, in order, which of them wait for the user, and what to do when one fails; `release` follows it                                              |
| `docs/VALIDATION.md` | the checks, how to run the app per workspace, how each kind of change is validated and proven, review, where production use can be seen and how often `verify` runs |
| `docs/AGENTS.md`     | which docs say how the product works now, and which are records of one build or question                                                                            |
| the architecture doc | the rules a card must fit, wherever the root `AGENTS.md` or `CLAUDE.md` points; `shape` checks each card against them                                               |
| `library/`           | the persistent store of research and knowledge, by the conventions in `library/_meta/librarian.md`                                                                  |

- `research` saves what it finds in the library, except in an `ephemeral` run, which the user asks for and which leaves nothing behind. Its scouts still write notes, in a scratch folder, because the `clerk` needs something to check the answer against.
- What production should show travels on the card, because the run that built the change is gone by the time anyone uses it: `build` and `bugfix` comment a production check, `deliver` labels the merged card `Unverified`, and `verify` replaces that with `Verified` or files a bug. The labels sit beside the status, so `Done` keeps meaning merged.
- `cleanup` names no kind of thing to clean up: projects differ in what their runs create, so `docs/GIT.md` lists each kind with how to find it, tell whose it is and remove it, and `bootstrap` works that list out with the user. What the list leaves out is neither removed nor reported.
- Old background sessions are the one kind `bootstrap` proposes in every project, because Claude Code never expires them. Their entry asks more than `claude rm` does, which also takes a worktree whose commits are pushed but not merged. To find that worktree it reads Claude Code's own `jobs/<id>/state.json`, which Anthropic doesn't call stable, because `claude agents --json` stops naming the worktree once the session's process has ended.
- `shape` reads the project's docs, library and code as they stand on the default branch, whatever branch the checkout is on, because a card is built from there.
- The plugin carries no project rules, no card templates and no defaults of its own. Every skill but `bootstrap` runs in a project `bootstrap` has set up, and takes these files as given.
- Because the rules live in the project's files, an eval's scaffold can declare its own: the smoke cases and the SWE-bench setup have runs work on a branch in the checkout, without a worktree.

## Source of truth

- The code is the only source of truth for how a project behaves now. Cards, findings and library pages record intent or what was known when written, so every skill reads the code it touches when it starts.
- A card holds why and what, never how: no code locations, and no description of how the code works now.
- The how of one build is committed on its branch and merges with its pull request, as two documents. A plan, under `docs/plans/`, is what the user reviewed: behaviour and decisions, with no source file or line. A spec, under `docs/specs/`, is how `build` carried it out; `build` writes one for every change of more than one slice, planned or not. During the build the plan records only which slices are done and which decisions were replaced, and the spec holds the rest of the progress, so a stopped build resumes from its branch.
- That a merged plan or spec is a record, not a durable doc, is said once, in the project's `docs/AGENTS.md`, not in each file. One that is on the default branch belongs to a merged build, so `plan` and `build` never take it for the one to work on.
- `fold` ends that record: in one pull request it moves what still holds into the durable docs, correcting them where they are wrong, and removes every plan and spec on the default branch. The code is the source of truth, so a decision it no longer follows is dropped, not restored.
- `qa` gets the plan as the user reviewed it, whole, and nothing the build added, so it judges the change by what was agreed. The evidence for having a plan at all is in [`spikes/smr-507-plan-skill-for-long-tasks.md`](spikes/smr-507-plan-skill-for-long-tasks.md); that spike proposed deleting the plan and using it as the spec, which the rules here replace.

## Tooling

- Repo tooling is TypeScript run directly by Node 26, under `scripts/` and `eval/`, with static tests in `test/`. The `Makefile` is the entry point; `make help` lists the targets.
- `claude plugin eval` reads cases from inside a plugin, so `make smoke` copies the plugin and the cases into a temporary folder first. What each check and eval does is in [`VALIDATION.md`](VALIDATION.md).

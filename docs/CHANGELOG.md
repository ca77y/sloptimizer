# Changelog

What each released plugin version changed, newest first. The changelog starts at the versions below; for anything older, see the git history.

## slopmaxx 0.14.0 (2026-12-31)

- `build` and `deliver` can be started with nothing after the command. `build` takes the card or change the conversation settled on, and asks when there is none or several fit. `deliver` takes the pull request the conversation opened or is about, otherwise the current branch's, and asks when several fit. Both say which one they took before going on ([ea101a7](https://github.com/ca77y/sloptimizer/commit/ea101a7)).
- Released without the full eval, at the maintainer's request.

## slopmaxx 0.13.0 (2026-12-29)

- `research` can now run as `ephemeral`: it answers in the conversation, from new sources and checked by a clerk, and leaves no file, branch, pull request or board change. Start it with `/slopmaxx:research ephemeral <question or card>`, or ask in plain words for research that saves nothing. The default, `persistent`, works as before ([#35](https://github.com/ca77y/sloptimizer/pull/35)).
- Released without the full eval, at the maintainer's request.

## slopmaxx 0.12.0 (2026-12-28)

- `bootstrap` writes a `CLAUDE.md` holding `@AGENTS.md` beside each `AGENTS.md`, so Claude Code loads it, and no longer points one `AGENTS.md` to another. Run it again in projects that are already set up ([d88a334](https://github.com/ca77y/sloptimizer/commit/d88a334)).
- Released without the full eval, at the maintainer's request.

## slopmaxx 0.11.0 (2026-12-28)

- `build` is the new name of `deliver`: it takes a card or a described change to a reviewed pull request ([#25](https://github.com/ca77y/sloptimizer/pull/25)).
- `deliver` now takes a pull request to production: it asks you about each point the pull request leaves open, then merges it and deploys the code ([#23](https://github.com/ca77y/sloptimizer/pull/23), [#25](https://github.com/ca77y/sloptimizer/pull/25)).
- New `plan` skill: writes one plan for a large change that stays a single pull request, for you to review before an unattended `build`. `shape` files a complex request as one card and recommends `split` or `plan`, instead of splitting it by itself ([31001ef](https://github.com/ca77y/sloptimizer/commit/31001ef)).
- `build` commits its plan and spec with the pull request ([#31](https://github.com/ca77y/sloptimizer/pull/31)).
- New `fold` skill: moves what still holds in the plans and specs of merged builds into the project's docs, and removes the old files, in one pull request ([#32](https://github.com/ca77y/sloptimizer/pull/32)).
- New `verify` skill: checks merged cards against real production use, and marks each one `Verified` or files a bug. `build` and `bugfix` comment on the card what production should show ([#27](https://github.com/ca77y/sloptimizer/pull/27)).
- New `release` skill: releases a version by the steps in the project's `docs/RELEASE.md` ([#26](https://github.com/ca77y/sloptimizer/pull/26)).
- `cleanup` clears everything the project's docs say a run leaves behind, not only workspaces, and moves the cards of merged pull requests to the merged status ([#30](https://github.com/ca77y/sloptimizer/pull/30)).
- No skill reserves card moves or merging for you any more ([#29](https://github.com/ca77y/sloptimizer/pull/29)).
- `spike` records every measurement's command and output in its findings ([#22](https://github.com/ca77y/sloptimizer/pull/22)).
- `bootstrap` sets up what the new skills read, and proposes removing a rule that a project's docs state twice. Run it again in projects that are already set up ([#25](https://github.com/ca77y/sloptimizer/pull/25), [#26](https://github.com/ca77y/sloptimizer/pull/26), [#27](https://github.com/ca77y/sloptimizer/pull/27), [#30](https://github.com/ca77y/sloptimizer/pull/30), [#33](https://github.com/ca77y/sloptimizer/pull/33)).

## gslop 0.4.2 (2026-12-28)

- `agy-review` refers to slopmaxx's `build` and `bugfix` runs, after the rename of `deliver` to `build` ([#25](https://github.com/ca77y/sloptimizer/pull/25)).

## slopmaxx 0.10.0 (2026-12-23)

- `deliver` builds a change that one test proves straight from the card, without writing a spec first ([#20](https://github.com/ca77y/sloptimizer/pull/20)).
- `bugfix` makes the changes outside the repo that can be undone, and leaves each one that can't to you, with the exact commands ([#19](https://github.com/ca77y/sloptimizer/pull/19)).
- `spike` runs its experiments on local or throwaway resources only, unless the card or you ask for a shared system, and its findings list the shared systems it touched ([#21](https://github.com/ca77y/sloptimizer/pull/21)).
- `spike` names every card its answer changes, comments on it and reshapes it, and `shape` blocks the cards that wait for a spike's answer ([#17](https://github.com/ca77y/sloptimizer/pull/17)).
- `deliver`, `bugfix`, `research` and `spike` check that the card is still In Review a few seconds after moving it, and move it again when the tracker's own automation moved it back ([#16](https://github.com/ca77y/sloptimizer/pull/16)).
- The `scout` and `clerk` agents can run shell commands ([#18](https://github.com/ca77y/sloptimizer/pull/18)).

## gslop 0.4.1 (2026-12-21)

- `agy-review` says when agy's usage quota has stopped a review and when the quota resets, and doesn't run agy again ([#6](https://github.com/ca77y/sloptimizer/pull/6)).

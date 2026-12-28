# Changelog

What each released plugin version changed, newest first. Each plugin has its own version. A release writes its entry, as [`RELEASE.md`](RELEASE.md) says. The changelog starts at the versions below; for anything older, see the git history.

## slopmaxx 0.10.0 (2026-12-23)

- `deliver` builds a change that one test proves straight from the card, without writing a spec first ([#20](https://github.com/ca77y/sloptimizer/pull/20)).
- `bugfix` makes the changes outside the repo that can be undone, and leaves each one that can't to you, with the exact commands ([#19](https://github.com/ca77y/sloptimizer/pull/19)).
- `spike` runs its experiments on local or throwaway resources only, unless the card or you ask for a shared system, and its findings list the shared systems it touched ([#21](https://github.com/ca77y/sloptimizer/pull/21)).
- `spike` names every card its answer changes, comments on it and reshapes it, and `shape` blocks the cards that wait for a spike's answer ([#17](https://github.com/ca77y/sloptimizer/pull/17)).
- `deliver`, `bugfix`, `research` and `spike` check that the card is still In Review a few seconds after moving it, and move it again when the tracker's own automation moved it back ([#16](https://github.com/ca77y/sloptimizer/pull/16)).
- The `scout` and `clerk` agents can run shell commands ([#18](https://github.com/ca77y/sloptimizer/pull/18)).

## gslop 0.4.1 (2026-12-21)

- `agy-review` says when agy's usage quota has stopped a review and when the quota resets, and doesn't run agy again ([#6](https://github.com/ca77y/sloptimizer/pull/6)).

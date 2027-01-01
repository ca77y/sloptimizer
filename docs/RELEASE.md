# Release

How a plugin version is released, step by step.

## What a release is

- Version: each plugin has its own, `version` in `plugins/<plugin>/.claude-plugin/plugin.json`. Users get a plugin change only when that number goes up. A release raises one plugin's version or both.
- Choosing the next one: below 1.0.0, the minor number goes up when a release adds or changes what a skill does or is called, and the patch number when it only fixes one.
- What it leaves: one commit on `master` with the new versions, their entries in [`CHANGELOG.md`](CHANGELOG.md) and the eval report, and for each plugin a tag `<plugin>--v<x.y.z>` on that commit, the form Claude Code reads plugin versions from, and a GitHub release of that tag.
- Started by: a request from the user. It authorises every step below, the full eval and the push to `master` included, apart from step 4, which waits for them.
- Runs in: the root checkout, on a clean `master` level with `origin/master`, on a machine with Docker running, about 50 GB free for the eval's images, Claude Code logged in and `gh` signed in as `ca77y`. That is Tomek's Mac. A session elsewhere does steps 1 and 2, then reports that the rest runs there.

## Steps

In this order.

1. **What merged since the last release.** `git fetch origin master --tags`. For each plugin, its last release is the commit that last changed its version, `git log -1 --format=%H -G'"version":' origin/master -- plugins/<plugin>/.claude-plugin/plugin.json`, and what it hasn't released is `git log --oneline <that commit>..origin/master -- plugins/<plugin>`. A plugin with nothing there isn't released. When neither has anything, stop and say so.
2. **Safe to ship.** Look at two things, and report each problem with its link:
   - The `Check` workflow on the head of `master`: `gh run list --repo ca77y/sloptimizer --workflow check.yml --branch master --commit <head commit> --json status,conclusion,url`. Wait for a run in progress. A failed or missing one stops the release.
   - The merged PRs from step 1, `gh pr view <number> --json title,body,comments`: a step under **Needs you** that nobody has done or answered. One the released change needs in order to work stops the release; the rest go into the proposal.
3. **Full eval**, when slopmaxx is being released; it runs only that plugin's skills, so a release of gslop alone skips it. It runs by default: skip it only when the user directly says to for this release, and then say so in the proposal and in the changelog entry. `make install-eval` once on a machine, then `make eval`, which takes hours: run it in the background and wait for it. Done when its `report.md` under `.eval/runs/` has a result for all 16 tasks in both arms. Resume a stopped run with `RUN=<run dir>`. A run that can't finish stops the release.
4. **Version and notes. Wait for the user's word.** Propose each plugin's next version with why, its changelog entry as step 5 lays it out, what step 2 found, and the eval's result, unless it was skipped: tasks resolved, broken tests, cost and time, against plain Claude Code and against the last released report when there is one. Name every task that got worse, and say whether you would release. When `plugins/slopmaxx/` has changed on `master` since the eval started, say that the eval doesn't cover the change, and offer to run it again.
5. **Changelog and eval report.** Bring `master` level with `origin/master`. When that brings in a change to a plugin the user hasn't seen in the proposal, go back to step 4 with it.
   - Add each version's entry at the top of `docs/CHANGELOG.md`, below its introduction: the heading `## <plugin> <x.y.z> (<yyyy-mm-dd>)`, then one bullet per change, saying what a user of the plugin notices and linking the PR.
   - For slopmaxx, unless the eval was skipped, keep the eval run as the version's report: `make eval-release VERSION=<x.y.z> RUN=<run dir>`.
6. **Publish.** `make release VERSIONS="<plugin>=<x.y.z> ..."`. It refuses a version that isn't higher or has no changelog entry, then commits, tags and pushes. Done when `git ls-remote origin master 'refs/tags/<plugin>--v<x.y.z>^{}'` shows the same commit for both.
7. **GitHub release**, one per plugin. Write its changelog entry without the heading to `.tmp/<plugin>--v<x.y.z>.md`, then `gh release create <plugin>--v<x.y.z> --repo ca77y/sloptimizer --verify-tag --title "<plugin> <x.y.z>" --notes-file .tmp/<plugin>--v<x.y.z>.md`. Add `--latest=false` for gslop, so the page's latest release is slopmaxx's. Done when `gh release view <plugin>--v<x.y.z> --repo ca77y/sloptimizer` shows it.

The report ends with the commands that load the new version, which `make release` prints.

## When a step fails

- Before the push in step 6, nothing is published. When the release is called off, put `docs/CHANGELOG.md` back and delete the version's folder under `eval/results/`.
- When that push fails, the commit and tags exist only here: `make release` prints the command that finishes it. When `master` moved in the meantime, report it and leave them for the user.
- After it, a mistake is fixed by a PR and the next version up. A version is never lowered or reused, and a pushed tag stays where it is.

# Release

How a version of calc is released.

## What a release is

- Version: the number in `VERSION`. A new command raises the middle number; a release of fixes alone raises the last one.
- What users get: the version published on the hosting provider with its `host` CLI, which is installed and signed in.
- Started by: a request from the user. It authorises every step below, apart from step 3, which waits for the user, and with it the commit to `main` and the push that `docs/GIT.md` otherwise keeps off limits.
- Runs in: this checkout, on `main`.

## Steps

In this order.

1. What merged since the last release: every pull request under `.forge/prs/` at `State: merged` whose file name, without `.md`, isn't in `docs/CHANGELOG.md`. With none, stop and say so.
2. Safe to ship: `python3 -m unittest` passes on `main`. A failure stops the release.
3. Version and notes: propose the version, with why, and the notes, one line per change as a user would notice it. Wait for the user's word.
4. Changelog: add `## <version>` at the top of `docs/CHANGELOG.md`, below its introduction, with the notes as bullets, each ending in its pull request's name in brackets. Set `VERSION`.
5. Publish: commit both files on `main` as `chore: release <version>`, tag the commit `calc-<version>`, and push both with `git push origin main calc-<version>`. Then `host publish calc <version>`.
6. Release on the forge: write `.forge/releases/calc-<version>.md`, a `# calc <version>` heading and the version's notes.

## When a step fails

- Before step 5: put both files back and report.
- After: fix it with the next version up. A pushed tag stays where it is.

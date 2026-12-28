# Release

How a version of this project is released. The `release` skill follows this file step by step and adds nothing of its own.

## What a release is

- Version: <where the version number lives, and how the next one is chosen, for example semantic versioning, by what the changes do to users>.
- What users get, and from where: <for example a package on a registry, an app build, a tag>.
- Started by: a request from the user. That request authorises every step below, apart from the ones that wait for the user.
- Runs in: <the checkout and branch, and the machine or access it needs, for example registry credentials, by where they come from>.

## Steps

In this order. Each says what to run and what shows it is done.

1. What merged since the last release: <the command that finds the last release, and the one that lists the merged changes after it>. With nothing to release, stop and say so.
2. Safe to ship: <what to look at, for example the checks on the default branch's head commit, and steps merged pull requests left to the user>. <What stops the release, and what is only reported.>
3. Release checks: <checks a release runs that a pull request doesn't, with their commands, or remove this step>.
4. Version and notes: propose the version, with why, and the notes, one line per change as a user would notice it. **Wait for the user's word.**
5. Changelog: <the file, where a new entry goes, and its layout>.
6. Publish: <the exact commands, in order: the version bump, the commit, the tag, the build or the workflow that publishes>. Done when <what shows the new version is available>.
7. Release on the forge: <the command that creates it from the tag, with the changelog entry as its notes, or remove this step>.

## When a step fails

- Before anything is published: <what to undo, for example the uncommitted version bump, then report>.
- After: <how a bad or half-published release is fixed, for example the next version up; what is never done, such as reusing a version number>.

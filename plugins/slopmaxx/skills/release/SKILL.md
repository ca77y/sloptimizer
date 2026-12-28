---
name: release
description: Releases a new version of the project, by the steps its own docs/RELEASE.md describes. Use when asked to release, cut a release, publish a version or ship what has merged since the last one.
---

# Release

Your output is a version users can get, made exactly as this project makes one. Read `docs/RELEASE.md` first: it holds every step, and this skill adds none. Read `docs/GIT.md` too, for how the repo and the forge are reached. When the project has no `docs/RELEASE.md`, stop and say that `bootstrap` writes it with the user.

Follow the steps in the order the file gives them, each as written, and go on to the next once the one before has done what it is for, shown by its output.

- **What the request covers:** the request to release is the user's word for every step in the file, so run them without asking again. Where the file waits for the user, end with what they need to decide, and carry on from their reply. An answer the request already gives, such as the version, counts.
- **When a step fails, or finds that the release shouldn't go on:** stop there and do what the file says for it. Publish nothing past that point.
- **When an earlier run stopped partway:** find what it already did, and carry on from the first step that isn't done.

## Report

Lead with the version that is out, and what shows it, or with where the release stopped and why. Then give what it holds, with links to what was published, and anything left to the user, with the exact command.

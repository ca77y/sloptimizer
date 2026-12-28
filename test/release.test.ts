// `make release`, run in a scratch copy of the repo: its Makefile and release script, two plugins, a changelog, and a local bare
// remote as `origin`. It never runs against this repo or its remote.
//
// The make and git on the developer's or CI's own PATH run it, as `make test` does.
/* eslint-disable sonarjs/no-os-command-from-path */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";

import { ROOT } from "./repo.ts";

const scratch: string[] = [];
after(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

/** Git with no user or system config, so the developer's own settings can't change a run. */
const ENV = {
  ...process.env,
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_AUTHOR_NAME: "test",
  GIT_AUTHOR_EMAIL: "test@example.com",
  GIT_COMMITTER_NAME: "test",
  GIT_COMMITTER_EMAIL: "test@example.com",
};

const git = (dir: string, ...args: string[]): string => {
  const run = spawnSync("git", args, { cwd: dir, encoding: "utf8", env: ENV });
  assert.equal(run.status, 0, `git ${args.join(" ")}: ${run.stderr}`);
  return run.stdout.trim();
};

const manifest = (name: string, version: string): string =>
  `${JSON.stringify({ name, version, description: `The ${name} plugin.`, license: "MIT" }, null, 2)}\n`;

const CHANGELOG = "docs/CHANGELOG.md";

/** A repo on master with plugins `alpha` 0.3.0 and `beta` 1.2.9, pushed to a bare remote; returns its folder. */
function scratchRepo(): string {
  const base = mkdtempSync(path.join(os.tmpdir(), "release-"));
  scratch.push(base);
  const remote = path.join(base, "remote.git");
  const repo = path.join(base, "repo");
  git(base, "init", "--quiet", "--bare", "--initial-branch=master", remote);
  git(base, "init", "--quiet", "--initial-branch=master", repo);
  mkdirSync(path.join(repo, "scripts"));
  cpSync(path.join(ROOT, "Makefile"), path.join(repo, "Makefile"));
  cpSync(path.join(ROOT, "scripts/release.ts"), path.join(repo, "scripts/release.ts"));
  for (const [name, version] of [
    ["alpha", "0.3.0"],
    ["beta", "1.2.9"],
  ] as const) {
    mkdirSync(path.join(repo, `plugins/${name}/.claude-plugin`), { recursive: true });
    writeFileSync(path.join(repo, `plugins/${name}/.claude-plugin/plugin.json`), manifest(name, version));
  }
  mkdirSync(path.join(repo, "docs"));
  writeFileSync(path.join(repo, CHANGELOG), "# Changelog\n\n## beta 1.2.9 (2026-01-01)\n\n- An old change.\n");
  git(repo, "add", ".");
  git(repo, "commit", "--quiet", "-m", "seed");
  git(repo, "remote", "add", "origin", remote);
  git(repo, "push", "--quiet", "-u", "origin", "master");
  return repo;
}

/** Writes a changelog entry for each version of a `VERSIONS` value, as a release does before `make release`. */
function writeEntries(repo: string, versions: string): void {
  const entries = versions.split(" ").map((v) => `## ${v.replace("=", " ")} (2026-01-02)\n\n- A change.\n\n`);
  const file = path.join(repo, CHANGELOG);
  writeFileSync(
    file,
    readFileSync(file, "utf8").replace("## beta 1.2.9", () => `${entries.join("")}## beta 1.2.9`),
  );
}

/** `make release` with the changelog entries its versions need already written. */
function release(repo: string, versions: string) {
  writeEntries(repo, versions);
  return makeRelease(repo, versions);
}

/** The commit a tag points at on the remote, or nothing when the remote has no such tag. */
const remoteTag = (repo: string, tag: string): string =>
  git(repo, "ls-remote", "origin", `refs/tags/${tag}^{}`).split("\t", 1)[0] ?? "";

const makeRelease = (repo: string, versions: string) =>
  spawnSync("make", ["--no-print-directory", "release", `VERSIONS=${versions}`], {
    cwd: repo,
    encoding: "utf8",
    env: ENV,
  });

/** The files and lines the newest commit changed under plugins/, as `git show` prints them. */
const lastChange = (repo: string): string[] =>
  git(repo, "show", "--format=", "--unified=0", "HEAD", "--", "plugins")
    .split("\n")
    .filter((l) => /^[+-]/.test(l));

const versionOf = (repo: string, plugin: string): unknown =>
  (
    JSON.parse(readFileSync(path.join(repo, `plugins/${plugin}/.claude-plugin/plugin.json`), "utf8")) as {
      version: unknown;
    }
  ).version;

test("releasing one plugin leaves one new commit on master, pushed and tagged, that changes only its version and the changelog", () => {
  const repo = scratchRepo();
  const seed = git(repo, "rev-parse", "HEAD");
  const run = release(repo, "alpha=0.4.0");
  assert.equal(run.status, 0, run.stderr);
  assert.equal(git(repo, "rev-parse", "HEAD~1"), seed, "one new commit");
  assert.equal(git(repo, "rev-parse", "origin/master"), git(repo, "rev-parse", "HEAD"), "pushed");
  assert.equal(git(repo, "--git-dir=../remote.git", "rev-parse", "master"), git(repo, "rev-parse", "HEAD"));
  assert.deepEqual(lastChange(repo), [
    "--- a/plugins/alpha/.claude-plugin/plugin.json",
    "+++ b/plugins/alpha/.claude-plugin/plugin.json",
    '-  "version": "0.3.0",',
    '+  "version": "0.4.0",',
  ]);
  assert.equal(versionOf(repo, "alpha"), "0.4.0");
  assert.equal(git(repo, "log", "-1", "--format=%s"), "chore: release alpha 0.4.0");
  assert.equal(git(repo, "status", "--porcelain"), "", "clean");
  assert.deepEqual(git(repo, "show", "--name-only", "--format=", "HEAD").split("\n"), [
    CHANGELOG,
    "plugins/alpha/.claude-plugin/plugin.json",
  ]);
  assert.equal(remoteTag(repo, "alpha--v0.4.0"), git(repo, "rev-parse", "HEAD"), "tagged");
  assert.equal(git(repo, "tag", "--list"), "alpha--v0.4.0", "one tag");
});

test("releasing two plugins leaves one new commit, pushed, that changes only their two versions, with a tag for each", () => {
  const repo = scratchRepo();
  const seed = git(repo, "rev-parse", "HEAD");
  const run = release(repo, "beta=1.3.0 alpha=0.3.1");
  assert.equal(run.status, 0, run.stderr);
  assert.equal(git(repo, "rev-parse", "HEAD~1"), seed, "one new commit");
  assert.equal(git(repo, "--git-dir=../remote.git", "rev-parse", "master"), git(repo, "rev-parse", "HEAD"), "pushed");
  assert.deepEqual(lastChange(repo), [
    "--- a/plugins/alpha/.claude-plugin/plugin.json",
    "+++ b/plugins/alpha/.claude-plugin/plugin.json",
    '-  "version": "0.3.0",',
    '+  "version": "0.3.1",',
    "--- a/plugins/beta/.claude-plugin/plugin.json",
    "+++ b/plugins/beta/.claude-plugin/plugin.json",
    '-  "version": "1.2.9",',
    '+  "version": "1.3.0",',
  ]);
  assert.equal(git(repo, "log", "-1", "--format=%s"), "chore: release beta 1.3.0 and alpha 0.3.1");
  for (const tag of ["beta--v1.3.0", "alpha--v0.3.1"])
    assert.equal(remoteTag(repo, tag), git(repo, "rev-parse", "HEAD"), tag);
});

test("a version that is not higher than the plugin's current one is refused, and nothing is committed or changed", () => {
  // Compared as numbers, part by part: 1.2.10 is higher than 1.2.9, and 0.10.0 than 0.3.0.
  for (const versions of ["alpha=0.3.0", "alpha=0.2.9", "beta=1.2.8", "beta=0.9.9", "alpha=0.4.0 beta=1.2.9"]) {
    const repo = scratchRepo();
    const seed = git(repo, "rev-parse", "HEAD");
    const run = release(repo, versions);
    assert.notEqual(run.status, 0, `${versions}: refused`);
    assert.match(run.stderr, /not higher than/, versions);
    assert.equal(git(repo, "rev-parse", "HEAD"), seed, `${versions}: no commit`);
    assert.equal(git(repo, "--git-dir=../remote.git", "rev-parse", "master"), seed, `${versions}: nothing pushed`);
    assert.equal(git(repo, "status", "--porcelain", "--", "plugins"), "", `${versions}: no change`);
    assert.equal(git(repo, "tag", "--list"), "", `${versions}: no tag`);
  }
  const repo = scratchRepo();
  assert.equal(release(repo, "beta=1.2.10 alpha=0.10.0").status, 0, "numeric comparison");
});

test("a version with no changelog entry, or an empty one, is refused, and nothing is committed or changed", () => {
  // An entry for a longer version, 0.4.01, is not one for 0.4.0.
  for (const entry of ["", "## alpha 0.4.0 (2026-01-02)\n\n", "## alpha 0.4.01\n\n- A change.\n\n"]) {
    const repo = scratchRepo();
    const seed = git(repo, "rev-parse", "HEAD");
    const file = path.join(repo, CHANGELOG);
    writeFileSync(
      file,
      readFileSync(file, "utf8").replace("## beta 1.2.9", () => `${entry}## beta 1.2.9`),
    );
    const run = makeRelease(repo, "alpha=0.4.0");
    assert.notEqual(run.status, 0, `${entry}: refused`);
    assert.match(run.stderr, /no entry for alpha 0\.4\.0/, entry);
    assert.equal(git(repo, "rev-parse", "HEAD"), seed, `${entry}: no commit`);
    assert.equal(versionOf(repo, "alpha"), "0.3.0", `${entry}: no change`);
  }
});

test("a version whose tag already exists, here or on the remote, is refused", () => {
  for (const where of ["here", "remote"]) {
    const repo = scratchRepo();
    const seed = git(repo, "rev-parse", "HEAD");
    git(repo, "tag", "alpha--v0.4.0");
    if (where === "remote") {
      git(repo, "push", "--quiet", "origin", "alpha--v0.4.0");
      git(repo, "tag", "--delete", "alpha--v0.4.0");
    }
    const run = release(repo, "alpha=0.4.0");
    assert.notEqual(run.status, 0, `${where}: refused`);
    assert.match(run.stderr, /already exists/, where);
    assert.equal(git(repo, "rev-parse", "HEAD"), seed, `${where}: no commit`);
  }
});

test("the version's eval report goes into the release commit, and another version's stays out", () => {
  const repo = scratchRepo();
  for (const version of ["0.4.0", "0.5.0"]) {
    mkdirSync(path.join(repo, `eval/results/alpha-${version}`), { recursive: true });
    writeFileSync(path.join(repo, `eval/results/alpha-${version}/report.md`), "# Report\n");
  }
  const run = release(repo, "alpha=0.4.0");
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(git(repo, "show", "--name-only", "--format=", "HEAD").split("\n"), [
    CHANGELOG,
    "eval/results/alpha-0.4.0/report.md",
    "plugins/alpha/.claude-plugin/plugin.json",
  ]);
});

test("a push the remote refuses publishes neither the commit nor the tag, and the command it prints finishes it", () => {
  const repo = scratchRepo();
  const seed = git(repo, "rev-parse", "HEAD");
  const hook = path.join(repo, "../remote.git/hooks/update");
  mkdirSync(path.dirname(hook), { recursive: true });
  writeFileSync(hook, '#!/bin/sh\n[ "$1" != refs/heads/master ]\n', { mode: 0o755 });
  const run = release(repo, "alpha=0.4.0");
  assert.notEqual(run.status, 0, "the release fails");
  assert.equal(git(repo, "--git-dir=../remote.git", "rev-parse", "master"), seed, "no commit pushed");
  assert.equal(remoteTag(repo, "alpha--v0.4.0"), "", "no tag pushed");
  rmSync(hook);
  const finish = /run: git (.+)$/m.exec(run.stderr)?.[1] ?? "";
  git(repo, ...finish.split(" "));
  assert.equal(git(repo, "--git-dir=../remote.git", "rev-parse", "master"), git(repo, "rev-parse", "HEAD"));
  assert.equal(remoteTag(repo, "alpha--v0.4.0"), git(repo, "rev-parse", "HEAD"));
});

test("its output names the Claude Code commands that load the new version", () => {
  const run = release(scratchRepo(), "alpha=1.0.0");
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /\/plugin marketplace update sloptimizer/);
  assert.match(run.stdout, /\/reload-plugins/);
});

test("other changes in the working tree, staged or not, stay out of the release commit", () => {
  const repo = scratchRepo();
  writeFileSync(path.join(repo, "staged.txt"), "staged\n");
  git(repo, "add", "staged.txt");
  writeFileSync(path.join(repo, "plugins/beta/.claude-plugin/plugin.json"), manifest("beta", "9.9.9"));
  const run = release(repo, "alpha=0.4.0");
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(git(repo, "show", "--name-only", "--format=", "HEAD").split("\n"), [
    CHANGELOG,
    "plugins/alpha/.claude-plugin/plugin.json",
  ]);
  assert.equal(git(repo, "diff", "--cached", "--name-only"), "staged.txt", "still staged");
  assert.equal(git(repo, "diff", "--name-only"), "plugins/beta/.claude-plugin/plugin.json", "still changed");
});

test("a release whose commit fails, such as on a failing pre-commit hook, leaves the manifests as they were", () => {
  const repo = scratchRepo();
  const seed = git(repo, "rev-parse", "HEAD");
  mkdirSync(path.join(repo, ".hooks"));
  writeFileSync(path.join(repo, ".hooks/pre-commit"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
  git(repo, "config", "core.hooksPath", ".hooks");
  mkdirSync(path.join(repo, "eval/results/alpha-0.4.0"), { recursive: true });
  writeFileSync(path.join(repo, "eval/results/alpha-0.4.0/report.md"), "# Report\n");
  assert.notEqual(release(repo, "alpha=0.4.0 beta=1.3.0").status, 0, "the release fails");
  assert.equal(git(repo, "rev-parse", "HEAD"), seed, "no commit");
  assert.equal(versionOf(repo, "alpha"), "0.3.0", "alpha restored");
  assert.equal(versionOf(repo, "beta"), "1.2.9", "beta restored");
  assert.equal(git(repo, "status", "--porcelain", "--", "plugins"), "", "no change");
  assert.equal(git(repo, "diff", "--cached", "--name-only"), "", "nothing left staged");
  assert.equal(git(repo, "tag", "--list"), "", "no tag");
});

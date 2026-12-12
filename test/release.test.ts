// `make release`, run in a scratch copy of the repo: its Makefile and release script, two plugins, and a local bare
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
  git(repo, "add", ".");
  git(repo, "commit", "--quiet", "-m", "seed");
  git(repo, "remote", "add", "origin", remote);
  git(repo, "push", "--quiet", "-u", "origin", "master");
  return repo;
}

const release = (repo: string, versions: string) =>
  spawnSync("make", ["--no-print-directory", "release", `VERSIONS=${versions}`], {
    cwd: repo,
    encoding: "utf8",
    env: ENV,
  });

/** The files and lines the newest commit changed, as `git show` prints them. */
const lastChange = (repo: string): string[] =>
  git(repo, "show", "--format=", "--unified=0", "HEAD")
    .split("\n")
    .filter((l) => /^[+-]/.test(l));

const versionOf = (repo: string, plugin: string): unknown =>
  (
    JSON.parse(readFileSync(path.join(repo, `plugins/${plugin}/.claude-plugin/plugin.json`), "utf8")) as {
      version: unknown;
    }
  ).version;

test("releasing one plugin leaves one new commit on master, pushed, that changes only its version", () => {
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
});

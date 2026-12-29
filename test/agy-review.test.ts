// agy-review's script, run on a real repository with a stand-in for agy that edits files while it reviews.
//
// It runs with the sh and git on the developer's or CI's own PATH, as `make test` does.
/* eslint-disable sonarjs/no-os-command-from-path */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";

import { ROOT } from "./repo.ts";

const SCRIPT = path.join(ROOT, "plugins/gslop/skills/agy-review/scripts/review.sh");

const scratch: string[] = [];
after(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

function sh(cwd: string, script: string, env: NodeJS.ProcessEnv = {}): string {
  const run = spawnSync("sh", ["-ec", script], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, ...env },
  });
  assert.equal(run.status, 0, `${script}\n${run.stderr}`);
  return run.stdout.trim();
}

/**
 * A worktree on a branch behind its base, with a committed, a staged, an unstaged and an untracked change, and a
 * stand-in agy, which records the change it was given, edits the workspace as the run would, then edits its own folder.
 */
function project() {
  const dir = mkdtempSync(path.join(os.tmpdir(), "agy-review-test-"));
  scratch.push(dir);
  const at = (...parts: string[]): string => path.join(dir, ...parts);
  for (const folder of ["root", "bin", "tmp"]) mkdirSync(at(folder));
  sh(
    at("root"),
    `git init -q -b main
    git config user.email t@example.com
    git config user.name t
    (echo .tmp/; echo .env) > .gitignore
    echo base | tee committed staged unstaged shared > /dev/null
    git add -A && git commit -qm seed
    git worktree add -q ../workspace -b feat/x
    echo later > later && git add -A && git commit -qm later
    cd ../workspace
    echo changed > committed && git commit -qam change
    echo changed > staged && git add staged
    echo changed > unstaged
    echo changed > ":(top) untracked"
    echo secret > .env
    mkdir -p .tmp/agy-review && echo "the request" > .tmp/agy-review/request.md`,
  );
  writeFileSync(
    at("bin/agy"),
    `#!/bin/sh
    printf '%s\\n' "$@" > "$DIR/args"
    pwd > "$DIR/cwd"
    cat agy-review-request.md > "$DIR/request"
    echo run | tee "$DIR/workspace/shared" "$DIR/workspace/run-only" > /dev/null
    git diff --name-only base > "$DIR/reviewed"
    git status --porcelain > "$DIR/status"
    cat shared > "$DIR/shared"
    ls -A > "$DIR/files"
    [ -z "$EDITS" ] || { echo reviewer | tee shared "reviewer only" > /dev/null; git add shared; git commit -qm reviewer; }
    echo '{"status":"SUCCESS"}'
    echo log >&2
    exit "\${STATUS:-0}"
`,
  );
  chmodSync(at("bin/agy"), 0o755);
  const env = {
    DIR: dir,
    GIT_CONFIG_GLOBAL: os.devNull,
    TMPDIR: at("tmp"),
    PATH: `${at("bin")}:${process.env["PATH"] ?? ""}`,
  };
  const out = at("workspace/.tmp/agy-review");
  return {
    copy: () => sh(at("workspace"), `sh '${SCRIPT}' copy main .tmp/agy-review`, env),
    review: (copy: string, more: NodeJS.ProcessEnv = {}, ...args: string[]) =>
      spawnSync("sh", [SCRIPT, "review", copy, ".tmp/agy-review", ...args], {
        cwd: at("workspace"),
        encoding: "utf8",
        env: { ...process.env, ...env, ...more },
      }),
    workspace: (command: string): string => sh(at("workspace"), command),
    seen: (file: string): string => readFileSync(at(file), "utf8").trim(),
    result: (file: string): string => readFileSync(path.join(out, file), "utf8"),
    leftovers: (): string[] => readdirSync(at("tmp")),
  };
}

test("agy reviews the change as it stood when the copy was made, and nothing the run edits after that", () => {
  const p = project();
  const refs = p.workspace("git for-each-ref; git status --porcelain");
  const copy = p.copy();
  assert.equal(p.workspace("git for-each-ref; git status --porcelain"), refs, "the copy leaves the workspace alone");
  p.workspace("echo edited after the copy > unstaged; echo new > after");
  assert.equal(p.review(copy).status, 0);
  assert.equal(p.seen("cwd").endsWith(path.basename(copy)), true, "agy starts in the copy");
  assert.equal(p.seen("reviewed"), ":(top) untracked\ncommitted\nstaged\nunstaged", "without what is only on the base");
  assert.equal(p.seen("shared"), "base");
  assert.equal(p.seen("status"), "", "the whole change is in the copy's commit");
  assert.doesNotMatch(p.seen("files"), /^\.env$/m, "ignored files stay behind");
  assert.equal(p.seen("request"), "the request");
  assert.equal(p.result("review.json"), '{"status":"SUCCESS"}\n');
  assert.equal(p.result("review.err"), "log\n");
  assert.equal(p.result("reviewer.diff"), "", "the run's own edits are not the reviewer's");
});

test("what the reviewer changes stays out of the workspace and is named in reviewer.diff", () => {
  const p = project();
  p.review(p.copy(), {
    EDITS: "1",
    GIT_CONFIG_COUNT: "1",
    GIT_CONFIG_KEY_0: "diff.external",
    GIT_CONFIG_VALUE_0: "true",
  });
  assert.equal(p.workspace("cat shared run-only"), "run\nrun", "the run's edits stand, in the file both changed too");
  assert.equal(p.workspace("LC_ALL=C ls"), ":(top) untracked\ncommitted\nrun-only\nshared\nstaged\nunstaged");
  assert.equal(p.workspace("git log --format=%s feat/x"), "change\nseed", "the reviewer's commit stays out as well");
  const named = p
    .result("reviewer.diff")
    .matchAll(/^diff --git a\/(.*) b\//gm)
    .map(([, file]) => file)
    .toArray();
  assert.deepEqual(named, ["reviewer only", "shared"]);
});

test("a change made while preparing the copy is not the reviewer's", () => {
  const p = project();
  const copy = p.copy();
  writeFileSync(path.join(copy, "lockfile"), "installed\n");
  p.review(copy);
  assert.equal(p.result("reviewer.diff"), "");
});

test("the script passes on the model and agy's exit code, and removes the copy whether or not agy succeeds", () => {
  const p = project();
  assert.equal(p.review(p.copy(), { STATUS: "3" }).status, 3);
  assert.match(p.seen("args"), /^--model\ngemini-4-neon-high$/m);
  p.review(p.copy(), {}, "another-model");
  assert.match(p.seen("args"), /^--model\nanother-model$/m);
  assert.deepEqual(p.leftovers(), []);
});

test("a review that never reaches agy leaves no earlier result behind", () => {
  const p = project();
  p.review(p.copy(), { EDITS: "1" });
  p.workspace("rm .tmp/agy-review/request.md");
  assert.notEqual(p.review(p.copy()).status, 0);
  assert.equal(p.workspace("ls .tmp/agy-review"), "");
});

test("the script refuses a folder that is not a copy it made", () => {
  const p = project();
  assert.notEqual(p.review(".").status, 0);
  assert.equal(p.workspace("cat committed"), "changed");
});

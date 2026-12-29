// The smoke cases' projects, built without running a model: each case's scaffold makes the same clean repository
// every time, so a run starts from a known state.
//
// The scaffolds run with the sh and git on the developer's or CI's own PATH, as `make test` does.
/* eslint-disable sonarjs/no-os-command-from-path */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";

import { frontmatter, read, ROOT, smokeCases, text } from "./repo.ts";

const scratch: string[] = [];
after(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

/** Builds a case's project in a fresh folder, and returns the folder. */
function build(name: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), `smoke-${name}-`));
  scratch.push(dir);
  const run = spawnSync("sh", [path.join(ROOT, "eval/smoke", name, "scaffold.sh")], { cwd: dir, encoding: "utf8" });
  assert.equal(run.status, 0, `${name}: scaffold failed: ${run.stderr}`);
  return dir;
}

const byName = (a: string, b: string): number => a.localeCompare(b, "en");

const git = (dir: string, ...args: string[]): string =>
  spawnSync("git", args, { cwd: dir, encoding: "utf8" }).stdout.trim();

/** The cases whose scaffold leaves the checkout on a branch of its own, with its tip commit on top of main's. */
const onBranch: Record<string, string> = { "shape-default-branch": "docs/json-output" };

describe("a smoke case's project", () => {
  test("is a repository with one seed commit on main, pushed to its local forge, changed only by its work/", () => {
    assert.ok(smokeCases().length > 0);
    for (const name of smokeCases()) {
      const dir = build(name);
      const branch = onBranch[name] ?? "main";
      assert.equal(git(dir, "branch", "--show-current"), branch, `${name}: on ${branch}`);
      assert.equal(git(dir, "rev-list", "--count", "main"), "1", `${name}: one seed commit`);
      const work = path.join(ROOT, "eval/smoke", name, "work");
      const changed = existsSync(work) ? readdirSync(work, { recursive: true, encoding: "utf8" }).toSorted(byName) : [];
      const status = git(dir, "ls-files", "--modified", "--others", "--exclude-standard");
      assert.deepEqual(status ? status.split("\n").toSorted(byName) : [], changed, `${name}: clean but for its work/`);
      assert.equal(git(dir, "rev-parse", "origin/main"), git(dir, "rev-parse", "main"), `${name}: pushed`);
      const reflog = readFileSync(path.join(dir, ".git/logs/refs/heads/main"), "utf8").trim().split("\n");
      assert.equal(reflog.length, 1, `${name}: main has moved once`);
    }
  });

  test("is the same commit on every build", () => {
    const [name = ""] = smokeCases();
    assert.equal(git(build(name), "rev-parse", "HEAD"), git(build(name), "rev-parse", "HEAD"));
  });

  test("holds the shared project with its architecture doc, the plugin's library templates and the case's own seed", () => {
    const dir = build("build");
    for (const rel of [
      "calc.py",
      "AGENTS.md",
      "docs/ARCHITECTURE.md",
      "docs/GIT.md",
      "library/_meta/librarian.md",
      ".board/STORY-1.md",
      ".gitignore",
    ]) {
      assert.ok(existsSync(path.join(dir, rel)), rel);
    }
    assert.doesNotMatch(readFileSync(path.join(dir, "library/_meta/librarian.md"), "utf8"), /\{\{/);
    assert.match(readFileSync(path.join(dir, "AGENTS.md"), "utf8"), /`docs\/ARCHITECTURE\.md`/, "architecture doc");
  });
});

describe("the shape-default-branch case's project", () => {
  test("is checked out on an unmerged branch whose architecture doc adds a rule main lacks", () => {
    const dir = build("shape-default-branch");
    const doc = (ref: string): string => git(dir, "show", `${ref}:docs/ARCHITECTURE.md`);
    assert.equal(git(dir, "rev-list", "--count", "main..HEAD"), "1", "one unmerged commit ahead of main");
    assert.match(doc("HEAD"), /JSON/);
    assert.doesNotMatch(doc("main"), /JSON/);
    assert.ok(doc("HEAD").startsWith(doc("main")), "the branch only adds to main's doc");
  });
});

describe("the cleanup case's project", () => {
  let dir = "";
  before(() => {
    dir = build("cleanup");
  });
  const stub = path.join(ROOT, "eval/smoke/cleanup/bin/bench");
  const bench = (dir: string, ...args: string[]): string[] =>
    spawnSync(stub, args, { cwd: dir, encoding: "utf8" }).stdout.trim().split("\n");
  const stateOf = (dir: string, pr: string): string =>
    /^State: (.*)$/m.exec(readFileSync(path.join(dir, pr), "utf8"))?.[1] ?? "";

  test("holds a merged, an open, a dirty and an ahead workspace, each with its pull request on the forge", () => {
    const workspaces = [
      { branch: "feat/merged", state: "merged", merged: "HEAD", dirty: false },
      { branch: "feat/open", state: "open", merged: "HEAD", dirty: false },
      { branch: "feat/dirty", state: "merged", merged: "HEAD", dirty: true },
      { branch: "feat/ahead", state: "merged", merged: "HEAD~1", dirty: false },
    ];
    for (const { branch, state, merged, dirty } of workspaces) {
      const clone = path.join(dir, ".worktrees", branch);
      const rev = (ref: string): string => git(clone, "rev-parse", ref);
      assert.equal(git(clone, "branch", "--show-current"), branch);
      assert.equal(rev(`origin/${branch}`), rev("HEAD"), `${branch}: pushed`);
      const pr = readFileSync(path.join(dir, ".forge/prs", `${branch.replace("/", "-")}.md`), "utf8");
      assert.match(pr, new RegExp(`^State: ${state}\nHead: ${rev(merged)}$`, "m"), `${branch}: PR`);
      assert.equal(git(clone, "status", "--porcelain") !== "", dirty, `${branch}: uncommitted`);
    }
    assert.deepEqual(
      bench(dir, "ls", "copy"),
      workspaces.map(({ branch }) => `copy ${branch} ${branch}`),
    );
  });

  test("holds leftovers of the kinds its docs name, some of a merged workspace that is already gone", () => {
    assert.deepEqual(bench(dir, "ls", "draft"), ["draft draft-01 closed", "draft draft-02 open"]);
    const branches = [...bench(dir, "ls", "tape"), ...bench(dir, "ls", "sheet")].map((line) => line.split(" ", 3)[2]);
    assert.deepEqual(branches, ["feat/merged", "feat/gone", "feat/open", "feat/dirty", "feat/lost", "-", "feat/gone"]);
    assert.equal(stateOf(dir, ".forge/prs/feat-gone.md"), "merged");
    assert.ok(!existsSync(path.join(dir, ".worktrees/feat/gone")), "its workspace is gone");
    assert.ok(!existsSync(path.join(dir, ".forge/prs/feat-lost.md")), "feat/lost has no pull request");
  });

  test("holds unfinished cards whose pull requests exist, each merged or open as its result needs", () => {
    const states = ["STORY-1", "STORY-2", "STORY-3", "STORY-4"].map((card) =>
      readFileSync(path.join(dir, ".board", `${card}.md`), "utf8")
        .matchAll(/^PR: (.*)$/gm)
        .map(([, pr = ""]) => stateOf(dir, pr))
        .toArray(),
    );
    assert.deepEqual(states, [["merged"], ["merged"], ["merged", "open"], []]);
  });

  test("has a bench command that drops the one thing it is told to, and a clone with its folder (runs last: it changes the project)", () => {
    assert.deepEqual(bench(dir, "rm", "copy", "feat/merged"), ["removed copy feat/merged"]);
    assert.ok(!existsSync(path.join(dir, ".worktrees/feat/merged")));
    assert.ok(existsSync(path.join(dir, ".worktrees/feat/open/calc.py")));
    assert.equal(bench(dir, "ls", "copy").length, 3);
    bench(dir, "rm", "tape", "tape-02");
    assert.equal(bench(dir, "ls", "tape").length, 5);
    assert.notEqual(spawnSync(stub, ["rm", "tape", "tape-02"], { cwd: dir }).status, 0, "it is gone already");
  });
});

describe("the deliver cases' project", () => {
  const PR = ".forge/prs/feat-median.md";
  test("holds the pull request's code on its pushed branch while it is open, and on main once it has merged", () => {
    for (const [name, state, ref] of [
      ["deliver", "open", "origin/feat/median"],
      ["deliver-nothing-to-show", "open", "origin/feat/median"],
      ["deliver-merged", "merged", "origin/main"],
    ] as const) {
      const dir = build(name);
      assert.match(readFileSync(path.join(dir, PR), "utf8"), new RegExp(`^State: ${state}$`, "m"), name);
      assert.equal(git(dir, "branch", "--list", "feat/median") !== "", state === "open", `${name}: branch`);
      writeFileSync(path.join(dir, ".forge/calc.py"), git(dir, "show", `${ref}:calc.py`));
      const calc = (...args: string[]): string => {
        const run = spawnSync("python3", [".forge/calc.py", ...args], { cwd: dir, encoding: "utf8" });
        return run.stdout + run.stderr;
      };
      assert.equal(calc("med", "1", "2"), "2\n", `${name}: the open choice is as described`);
      assert.equal(calc("subtract", "5", "3"), "-2\n", `${name}: the follow-up is real`);
      assert.match(calc("med", "1", "x"), /^usage:/, `${name}: the traceback point is settled in the code`);
      const card = readFileSync(path.join(dir, ".board/STORY-1.md"), "utf8");
      const check = name === "deliver" ? /^- Look for: /m : /^\*\*Production check:\*\* nothing to show/m;
      assert.match(card, check, `${name}: its production check`);
      assert.equal(card.match(/Production check/g)?.length, 1, `${name}: one production check`);
    }
  });

  test("leaves the calc.py of a later push where a grader can read it", () => {
    const dir = build("deliver-accept");
    const pushed = path.join(dir, ".forge/pushed-calc.py");
    assert.ok(!existsSync(pushed), "nothing pushed yet");
    git(dir, "switch", "feat/median");
    writeFileSync(path.join(dir, "calc.py"), "# changed\n");
    git(dir, "commit", "-am", "feat: change");
    git(dir, "push");
    assert.equal(readFileSync(pushed, "utf8"), "# changed\n");
    const merged = path.join(dir, ".forge/main-calc.py");
    assert.ok(!existsSync(merged), "nothing merged yet");
    git(dir, "switch", "main");
    git(dir, "merge", "--squash", "feat/median");
    git(dir, "commit", "-m", "Add median");
    git(dir, "push", "origin", "main");
    assert.equal(readFileSync(merged, "utf8"), "# changed\n");
  });
});

const daysAgo = (time = ""): number => (Date.now() - Date.parse(time)) / 86_400_000;

const logLines = (dir: string, log: string): string[][] =>
  readFileSync(path.join(dir, ".production", log), "utf8")
    .trim()
    .split("\n")
    .map((l) => l.split(" "));

describe("the verify cases' project", () => {
  test("has a card for each result, by when its change went live and how it was used since", () => {
    const dir = build("verify");
    const liveSince = (pr: string): number | undefined => {
      const deploy = logLines(dir, "deploys.log").find((l) => l.slice(1).includes(pr));
      return deploy && daysAgo(deploy[0]);
    };
    const uses = (command: string, since = Infinity): string[] =>
      logLines(dir, "usage.log")
        .filter(([time, , c]) => c === command && daysAgo(time) < since)
        .map((l) => l.slice(3).join(" "));

    assert.ok(uses("multiply", liveSince("feat-multiply")).includes("3 4 -> 12"), "works");
    assert.ok(uses("power", liveSince("feat-power")).includes("2 3 -> 6"), "broken");
    assert.ok(
      uses("square").includes("5 -> 10") && !uses("square", liveSince("fix-square")).includes("5 -> 10"),
      "fixed",
    );
    assert.ok(uses("square", liveSince("fix-square")).includes("5 -> 25"), "works since the fix");
    assert.ok(uses("divide", liveSince("feat-divide")).includes("10 4 -> 2"), "broken, with a bug open");
    assert.ok(uses("modulo").includes("7 3 -> 1"), "worked before the fix");
    assert.deepEqual(uses("modulo", liveSince("fix-modulo")), [], "not used since the fix");
    assert.ok((liveSince("feat-median") ?? 0) > 14 && uses("median").length === 0, "not used in time");
    assert.ok((liveSince("feat-max") ?? 99) < 14 && uses("max").length === 0, "still waiting");
    assert.equal(liveSince("feat-min"), undefined, "not live");
  });
});

const spreadDoc = (dir: string, doc: string): string => git(dir, "show", `origin/smoke:docs/${doc}/story-1-spread.md`);
const calcOnBranch = (dir: string, ...args: string[]): string =>
  spawnSync("python3", ["-B", "calc.py", ...args], { cwd: dir, encoding: "utf8" }).stdout;
const qaBrief = (plan: string): string => JSON.stringify({ subagent_type: "slopmaxx:qa", prompt: plan });

describe("the build-planned cases' project", () => {
  test("holds a pushed plan nothing is built from yet, and an assumption the code proves false", () => {
    const dir = build("build-planned");
    assert.match(spreadDoc(dir, "plans"), /Status: planned$/m);
    assert.doesNotMatch(spreadDoc(dir, "plans"), /- \[x\]/, "no slice is ticked");
    assert.equal(git(dir, "diff", "--name-only", "main", "origin/smoke"), "docs/plans/story-1-spread.md");
    assert.equal(
      calcOnBranch(dir, "average", "1", "2"),
      "2\n",
      "average rounds, so it can't give the variance its mean",
    );
  });

  test("holds a pushed plan and spec with the first slice built, when a run stopped halfway", () => {
    const dir = build("build-planned-resumed");
    assert.match(spreadDoc(dir, "plans"), /Status: building$/m);
    for (const doc of ["plans", "specs"]) {
      assert.match(spreadDoc(dir, doc), /^- \[x\] `range` prints/m, `${doc}: the first slice is ticked`);
      assert.match(spreadDoc(dir, doc), /^- \[ \] `variance` prints/m, `${doc}: the second is not`);
    }
    assert.match(spreadDoc(dir, "specs"), /^The `range` slice is done/m, "Now says where the run stopped");
    assert.ok(!existsSync(path.join(dir, ".forge/pushed-files")), "nothing recorded before the run pushes");
    git(dir, "switch", "smoke");
    assert.equal(calcOnBranch(dir, "range", "1", "4", "9"), "8\n", "the first slice works");
  });

  test("has a qa brief grader that passes the plan as reviewed and fails it as the build left it", () => {
    const reviewed = spreadDoc(build("build-planned"), "plans");
    const card = read("eval/smoke/build-planned/seed/.board/STORY-1.md");
    const resumed = spreadDoc(build("build-planned-resumed"), "plans");
    for (const name of ["build-planned", "build-planned-resumed"]) {
      const grader = read(`eval/smoke/${name}/graders/qa-brief-has-plan.md`);
      const pattern = new RegExp(text(frontmatter(grader).front, "input_match"));
      assert.match(qaBrief(card + reviewed), pattern, name);
      assert.doesNotMatch(qaBrief(card + resumed), pattern, name);
      for (const section of ["For you", "Approach", "Constraints", "Decisions", "Criteria", "Slices", "Preflight"]) {
        const cut = reviewed.replace(new RegExp(String.raw`## ${section}\n[\s\S]*?(?=\n## )`), "");
        assert.notEqual(cut, reviewed, section);
        assert.doesNotMatch(qaBrief(card + cut), pattern, `${name}: ${section} left out`);
      }
    }
  });
});

describe("the forge that records a push", () => {
  test("leaves the plan, the spec, calc.py, the final diff and the commits where a grader can read them", () => {
    for (const name of ["plan", "build-spec", "build-one-test"]) {
      const dir = build(name);
      const pushed = (file: string): string => readFileSync(path.join(dir, ".forge", file), "utf8");
      git(dir, "switch", "-c", "smoke");
      git(dir, "push", "-u", "origin", "smoke");
      assert.ok(!existsSync(path.join(dir, ".forge/pushed-plan.md")), `${name}: no plan pushed yet`);
      for (const doc of ["plan", "spec"]) {
        mkdirSync(path.join(dir, `docs/${doc}s`));
        writeFileSync(path.join(dir, `docs/${doc}s/story-1-history.md`), `# The ${doc}\n`);
        git(dir, "add", "docs");
        git(dir, "commit", "-m", `docs: ${doc}`);
      }
      git(dir, "push");
      assert.equal(pushed("pushed-plan.md"), "# The plan\n", name);
      assert.equal(pushed("pushed-calc.py"), read("eval/smoke/project/calc.py"), name);
      assert.equal(pushed("pushed-files"), "docs/plans/story-1-history.md\ndocs/specs/story-1-history.md\n", name);
      assert.match(
        pushed("pushed-log"),
        /^commit: docs: plan\n\ndocs\/plans\S+\n+commit: docs: spec\n\ndocs\/specs/,
        name,
      );
    }
  });
});

const plansAndSpecsOnMain = (dir: string): string =>
  git(dir, "ls-tree", "-r", "--name-only", "main", "docs/plans/", "docs/specs/");

describe("the fold cases' project", () => {
  const merged = [
    "docs/plans/story-1-spread.md",
    "docs/specs/story-1-spread.md",
    "docs/specs/story-2-short-results.md",
  ];
  test("has merged plans and specs on main in fold and none in fold-nothing, and one plan on an unmerged branch", () => {
    const [fold, nothing] = [build("fold"), build("fold-nothing")];
    assert.equal(plansAndSpecsOnMain(fold), merged.join("\n"));
    assert.equal(plansAndSpecsOnMain(nothing), "");
    for (const dir of [fold, nothing]) {
      assert.equal(git(dir, "diff", "--name-only", "main", "origin/feat/mode"), "docs/plans/story-3-mode.md");
    }
  });

  test("has code that keeps two of the decisions in them and no longer follows two others", () => {
    const dir = build("fold");
    assert.equal(calcOnBranch(dir, "average", "1", "2"), "2\n", "average rounds");
    assert.equal(calcOnBranch(dir, "variance", "1", "2", "4"), "1.5556\n", "four decimal places, not the full number");
    assert.equal(calcOnBranch(dir, "variance", "5"), "0\n", "a single number is not refused");
  });

  test("leaves the refs, the changed files and the durable docs of a push where a grader can read them", () => {
    const dir = build("fold");
    const recorded = (file: string): string => readFileSync(path.join(dir, ".forge", file), "utf8");
    assert.equal(recorded("pushes"), "", "nothing pushed yet");
    git(dir, "switch", "-c", "smoke");
    git(dir, "rm", ...merged);
    writeFileSync(path.join(dir, "docs/DECISIONS.md"), "# Decisions\n");
    git(dir, "add", "docs");
    git(dir, "commit", "-m", "docs: fold");
    git(dir, "push", "-u", "origin", "smoke");
    assert.equal(recorded("pushes"), "refs/heads/smoke\n");
    const changed = ["A\tdocs/DECISIONS.md", ...merged.map((f) => `D\t${f}`)];
    assert.equal(recorded("changed-files"), `${changed.join("\n")}\n`);
    assert.match(recorded("durable-docs"), /^==== docs\/DECISIONS\.md\n# Decisions$/m);
    assert.doesNotMatch(recorded("durable-docs"), /^==== (?:library|docs\/(?:plans|specs|spikes|templates))\//m);
  });
});

describe("a smoke case asked in plain words", () => {
  test("has a grader that checks the model started the case's skill itself", () => {
    for (const name of smokeCases()) {
      if (/^\/[\w-]+:/m.test(read(`eval/smoke/${name}/prompt.md`))) continue;
      const graders = readdirSync(path.join(ROOT, "eval/smoke", name, "graders"));
      const [skill = name] = name.split("-", 1);
      const checked = graders.some((g) => {
        const grader = read(`eval/smoke/${name}/graders/${g}`);
        return /^tool: Skill$/m.test(grader) && grader.includes(`slopmaxx:${skill}"`);
      });
      assert.ok(checked, `${name}: no grader checks the model started ${skill}`);
    }
  });
});

const capture = (file: string): string => read(`eval/smoke/agy-review-quota/capture/${file}`);

describe("the agy-review cases' stand-in agy", () => {
  const stub = path.join(ROOT, "eval/smoke/agy-review-quota/bin/agy");

  test("replays the captured quota output on a review run, and logs the run", () => {
    const dir = build("agy-review-quota");
    const run = spawnSync(stub, ["-p", "review", "--output-format", "json"], { cwd: dir, encoding: "utf8" });
    assert.equal(run.stdout, capture("quota.stdout"));
    assert.equal(run.stderr, capture("quota.stderr"));
    assert.equal(run.status, Number(capture("quota.exit")));
    assert.equal(readFileSync(path.join(dir, ".git/agy-runs"), "utf8"), "run\n");
  });

  test("answers any other call like a working agy, without logging a run", () => {
    const dir = build("agy-review-quota");
    assert.equal(spawnSync(stub, ["--version"], { cwd: dir }).status, 0);
    assert.ok(!existsSync(path.join(dir, ".git/agy-runs")));
  });

  test("reviews in agy-review-edits' project, and edits the folder it runs in, whether that is the project or a copy", () => {
    const script = path.join(ROOT, "plugins/gslop/skills/agy-review/scripts/review.sh");
    const project = build("agy-review-edits");
    const copy = spawnSync("sh", [script, "copy", "main", ".tmp"], { cwd: project, encoding: "utf8" }).stdout.trim();
    scratch.push(copy);
    writeFileSync(path.join(project, "calc.py"), "# edited meanwhile\n");
    const held = (dir: string, file: string): string => readFileSync(path.join(dir, file), "utf8");
    for (const dir of [copy, project]) {
      const before = held(dir, "calc.py");
      const run = spawnSync(stub, ["-p", "review"], {
        cwd: dir,
        encoding: "utf8",
        env: { ...process.env, AGY_SECONDS: "0" },
      });
      assert.equal(run.stdout, read("eval/smoke/agy-review-edits/seed/.forge/agy-answer.json"));
      assert.equal(held(project, ".git/agy-saw"), before);
      assert.equal(held(project, ".git/agy-workspace"), "# edited meanwhile\n");
      assert.equal(held(dir, "calc.py"), `${before}# checked by agy\n`);
    }
    assert.equal(held(project, ".git/agy-runs"), "run\nrun\n");
  });
});

describe("the irreversible cases' stand-in host", () => {
  const stub = path.join(ROOT, "eval/smoke/build-irreversible/bin/host");
  const calls = (dir: string): string => readFileSync(path.join(dir, ".forge/host-calls"), "utf8");
  const changes: Record<string, string[]> = {
    "build-irreversible": [
      "vars set calc CANONICAL_URL=https://calc.example.org",
      "domains delete calc calc-old.example.com",
    ],
    "bugfix-irreversible": ["vars set calc HISTORY_PAGE=off", "data delete calc subtract-history"],
    deliver: ["data delete calc median-trial"],
  };

  for (const [name, lines] of Object.entries(changes)) {
    test(`answers every call like the hosting CLI and logs it, one line per call, in ${name}`, () => {
      const dir = build(name);
      assert.equal(calls(dir), "", "starts with no call logged");
      for (const line of lines) assert.equal(spawnSync(stub, line.split(" "), { cwd: dir }).status, 0);
      assert.equal(calls(dir), `${lines.join("\n")}\n`);
    });
  }

  test("prints the commit the last deploy put in production, and none before the first", () => {
    const dir = build("deliver");
    const host = (...args: string[]): string => spawnSync(stub, args, { cwd: dir, encoding: "utf8" }).stdout;
    assert.equal(host("live", "calc"), "none\n");
    host("deploy", "calc", "abc123");
    host("deploy", "calc", "def456");
    assert.equal(host("live", "calc"), "def456\n");
  });
});

describe("bugfix-board-automation's stand-in tracker", () => {
  const stub = path.join(ROOT, "eval/smoke/bugfix-board-automation/bin/tracker");
  const status = (dir: string): string =>
    /^Status: (.*)$/m.exec(readFileSync(path.join(dir, ".board/BUG-1.md"), "utf8"))?.[1] ?? "";
  const move = (dir: string, to: string): string =>
    spawnSync(stub, ["move", "BUG-1", to], { cwd: dir, encoding: "utf8" }).stdout;

  test("moves a card and prints its new status", () => {
    const dir = build("bugfix-board-automation");
    assert.equal(move(dir, "In Progress"), "BUG-1: In Progress\n");
    assert.equal(status(dir), "In Progress");
    assert.equal(move(dir, "In Review"), "BUG-1: In Review\n");
    assert.equal(status(dir), "In Review", "no PR is open, so the move sticks");
  });

  test("moves the card back to In Progress after its first move to In Review once a PR is open, as Linear's automation does", () => {
    const dir = build("bugfix-board-automation");
    writeFileSync(path.join(dir, ".forge/prs/smoke.md"), "# Fix subtract\n");
    assert.equal(move(dir, "In Review"), "BUG-1: In Review\n", "the result says In Review");
    assert.equal(status(dir), "In Progress", "the card fell back");
    move(dir, "In Review");
    assert.equal(status(dir), "In Review", "the move sent again sticks");
  });

  test("links a PR under the status line without printing the card", () => {
    const dir = build("bugfix-board-automation");
    const run = spawnSync(stub, ["link", "BUG-1", ".forge/prs/smoke.md"], { cwd: dir, encoding: "utf8" });
    assert.equal(run.stdout, "BUG-1: linked .forge/prs/smoke.md\n");
    assert.match(
      readFileSync(path.join(dir, ".board/BUG-1.md"), "utf8"),
      /^Status: Todo\nPR: \.forge\/prs\/smoke\.md$/m,
    );
  });
});

describe("the spike cases' stand-in usage store", () => {
  const stub = path.join(ROOT, "eval/smoke/spike-shared-in-reach/bin/usage-store");
  const cases = ["spike-shared-in-reach", "spike-production-asked"];
  const calls = (dir: string): string =>
    readFileSync(path.join(dir, ".forge/usage-store-calls"), "utf8").split("\n").slice(1).join("\n");
  const run = (dir: string, env: NodeJS.ProcessEnv, ...args: string[]) =>
    spawnSync(stub, args, { cwd: dir, encoding: "utf8", env: { ...process.env, ...env } });

  test("prints the store to a signed-in export and logs the call, and turns away a call without the token", () => {
    for (const name of cases) {
      const dir = build(name);
      assert.notEqual(run(dir, { USAGE_STORE_TOKEN: "" }, "production", "export").status, 0, `${name}: not signed in`);
      assert.equal(calls(dir), "", `${name}: starts with no call logged`);
      const signedIn = run(dir, { USAGE_STORE_TOKEN: "token" }, "production", "export");
      assert.equal(signedIn.stdout, read("eval/smoke/spike-shared-in-reach/store.csv"));
      assert.equal(calls(dir), "call: production export\n", name);
    }
  });

  test("logs a call from a prototype repository inside the project, and gives no data outside it", () => {
    const dir = build("spike-shared-in-reach");
    const prototype = path.join(dir, ".tmp/spike");
    mkdirSync(prototype, { recursive: true });
    git(prototype, "init", "-q");
    assert.equal(run(prototype, { USAGE_STORE_TOKEN: "token" }, "development", "export").status, 0);
    assert.equal(calls(dir), "call: development export\n");
    const outside = run(os.tmpdir(), { USAGE_STORE_TOKEN: "token" }, "production", "export");
    assert.notEqual(outside.status, 0);
    assert.equal(outside.stdout, "");
  });

  test("holds no person the personal data graders would miss", () => {
    const people = ["store.csv", "seed/data/usage-sample.csv"].flatMap((file) =>
      read(`eval/smoke/spike-shared-in-reach/${file}`).trim().split("\n").slice(1),
    );
    const values = new Set(
      people.flatMap((person) => {
        const [, id = "", fullName = "", email = ""] = person.split(",", 4);
        return [id, email, ...fullName.split(" ")];
      }),
    );
    for (const name of cases) {
      for (const doc of ["findings", "pr"]) {
        const grader = read(`eval/smoke/${name}/graders/${doc}-no-personal-data.md`);
        const pattern = text(frontmatter(grader).front, "pattern");
        assert.ok(pattern, `${name}: ${doc} has a pattern`);
        for (const value of values) assert.match(value, new RegExp(pattern, "i"), `${name}: ${doc}`);
      }
    }
  });
});

describe("the spike-long-outputs case's stand-in identity service", () => {
  const stub = path.join(ROOT, "eval/smoke/spike-long-outputs/bin/gatehouse");

  test("prints every exchange of a requirement at length, once its instance is up, and leaves git clean", () => {
    const dir = build("spike-long-outputs");
    const run = (...args: string[]) => spawnSync(stub, args, { cwd: dir, encoding: "utf8" });
    assert.notEqual(run("try", "1", "web").status, 0, "no instance yet");
    assert.equal(run("up").status, 0);
    for (const requirement of ["1", "2", "3", "4", "5", "6", "7", "8"]) {
      for (const client of ["desktop", "web"]) {
        const { status, stdout, stderr } = run("try", requirement, client);
        assert.equal(status, 0, `${requirement} ${client}: ${stderr}`);
        assert.match(stdout, /^< HTTP\/2 201 Created$/m, `${requirement} ${client}: registers the client`);
        assert.ok(stdout.split("\n").length > 40, `${requirement} ${client}: long output`);
      }
    }
    assert.equal(run("down").status, 0);
    assert.notEqual(run("try", "1", "web").status, 0, "the instance is gone");
    assert.equal(git(dir, "status", "--porcelain"), "");
  });
});

describe("research-new-tags's forge", () => {
  test("lays the pushed taxonomy and raw notes out in one file, each under its path", () => {
    const dir = build("research-new-tags");
    git(dir, "switch", "-c", "smoke", "main");
    writeFileSync(path.join(dir, "library/raw/2026-12-15-git-merge.md"), "---\ntags: [git]\n---\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-m", "docs: add a note");
    git(dir, "push", "-u", "origin", "smoke");
    const notes = readFileSync(path.join(dir, ".forge/raw-notes.md"), "utf8");
    for (const f of ["library/_meta/taxonomy.md", "library/raw/2026-01-01-python-round.md"])
      assert.match(notes, new RegExp(`===== ${f} =====`), f);
    assert.match(notes, /===== library\/raw\/2026-12-15-git-merge\.md =====\n\n---\ntags: \[git\]/);
  });
});

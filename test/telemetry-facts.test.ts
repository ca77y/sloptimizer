// The telemetry facts, computed from the made-up files under test/fixtures/telemetry/, which are laid out as the bucket
// is. The window is one week, and the fixtures hold events just before its start and at its end that no fact may count.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

import { EXPECTED_SKILLS, expectedSkills } from "../scripts/telemetry/triggers.ts";
import type { Facts } from "../scripts/telemetry/types.ts";
import { frontmatter, plugins, read, ROOT, skills, text } from "./repo.ts";

const run = (...args: string[]) =>
  spawnSync(process.execPath, [path.join(ROOT, "scripts/telemetry-facts.ts"), ...args], { encoding: "utf8" });

const FIXTURES = path.join(ROOT, "test/fixtures/telemetry");
const WINDOW = ["--from", "2026-03-02T00:00:00Z", "--to", "2026-03-09T00:00:00Z"];

const first = run(FIXTURES, ...WINDOW);
if (first.status !== 0) throw new Error(first.stderr);
const facts = JSON.parse(first.stdout) as Facts;

const BUILD = "bbbb-build";
const FORK = "aaaa-fork";
const SITE = "cccc-site";
const DELIVER = "slopmaxx:deliver";
const SHAPE = "slopmaxx:shape";

test("the facts name their window and what was read", () => {
  assert.deepEqual(facts.window, { from: "2026-03-02T00:00:00.000Z", to: "2026-03-09T00:00:00.000Z" });
  assert.deepEqual(facts.input, { logs: 2, metrics: 1, transcripts: 4, malformedLines: 1, copiedRecords: 3 });
});

test("skills: each start in the window, by the user or the model, and the skill it started inside", () => {
  assert.deepEqual(facts.skills.totals, [
    { skill: "simplify", byModel: 1, byUser: 0, sessions: 1 },
    { skill: DELIVER, byModel: 0, byUser: 1, sessions: 1 },
    { skill: SHAPE, byModel: 1, byUser: 1, sessions: 1 },
  ]);
  assert.deepEqual(facts.skills.each, [
    { at: "2026-03-02T00:00:00.000Z", session: BUILD, skill: DELIVER, by: "user", during: null },
    { at: "2026-03-02T10:21:00.000Z", session: BUILD, skill: "simplify", by: "model", during: DELIVER },
    { at: "2026-03-05T08:03:00.000Z", session: SITE, skill: SHAPE, by: "user", during: null },
    { at: "2026-03-05T08:06:00.000Z", session: SITE, skill: SHAPE, by: "model", during: null },
  ]);
});

test("agents: each run in the window and the skill that started it", () => {
  assert.deepEqual(facts.agents.totals, [{ agent: "slopmaxx:qa", runs: 1, sessions: 1 }]);
  assert.deepEqual(facts.agents.each, [
    { at: "2026-03-02T10:07:01.000Z", session: BUILD, agent: "slopmaxx:qa", during: DELIVER },
  ]);
});

test("tools: calls, errors, denials and retries, with a tool the user rejected left to interruptions", () => {
  assert.deepEqual(facts.tools.totals, [
    { tool: "Agent", calls: 1, errors: 0, denied: 0, retries: 0, sameInputRetries: 0 },
    { tool: "Bash", calls: 6, errors: 4, denied: 1, retries: 2, sameInputRetries: 1 },
    { tool: "Edit", calls: 1, errors: 0, denied: 0, retries: 0, sameInputRetries: 0 },
    { tool: "Glob", calls: 1, errors: 1, denied: 0, retries: 0, sameInputRetries: 0 },
    { tool: "Read", calls: 2, errors: 1, denied: 0, retries: 1, sameInputRetries: 0 },
    { tool: "Skill", calls: 2, errors: 0, denied: 0, retries: 0, sameInputRetries: 0 },
  ]);
  const base = { session: BUILD, agent: null, skill: DELIVER, tool: "Bash", denied: false };
  assert.deepEqual(facts.tools.errors, [
    { ...base, at: "2026-03-02T10:02:00.000Z", retry: "same input", text: "Exit code 1 1 test failed" },
    { ...base, at: "2026-03-02T10:04:00.000Z", retry: "changed input", text: "Exit code 1 1 test failed" },
    {
      at: "2026-03-02T10:09:01.000Z",
      session: BUILD,
      agent: "slopmaxx:qa",
      skill: null,
      tool: "Read",
      denied: false,
      retry: "changed input",
      text: "File does not exist.",
    },
    {
      ...base,
      at: "2026-03-02T10:22:01.000Z",
      skill: "simplify",
      denied: true,
      retry: null,
      text: "Permission for this action was denied by the Claude Code auto mode classifier.",
    },
    // Tried again only after the window's end.
    {
      ...base,
      at: "2026-03-03T09:02:01.000Z",
      session: FORK,
      skill: null,
      tool: "Glob",
      retry: null,
      text: "Timed out",
    },
    // Tried again only after the user's next prompt.
    { ...base, at: "2026-03-05T08:06:31.000Z", session: SITE, skill: null, retry: null, text: "Exit code 2" },
  ]);
});

test("interruptions: a stopped turn and a rejected tool, each counted once", () => {
  assert.deepEqual(facts.interruptions, [
    { at: "2026-03-02T10:23:00.000Z", session: BUILD, skill: "simplify", kind: "stopped", tool: null },
    { at: "2026-03-02T10:26:00.000Z", session: BUILD, skill: DELIVER, kind: "rejected tool", tool: "Edit" },
  ]);
});

test("corrections: a prompt that follows an interruption or is worded as one, typed mid-turn included", () => {
  const base = { session: BUILD, skill: DELIVER };
  assert.deepEqual(facts.corrections, [
    {
      ...base,
      at: "2026-03-02T10:24:00.000Z",
      skill: "simplify",
      afterInterruption: true,
      worded: false,
      text: "use the other port",
    },
    {
      ...base,
      at: "2026-03-02T10:27:00.000Z",
      afterInterruption: true,
      worded: true,
      text: "No, that's wrong: keep the old file",
    },
    {
      ...base,
      at: "2026-03-02T10:29:00.000Z",
      afterInterruption: false,
      worded: true,
      text: "you forgot the changelog",
    },
  ]);
});

test("sessions: turns, tokens, cost and active time, with a fork's copied records left to the original", () => {
  assert.deepEqual(facts.sessions, [
    {
      session: FORK,
      project: "-work-shop",
      first: "2026-03-03T09:00:00.000Z",
      last: "2026-03-03T09:02:01.000Z",
      plugins: [],
      prompts: 1,
      turns: 2,
      subagentTurns: 0,
      requests: 0,
      tokens: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      costUsd: 0,
      activeSeconds: { claude: 0, user: 0 },
    },
    {
      session: BUILD,
      project: "-work-shop",
      first: "2026-03-02T00:00:00.000Z",
      last: "2026-03-02T10:29:30.000Z",
      plugins: ["slopmaxx"],
      prompts: 4,
      turns: 8,
      subagentTurns: 2,
      requests: 2,
      tokens: { input: 15, output: 120, cacheRead: 1300, cacheWrite: 50 },
      costUsd: 0.3,
      activeSeconds: { claude: 70, user: 12 },
    },
    {
      session: SITE,
      project: "-work-site",
      first: "2026-03-05T08:00:00.000Z",
      last: "2026-03-08T23:59:59.999Z",
      plugins: ["slopmaxx"],
      prompts: 5,
      turns: 5,
      subagentTurns: 0,
      requests: 1,
      tokens: { input: 7, output: 30, cacheRead: 0, cacheWrite: 400 },
      costUsd: 0.05,
      activeSeconds: { claude: 0, user: 0 },
    },
  ]);
});

test("skill cost: tokens and cost under each skill, and outside any", () => {
  assert.deepEqual(facts.skillCost, [
    {
      skill: null,
      source: "main",
      tokens: { input: 0, output: 30, cacheRead: 0, cacheWrite: 0 },
      costUsd: 0.05,
    },
    {
      skill: DELIVER,
      source: "main",
      tokens: { input: 10, output: 120, cacheRead: 1000, cacheWrite: 50 },
      costUsd: 0.3,
    },
  ]);
});

test("missed triggers: a plain request a skill covers that started none, and whether the user then started it", () => {
  assert.deepEqual(facts.missedTriggers, [
    {
      at: "2026-03-05T08:01:00.000Z",
      session: SITE,
      expected: [SHAPE],
      during: null,
      startedByHand: true,
      text: "please create a card for the broken footer",
    },
    {
      at: "2026-03-08T23:59:59.999Z",
      session: SITE,
      expected: ["slopmaxx:bugfix"],
      during: null,
      startedByHand: false,
      text: "fix the bug in the menu",
    },
  ]);
});

/** One record of a made-up session, at a time in March 2026. */
const row = (time: string, type: string, message: object) => ({
  type,
  uuid: time,
  timestamp: `2026-03-${time}.000Z`,
  sessionId: "made-up",
  message,
});
const call = (time: string, id: string, command: string, response = id) =>
  row(time, "assistant", { id: response, content: [{ type: "tool_use", id, name: "Bash", input: { command } }] });
const failure = (time: string, id: string, content = "Exit code 1") =>
  row(time, "user", { content: [{ type: "tool_result", tool_use_id: id, is_error: true, content }] });

/** The facts of one session of these records. */
function factsOf(rows: object[]): Facts {
  const folder = mkdtempSync(path.join(os.tmpdir(), "telemetry-"));
  try {
    mkdirSync(path.join(folder, "laptop/projects/-work"), { recursive: true });
    const lines = rows.map((r) => JSON.stringify(r)).join("\n");
    writeFileSync(path.join(folder, "laptop/projects/-work/made-up.jsonl"), lines);
    return JSON.parse(run(folder, ...WINDOW).stdout) as Facts;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

const retriesIn = (rows: object[]) => factsOf(rows).tools.errors.map((e) => e.retry);

test("a failure already retried before the window doesn't take the retry of one inside it", () => {
  const rows = [
    call("01T23:59:50", "first", "a"),
    failure("01T23:59:51", "first"),
    call("01T23:59:59", "second", "b"),
    failure("02T00:00:01", "second"),
    call("02T00:00:02", "third", "c"),
  ];
  assert.deepEqual(retriesIn(rows), ["changed input"]);
});

test("a call of the same response is no retry, even when it is written after the failure", () => {
  const siblings = [
    call("03T10:00:00", "first", "a", "one response"),
    failure("03T10:00:01", "first"),
    call("03T10:00:02", "second", "b", "one response"),
  ];
  assert.deepEqual(retriesIn(siblings), [null]);
  assert.deepEqual(retriesIn([...siblings, call("03T10:00:03", "third", "a")]), ["same input"]);
});

/** What a call whose result is this refusal is counted as. */
const refused = (content: string, toolDenialKind?: string) => {
  const refusal = { ...failure("03T10:00:01", "first", content), toolDenialKind };
  const { tools, interruptions } = factsOf([call("03T10:00:00", "first", "a"), refusal]);
  return [...tools.errors.map((e) => (e.denied ? "denied" : "failed")), ...interruptions.map((i) => i.kind)];
};

test("a refusal is told from a failure by the kind Claude Code records, or by its text where it records none", () => {
  for (const kind of ["automode-blocked", "automode-parsing-error", "automode-unavailable", "permission-rule"])
    assert.deepEqual(refused("No.", kind), ["denied"], kind);
  assert.deepEqual(refused("No.", "user-rejected"), ["rejected tool"]);
  for (const kind of ["cancelled", "interrupted"]) assert.deepEqual(refused("No.", kind), [], kind);

  for (const text of [
    "Permission for this command was denied by a safety check.",
    "Permission to use Bash with command rm -rf dist\nls has been denied.",
    "Permission to use WebFetch has been denied by your rule WebFetch.",
  ])
    assert.deepEqual(refused(text), ["denied"], text);
  assert.deepEqual(refused("The user doesn't want to take this action right now. STOP what you are doing."), []);
  assert.deepEqual(refused("cp: Permission denied"), ["failed"]);
});

test("a time without a zone is UTC, wherever the scripts run", () => {
  const args = [
    path.join(ROOT, "scripts/telemetry-facts.ts"),
    FIXTURES,
    "--from",
    "2026-03-02T00:00",
    "--to",
    "2026-03-09",
  ];
  const inWarsaw = spawnSync(process.execPath, args, {
    encoding: "utf8",
    env: { ...process.env, TZ: "Europe/Warsaw" },
  });
  assert.equal(inWarsaw.stdout, first.stdout);
});

test("a second run on the same input writes the same bytes", () => {
  assert.equal(run(FIXTURES, ...WINDOW).stdout, first.stdout);
});

test("a folder that isn't there, or a window that isn't one, is refused", () => {
  assert.notEqual(run(path.join(FIXTURES, "missing"), ...WINDOW).status, 0);
  assert.notEqual(run(FIXTURES, "--from", "2026-03-09", "--to", "2026-03-02").status, 0);
  assert.notEqual(run(FIXTURES, "--from", "last week", "--to", "2026-03-02").status, 0);
});

test("the telemetry-audit skill says what each fact category answers", () => {
  const skill = read(".claude/skills/telemetry-audit/SKILL.md");
  const categories = Object.keys(facts).filter((key) => key !== "window" && key !== "input");
  assert.deepEqual(
    categories.filter((key) => !skill.includes(`| \`${key}\``)),
    [],
  );
});

test("what happens to a card, from its plan to the cleanup after its merge, is told apart by its wording", () => {
  const expected = (skill: string, prompts: string[]) => {
    for (const prompt of prompts) assert.deepEqual(expectedSkills(prompt), [skill], prompt);
  };
  expected("slopmaxx:plan", ["plan SMR-12", "please change the plan to keep the old footer"]);
  expected("slopmaxx:build", ["build SMR-12", "please implement the footer card"]);
  expected("slopmaxx:deliver", [
    "deliver PR 24",
    "merge 133",
    "merge it and run the migration when it deploys",
    "ship the footer pull request",
    "go through the open points of 24",
  ]);
  expected("slopmaxx:release", ["release slopmaxx 0.11.0", "cut a release", "ship what has merged since the last one"]);
  expected("slopmaxx:verify", ["verify the merged cards", "verify SMR-12", "does the new footer work in production?"]);
  expected("slopmaxx:cleanup", ["clean up after the merged work", "clean up the old worktrees"]);
  expected("slopmaxx:fold", ["fold the old plans and specs into the docs"]);
  assert.deepEqual(expectedSkills("merge master to it"), []);
  assert.deepEqual(expectedSkills("what did the last release change?"), []);
  assert.deepEqual(expectedSkills("the plan looks good"), []);
});

test("every skill the model can start has a missed-trigger rule", () => {
  const startable = plugins().flatMap((p) =>
    skills(p)
      .filter(
        (s) =>
          text(frontmatter(read(`plugins/${p}/skills/${s}/SKILL.md`)).front, "disable-model-invocation") !== "true",
      )
      .map((s) => `${p}:${s}`),
  );
  assert.deepEqual(new Set(EXPECTED_SKILLS), new Set(startable));
});

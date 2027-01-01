// `make telemetry-facts`, run in a scratch copy of the Makefile and scripts, with a stand-in `gcloud` that serves a
// folder as the bucket. It reaches no network, and the developer's own gcloud login is never touched.

import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import {
  chmodSync,
  cpSync,
  existsSync,
  globSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { open } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { setTimeout } from "node:timers/promises";

import type { Facts } from "../scripts/telemetry/types.ts";
import { ROOT } from "./repo.ts";

const scratch: string[] = [];
after(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

const FROM = "2026-03-02T00:00:00Z";
const TO = "2026-03-09T00:00:00Z";
const seconds = (time: string): number => Date.parse(time) / 1000;

const SHOP = "laptop/projects/-work-shop";
/** Every object in the stand-in bucket, with the laptop's modification time in Unix seconds. */
const LISTING: [name: string, mtime: number][] = [
  ["laptop/otel/logs-2026-02-20T12-00-00.000-size.jsonl", seconds("2026-02-20T12:00:00Z")],
  ["laptop/otel/logs-2026-03-02T12-00-00.000-size.jsonl", seconds("2026-03-02T12:00:00Z")],
  ["laptop/otel/logs.jsonl", seconds(TO) + 86_400],
  ["laptop/otel/metrics.jsonl", seconds(TO) + 86_400],
  [`${SHOP}/old.jsonl`, seconds(FROM) - 1],
  [`${SHOP}/edge.jsonl`, seconds(FROM)],
  [`${SHOP}/aaaa-fork.jsonl`, seconds("2026-03-03T09:01:00Z")],
  [`${SHOP}/bbbb-build.jsonl`, seconds("2026-03-02T10:30:00Z")],
  [`${SHOP}/bbbb-build/subagents/agent-qa1.jsonl`, seconds("2026-03-02T10:10:00Z")],
  [`${SHOP}/edge/subagents/agent-qa1.jsonl`, seconds("2026-03-02T10:10:00Z")],
  ["laptop/projects/-work-site/cccc-site.jsonl", seconds(TO) + 60],
];
const SELECTED = LISTING.filter(([, mtime]) => mtime >= seconds(FROM)).map(([name]) => name);

// Refuses what the real one would: a preset access token, and a command before the key has signed it in.
const GCLOUD = `#!/bin/sh
[ -z "$CLOUDSDK_AUTH_ACCESS_TOKEN" ] || { echo "401 placeholder token" >&2; exit 1; }
case "$1 $2" in
"auth activate-service-account")
  for last; do :; done
  cp "\${last#--key-file=}" "$STAND_IN/key.json"
  echo "$CLOUDSDK_CONFIG" > "$STAND_IN/config"
  touch "$CLOUDSDK_CONFIG/signed-in" ;;
"storage objects")
  [ -e "$CLOUDSDK_CONFIG/signed-in" ] || { echo "no active account" >&2; exit 1; }
  [ ! -e "$STAND_IN/hang" ] || exec sleep 30
  cat "$STAND_IN/listing.json" ;;
"storage cp")
  for last; do :; done
  while read -r url; do cp "$STAND_IN/bucket/\${url#gs://sloptimizer-telemetry/}" "$last" || exit 1; done
  case "$last" in *-work-site/) [ ! -e "$STAND_IN/pipe" ] || mkfifo "$last/pipe.jsonl" ;; esac ;;
*) echo "unexpected: $*" >&2; exit 1 ;;
esac
`;

function project(): Project {
  const dir = mkdtempSync(path.join(os.tmpdir(), "telemetry-"));
  scratch.push(dir);
  cpSync(path.join(ROOT, "Makefile"), path.join(dir, "Makefile"));
  cpSync(path.join(ROOT, "scripts"), path.join(dir, "scripts"), { recursive: true });
  const standIn = path.join(dir, "stand-in");
  const bucket = path.join(standIn, "bucket");
  for (const [name] of LISTING) {
    mkdirSync(path.dirname(path.join(bucket, name)), { recursive: true });
    writeFileSync(path.join(bucket, name), "");
  }
  cpSync(path.join(ROOT, "test/fixtures/telemetry"), bucket, { recursive: true });
  const listing = LISTING.map(([name, mtime]) => ({
    name,
    custom_fields: { "goog-reserved-file-mtime": String(mtime) },
  }));
  writeFileSync(path.join(standIn, "listing.json"), JSON.stringify(listing));
  mkdirSync(path.join(standIn, "bin"));
  writeFileSync(path.join(standIn, "bin/gcloud"), GCLOUD);
  chmodSync(path.join(standIn, "bin/gcloud"), 0o755);
  return { dir, standIn };
}

const KEY = '{"type":"service_account","private_key":"made up"}';

interface Project {
  dir: string;
  standIn: string;
}

const envFor = ({ standIn }: Project, key: string): NodeJS.ProcessEnv => ({
  ...process.env,
  PATH: `${path.join(standIn, "bin")}:${process.env["PATH"] ?? ""}`,
  STAND_IN: standIn,
  GCP_SA_KEY: key,
  CLOUDSDK_AUTH_ACCESS_TOKEN: "placeholder",
});

const make = (at: Project, key: string, ...args: string[]) =>
  spawnSync("/usr/bin/env", ["make", "telemetry-facts", ...args], {
    cwd: at.dir,
    encoding: "utf8",
    env: envFor(at, key),
  });

test("the make target fetches what the laptop changed since the window's start, and writes the window's facts", () => {
  const at = project();
  const run = make(at, `GCP_SA_KEY='${KEY}'`, `FROM=${FROM}`, `TO=${TO}`);
  assert.equal(run.status, 0, run.stderr);

  const files = path.join(at.dir, ".tmp/telemetry/files");
  const fetched = globSync("**/*.jsonl", { cwd: files });
  assert.deepEqual(new Set(fetched), new Set(SELECTED), "the same folders as in the bucket, and nothing older");

  const facts = JSON.parse(readFileSync(path.join(at.dir, ".tmp/telemetry/facts.json"), "utf8")) as Facts;
  assert.deepEqual(facts.window, { from: "2026-03-02T00:00:00.000Z", to: "2026-03-09T00:00:00.000Z" });
  assert.deepEqual(facts.input, { logs: 2, metrics: 1, transcripts: 6, malformedLines: 1, copiedRecords: 3 });
  assert.deepEqual(globSync("**/*.json", { cwd: path.join(at.dir, ".tmp/telemetry") }), ["facts.json"]);
});

test("the key is unwrapped, used to sign in to a throwaway gcloud config, and never printed or kept", () => {
  const at = project();
  const run = make(at, `GCP_SA_KEY='${KEY}'`, `FROM=${FROM}`, `TO=${TO}`);
  assert.equal(readFileSync(path.join(at.standIn, "key.json"), "utf8"), KEY);
  const config = readFileSync(path.join(at.standIn, "config"), "utf8").trim();
  assert.equal(existsSync(config), false);
  assert.equal((run.stdout + run.stderr).includes("made up"), false);
});

test("a window that starts within a second keeps the files changed in that second", () => {
  const at = project();
  const run = make(at, KEY, "FROM=2026-03-02T00:00:00.500Z", `TO=${TO}`);
  assert.equal(run.status, 0, run.stderr);
  assert.equal(existsSync(path.join(at.dir, ".tmp/telemetry/files", SHOP, "edge.jsonl")), true);
});

test("a fetch the user interrupts leaves no key behind", async () => {
  const at = project();
  writeFileSync(path.join(at.standIn, "hang"), "");
  const fetching = spawn(process.execPath, ["scripts/telemetry-fetch.ts"], { cwd: at.dir, env: envFor(at, KEY) });
  const ended = once(fetching, "exit");
  const signedIn = path.join(at.standIn, "config");
  while (!existsSync(signedIn) || readFileSync(signedIn, "utf8") === "") await setTimeout(20);
  fetching.kill("SIGINT");
  const [code] = (await ended) as [number | null];
  assert.notEqual(code, 0);
  assert.equal(existsSync(readFileSync(signedIn, "utf8").trim()), false);
});

test("the key is gone before the facts are worked out, and an interrupt then stops the run at once", async () => {
  const at = project();
  writeFileSync(path.join(at.standIn, "pipe"), "");
  const args = ["scripts/telemetry-fetch.ts", "--from", FROM, "--to", TO];
  const fetching = spawn(process.execPath, args, { cwd: at.dir, env: envFor(at, KEY) });
  const ended = once(fetching, "exit");
  const pipe = path.join(at.dir, ".tmp/telemetry/files/laptop/projects/-work-site/pipe.jsonl");
  while (!existsSync(pipe)) await setTimeout(20);
  // Opens once the run reads the pipe as a transcript, and holds it there.
  const writer = await open(pipe, "w");
  const keyKept = existsSync(readFileSync(path.join(at.standIn, "config"), "utf8").trim());
  fetching.kill("SIGINT");
  // For a run that ignores the interrupt: it would wait on the pipe for good.
  const stuck = globalThis.setTimeout(() => fetching.kill("SIGKILL"), 2000);
  const [, signal] = (await ended) as [number | null, NodeJS.Signals | null];
  clearTimeout(stuck);
  await writer.close();
  assert.equal(keyKept, false);
  assert.equal(signal, "SIGINT");
});

test("a second fetch replaces the first, so no file of another window is left to count", () => {
  const at = project();
  make(at, KEY, `FROM=${FROM}`, `TO=${TO}`);
  const run = make(at, KEY, "FROM=2026-03-05T00:00:00Z", `TO=${TO}`);
  assert.equal(run.status, 0, run.stderr);
  const facts = JSON.parse(readFileSync(path.join(at.dir, ".tmp/telemetry/facts.json"), "utf8")) as Facts;
  assert.deepEqual(facts.input, { logs: 1, metrics: 1, transcripts: 1, malformedLines: 1, copiedRecords: 0 });
});

test("a window that isn't one is refused before anything is fetched", () => {
  const at = project();
  for (const [args, reason] of [
    [["DAYS=few"], /"few" is not a number of days/],
    [["DAYS=3", `FROM=${FROM}`], /DAYS or FROM/],
    [["TO=soon"], /"soon" is not a time/],
    [[`FROM=${TO}`, `TO=${FROM}`], /ends .* before it starts/],
  ] as const) {
    const run = make(at, KEY, ...args);
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, reason);
  }
  assert.equal(existsSync(path.join(at.dir, ".tmp")), false);
});

test("a run that can't sign in fails, says why, and leaves no facts, an earlier run's included", () => {
  const at = project();
  make(at, KEY, `FROM=${FROM}`, `TO=${TO}`);
  const run = make(at, "", `FROM=${FROM}`, `TO=${TO}`);
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /no active account/);
  assert.equal(existsSync(path.join(at.dir, ".tmp/telemetry/facts.json")), false);
});

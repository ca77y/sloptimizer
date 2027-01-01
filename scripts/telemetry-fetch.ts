// Downloads one window of telemetry from the bucket (docs/TELEMETRY.md) into .tmp/telemetry/files/, laid out as the
// bucket is, and writes the window's facts to .tmp/telemetry/facts.json. Both replace what an earlier run left there.
//
// Usage: node scripts/telemetry-fetch.ts [--days <n>] [--from <time>] [--to <time>], through `make telemetry-facts`.
//
// It runs the gcloud on the user's own PATH. With GCP_SA_KEY set, as in a cloud session, it signs in with that key in a
// throwaway gcloud config, which leaves the machine's own login alone. Without it, it uses that login.

import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseArgs, promisify } from "node:util";

import { telemetryFacts } from "./telemetry/facts.ts";
import type { Window } from "./telemetry/types.ts";
import { lastDays, toWindow } from "./telemetry/window.ts";

const BUCKET = "gs://sloptimizer-telemetry";
const OUT = ".tmp/telemetry";
const FILES = path.join(OUT, "files");
/** How many copies run at once; each is one gcloud process. */
const JOBS = 6;

const run = promisify(execFile);

/** Stops gcloud when the user interrupts the fetch, so the fetch fails and removes the key on its way out. */
const interrupted = new AbortController();
const SIGNALS = ["SIGINT", "SIGTERM", "SIGHUP"];
const interrupt = (signal: string): void => {
  interrupted.abort(new Error(`interrupted by ${signal}`));
};

type Gcloud = (args: string[], input?: string) => Promise<string>;

const ignore = (): void => {
  // For a gcloud that stops before reading its input: the run fails with its reason, so the broken pipe adds nothing.
};

/** Runs gcloud without the placeholder access token a cloud session presets, which the bucket refuses. */
function gcloudWith(config: Record<string, string>): Gcloud {
  const env: NodeJS.ProcessEnv = { ...process.env, ...config };
  delete env["CLOUDSDK_AUTH_ACCESS_TOKEN"];
  return async (args, input = "") => {
    const running = run("gcloud", args, { env, maxBuffer: 2 ** 28, signal: interrupted.signal });
    running.child.stdin?.on("error", ignore).end(input);
    const { stdout } = await running;
    return stdout;
  };
}

/** Signs in with the key in a config folder of its own. The key may come wrapped, as `GCP_SA_KEY='{...}'`. */
async function signIn(key: string, folder: string): Promise<Gcloud> {
  const json = key.slice(key.indexOf("{"), key.lastIndexOf("}") + 1);
  if (json === "") throw new Error("GCP_SA_KEY holds no JSON key");
  const file = path.join(folder, "key.json");
  writeFileSync(file, json, { mode: 0o600 });
  const gcloud = gcloudWith({ CLOUDSDK_CONFIG: folder });
  await gcloud(["auth", "activate-service-account", `--key-file=${file}`]);
  return gcloud;
}

interface BucketObject {
  name: string;
  /** The file's modification time on the laptop, in Unix seconds. The upload time says nothing about a session. */
  custom_fields?: { "goog-reserved-file-mtime"?: string };
}

/**
 * The objects that can hold an event of the window: every file changed at or after its start. One changed after its end
 * was still being written, and holds the window's events too.
 */
function inWindow(objects: BucketObject[], { from }: Window): string[] {
  const start = Math.floor(Date.parse(from) / 1000);
  return objects.filter((o) => Number(o.custom_fields?.["goog-reserved-file-mtime"]) >= start).map((o) => o.name);
}

/** Copies the objects folder by folder, because one copy of them all would drop their folders and mix same names. */
async function download(gcloud: Gcloud, names: string[]): Promise<void> {
  const folders = Map.groupBy(names, (name) => path.posix.dirname(name)).entries();
  const copyNext = async (): Promise<void> => {
    for (const [folder, own] of folders) {
      const target = path.join(FILES, folder);
      mkdirSync(target, { recursive: true });
      await gcloud(["storage", "cp", "-I", `${target}/`], own.map((name) => `${BUCKET}/${name}\n`).join(""));
    }
  };
  await Promise.all(Array.from({ length: JOBS }, copyNext));
}

/** Downloads the window's files. The key is on disk only in here, and an interrupt in here still removes it. */
async function fetchFiles(window: Window): Promise<void> {
  for (const signal of SIGNALS) process.on(signal, interrupt);
  const config = mkdtempSync(path.join(os.tmpdir(), "telemetry-gcloud-"));
  try {
    const key = process.env["GCP_SA_KEY"];
    const gcloud = key ? await signIn(key, config) : gcloudWith({});
    const format = "--format=json(name,custom_fields)";
    const objects = JSON.parse(await gcloud(["storage", "objects", "list", `${BUCKET}/**`, format])) as BucketObject[];
    const names = inWindow(objects, window);
    console.error(`Fetching ${names.length} of ${objects.length} objects`);
    await download(gcloud, names);
  } finally {
    rmSync(config, { recursive: true, force: true });
    for (const signal of SIGNALS) process.off(signal, interrupt);
  }
}

const { values } = parseArgs({
  options: { days: { type: "string" }, from: { type: "string" }, to: { type: "string" } },
});
if (values.days && values.from) throw new Error("set DAYS or FROM, not both");
const to = values.to ?? new Date().toISOString();
const window = values.from ? toWindow(values.from, to) : lastDays(values.days ?? "7", to);

// First, so a run that fails leaves no facts of another window behind.
rmSync(OUT, { recursive: true, force: true });
mkdirSync(FILES, { recursive: true });
await fetchFiles(window);
const facts = path.join(OUT, "facts.json");
writeFileSync(facts, `${JSON.stringify(await telemetryFacts(FILES, window), null, 2)}\n`);
console.log(`Facts from ${window.from} to ${window.to}: ${facts}`);

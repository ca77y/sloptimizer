// Releases plugins: sets each one's version in plugins/<plugin>/.claude-plugin/plugin.json, commits only those
// manifests on master, and pushes that commit to origin. A release has no git tag (AGENTS.md). It checks everything
// before it writes, and puts the manifests back if the commit fails, so a refused release changes nothing.
//
// Usage: node scripts/release.ts <plugin>=<x.y.z> [<plugin>=<x.y.z> ...], through `make release`.
//
// It runs the git on the maintainer's own PATH.
/* eslint-disable sonarjs/no-os-command-from-path */

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const git = (...args: string[]): string =>
  execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();

const VERSION = /^\d+\.\d+\.\d+$/;
const VERSION_FIELD = /("version"\s*:\s*)"[^"]*"/;

interface Bump {
  plugin: string;
  version: string;
  file: string;
  /** The manifest's text as it is before the release. */
  manifest: string;
}

function parse(args: string[]): Bump[] {
  if (args.length === 0) throw new Error('name each plugin and its new version: VERSIONS="<plugin>=<x.y.z> ..."');
  const bumps = args.map((arg): Bump => {
    const at = arg.indexOf("=");
    const [plugin, version] = [arg.slice(0, Math.max(at, 0)), arg.slice(at + 1)];
    if (!/^[\w-]+$/.test(plugin) || !VERSION.test(version)) throw new Error(`"${arg}" is not <plugin>=<x.y.z>`);
    const file = `plugins/${plugin}/.claude-plugin/plugin.json`;
    if (!existsSync(file)) throw new Error(`no plugin "${plugin}": ${file} doesn't exist`);
    return { plugin, version, file, manifest: readFileSync(file, "utf8") };
  });
  const names = bumps.map((b) => b.plugin);
  const twice = names.find((n, i) => names.indexOf(n) !== i);
  if (twice) throw new Error(`"${twice}" is named twice`);
  return bumps;
}

/** Whether version a is higher than b, comparing major, minor and patch as numbers. */
function higher(a: string, b: string): boolean {
  const x = a.split(".").map(Number);
  const y = b.split(".").map(Number);
  const i = x.findIndex((part, j) => part !== y[j]);
  return i !== -1 && (x[i] ?? 0) > (y[i] ?? 0);
}

function checkVersions(bumps: Bump[]): void {
  for (const b of bumps) {
    const { version: current } = JSON.parse(b.manifest) as { version?: unknown };
    if (typeof current !== "string" || !VERSION.test(current))
      throw new Error(`${b.file} has no x.y.z version to compare with`);
    if (!higher(b.version, current))
      throw new Error(`${b.plugin} ${b.version} is not higher than its current version, ${current}`);
  }
}

function checkRepo(bumps: Bump[]): void {
  const branch = git("branch", "--show-current");
  if (branch !== "master") throw new Error(`releases are made on master, and this is "${branch || "a detached HEAD"}"`);
  if (git("status", "--porcelain", "--", ...bumps.map((b) => b.file)))
    throw new Error("a manifest to release has uncommitted changes");
  git("fetch", "--quiet", "origin", "master");
  if (git("rev-parse", "HEAD") !== git("rev-parse", "FETCH_HEAD"))
    throw new Error("master is not the same commit as origin/master: pull or push first");
}

function main(args: string[]): void {
  const bumps = parse(args);
  checkVersions(bumps);
  checkRepo(bumps);
  for (const b of bumps)
    writeFileSync(
      b.file,
      b.manifest.replace(VERSION_FIELD, (_, key: string) => `${key}"${b.version}"`),
    );
  const files = bumps.map((b) => b.file);
  const what = new Intl.ListFormat("en", { type: "conjunction" }).format(bumps.map((b) => `${b.plugin} ${b.version}`));
  try {
    git("commit", "--quiet", "-m", `chore: release ${what}`, "--", ...files);
  } catch (error) {
    // A failed commit, such as on the pre-commit hook, leaves the manifests as they were, so the release can rerun.
    for (const b of bumps) writeFileSync(b.file, b.manifest);
    throw error;
  }
  git("push", "--quiet", "origin", "master");
  console.log(`Released ${what}, pushed to origin/master. To load it in Claude Code, run:

  /plugin marketplace update sloptimizer
  /reload-plugins`);
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(`release: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}

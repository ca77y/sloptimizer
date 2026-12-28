// Releases plugins: sets each one's version in plugins/<plugin>/.claude-plugin/plugin.json, commits those manifests on
// master with the changelog and the versions' eval reports, tags the commit <plugin>--v<x.y.z> for each plugin, and
// pushes the commit and its tags to origin together. docs/RELEASE.md says what comes before and after it. It checks
// everything before it writes, and puts the manifests back if the commit fails, so a refused release changes nothing.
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
const CHANGELOG = "docs/CHANGELOG.md";
const VERSION_FIELD = /("version"\s*:\s*)"[^"]*"/;

interface Bump {
  plugin: string;
  version: string;
  file: string;
  /** The tag's name, in the form Claude Code resolves a plugin dependency's version by. */
  tag: string;
  /** Where `make eval-release` keeps this version's report, when it has one. */
  report: string;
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
    return {
      plugin,
      version,
      file,
      tag: `${plugin}--v${version}`,
      report: `eval/results/${plugin}-${version}`,
      manifest: readFileSync(file, "utf8"),
    };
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

/** Each version needs its entry in the changelog: a `## <plugin> <x.y.z>` heading, a date after it or not, with text. */
function checkChangelog(bumps: Bump[]): void {
  const sections = existsSync(CHANGELOG) ? readFileSync(CHANGELOG, "utf8").split(/^## /m).slice(1) : [];
  for (const b of bumps) {
    const entry = sections.find((s) => `${s.split("\n", 1)[0] ?? ""} `.startsWith(`${b.plugin} ${b.version} `));
    if (!entry?.slice(entry.indexOf("\n")).trim())
      throw new Error(
        `${CHANGELOG} has no entry for ${b.plugin} ${b.version}: write it under "## ${b.plugin} ${b.version}"`,
      );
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
  for (const { tag } of bumps)
    if (git("tag", "--list", tag) || git("ls-remote", "--tags", "origin", `refs/tags/${tag}`))
      throw new Error(`the tag ${tag} already exists`);
}

function main(args: string[]): void {
  const bumps = parse(args);
  checkVersions(bumps);
  checkChangelog(bumps);
  checkRepo(bumps);
  for (const b of bumps)
    writeFileSync(
      b.file,
      b.manifest.replace(VERSION_FIELD, (_, key: string) => `${key}"${b.version}"`),
    );
  const reports = bumps.map((b) => b.report).filter((r) => existsSync(r));
  const files = [...bumps.map((b) => b.file), CHANGELOG, ...reports];
  const what = new Intl.ListFormat("en", { type: "conjunction" }).format(bumps.map((b) => `${b.plugin} ${b.version}`));
  try {
    // A new report is untracked, and a commit by path takes only what git knows.
    if (reports.length > 0) git("add", "--", ...reports);
    git("commit", "--quiet", "-m", `chore: release ${what}`, "--", ...files);
  } catch (error) {
    // A failed commit, such as on the pre-commit hook, leaves the manifests as they were, so the release can rerun.
    for (const b of bumps) writeFileSync(b.file, b.manifest);
    if (reports.length > 0) git("reset", "--quiet", "--", ...reports);
    throw error;
  }
  for (const b of bumps) git("tag", "--annotate", "--message", `${b.plugin} ${b.version}`, b.tag);
  const tags = bumps.map((b) => b.tag);
  const push = ["push", "--quiet", "--atomic", "origin", "master", ...tags.map((t) => `refs/tags/${t}`)];
  try {
    git(...push);
  } catch {
    throw new Error(`${what} is committed and tagged here but not pushed. To finish, run: git ${push.join(" ")}`);
  }
  console.log(`Released ${what}, pushed to origin/master with the tag ${tags.join(" and ")}. To load it in Claude Code, run:

  /plugin marketplace update sloptimizer
  /reload-plugins`);
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(`release: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}

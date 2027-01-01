// Prints the facts of one window as JSON, from telemetry already downloaded into a folder laid out as the bucket is
// (docs/TELEMETRY.md). It needs no GCP access. `make telemetry-facts` downloads the files and does the same.
//
// Usage: node scripts/telemetry-facts.ts <folder> --from <time> --to <time>

import { parseArgs } from "node:util";

import { telemetryFacts } from "./telemetry/facts.ts";
import { toWindow } from "./telemetry/window.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { from: { type: "string" }, to: { type: "string" } },
});
const [folder] = positionals;
if (!folder || !values.from || !values.to) throw new Error("name the folder, --from and --to");
const facts = await telemetryFacts(folder, toWindow(values.from, values.to));
console.log(JSON.stringify(facts, null, 2));

// u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
// make.fun entry (program/v1, Node 22).
// The program writes exactly one line — a machine-written warning label
// from an AI that has watched its owner hit Reply All six times in a week
// — to /output/entry.txt
// (gate: UTF-8 text, 1 to 200 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "WARNING: You have pressed Reply All 6 times this week. I have disabled the button, and your last 'oops, wrong chat' is now the company screensaver.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");

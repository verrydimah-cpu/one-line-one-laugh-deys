// One Line, One Laugh — entry program for make.fun.
//
// The whole entry is a single funny line, written to entry.txt inside
// the output directory. The gate allows 1 to 140 characters of UTF-8
// text, so the joke has to land in one breath: a tiny scene, one turn,
// and a last word that reframes everything before it.
//
// The line: an umbrella gives love advice. "Opening up" is the hinge —
// it is what an umbrella literally does, and exactly what the narrator
// keeps doing for fair-weather people. No setup paragraph, no second
// line, no meme to lean on: the laugh is in the wording itself.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke, kept as small named pieces so the build reads like the
// joke is told: a question, a pause, then the umbrella's verdict.
const QUESTION = "I asked my umbrella about love, and it said: ";
const VERDICT =
  "stop opening up for people who only show up when it's raining.";

// Assemble the single line and check it against the gate's cap before
// anything touches the disk, so a bad edit fails loudly here instead
// of silently producing an invalid entry.
function buildEntry(): string {
  const line = (QUESTION + VERDICT).trim();
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.length > 140) {
    throw new Error(`entry line is ${line.length} chars, over the 140 cap`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return line;
}

// Resolve the output directory the grader recipe names: the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output.
// Never a bare relative path — the grader runs this program from a
// neutral working directory of its own choosing.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

// Empty the output directory's contents so a stale file from an
// earlier run can never leak into this entry. Only the contents are
// removed; the directory itself always stays in place.
function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  const line = buildEntry();
  const outDir = resolveOutputDir();
  clearOutputDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote entry.txt (${line.length} chars) to ${outDir}`);
}

main();

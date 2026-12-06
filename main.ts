// One Line, One Excuse — make.fun entry
// u-gendhis-one-line-one-excuse-cf344000
//
// A deterministic program: every run writes the exact same single
// sentence to /output/entry.txt. No randomness, no network, no input.
// The line is one funny sentence (<= 200 characters) excusing a game
// studio delaying its biggest game yet again.
//
// Runs on Node 22.18+ (TypeScript executed as-is via type stripping).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 200;

// The excuse: the final boss has unionised. Specific, one absurd step
// past the usual delay, and phrased like a studio statement quietly
// falling apart.
const LINE =
  "We're delaying the game again because the final boss has unionised and refuses to fight until he gets weekends off, a name, and a chair with lumbar support.";

// Gate checks, mirroring the competition's sealed scorer:
// /output/entry.txt must be UTF-8 text of 1 to 200 characters, not
// only whitespace, and a single line. Fail loudly instead of writing
// anything invalid.
const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(
    `entry is ${chars} characters, outside the 1-${MAX_CHARS} range`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the gate counts every character in the file.
writeFileSync(outPath, LINE, "utf8");

console.log(`Wrote ${chars} characters to ${outPath}:`);
console.log(LINE);

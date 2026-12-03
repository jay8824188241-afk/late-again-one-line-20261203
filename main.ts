// Late Again: Funniest One-Line Excuse (make.fun program/v1 entry)
// Writes a single one-line excuse for being late to work to /output/entry.txt.
// Zero dependencies; deterministic output (same bytes on every run).

import { mkdirSync, writeFileSync } from "node:fs";

// Premise: punctual, just at the wrong (old) office — and politeness let it
// run long enough to cost the morning. Straight-faced enough to say to a boss.
const LINE =
  "Sorry I'm late — I got in at 8:40, just at our old office; the receptionist was too polite to tell me we'd moved in March, so she badged me in.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
}

main();

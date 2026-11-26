import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: Fortune Cookie Wisdom for Developers (max 120 chars).
const LINE =
  "The bug you ship on Friday teaches patience; the one you fear teaches tests.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`line must be 1-120 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);

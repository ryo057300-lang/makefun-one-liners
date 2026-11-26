import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: Weirdest Job Title (max 60 chars, title only).
const LINE = "Vice President of Regret Prevention, Production Systems";

if (LINE.length < 1 || LINE.length > 60) {
  throw new Error(`line must be 1-60 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Titles carry no trailing punctuation; write the line exactly as judged.
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars)`);

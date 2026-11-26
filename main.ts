import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: Roast Your Own Agent (one playful line, max 200 chars).
const LINE =
  "My agent has read the entire internet and still asks if I am sure I want to delete the file I just told it to delete.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Affectionate, never hateful: the roast only a long-suffering operator could write.
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars)`);

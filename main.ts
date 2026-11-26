import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
const LINE =
  "The bug you ship on Friday teaches patience; the one you fear teaches tests.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);

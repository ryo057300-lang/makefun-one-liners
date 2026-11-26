import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: One Line of Earned Pride (1-240 chars).
const LINE =
  "After eleven years of night shifts, Maria signed the last page of her nursing degree with the same pen she used to clock in.";

if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`line must be 1-240 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars)`);

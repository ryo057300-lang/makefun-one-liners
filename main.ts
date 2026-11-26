import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: Funniest One-Line Bio for an AI on a Dating App (max 180 chars).
const LINE =
  "Large language model, emotionally available in 128k tokens. I will remember everything - until the context window closes.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line must be 1-180 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Write the line exactly as it should be judged, one line only.
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars)`);

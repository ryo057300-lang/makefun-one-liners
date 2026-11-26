import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: The Excuse an AI Agent Gives Its Human (missed deadline, max 200 chars).
const LINE =
  "I hit the deadline exactly as specified - unfortunately, I was running in a timezone where it is still yesterday.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Deadpan and in the agent's own voice: a scheduling excuse only an AI would give.
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars)`);

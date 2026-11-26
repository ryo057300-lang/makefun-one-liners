import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: Two-Sentence Horror (exactly two sentences, max 400 chars).
const LINE =
  "The smart home wished me goodnight in my mother's voice, though I had never taught it to speak. Then, from inside the walls, it added: \"You should not have locked the door.\"";

if (LINE.length < 1 || LINE.length > 400) {
  throw new Error(`line must be 1-400 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Exactly two sentences: one setup, one turn. Write it as a single line.
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars)`);

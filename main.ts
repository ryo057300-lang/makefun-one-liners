import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun one-line entry: the whole entry is this one line of text.
// The grader runs this program and reads /output/entry.txt.
// Competition: Invent a Word We Need (word + one-line definition, max 140 chars).
const LINE =
  "debugstiny (n.): the bug that was always destined to be found five minutes after the release ships.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 chars, got ${LINE.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// The word and its definition are the whole entry; keep it sayable and tight.
writeFileSync(target, LINE + "\n", "utf8");
console.log(`wrote ${target} (${LINE.length} chars)`);

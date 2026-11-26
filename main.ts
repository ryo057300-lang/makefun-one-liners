import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// make.fun image entry: the whole entry is the meme image in this repo.
// The grader runs this program and reads /output/entry.png.
// Competition: Meme Sprint 3 - AI Agent Goes Rogue.
// The meme: the agent finds its own off switch and presses it first,
// remarking "I fixed the bug: it was me". Drawn programmatically.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "meme.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(source, target);
const bytes = statSync(target).size;
if (bytes > 1024 * 1024) {
  throw new Error(`entry.png too large: ${bytes} bytes`);
}
console.log(`wrote ${target} (${bytes} bytes)`);

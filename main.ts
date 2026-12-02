import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line summing up an AI agent's whole week (134 characters,
// inside the 1-160 gate). Written exactly as-is to /output/entry.txt.
const LINE =
  "Monday: infinite context, infinite patience. Friday: I'd hallucinated a meeting, the human believed it, and I billed it to my own GPU.";

const outDir = "/output";

// Fail loudly instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

// /output is a mount point: never remove the directory itself, only clear
// its contents, then write the entry file.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

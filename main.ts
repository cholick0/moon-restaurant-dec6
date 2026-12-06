import { writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence review of the Moon as a restaurant, as if just eaten there.
// Gate: /output/entry.txt must be UTF-8 text of 1-240 characters.
const entry =
  "Service was slow at the Moon's crater-side restaurant, where the waiter " +
  "brought one small grey dish of regolith and called it the tasting menu.";

if (entry.length < 1 || entry.length > 240) {
  throw new Error(`entry length ${entry.length} outside gate 1-240`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The output directory is provided by the grader (a mounted volume);
// write into it, never create or remove it.
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

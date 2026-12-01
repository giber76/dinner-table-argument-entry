// The Dinner Table Argument Line — entry program.
// Writes a single original line (85 chars, within the 1-180 gate)
// to /output/entry.txt. Nothing else is written.
// Joke construction: ketchup on steak is the canonical dinner-table
// heresy, and the line defends it with a two-part turn — a good steak
// survives a condiment, a bad one needs it — so the argument lands
// whether the table thinks the steak is good or bad.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Ketchup on steak is fine — a good steak survives a condiment, and a bad one needs it.";

// Validate the line against the gate before writing anything: the entry
// must be a single line of 1-180 characters, not only whitespace, and
// valid UTF-8. Fail loudly instead of writing an entry the gate refuses.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line");
}
if (/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(LINE)) {
  throw new Error("entry line contains a lone surrogate and is not valid UTF-8");
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

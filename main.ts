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

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

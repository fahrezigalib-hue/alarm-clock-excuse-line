// Entry for "The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You".
// Writes the one-liner to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I did ring, twice; then you hit snooze with the confidence of a man defusing a bomb, so I assumed we were both choosing unemployment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

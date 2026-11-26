// The Funniest One-Line Resignation Letter — make.fun entry.
// Writes the resignation letter of a cron job: one line, 133 characters,
// no trailing newline, to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate requires 1-140 UTF-8 characters of non-whitespace text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I resign. I've fired every minute since March, received no thank-you, and the only thing I've ever successfully scheduled is burnout.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

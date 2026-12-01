// Entry for make.fun "Fortune in One Breath".
//
// The entry is a single sentence of fortune-cookie wisdom for a person
// living in 2026, short enough to fit on a paper slip and worth keeping
// in a wallet: in a year of accounts, passwords and backed-up lives,
// the small act of writing a thing down is what saves the future.
//
// The program writes that sentence to /output/entry.txt: UTF-8 text,
// at most 80 characters, as the contest's gate requires.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fortune itself: concrete, 2026-specific (passwords, backups),
// and phrased as advice a stranger would actually keep.
const line =
  "Back up what you love today; tomorrow's luck favours the saved.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical, the way a
// printed fortune slip says the same thing every time it is unfolded.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");

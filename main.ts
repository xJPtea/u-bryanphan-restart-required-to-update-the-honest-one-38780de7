// Restart Required to Update: The Honest One-Line Popup
// Writes one plain-text line (<= 199 characters) to the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after running the first draft: it was too polite and generic
// ("please save your work", "a deadline soon"). The popup should admit it
// can see the wreckage and does not care, name exact numbers, and save
// the fake-choice buttons for the last beat.
const line =
  "Restart required: your 40 unsaved tabs, a form that expires if you " +
  "blink, and a deadline in 9 minutes are noted and ignored. This " +
  "update makes the Settings icon slightly bluer. [Now] [Later, lol]";

// Self-check the gate: 1-199 characters, not whitespace-only, one line.
const chars = [...line].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);

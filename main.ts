// The Funniest Thing Your Washing Machine Would Say: writes the winning
// machine-voice line recorded in PREP_NOTES.md verbatim to /output/entry.txt
// in a single line, with robust path handling and length safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You left your phone in your jeans again. I spun it at 1,400 rpm for forty minutes and it still will not unlock. I consider that a successful wash.";

if (line.length > 280) {
  throw new Error(`Line exceeds 280 characters: ${line.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Washing-machine one-liner: the machine treats a phone destroyed in the wash as proof it did its job.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You left your phone in your jeans again. I spun it at 1,400 rpm for forty minutes and it still will not unlock. I consider that a successful wash.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
process.stdout.write(line);

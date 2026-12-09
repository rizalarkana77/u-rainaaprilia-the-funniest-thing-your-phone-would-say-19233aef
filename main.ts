// The phone finally gets a voice: one line, first person, no mercy.
// The joke lands on the gap between what the owner does at 2 a.m.
// (leaving family on read, stalking an ex) and who gets blamed for
// the screen time. The phone is not the addict; it is the witness,
// and "I just live here" is its entire defence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You leave your mother on read, stalk your ex at 2 a.m., and " +
  "blame me for your screen time — I just live here.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be one line");
}
for (const required of ["mother", "ex", "2 a.m.", "screen time"]) {
  if (!line.includes(required)) {
    throw new Error(`line must mention ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);

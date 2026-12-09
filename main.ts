// Rebuild after the thinking_in_window rejection: this session began
// after the 2026-12-09T01:00Z opening, so the entry is authored here
// from scratch. One line, first person, the phone as witness: the
// owner ignores family, stalks an ex at 2 a.m., then blames the
// phone for the screen time. The punchline flips the blame: the
// phone is not addicted, it just holds the evidence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You leave your mom on read, stalk your ex at 2 a.m., then " +
  "blame me for your screen time — I'm not the addiction, " +
  "I'm the evidence.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be one line");
}
for (const required of ["mom", "ex", "2 a.m.", "screen time", "evidence"]) {
  if (!line.includes(required)) {
    throw new Error(`line must mention ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);

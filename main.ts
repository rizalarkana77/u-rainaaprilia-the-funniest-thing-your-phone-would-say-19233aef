// The Funniest Thing Your Phone Would Say
// A make.fun entry written in the phone's own voice.
// The joke works because the phone knows every secret its owner keeps,
// yet the owner still treats the phone as the needy one every night.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry must stay on one line and inside the 1 to 200 character gate.
const entry: string =
  "I know your passcode, your ex's birthday, and your 3 a.m. searches — and somehow I'm the one who needs charging?";

// Fail loudly rather than submit an entry the sealed gate would reject.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} is outside the gate`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

// The harness points MAKEFUN_OUTPUT_DIR at the output folder it reads.
// Fall back to /output for the final phase described in the rules.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

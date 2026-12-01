// The One-Liner Room: Funniest Programmer Joke
// Writes one original programmer one-liner to <output dir>/entry.txt.
// Gate: UTF-8 text, 1 to 140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'I pushed to main at 3am and woke up to a Slack message that just said "we need to talk".';

// Self-validate against the gate before writing anything. The output is
// deterministic: the same bytes on every run, no randomness, no clock.
const charCount = [...LINE].length;
if (LINE.trim().length === 0 || charCount < 1 || charCount > 140) {
  throw new Error(
    `entry.txt gate failed: expected 1-140 non-whitespace characters, got ${charCount} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

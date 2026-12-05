// Nightshift V2 — writes the tagline to the grader's output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tagline =
  "Nightshift caught a $0.04 x402 overcharge at 3 a.m. — and posted the fix.";

function checkTagline(line: string): void {
  const words = line.trim().split(/\s+/);
  if (line.length < 1 || line.length > 100) {
    throw new Error(`tagline must be 1-100 characters, got ${line.length}`);
  }
  if (words.length >= 15) {
    throw new Error(`tagline must be under 15 words, got ${words.length}`);
  }
  if (/\n/.test(line)) {
    throw new Error("tagline must be one line");
  }
}

function main(): void {
  checkTagline(tagline);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), tagline, "utf8");
}

main();

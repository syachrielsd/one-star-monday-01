/**
 * One Star for Monday — make.fun entry
 * u-clever-harbor-75-one-star-for-monday-9ead4a61
 *
 * Writes a single one-star review of Monday, written as if Monday were a
 * restaurant, to (MAKEFUN_OUTPUT_DIR || '/output')/entry.txt.
 *
 * Gate: UTF-8 text, 1-180 characters, one line, at most 25 words, non-blank.
 * The program enforces the gate loudly before writing, then reads the file
 * back and verifies byte-equality.
 */

import * as fs from "node:fs";
import * as path from "node:path";

// Screening winner (#16, 25/25): three beats (lukewarm coffee, soggy
// weekend, itemized bill), two specifics (Table 6, 168), final clause
// reframes the bill as a sentence for the whole week: 168 hours, none
// refundable. Only Monday bills you for the entire week.
// Revise pass: "this morning" anchors the scene and "by the hour" tightens
// the bill beat, lifting the line from 118 to ~136 chars toward the
// 140-180 target without touching the kicker, which stays last.
const ENTRY: string =
  "At Table 6 this morning, Monday brought lukewarm coffee, a soggy weekend, and a bill itemized by the hour: 168 of them, none refundable.";

function fail(message: string): never {
  console.error(`FATAL: ${message}`);
  process.exit(1);
}

function main(): void {
  const line: string = ENTRY;

  // Gate enforcement, before writing anything.
  if (line.trim().length === 0) {
    fail("entry is blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  const charCount: number = [...line].length;
  if (charCount < 1 || charCount > 180) {
    fail(`entry is ${charCount} characters, must be 1-180`);
  }
  const words: string[] = line.trim().split(/\s+/);
  if (words.length > 25) {
    fail(`entry is ${words.length} words, must be at most 25`);
  }

  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath: string = path.join(outDir, "entry.txt");

  fs.writeFileSync(outPath, line, "utf8");

  // Read back and verify byte-equality.
  const readBack: string = fs.readFileSync(outPath, "utf8");
  if (readBack !== line) {
    fail("verification failed: entry.txt does not match the entry byte-for-byte");
  }

  console.log(`entry.txt written: ${charCount} chars, ${words.length} words`);
  console.log(line);
}

main();

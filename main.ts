// Two Hours Late, One Perfect Excuse
// Writes one believable but ridiculous text to the boss after oversleeping two hours to /output/entry.txt for the judge to weigh.
// Gate: UTF-8 text, 1-180 characters, not only white space; task cap 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry\u2014my alarm rang at seven, I negotiated five more minutes, and woke at nine having signed a two-hour treaty. ETA twenty; coffee's mine.";

// Refuse anything the gate or the word cap would reject, so the text lands exactly as written.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.trim().length < 1 || entry.length > 180 || wordCount > 25) {
  throw new Error(`entry is ${entry.length} chars / ${wordCount} words; gate needs 1-180 chars, at most 25 words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/180 chars, ${wordCount}/25 words)`);

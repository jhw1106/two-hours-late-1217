// Two Hours Late, One Perfect Excuse
// The program writes a single boss-bound text, sent after oversleeping two hours,
// to /output/entry.txt where the pairwise judge reads it.
// Gate: UTF-8 text of 1-180 characters; the task caps the message at 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: five negotiated minutes quietly became a signed two-hour treaty,
// and the sender still offers the concrete ETA and coffee a real boss wants.
const excuse =
  "Sorry—my alarm rang at seven, I negotiated five more minutes, and woke at nine having signed a two-hour treaty. ETA twenty; coffee's mine.";

const words = excuse.trim().split(/\s+/).length;
if (excuse.trim().length < 1 || excuse.length > 180 || words > 25) {
  throw new Error(`excuse is ${excuse.length} chars / ${words} words; needs 1-180 chars and at most 25 words`);
}

// Only a message inside both caps reaches the judge's file, exactly as authored.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length}/180 chars, ${words}/25 words)`);

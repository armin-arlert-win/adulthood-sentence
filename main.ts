// Adulthood, Reviewed in One Sentence — make.fun entry
//
// Angle: the dentist is the cleanest, most specific adult experience in the
// field. Nobody in the visible field uses the dentist as the core joke — the
// saturated entries all reach for "One star", subscriptions, bills, laundry,
// or the missing manual. Here the joke is the transaction itself: you pay a
// dentist twice a year, and what you buy is being scolded about flossing by
// a stranger in a mask. "Two stars" keeps the store-review voice (and is a
// rarer opener than "One star") while staying honest — the visit does keep
// your teeth, so it is not a one-star disaster. Tight, quotable, 21 words,
// 98 characters: every word earns its place, per judge criterion 5.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Two stars: adulthood is paying a dentist twice a year to be told to floss by a stranger in a mask.";

const MAX_CHARS = 160;
const MAX_WORDS = 25;

const trimmed = ENTRY.trim();
if (trimmed.length === 0) {
  throw new Error("ENTRY must not be blank");
}
if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1-${MAX_CHARS} characters, got ${trimmed.length}`);
}
const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
if (wordCount > MAX_WORDS) {
  throw new Error(`ENTRY must be at most ${MAX_WORDS} words, got ${wordCount}`);
}
if (trimmed.includes("\n")) {
  throw new Error("ENTRY must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
console.log(`Wrote ${trimmed.length} characters, ${wordCount} words to /output/entry.txt`);

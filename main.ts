// One line about a phone dying at one percent.
// The joke lives in what the last seconds do to a memory:
// a breakup voice note sped up to beat the shutdown is
// remembered forever at auctioneer speed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "My phone hit 1%. I played her breakup voice note at 2x to beat the shutdown, so now I remember being dumped by an auctioneer.";

// The gate wants 1..140 characters of real text, so refuse
// to ship anything blank, padded, or over the limit.
if (line.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}
if (line !== line.trim()) {
  throw new Error("entry line carries padding whitespace");
}
if ([...line].length > 140) {
  throw new Error(`entry line is ${[...line].length} characters, gate is 140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Read the file back and confirm the bytes on disk are the
// line we meant to enter, newline and all.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line + "\n") {
  throw new Error("read-back of /output/entry.txt does not match the entry line");
}

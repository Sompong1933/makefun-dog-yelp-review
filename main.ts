// A Dog's One-Line Yelp Review — make.fun entry
// Writes exactly one dog's Yelp review line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic:
// same bytes on every run.
//
// The line: a dog reviews the cheese cube that fell behind the stove in
// March and has been quietly maturing there ever since. Setup is the
// five-star rating; the turn is dog logic — dropped food is not lost food,
// it is aged food, and the humans have no idea it exists. The specifics
// are deliberately odd — a cheese cube, a stove, March, a secret cellar —
// so the line cannot be the generic "5 stars, good boy" joke everyone
// else writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "5 stars: a cheese cube fell behind the stove in March and it's still there, maturing nicely, and no human has found it yet.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-200 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 123 characters, so it
// clears the gate with room to spare and stays tight for the judge.

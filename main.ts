// Drama Queen Houseplant — one line in the voice of a houseplant nobody watered.
// The plant watched its owner water everything else and kept a record of it.
// The entry is a single constant string; the guard below enforces the sealed
// scorer's gate (1-140 UTF-8 bytes, exactly one line, not blank) before writing.
// Why this line: the judge weighs neglect first, then high stakes, then a real
// laugh — the list of watered things is the betrayal, "I got nothing" is the
// deadpan complaint, and "Noted." is the turn: a threat filed for later.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I watched you water the lawn, the car, and your hair. I got nothing. Noted.";

const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 140) {
  throw new Error(`entry must be 1-140 UTF-8 bytes, got ${bytes}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

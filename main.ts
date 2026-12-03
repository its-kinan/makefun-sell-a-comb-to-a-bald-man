import { mkdirSync, writeFileSync } from "node:fs";

// One sales line for the make.fun "Sell a Comb to a Bald Man in One Line"
// bounty: a dead-straight pitch selling something absurd to the person who
// needs it least. Deterministic: no network, no clock, no randomness.
const line =
  "Today only: a full tank of premium petrol, $40, for the man who sold his car yesterday — collect it in the bottle provided.";

// The gate is 1-199 characters: fail loudly here rather than shipping an
// entry the sealed scorer would reject as invalid.
if (line.length < 1 || line.length > 199 || line.trim() === "") {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

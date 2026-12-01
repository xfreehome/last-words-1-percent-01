// Last Words at 1 Percent — make.fun bounty
// Writes one line — the funniest last words a phone speaks as its
// battery hits 1% — to /output/entry.txt.
// Gate: UTF-8 text, 1 to 200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "At 1%, I confess: I was never really at 100%. I just enjoyed watching you panic.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1–200 gate`);
}
if (!entry.trim() || entry.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);

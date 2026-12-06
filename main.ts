import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one bold, falsifiable line about Bitcoin and AI in 2027.
// Two checkable claims in one line — AI agents outbuying human retail,
// and a price ceiling — instead of the obvious "both will be enormous".
const ENTRY =
  "In 2027, AI agents will buy more Bitcoin than human retail buyers combined, and BTC will still close the year under $150,000.";

// Gate guard: the sealed scorer requires 1–180 UTF-8 chars, single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180 || ENTRY.includes("\n")) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outDir}/entry.txt`);

// One Line, No Mercy: Roast Your Wi-Fi
// Writes the single roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is a fixed string: the program's job is only to emit it, byte for byte,
// after proving it passes the competition gate itself.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "My Wi-Fi only drops out when something matters, then returns with full bars and the confidence of a man who was never wrong.";

// Gate, mirrored from the competition spec: /output/entry.txt must be UTF-8 text
// of 1 to 180 characters, not only white space. Fail loudly instead of emitting
// a line the judge would never see.
if (ROAST.length < 1 || ROAST.length > 180) {
  throw new Error(`roast is ${ROAST.length} chars, outside the 1-180 gate`);
}
if (ROAST.trim().length === 0) throw new Error("roast is whitespace-only");
if (ROAST.includes("\n")) throw new Error("roast must be a single line");
if (ROAST.includes("—")) throw new Error("roast must not contain an em dash");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ROAST, "utf8");
// Read back what was written and confirm it is byte-for-byte the roast.
const written = readFileSync(outPath, "utf8");
if (written !== ROAST) throw new Error("entry.txt round-trip mismatch");
console.log(`wrote ${ROAST.length} chars to ${outPath}`);

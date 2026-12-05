// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry.
// Writes the one-line roast to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Text only; nothing connects.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Four bars, zero spine:";
const PUNCH =
  "my Wi-Fi dies every time I press send, then comes back just to watch the error message load.";

function buildEntry(): string {
  return `${SETUP} ${PUNCH}`;
}

// Judge criteria: a roast of the entrant's own Wi-Fi and its betrayal,
// a precise recognisable sting, and a visual twist that lands last.
const REQUIRED = [
  "Four bars, zero spine",
  "my Wi-Fi dies every time I press send",
  "comes back just to watch the error message load.",
];

function missingPhrases(text: string): string[] {
  return REQUIRED.filter((s) => !text.includes(s));
}

function assertGate(text: string): void {
  // Gate: 1-180 characters of UTF-8 text, not only whitespace.
  // The file carries the line plus one trailing newline, so both counts
  // must sit inside the gate.
  if (text.length < 1 || text.length > 179) {
    throw new Error(`gate: line is ${text.length} chars, must be 1-179`);
  }
  if (text.trim().length === 0) throw new Error("gate: line is blank");
  if (text.length + 1 > 180) {
    throw new Error("gate: line + newline exceeds 180 chars");
  }
  const missing = missingPhrases(text);
  if (missing.length > 0) {
    throw new Error(`completeness: missing ${missing.join("; ")}`);
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = buildEntry();
  assertGate(text);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  // Read-back check: what landed on disk must be exactly the gated line.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== text + "\n") {
    throw new Error("read-back: entry.txt does not match the gated line");
  }
  console.log(`wrote entry.txt (${text.length} chars + newline)`);
}

main();

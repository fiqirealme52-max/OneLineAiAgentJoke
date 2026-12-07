import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest AI Agent Joke: how these systems apologize and confidently get things wrong.
const TEXT =
  "My AI agent apologized for the mistake, explained the mistake in detail, then confidently made the exact same mistake with better formatting.";

// The gate requires 1-280 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 280 || !TEXT.trim()) {
  throw new Error("entry must be 1-280 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
// Write the entry exactly as-is: no trailing newline, so the counted length stays the text length.
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");

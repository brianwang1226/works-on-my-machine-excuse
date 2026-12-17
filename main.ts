// Works on My Machine: The Funniest One-Line AI Excuse — entry for make.fun
// Writes one line to entry.txt. Gate: 1-280 characters.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The machine as accomplice: one secret .env, 14 uncommitted fixes,
// and a fan noise passed off as documentation. 147 of 280 chars (52.5%).
const ENTRY =
  "It works on my machine because my machine is an accomplice: one secret .env, 14 uncommitted fixes, and a fan noise I've been calling documentation.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  for (const slot of ["accomplice", "14 uncommitted fixes", "documentation"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Exactly three words before the parenthesis; the parenthetical is the
// short reason. Revised from the first draft ("Deploy Broke Prod ...",
// 37 chars) to land in the 60-120 character target with a sharper joke:
// everyone knows a Friday deploy plus a vibes-based rollback is the outage.
const ENTRY = "Friday Deploy Happened (the rollback plan was just vibes and hope)";

function validate(text: string): string[] {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text !== text.trim()) throw new Error("entry must not have leading/trailing whitespace");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  const total = text.length + 1; // trailing newline written to entry.txt
  if (total < 1 || total > 140) throw new Error(`entry plus newline must be 1-140 characters, got ${total}`);
  const match = text.match(/^(.+?)\s+\(([^()]*)\)$/);
  if (!match) throw new Error("entry must be '<three words> (<short reason>)'");
  const words = match[1].trim().split(/\s+/).filter(Boolean);
  if (words.length !== 3) throw new Error(`expected exactly 3 words before parenthesis, got ${words.length}: ${words.join(" ")}`);
  if (!match[2].trim()) throw new Error("parenthetical reason must not be empty");
  return words;
}

const alertWords = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${outPath}`);
console.log(`Entry: ${ENTRY}`);
console.log(`Alert words (${alertWords.length}): ${alertWords.join(" | ")}`);
console.log(`Characters (including trailing newline): ${ENTRY.length + 1} / 140`);

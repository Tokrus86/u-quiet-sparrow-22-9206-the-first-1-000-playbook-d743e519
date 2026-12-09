// The First $1,000 Playbook.
// Writes one short plan for making $1,000 in the first week with an AI agent
// to /output/entry.txt. Node 22 stdlib only. No network, no build step.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Day 1: your agent drafts a sample pack - 7 social posts and 2 short blog posts - for one local business.",
  "Day 2-3: it emails 40 small businesses offering a weekly content pack for $250, sample attached.",
  "Expect 8 replies, 4 buy.",
  "Day 4-7: the agent writes each client pack (it researches the business first, so posts sound real, not generic).",
  "Math: 4 packs x $250 = $1,000. Cost: $0.",
  "Allow one client to ghost - pitch 50, not 40, so a dropout still leaves $1,000.",
  "First action today: make the sample pack.",
];
const plan = parts.join(" ");

// Gate bounds: entry must be 1-900 characters, one line, no leading/trailing whitespace.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 900;

function assertValidEntry(text: string): void {
  if (text.length < MIN_ENTRY_CHARS || text.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry plan fails gate: ${text.length} chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry plan fails gate: blank");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry plan fails gate: must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry plan fails gate: leading or trailing whitespace");
  }
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Round-trip check: the file on disk must be exactly what we built.
  if (readFileSync(outPath, "utf8") !== text) {
    throw new Error("entry write verification failed: file differs from plan");
  }
}

assertValidEntry(plan);
writeEntry(plan);

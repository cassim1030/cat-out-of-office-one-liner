// Cat's Out-of-Office
// slug: u-geanvitor1-cat-s-out-of-office-aa7fccc5
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Out of office: my human is on vacation, so I'm in charge. Urgent emails will be knocked off the counter, and everything else can wait until I finish this nap.";

const GATE_MAX = 200;

function assertEntry(text: string): number {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (chars < 1 || chars > GATE_MAX) throw new Error(`entry length out of gate: ${chars}`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  return chars;
}

function writeEntry(text: string): void {
  const chars = assertEntry(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

writeEntry(entry);

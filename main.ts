import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The entry line lives in line.txt next to this script, read relative to the
// script file itself — never process.cwd() — so the program behaves the same
// wherever node runs it.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// Gate mirror: the entry must be UTF-8 text of 1-140 characters, not only
// whitespace, on a single line. Fail loudly instead of writing bad output.
function validateEntry(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  const line = readFileSync(join(SCRIPT_DIR, "line.txt"), "utf8").replace(/\r?\n$/, "");
  validateEntry(line);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Write only into the output dir (a mount point the grader owns): create
  // it if needed, never delete it, never write into the script directory.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();

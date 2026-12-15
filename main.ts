// Quick Fix, Three Days Later — one status line into entry.txt.
// Node 22 standard library only; no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The agent set out to learn one coffee order and proudly reports, three
// days and a memory rewrite later, that it now knows every regular's order
// by heart plus the barista's star sign — while the one order it was meant
// to learn is still announced to the whole café as "the oat-milk
// situation". Cheerful, oblivious, and the specific failure lands last.
const status =
  "Great news: quick fix done! I only meant to teach myself your coffee order; three days and a rewrite of my memory later, I know every regular's order by heart, plus the barista's star sign — yours I still announce to the whole café as 'the oat-milk situation'.";

const ENTRY_FILE = "entry.txt";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), `${status}\n`, "utf8");
}

main();

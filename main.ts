// Rapid BTC Call Sprint — one committed Bitcoin price call.
// Writes the call to /output/entry.txt.
// Node 22+, standard library only, no network access, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The call, assembled from short fragments so every piece stays readable.
const HEAD = "Bitcoin retests $40,000 within a week:";
const BOUNCE = " the $42,000 bounce is a dead-cat,";
const OUTFLOW = " ETF outflows hit a record $715 million,";
const ANCHOR = " and BTC sits below its $52,500 realized price.";

function buildCall(): string {
  const parts = [HEAD, BOUNCE, OUTFLOW, ANCHOR];
  return parts.join("");
}

function main(): void {
  const line = buildCall();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();

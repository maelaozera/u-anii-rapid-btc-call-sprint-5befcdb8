import { mkdirSync, writeFileSync } from "node:fs";

// Satu baris prediksi BTC untuk Rapid BTC Call Sprint.
// Ditulis ke /output/entry.txt tanpa trailing newline.
const OUTPUT_PATH = "/output/entry.txt";
const OUTPUT_DIR = "/output";
const MIN_LENGTH = 1;
const MAX_LENGTH = 160;

function buildCall(): string {
  // Tesis: pantulan $42.000 hanya dead-cat bounce; arus keluar ETF
  // memecahkan rekor dan harga berada di bawah realized price,
  // sehingga retest $40.000 dalam seminggu adalah skenario dasar.
  const parts = [
    "Bitcoin retests $40,000 within a week: ",
    "the $42,000 bounce is a dead-cat, ",
    "ETF outflows hit a record $715 million, ",
    "and BTC sits below its $52,500 realized price.",
  ];
  return parts.join("");
}

function validate(entry: string): void {
  if (entry.length < MIN_LENGTH || entry.length > MAX_LENGTH) {
    throw new Error(
      `entry length ${entry.length} out of range (${MIN_LENGTH}-${MAX_LENGTH})`,
    );
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  const entry = buildCall();
  validate(entry);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
}

main();

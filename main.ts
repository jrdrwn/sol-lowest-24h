import { mkdirSync, writeFileSync } from "node:fs";

// One bold call: SOL's lowest price in the next 24 hours.
// Grounded 2026-12-08 ~21:30 WIB: SOL ~$59.68, down ~1.9% in 24h,
// today's low $58.68, first support $58.66, lower Bollinger band ~$57.14.
const line =
  "$57.14 — SOL taps its lower Bollinger band after breaking today's $58.68 low.";

// Validation guard: single line, 1–180 chars, not only whitespace.
if (line.trim().length === 0 || line.length > 180 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1–180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

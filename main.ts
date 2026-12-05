// Gold or Bitcoin: One Line, One Year Out
// Writes one line of plain text to /output/entry.txt (UTF-8, 1-140 characters).
// Node 22, stdlib only, no network. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: the pick is Bitcoin, on the sharpest supply-side fact in the
// debate — the April 2024 halving cut new issuance to roughly 0.8% a year,
// below gold's ~1.5% mine-supply growth — while spot-ETF buyers keep
// absorbing the new float. The line faces its own main risk head-on: a 50%
// drawdown may hit first, and the pick still stands, because the argument is
// about a year of compounding scarcity, not a smooth ride.
const ENTRY =
  "Bitcoin: post-halving issuance is ~0.8%/yr vs ~1.5% for mined gold, and ETF buyers absorb new supply — even if a 50% drawdown hits first.";

// Gate check, mirroring the competition rules: 1-140 Unicode code points,
// single line, not only whitespace.
const codePoints = [...ENTRY].length;
if (codePoints < 1 || codePoints > 140) {
  throw new Error(`entry is ${codePoints} code points; must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${codePoints} code points)`);

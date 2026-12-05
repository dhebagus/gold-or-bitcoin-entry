import { mkdirSync, writeFileSync } from "node:fs";

// Gold or Bitcoin: One Line, One Year Out
// Pick: gold. Based on live CoinGecko data fetched 5 Dec 2026, 23:20 WIB:
// BTC $42,218 (-17.7% in 24h) vs gold (PAXG) $3,747.84 (+0.31% in 24h).
// On the day Bitcoin lost nearly a fifth of its value, gold held $3,748 —
// the store-of-value case is the one that does not panic.
const LINE =
  "Gold: BTC fell 17.7% to $42,218 today while gold held $3,748 — central banks bought 1,000+ tonnes, and slow 1.5% supply growth never panics.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, one line.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);

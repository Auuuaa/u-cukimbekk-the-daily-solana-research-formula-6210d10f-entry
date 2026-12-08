import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "07:00 UTC loop.",
  "1) PULL: CoinGecko + Birdeye price/volume, Helius RPC on-chain (new mints, whale wallets, Jupiter DEX volume), Santiment/X sentiment, Dune.",
  "2) SCORE: GPT-4o-mini ranks movers; flag 24h vol >2x 30d median, whale inflow >$500k, or sentiment z>2.",
  "3) ALERT: Telegram posts ranked brief; PagerDuty only if SOL ±8%/1h or exploit detected.",
  "4) DEDUP: Redis token+signal key, 6h cooldown; 18:00 UTC digest.",
  "5) FAIL-SAFE: Helius 429 → 60s backoff x3, then CoinGecko fallback; gaps logged to Sentry, never silent; quiet Sunday = weekly rollup.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);

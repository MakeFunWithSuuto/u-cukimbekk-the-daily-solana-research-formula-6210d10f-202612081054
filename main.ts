import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `00:05 UTC Prefect Solana quant+AI loop:
1. INGEST->DuckDB: Helius (CEX), Birdeye (vol/liq), Pyth (LST/USDC peg), DeFiLlama (TVL), Jito (tips), X (dev); 5rps, 3x retry, Triton fallback.
2. SCORE+AI: Python grades T-24h alerts, drops <$500k liq, caps top-6 (storm brake) on 30d z>2.5 vol/TVL/tips, >$2M flow, >1% depeg; Claude 3.5 Haiku JSON ($0.50/d) links X, drops conf<0.6 (cap->[NO-LLM]).
3. ALERT: P0 (depeg/z>4)->PagerDuty+#sol-risk; P1 (<=5)->Slack #sol-alpha; 0->00:20 digest; 48h (token,rule) dedupe (+50% re-arm); log.
4. SAFE: Stale>15m/null halts feed; X=[NO-X]; Healthchecks.io pages.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `00:05 UTC (Prefect) Solana quant loop:
1. INGEST: Helius RPC (whale/CEX flows), Birdeye (SPL vol/liq), Pyth (spot), DeFiLlama (TVL/fees), Jito (MEV tips), X API (dev posts) -> DuckDB; 5rps cap, 3x backoff, Triton RPC fallback.
2. SCORE: Python computes 30d z-scores, drops <$500k liq; Claude Haiku (JSON schema, $0.50/d cap) tags catalysts/risks.
3. ACT: Alert Slack #sol-alpha (z>2.5 vol/TVL, >$2M flow, >1% depeg); Redis 6h (token,rule) dedupe; log outcomes to DuckDB; 00:15 quiet-day digest.
4. FAILSAFE: Stale >15m/null halts signal; PagerDuty+Healthchecks.io page loudly on fail.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

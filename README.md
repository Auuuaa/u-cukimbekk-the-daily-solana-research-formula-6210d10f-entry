# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Auuuaa/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Auuuaa/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula that automates daily Solana market research and alerting. `main.ts` (Node 22 stdlib only, no network) writes the formula to `/output/entry.txt`.

The formula runs a 07:00 UTC daily loop: pull price, on-chain and sentiment data from named sources (CoinGecko, Birdeye, Helius RPC, Jupiter, Santiment, X, Dune), score movers with GPT-4o-mini against real thresholds (24h volume >2x 30d median, whale inflow >$500k, sentiment z>2), alert via Telegram with PagerDuty escalation (SOL ±8%/1h or exploit), dedup with Redis keys and a 6h cooldown, and fail safely with backoff, fallback and Sentry logging.

Built for [make.fun](https://make.fun/?ref=j8zsssgk) — The Daily Solana Research Formula.

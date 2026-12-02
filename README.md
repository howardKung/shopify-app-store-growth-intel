# 2026 Shopify Niche Opportunity & Gap Intelligence Engine

> **Neutral Market Research & SaaS Gap Telemetry** — Identifies monetized Shopify App Store categories where established paid incumbents show rising merchant dissatisfaction, developer reply neglect, and long-tenure (`>= 1 yr`) customer churn.

## Architecture & Compliance Guarantees

1. **Pure Node.js 22 Native `fetch`** — Zero external paid APIs, zero headless browsers, zero third-party npm dependencies.
2. **Strict Anti-429 Rate Limiting** — Enforces a randomized `1,600ms–2,200ms` delay between every outbound request, exponential backoff on HTTP `429` (`15s -> 30s -> 60s`), and atomic checkpoint caching (`data/cache.json`) for seamless resume.
3. **100% Zero-PII Redline Enforcement** —
   - **Never persists** raw review full text, merchant store names, merchant countries, reviewer emails, or merchant review URLs in any file (`data/cache.json`, `JSON`, `CSV`, or `Markdown`).
   - Review blocks (`ratings[]=1` & `ratings[]=2`) are parsed **strictly in memory** to extract only star rating, review date, usage tenure (`Over X years using the app`), developer reply date (`data-merchant-review-reply`), and deterministic abstract pain tags:
     - `Pricing Hike / Billing Shock`
     - `Broken After Theme Update`
     - `Unresponsive Support`
     - `Buggy Sync / Integration`
     - `Missing Export / Core Feature`
     - `Performance / Store Lag`
4. **Abandonment Proxy Metrics** — Because Shopify App Store listings do not expose a "Last Updated" timestamp, this engine computes:
   - `unrepliedRatePct`: percentage of recent 1–2★ reviews with zero developer reply.
   - `daysSinceLastDevReply`: days elapsed since the developer's most recent public reply.
   - `neg30d` / `neg180d`: recent negative velocity.
   - `veteranChurnCount`: 1–2★ churn count from merchants using the app `>= 1 year`.

## Quick Start

```bash
# 1. Run Zero-PII compliance & parser unit tests
npm test

# 2. Run rapid sample scan (~3-5 min) across seeds + high-hit categories
npm run scan:sample

# 3. Run full Top-50 market scan
npm run scan:top50

# 4. Re-generate Markdown & CSV deliverables from existing JSON
npm run report
```

### Optional CLI Flags

```bash
node src/cli.mjs --sample --seed-file ./data/seeds.json
node src/cli.mjs --top50 --sitemap --force
```

## Deliverables Generated (`output/`)

- `output/TOP5_FREE_TEASER.md` — Top 5 free community teaser breakdown.
- `output/SHOPIFY_GAP_REPORT_PRO.md` — `$29` one-time PRO intelligence report with MVP entry wedges and pricing gap windows.
- `output/shopify_gap_intelligence.csv` — Derived telemetry CSV (official Shopify listing URLs only, 0 raw reviews, 0 PII).
- `output/shopify_gap_intelligence.json` — Structured derived JSON backing all reports.

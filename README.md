# 2026 Shopify Niche Opportunity & Gap Intelligence Engine

> **Live Weekly Programmatic Intelligence Feed:** **[https://howardkung.github.io/shopify-app-store-growth-intel/](https://howardkung.github.io/shopify-app-store-growth-intel/)**  
> **SignalStack RevOps OS Unified Hub:** **[https://howardkung.github.io/signalstack-revops-os/](https://howardkung.github.io/signalstack-revops-os/)**

**Neutral Market Research & SaaS Gap Telemetry** — Identifies monetized Shopify App Store categories where established paid incumbents show rising merchant dissatisfaction, developer reply neglect, and long-tenure (`>= 1 yr`) customer churn. Ready for both standalone CLI execution and one-click **Apify Store Pay-Per-Event (`shopify-gap-signal-extracted`)** deployment.

---

## Architecture & Compliance Guarantees

1. **Pure Node.js 22 Native `fetch`** — Zero external paid APIs, zero headless browsers, lightweight 256MB–512MB container footprint.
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
4. **Abandonment Proxy Metrics** — Computes:
   - `unrepliedRatePct`: percentage of recent 1–2★ reviews with zero developer reply.
   - `daysSinceLastDevReply`: days elapsed since the developer's most recent public reply.
   - `neg30d` / `neg180d`: recent negative velocity.
   - `veteranChurnCount`: 1–2★ churn count from merchants using the app `>= 1 year`.

---

## Quick Start (CLI & Apify Store Packaging)

```bash
# 1. Run Zero-PII compliance & parser unit tests
npm test

# 2. Run rapid sample scan (~3-5 min) across seeds + high-hit categories
npm run scan:sample

# 3. Run full Top-50 market scan
npm run scan:top50

# 4. Re-generate Markdown & CSV deliverables from existing JSON
npm run report

# 5. Run Apify Actor entrypoint (Pay-Per-Event with $0 Zero-Charge Protection)
npm start
```

### Deliverables Generated (`output/` & `docs/`)

- [`docs/index.html`](./docs/index.html) — Public interactive [Live Weekly Gap Feed](https://howardkung.github.io/shopify-app-store-growth-intel/) with search, pain-tag filters, and CSV/JSON export.
- [`output/TOP5_FREE_TEASER.md`](./output/TOP5_FREE_TEASER.md) — Top 5 free community teaser breakdown.
- [`output/SHOPIFY_GAP_REPORT_PRO.md`](./output/SHOPIFY_GAP_REPORT_PRO.md) — PRO intelligence report with MVP entry wedges and pricing gap windows.
- [`output/shopify_gap_intelligence.csv`](./output/shopify_gap_intelligence.csv) — Derived telemetry CSV (official Shopify listing URLs only, 0 raw reviews, 0 PII).
- [`output/shopify_gap_intelligence.json`](./output/shopify_gap_intelligence.json) — Structured derived JSON backing all reports.
- [`.actor/actor.json`](./.actor/actor.json), [`.actor/input_schema.json`](./.actor/input_schema.json), [`Dockerfile`](./Dockerfile) — Standard Apify Store container packaging.

---

## SignalStack Zero-PII B2B Signal APIs & RevOps Ecosystem

Pair weekly Shopify SaaS gap intelligence with our production **Zero-PII** corporate signal APIs (featuring `$0` Zero-Charge Protection on empty filter matches):

| Signal Engine / Kit | Pricing | Live Portal / Checkout | Source Repo |
| :--- | :---: | :--- | :--- |
| **SignalStack RevOps OS (Flagship Hub)** | Free Live Explorer | [howardkung.github.io/signalstack-revops-os](https://howardkung.github.io/signalstack-revops-os/) | [signalstack-revops-os](https://github.com/howardKung/signalstack-revops-os) |
| **Ecommerce Store App Intel API** | `$10.00 / 1,000` | [Launch on Apify ↗](https://apify.com/howardkung/ecommerce-store-app-intel-api-zero-pii) | [ecommerce-store-app-intel](https://github.com/howardKung/ecommerce-store-app-intel) |
| **Multi-ATS Hiring Signals API** | `$15.00 / 1,000` | [Launch on Apify ↗](https://apify.com/howardkung/multi-ats-hiring-signals-api-zero-pii) | [multi-ats-hiring-signals](https://github.com/howardKung/multi-ats-hiring-signals) |
| **Company DNS, Email-Auth & Tech-Stack** | `$8.00 / 1,000` | [Launch on Apify ↗](https://apify.com/howardkung/company-dns-email-auth-tech-stack-signals-zero-pii) | [domain-dns-tech-trust-signals](https://github.com/howardKung/domain-dns-tech-trust-signals) |
| **US Startup Funding — SEC Form D API** | `$10.00 / 1,000` | [Launch on Apify ↗](https://apify.com/howardkung/sec-form-d-funding-signals) · [Live Daily Tracker](https://howardkung.github.io/sec-form-d-funding-signals/) | [sec-form-d-funding-signals](https://github.com/howardKung/sec-form-d-funding-signals) |
| **SEC Form 4 Insider Cluster Buys API** | `$10.00 / 1,000` | [Launch on Apify ↗](https://apify.com/howardkung/sec-form4-insider-cluster-buys-api-zero-pii) | [sec-form4-insider-cluster-buys](https://github.com/howardKung/sec-form4-insider-cluster-buys) |
| **VS Code & OpenVSX Extension Gap Radar** | Open-Source + Apify | [GitHub Repository ↗](https://github.com/howardKung/chrome-vscode-extension-intel) | [chrome-vscode-extension-intel](https://github.com/howardKung/chrome-vscode-extension-intel) |
| **AgentGuard Pro Kit (n8n + Supabase + MCP)** | **`$49` Solo / `$89` Agency** | **[Buy on Gumroad ↗](https://howardk1.gumroad.com/l/agentguard-pro-kit)** | [agentguard-kit](https://github.com/howardKung/agentguard-kit) |

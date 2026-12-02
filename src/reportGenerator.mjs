import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function escapeCsvCell(val) {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function generateTop5TeaserMarkdown(payload) {
  const top5 = (payload.apps || []).slice(0, 5);
  const dateLabel = (payload.generatedAt || new Date().toISOString()).slice(0, 10);

  const lines = [
    '# 2026 Shopify Niche Opportunity & Gap Intelligence — Top 5 Free Teaser',
    '',
    `> **Snapshot Date:** ${dateLabel} | **Compliance:** 100% Zero-PII Derived Telemetry (No raw review text, no merchant names, no store URLs)`,
    `> **Stage 1 Gate:** Verified paid monthly plan (\`$X/mo\`) + \`>= 30\` reviews + \`<= 4.4★\` overall rating`,
    '',
    'This teaser highlights the **top 5 highest-scoring Shopify App Store gap opportunities** ranked by our `OpportunityScore (0–100)` engine — combining proven paid demand, recent 1–2★ dissatisfaction velocity, developer reply neglect proxies, and long-tenure (`>= 1 yr`) veteran merchant churn.',
    '',
    '## Leaderboard Snapshot (Top 5)',
    '',
    '| Rank | App | Niche | Rating | Reviews | Paid Plans | Unreplied 1-2★ | Last Dev Reply | Veteran Churn (1yr+) | Score |',
    '|---:|---|---|---:|---:|---|---:|---:|---:|---:|',
  ];

  top5.forEach((app, idx) => {
    const m = app.reviewMetrics;
    const replyGap =
      m.daysSinceLastDevReply === null
        ? 'N/A'
        : m.daysSinceLastDevReply >= 999
          ? 'No replies in sample'
          : `${m.daysSinceLastDevReply}d ago`;
    lines.push(
      `| ${idx + 1} | [${app.appName}](${app.appUrl}) | ${app.category} | ${app.ratingValue}★ | ${app.ratingCount} | ${app.pricingSummary} | ${m.unrepliedRatePct}% | ${replyGap} | ${m.veteranChurnCount} | **${app.opportunityScore}/100** |`
    );
  });

  lines.push('', '## Detailed Teaser Breakdowns', '');

  top5.forEach((app, idx) => {
    const m = app.reviewMetrics;
    const rec = app.mvpRecommendation;
    const tagsStr =
      m.topPainTags && m.topPainTags.length > 0
        ? m.topPainTags.map((t) => `\`${t.tag}\` (${t.sharePct}%)`).join(', ')
        : '`General Product Friction`';

    lines.push(
      `### #${idx + 1}. ${app.appName} — Score: ${app.opportunityScore}/100`,
      `- **Official Listing:** ${app.appUrl}`,
      `- **Category / Developer:** ${app.category} · ${app.developerName}`,
      `- **Pricing Structure:** ${app.pricingSummary}`,
      `- **Abandonment & Neglect Proxy:** \`${m.abandonmentSignal}\` — **${m.unrepliedRatePct}%** unreplied 1–2★ rate (last dev reply: ${m.daysSinceLastDevReply >= 999 ? 'none in sample' : `${m.daysSinceLastDevReply} days ago`})`,
      `- **Dissatisfaction Velocity & Veteran Churn:** **${m.neg30d}** neg (30d) / **${m.neg180d}** neg (180d) across ${m.sampledNegReviews} sampled 1–2★ reviews · **${m.veteranChurnCount}** churn signals from merchants using the app \`>= 1 year\``,
      `- **Top Abstract Pain Clusters:** ${tagsStr}`,
      `- **Suggested Pricing Window:** ${rec.pricingGapWindow}`,
      `- **MVP Attack Wedge:** ${rec.mvpWedge}`,
      ''
    );
  });

  lines.push(
    '---',
    '',
    '### Unlock the Full Dataset (`$29` One-Time)',
    'The full **2026 Shopify Niche Opportunity & Gap Intelligence Report (`SHOPIFY_GAP_REPORT_PRO.md` + `shopify_gap_intelligence.csv`)** includes all qualified incumbents, full 4-pillar score breakdowns, pricing gap windows, and ready-to-execute MVP positioning angles.',
    ''
  );

  return lines.join('\n');
}

export function generateProReportMarkdown(payload) {
  const apps = payload.apps || [];
  const dateLabel = (payload.generatedAt || new Date().toISOString()).slice(0, 10);

  const avgScore =
    apps.length > 0
      ? (apps.reduce((sum, a) => sum + a.opportunityScore, 0) / apps.length).toFixed(1)
      : '0.0';
  const highNeglectCount = apps.filter(
    (a) =>
      a.reviewMetrics.abandonmentSignal === 'CRITICAL_ABANDONED' ||
      a.reviewMetrics.abandonmentSignal === 'HIGH_NEGLECT'
  ).length;

  const lines = [
    '# 2026 Shopify Niche Opportunity & Gap Intelligence Report (PRO Edition)',
    '',
    `**Edition:** $29 One-Time Market Intelligence Pack | **Generated:** ${dateLabel} | **Mode:** \`${payload.mode || 'sample'}\``,
    `**Compliance Guarantee:** Zero PII — 0 raw review text, 0 merchant store names, 0 merchant countries, 0 reviewer URLs.`,
    '',
    '## Executive Summary',
    `- **Candidates Evaluated:** ${payload.scanSummary?.candidatesEvaluated ?? apps.length}`,
    `- **Qualified Monetized Gap Targets:** ${apps.length} (Paid monthly plan + \`>= 30\` reviews + \`<= 4.4★\`)`,
    `- **Average OpportunityScore:** **${avgScore} / 100**`,
    `- **High-Neglect / Abandonment Signal Apps:** **${highNeglectCount} / ${apps.length}**`,
    '',
    '## Scoring Methodology (0–100)',
    '1. **Demand & Monetization Proof (0–30):** Review volume (`log10` scale) + paid monthly plan ARPU anchor.',
    '2. **Merchant Dissatisfaction Severity (0–25):** Distance below `4.5★` + 30d/180d 1–2★ review velocity.',
    '3. **Developer Neglect Proxy (0–25):** `unrepliedRatePct` on recent 1–2★ reviews + `daysSinceLastDevReply` (Shopify exposes no "last updated" field, making reply responsiveness the highest-signal abandonment proxy).',
    '4. **Veteran Switching Urgency (0–20):** Count & share of 1–2★ reviews from `>= 1 year` paying veterans (`veteranChurnCount`).',
    '',
    '## Full Ranked Opportunity Matrix',
    '',
    '| # | App | Category | Rating | Reviews | Paid Range | 30d / 180d Neg | Unreplied % | Last Reply | Veterans 1yr+ | Signal | Score |',
    '|---:|---|---|---:|---:|---|---:|---:|---:|---:|---|---:|',
  ];

  apps.forEach((app, idx) => {
    const m = app.reviewMetrics;
    const replyGap =
      m.daysSinceLastDevReply === null
        ? 'N/A'
        : m.daysSinceLastDevReply >= 999
          ? 'None'
          : `${m.daysSinceLastDevReply}d`;
    lines.push(
      `| ${idx + 1} | [${app.appName}](${app.appUrl}) | ${app.category} | ${app.ratingValue}★ | ${app.ratingCount} | ${app.pricingSummary} | ${m.neg30d} / ${m.neg180d} | ${m.unrepliedRatePct}% | ${replyGap} | ${m.veteranChurnCount} | \`${m.abandonmentSignal}\` | **${app.opportunityScore}** |`
    );
  });

  lines.push('', '## Actionable MVP Playbooks & Pricing Gap Windows', '');

  apps.forEach((app, idx) => {
    const m = app.reviewMetrics;
    const b = app.scoreBreakdown;
    const rec = app.mvpRecommendation;
    const painStr =
      m.topPainTags && m.topPainTags.length > 0
        ? m.topPainTags.map((t) => `${t.tag} (${t.count}x / ${t.sharePct}%)`).join(' · ')
        : 'General Product Friction';

    lines.push(
      `### ${idx + 1}. ${app.appName} (\`${app.slug}\`) — OpportunityScore: ${app.opportunityScore}/100`,
      `- **Shopify App Store URL:** ${app.appUrl}`,
      `- **Developer:** ${app.developerName} | **Niche:** ${app.category} | **Built for Shopify:** ${app.builtForShopify ? 'Yes' : 'No'}`,
      `- **Current Rating & Pricing:** ${app.ratingValue}★ (${app.ratingCount} total reviews) | ${app.pricingSummary}`,
      `- **Score Breakdown:** Demand \`${b.demandMonetization}/30\` · Dissatisfaction \`${b.dissatisfactionSeverity}/25\` · Neglect \`${b.developerNeglect}/25\` · Veteran Urgency \`${b.veteranUrgency}/20\``,
      `- **1–2★ Telemetry (${m.sampledNegReviews} sampled):** \`neg30d=${m.neg30d}\`, \`neg180d=${m.neg180d}\`, \`unrepliedRate=${m.unrepliedRatePct}%\`, \`lastDevReply=${m.lastDevReplyDate || 'None in sample'}\` (${m.daysSinceLastDevReply >= 999 ? '999+ days' : `${m.daysSinceLastDevReply}d ago`}), \`veteranChurnCount=${m.veteranChurnCount}\` (${m.veteranChurnRatePct}%)`,
      `- **Abstract Pain Clusters:** ${painStr}`,
      `- **Pricing Gap Window:** ${rec.pricingGapWindow}`,
      `- **Recommended MVP Entry Wedge:** ${rec.mvpWedge}`,
      ''
    );
  });

  return lines.join('\n');
}

export function generateCsv(payload) {
  const headers = [
    'rank',
    'slug',
    'app_name',
    'shopify_app_url',
    'developer_name',
    'category',
    'opportunity_score',
    'rating_value',
    'rating_count',
    'has_free_plan',
    'min_paid_monthly_usd',
    'max_paid_monthly_usd',
    'pricing_summary',
    'sampled_neg_reviews',
    'neg_30d',
    'neg_180d',
    'unreplied_rate_pct',
    'last_dev_reply_date',
    'days_since_last_dev_reply',
    'veteran_churn_count',
    'veteran_churn_rate_pct',
    'abandonment_signal',
    'primary_pain_driver',
    'top_pain_tags',
    'suggested_entry_price_usd',
    'pricing_gap_window',
    'mvp_wedge',
    'scanned_at',
  ];

  const rows = [headers.map(escapeCsvCell).join(',')];
  const apps = payload.apps || [];

  apps.forEach((app, idx) => {
    const m = app.reviewMetrics;
    const rec = app.mvpRecommendation;
    const tagsStr = (m.topPainTags || []).map((t) => `${t.tag} (${t.sharePct}%)`).join('; ');

    const row = [
      idx + 1,
      app.slug,
      app.appName,
      app.appUrl,
      app.developerName,
      app.category,
      app.opportunityScore,
      app.ratingValue,
      app.ratingCount,
      app.hasFreePlan,
      app.minPaidPriceMonthly,
      app.maxPaidPriceMonthly,
      app.pricingSummary,
      m.sampledNegReviews,
      m.neg30d,
      m.neg180d,
      m.unrepliedRatePct,
      m.lastDevReplyDate || '',
      m.daysSinceLastDevReply ?? '',
      m.veteranChurnCount,
      m.veteranChurnRatePct,
      m.abandonmentSignal,
      rec.primaryPainDriver,
      tagsStr,
      rec.suggestedEntryPriceMonthly,
      rec.pricingGapWindow,
      rec.mvpWedge,
      app.scannedAt,
    ];
    rows.push(row.map(escapeCsvCell).join(','));
  });

  return rows.join('\n') + '\n';
}

export async function generateAllReports(rootDir, payloadOverride = null) {
  const outputDir = path.join(rootDir, 'output');
  await fs.mkdir(outputDir, { recursive: true });

  let payload = payloadOverride;
  if (!payload) {
    const raw = await fs.readFile(path.join(outputDir, 'shopify_gap_intelligence.json'), 'utf8');
    payload = JSON.parse(raw);
  }

  const teaserMd = generateTop5TeaserMarkdown(payload);
  const proMd = generateProReportMarkdown(payload);
  const csvContent = generateCsv(payload);

  const teaserPath = path.join(outputDir, 'TOP5_FREE_TEASER.md');
  const proPath = path.join(outputDir, 'SHOPIFY_GAP_REPORT_PRO.md');
  const csvPath = path.join(outputDir, 'shopify_gap_intelligence.csv');

  await Promise.all([
    fs.writeFile(teaserPath, teaserMd, 'utf8'),
    fs.writeFile(proPath, proMd, 'utf8'),
    fs.writeFile(csvPath, csvContent, 'utf8'),
  ]);

  return { teaserPath, proPath, csvPath };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  generateAllReports(rootDir)
    .then((paths) => {
      console.log('Generated Zero-PII reports:', paths);
    })
    .catch((err) => {
      console.error('Report generation failed:', err);
      process.exit(1);
    });
}

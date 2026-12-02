import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import {
  computeOpportunityScore,
  computeReviewStats,
  parseAppMainPage,
  parseCategoryPage,
  parseReviewsPage,
  passesStage1,
} from '../src/parser.mjs';
import { BACKOFF_SCHEDULE_MS, RateLimitedHttpClient } from '../src/httpClient.mjs';
import { runScan } from '../src/scanner.mjs';
import { generateAllReports } from '../src/reportGenerator.mjs';

const CANARY_STORE = 'Canary_Boutique_Store_999';
const CANARY_COUNTRY = 'Elbonia_Canary_Nation';
const CANARY_EMAIL = 'canary.founder@secretmerchant.test';
const CANARY_REVIEW_PHRASE = 'CANARY_RAW_REVIEW_SENTENCE_NEVER_PERSIST';
const CANARY_REPLY_PHRASE = 'CANARY_DEV_REPLY_NEVER_PERSIST';
const CANARY_SHARE_LINK = '/reviews/987654321';

const MOCK_MAIN_HTML = `
<!doctype html>
<html>
<head>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"MockSync Pro","brand":"MockDev Labs","aggregateRating":{"@type":"AggregateRating","ratingValue":3.8,"ratingCount":145}}
</script>
</head>
<body>
  <h1>MockSync Pro</h1>
  <a href="https://apps.shopify.com/categories/orders-and-shipping">Orders and shipping</a>
  <a href="https://apps.shopify.com/categories/orders-and-shipping-shipping-solutions-shipping">Shipping solutions</a>
  <div class="app-details-pricing-plan-card" data-plan-base-price="0.0">Free</div>
  <div class="app-details-pricing-plan-card" data-plan-base-price="19.99">Starter $19.99 / month</div>
  <div class="app-details-pricing-plan-card">Growth $49.99 / month</div>
</body>
</html>
`;

const MOCK_REVIEWS_HTML = `
<div id="review-987654321">
  <div data-merchant-review="" data-review-content-id="987654321">
    <div>
      <div aria-label="1 out of 5 stars" role="img"></div>
      <div class="tw-text-body-xs tw-text-fg-tertiary">
        November 25, 2026
      </div>
      <div data-truncate-review>
        <div data-truncate-content-copy>
          <p>${CANARY_REVIEW_PHRASE} After the latest theme update it broke our checkout and they overcharged billing with zero support response! Email ${CANARY_EMAIL}</p>
        </div>
        <button data-truncate-content-toggle>Show more</button>
      </div>
    </div>
    <div>
      <span title="${CANARY_STORE}">${CANARY_STORE}</span>
      <button data-review-share-link="${CANARY_SHARE_LINK}"></button>
      <div>${CANARY_COUNTRY}</div>
      <div>Over 2 years using the app</div>
    </div>
    <div data-merchant-review-reply>
      <div class="tw-text-body-xs tw-text-fg-tertiary tw-mb-sm">
        MockDev Labs replied November 28, 2026
      </div>
      <div data-truncate-content-copy><p>${CANARY_REPLY_PHRASE}</p></div>
    </div>
  </div>
  <div data-monorail-waypoint="AppStoreSurfaceWaypoint"></div>
</div>

<div id="review-987654322">
  <div data-merchant-review="" data-review-content-id="987654322">
    <div>
      <div aria-label="2 out of 5 stars" role="img"></div>
      <div class="tw-text-body-xs tw-text-fg-tertiary">
        November 10, 2026
      </div>
      <div data-truncate-review>
        <div data-truncate-content-copy>
          <p>Sync fails every day and CSV export is missing from the starter plan. Slow loading speed.</p>
        </div>
        <button data-truncate-content-toggle>Show more</button>
      </div>
    </div>
    <div>
      <span title="Second Secret Shop">Second Secret Shop</span>
      <div>Canada</div>
      <div>About 4 months using the app</div>
    </div>
  </div>
  <div data-monorail-waypoint="AppStoreSurfaceWaypoint"></div>
</div>
`;

test('parseAppMainPage extracts pricing tiers, rating, and passesStage1 correctly', () => {
  const meta = parseAppMainPage(MOCK_MAIN_HTML, 'mocksync-pro');
  assert.equal(meta.appName, 'MockSync Pro');
  assert.equal(meta.developerName, 'MockDev Labs');
  assert.equal(meta.ratingValue, 3.8);
  assert.equal(meta.ratingCount, 145);
  assert.equal(meta.hasFreePlan, true);
  assert.deepEqual(meta.paidPricesMonthly, [19.99, 49.99]);
  assert.equal(meta.minPaidPriceMonthly, 19.99);
  assert.equal(meta.maxPaidPriceMonthly, 49.99);
  assert.equal(meta.category, 'Shipping solutions');
  assert.equal(passesStage1(meta), true);

  const freeOnly = { ...meta, minPaidPriceMonthly: null };
  assert.equal(passesStage1(freeOnly), false);

  const highRated = { ...meta, ratingValue: 4.8 };
  assert.equal(passesStage1(highRated), false);

  const lowVolume = { ...meta, ratingCount: 12 };
  assert.equal(passesStage1(lowVolume), false);
});

test('parseReviewsPage extracts telemetry and abstract pain tags without retaining PII', () => {
  const parsed = parseReviewsPage(MOCK_REVIEWS_HTML);
  assert.equal(parsed.reviews.length, 2);

  const [r1, r2] = parsed.reviews;
  assert.equal(r1.starRating, 1);
  assert.equal(r1.reviewDate, '2026-11-25');
  assert.equal(r1.usageMonths, 24);
  assert.equal(r1.isVeteran, true);
  assert.equal(r1.hasDevReply, true);
  assert.equal(r1.devReplyDate, '2026-11-28');
  assert.ok(r1.painTags.includes('Pricing Hike / Billing Shock'));
  assert.ok(r1.painTags.includes('Broken After Theme Update'));
  assert.ok(r1.painTags.includes('Unresponsive Support'));

  assert.equal(r2.starRating, 2);
  assert.equal(r2.reviewDate, '2026-11-10');
  assert.equal(r2.usageMonths, 4);
  assert.equal(r2.isVeteran, false);
  assert.equal(r2.hasDevReply, false);
  assert.equal(r2.devReplyDate, null);
  assert.ok(r2.painTags.includes('Buggy Sync / Integration'));
  assert.ok(r2.painTags.includes('Missing Export / Core Feature'));
  assert.ok(r2.painTags.includes('Performance / Store Lag'));

  const serialized = JSON.stringify(parsed);
  assert.equal(serialized.includes(CANARY_STORE), false);
  assert.equal(serialized.includes(CANARY_COUNTRY), false);
  assert.equal(serialized.includes(CANARY_EMAIL), false);
  assert.equal(serialized.includes(CANARY_REVIEW_PHRASE), false);
  assert.equal(serialized.includes(CANARY_REPLY_PHRASE), false);
  assert.equal(serialized.includes(CANARY_SHARE_LINK), false);
});

test('computeReviewStats and computeOpportunityScore calculate abandonment proxies accurately', () => {
  const parsed = parseReviewsPage(MOCK_REVIEWS_HTML);
  const now = new Date('2026-12-01T00:00:00Z');
  const stats = computeReviewStats(parsed.reviews, now);

  assert.equal(stats.sampledNegReviews, 2);
  assert.equal(stats.neg30d, 2);
  assert.equal(stats.neg180d, 2);
  assert.equal(stats.unrepliedCount, 1);
  assert.equal(stats.unrepliedRatePct, 50);
  assert.equal(stats.lastDevReplyDate, '2026-11-28');
  assert.equal(stats.daysSinceLastDevReply, 3);
  assert.equal(stats.veteranChurnCount, 1);
  assert.equal(stats.veteranChurnRatePct, 50);

  const meta = parseAppMainPage(MOCK_MAIN_HTML, 'mocksync-pro');
  const { opportunityScore } = computeOpportunityScore(meta, stats);
  assert.ok(opportunityScore >= 40 && opportunityScore <= 100);
});

test('RateLimitedHttpClient enforces 429 exponential backoff schedule (15s -> 30s -> 60s)', async () => {
  const sleepCalls = [];
  let fetchCount = 0;

  const client = new RateLimitedHttpClient({
    minDelayMs: 0,
    maxDelayMs: 0,
    sleepFn: async (ms) => {
      sleepCalls.push(ms);
    },
    fetchFn: async () => {
      fetchCount += 1;
      if (fetchCount <= 3) {
        return { status: 429, ok: false, text: async () => '' };
      }
      return { status: 200, ok: true, text: async () => 'ok' };
    },
  });

  const res = await client.fetchText('https://apps.shopify.com/mocksync-pro');
  assert.equal(res.ok, true);
  assert.equal(res.text, 'ok');
  assert.deepEqual(sleepCalls, BACKOFF_SCHEDULE_MS);
});

test('End-to-end Zero-PII audit guarantees 0 raw review text or merchant PII in ALL generated files', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'shopify-gap-audit-'));
  try {
    await fs.mkdir(path.join(tmpDir, 'data'), { recursive: true });
    await fs.writeFile(
      path.join(tmpDir, 'data', 'seeds.json'),
      JSON.stringify({
        verifiedSeedSlugs: ['mocksync-pro'],
        sampleCategories: ['https://apps.shopify.com/categories/orders-and-shipping'],
      }),
      'utf8'
    );

    const mockCatHtml = `
      <div data-app-card-handle-value="mocksync-pro" data-app-card-name-value="MockSync Pro">
        <span>3.8 <span class="tw-sr-only"> out of 5 stars</span></span>
        <span class="tw-sr-only">145 total reviews</span>
      </div>
    `;

    const mockClient = new RateLimitedHttpClient({
      minDelayMs: 0,
      maxDelayMs: 0,
      sleepFn: async () => {},
      fetchFn: async (url) => {
        if (url.includes('/categories/')) {
          return { status: 200, ok: true, text: async () => mockCatHtml };
        }
        if (url.includes('/reviews')) {
          return { status: 200, ok: true, text: async () => MOCK_REVIEWS_HTML };
        }
        return { status: 200, ok: true, text: async () => MOCK_MAIN_HTML };
      },
    });

    const payload = await runScan({
      rootDir: tmpDir,
      mode: 'sample',
      maxReviewPages: 1,
      targetQualifyingApps: 5,
      httpClient: mockClient,
      nowDate: new Date('2026-12-01T00:00:00Z'),
      logger: { log: () => {}, warn: () => {} },
    });

    assert.equal(payload.apps.length, 1);
    const reportPaths = await generateAllReports(tmpDir, payload);

    const filesToAudit = [
      path.join(tmpDir, 'data', 'cache.json'),
      path.join(tmpDir, 'output', 'shopify_gap_intelligence.json'),
      reportPaths.teaserPath,
      reportPaths.proPath,
      reportPaths.csvPath,
    ];

    const forbiddenCanaries = [
      CANARY_STORE,
      CANARY_COUNTRY,
      CANARY_EMAIL,
      CANARY_REVIEW_PHRASE,
      CANARY_REPLY_PHRASE,
      CANARY_SHARE_LINK,
      'Second Secret Shop',
    ];

    for (const filePath of filesToAudit) {
      const content = await fs.readFile(filePath, 'utf8');
      for (const canary of forbiddenCanaries) {
        assert.equal(
          content.includes(canary),
          false,
          `PII/Raw Review leak detected in ${path.basename(filePath)}: ${canary}`
        );
      }
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('parseCategoryPage extracts app card slugs, ratings, and review counts', () => {
  const sampleHtml = `
    <div data-app-card-handle-value="bleeding-app-1" data-app-card-name-value="Bleeding App 1">
      <span> 4.1 <span class="tw-sr-only"> out of 5 stars</span> </span>
      <span class="tw-sr-only">240 total reviews</span>
      <span>•</span><span>$19.99/month</span>
    </div>
  `;
  const cards = parseCategoryPage(sampleHtml, 'test-cat');
  assert.equal(cards.length, 1);
  assert.equal(cards[0].slug, 'bleeding-app-1');
  assert.equal(cards[0].ratingValue, 4.1);
  assert.equal(cards[0].ratingCount, 240);
  assert.equal(cards[0].pricingBadge, '$19.99/month');
});

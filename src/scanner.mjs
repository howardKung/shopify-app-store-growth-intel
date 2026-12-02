import fs from 'node:fs/promises';
import path from 'node:path';
import { RateLimitedHttpClient, loadCache, saveCache } from './httpClient.mjs';
import {
  buildMvpRecommendation,
  computeOpportunityScore,
  computeReviewStats,
  parseAppMainPage,
  parseCategoryPage,
  parseReviewsPage,
  parseSitemapUrls,
  passesStage1,
} from './parser.mjs';

const DEFAULT_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export function sanitizeDerivedAppRecord(record) {
  // Explicit allow-list guarantee: Zero raw review text, zero merchant store names, zero PII.
  return {
    slug: String(record.slug),
    appName: String(record.appName),
    appUrl: `https://apps.shopify.com/${String(record.slug)}`,
    developerName: String(record.developerName || 'Unknown Developer'),
    category: String(record.category || 'Shopify Niche App'),
    ratingValue: Number(record.ratingValue),
    ratingCount: Number(record.ratingCount),
    hasFreePlan: Boolean(record.hasFreePlan),
    paidPricesMonthly: Array.isArray(record.paidPricesMonthly) ? record.paidPricesMonthly : [],
    minPaidPriceMonthly: Number(record.minPaidPriceMonthly),
    maxPaidPriceMonthly: Number(record.maxPaidPriceMonthly),
    paidPlanCount: Number(record.paidPlanCount || 0),
    pricingSummary: String(record.pricingSummary || ''),
    builtForShopify: Boolean(record.builtForShopify),
    discoverySource: String(record.discoverySource || 'category'),
    opportunityScore: Number(record.opportunityScore),
    scoreBreakdown: record.scoreBreakdown,
    reviewMetrics: {
      sampledNegReviews: Number(record.reviewMetrics.sampledNegReviews),
      neg30d: Number(record.reviewMetrics.neg30d),
      neg180d: Number(record.reviewMetrics.neg180d),
      unrepliedCount: Number(record.reviewMetrics.unrepliedCount),
      unrepliedRatePct: Number(record.reviewMetrics.unrepliedRatePct),
      lastDevReplyDate: record.reviewMetrics.lastDevReplyDate || null,
      daysSinceLastDevReply:
        record.reviewMetrics.daysSinceLastDevReply !== undefined
          ? record.reviewMetrics.daysSinceLastDevReply
          : null,
      veteranChurnCount: Number(record.reviewMetrics.veteranChurnCount),
      veteranChurnRatePct: Number(record.reviewMetrics.veteranChurnRatePct),
      abandonmentSignal: String(record.reviewMetrics.abandonmentSignal),
      topPainTags: Array.isArray(record.reviewMetrics.topPainTags)
        ? record.reviewMetrics.topPainTags
        : [],
      painTagCounts: record.reviewMetrics.painTagCounts || {},
    },
    mvpRecommendation: {
      primaryPainDriver: String(record.mvpRecommendation.primaryPainDriver),
      suggestedEntryPriceMonthly: Number(record.mvpRecommendation.suggestedEntryPriceMonthly),
      pricingGapWindow: String(record.mvpRecommendation.pricingGapWindow),
      mvpWedge: String(record.mvpRecommendation.mvpWedge),
    },
    scannedAt: record.scannedAt,
  };
}

export async function runScan({
  rootDir,
  mode = 'sample',
  seedFile = null,
  useSitemap = false,
  maxReviewPages = mode === 'sample' ? 3 : 5,
  targetQualifyingApps = mode === 'sample' ? 14 : 50,
  forceRefresh = false,
  httpClient = new RateLimitedHttpClient(),
  nowDate = new Date(),
  logger = console,
} = {}) {
  const dataDir = path.join(rootDir, 'data');
  const outputDir = path.join(rootDir, 'output');
  const cachePath = path.join(dataDir, 'cache.json');
  const defaultSeedsPath = path.join(dataDir, 'seeds.json');

  await fs.mkdir(dataDir, { recursive: true });
  await fs.mkdir(outputDir, { recursive: true });

  const seedsRaw = await fs.readFile(seedFile ? path.resolve(seedFile) : defaultSeedsPath, 'utf8');
  const seedConfig = JSON.parse(seedsRaw);

  const cache = await loadCache(cachePath);
  const candidateMap = new Map();

  // 1. Load verified seeds
  const seedSlugs = Array.isArray(seedConfig.verifiedSeedSlugs)
    ? seedConfig.verifiedSeedSlugs
    : Array.isArray(seedConfig.slugs)
      ? seedConfig.slugs
      : [];
  for (const slug of seedSlugs) {
    if (typeof slug === 'string' && slug.trim()) {
      candidateMap.set(slug.trim(), { slug: slug.trim(), source: 'seed' });
    }
  }

  // 2. Optional Sitemap Discovery (graceful fallback if Shopify returns 503/429)
  if (useSitemap) {
    logger.log('[Discovery] Probing Shopify App Store sitemap.xml...');
    const smRes = await httpClient.fetchText('https://apps.shopify.com/sitemap.xml', {
      allowNotFound: true,
    });
    if (smRes.ok && smRes.text) {
      const { appSlugs } = parseSitemapUrls(smRes.text);
      for (const slug of appSlugs.slice(0, 100)) {
        if (!candidateMap.has(slug)) {
          candidateMap.set(slug, { slug, source: 'sitemap' });
        }
      }
      logger.log(`[Discovery] Sitemap yielded ${appSlugs.length} handles.`);
    } else {
      logger.log(
        `[Discovery] Sitemap returned HTTP ${smRes.status}; falling back to category & seed discovery.`
      );
    }
  }

  // 3. Category Page Discovery (live pre-filter <= 4.4 stars & >= 30 reviews)
  const categoryUrls =
    mode === 'top50'
      ? seedConfig.top50Categories || seedConfig.sampleCategories || []
      : seedConfig.sampleCategories || [];

  for (const catUrl of categoryUrls) {
    const cacheAge = cache.categories[catUrl]?.fetchedAt
      ? nowDate.getTime() - new Date(cache.categories[catUrl].fetchedAt).getTime()
      : Infinity;

    let discoveredCards = [];
    if (!forceRefresh && cache.categories[catUrl] && cacheAge < DEFAULT_CACHE_TTL_MS) {
      discoveredCards = cache.categories[catUrl].candidates || [];
      logger.log(`[Discovery][Cache] ${catUrl} -> ${discoveredCards.length} pre-filtered candidates`);
    } else {
      logger.log(`[Discovery][Live] Fetching category: ${catUrl}`);
      const res = await httpClient.fetchText(catUrl, { allowNotFound: true });
      if (res.ok && res.text) {
        const allCards = parseCategoryPage(res.text, catUrl);
        discoveredCards = allCards
          .filter(
            (c) =>
              typeof c.ratingValue === 'number' &&
              c.ratingValue <= 4.4 &&
              typeof c.ratingCount === 'number' &&
              c.ratingCount >= 30
          )
          .map((c) => ({ slug: c.slug, ratingValue: c.ratingValue, ratingCount: c.ratingCount }));

        cache.categories[catUrl] = {
          fetchedAt: nowDate.toISOString(),
          totalCardsSeen: allCards.length,
          candidates: discoveredCards,
        };
        await saveCache(cachePath, cache);
        logger.log(
          `[Discovery][Live] ${allCards.length} apps scanned -> ${discoveredCards.length} bleeding candidates (<=4.4*, >=30 reviews)`
        );
      } else {
        logger.warn(`[Discovery] Skipped ${catUrl} (HTTP ${res.status})`);
      }
    }

    for (const c of discoveredCards) {
      if (!candidateMap.has(c.slug)) {
        candidateMap.set(c.slug, { slug: c.slug, source: 'category_live' });
      }
    }
  }

  const candidates = [...candidateMap.values()];
  logger.log(
    `[Pipeline] Total unique candidates queued for Stage 1 verification: ${candidates.length} (target qualifying: ${targetQualifyingApps})`
  );

  const qualifyingRecords = [];
  const rejectedSummary = [];

  for (const cand of candidates) {
    if (qualifyingRecords.length >= targetQualifyingApps) {
      break;
    }

    const cachedEntry = cache.apps[cand.slug];
    const cacheAge = cachedEntry?.scannedAt
      ? nowDate.getTime() - new Date(cachedEntry.scannedAt).getTime()
      : Infinity;

    if (!forceRefresh && cachedEntry && cacheAge < DEFAULT_CACHE_TTL_MS) {
      if (cachedEntry.qualified && cachedEntry.record) {
        qualifyingRecords.push(sanitizeDerivedAppRecord(cachedEntry.record));
        logger.log(
          `[Cache Hit][Qualified #${qualifyingRecords.length}] ${cand.slug} -> Score ${cachedEntry.record.opportunityScore}`
        );
      } else {
        rejectedSummary.push({ slug: cand.slug, reason: cachedEntry.rejectReason || 'stage1_filter' });
      }
      continue;
    }

    // Stage 1: App Main Page Fetch & Filter
    const appUrl = `https://apps.shopify.com/${cand.slug}`;
    const mainRes = await httpClient.fetchText(appUrl, { allowNotFound: true });
    if (!mainRes.ok || !mainRes.text) {
      logger.warn(`[Stage 1] Failed ${cand.slug} (HTTP ${mainRes.status})`);
      cache.apps[cand.slug] = {
        scannedAt: nowDate.toISOString(),
        qualified: false,
        rejectReason: `http_${mainRes.status}`,
      };
      await saveCache(cachePath, cache);
      rejectedSummary.push({ slug: cand.slug, reason: `http_${mainRes.status}` });
      continue;
    }

    const appMeta = parseAppMainPage(mainRes.text, cand.slug);
    if (!passesStage1(appMeta)) {
      const reason =
        appMeta.ratingCount < 30
          ? `low_reviews(${appMeta.ratingCount})`
          : appMeta.ratingValue > 4.4
            ? `high_rating(${appMeta.ratingValue})`
            : 'no_paid_monthly_plan';
      logger.log(`[Stage 1][Filtered Out] ${cand.slug} -> ${reason}`);
      cache.apps[cand.slug] = {
        scannedAt: nowDate.toISOString(),
        qualified: false,
        rejectReason: reason,
      };
      await saveCache(cachePath, cache);
      rejectedSummary.push({ slug: cand.slug, reason });
      continue;
    }

    logger.log(
      `[Stage 1][PASS] ${appMeta.appName} (${cand.slug}) | ${appMeta.ratingValue}* (${appMeta.ratingCount}) | ${appMeta.pricingSummary}`
    );

    // Stage 2: Deep 1-2 Star Review Mining (in memory only, zero PII persisted)
    const allParsedReviews = [];
    for (let page = 1; page <= maxReviewPages; page++) {
      const reviewUrl = `https://apps.shopify.com/${cand.slug}/reviews?ratings%5B%5D=1&ratings%5B%5D=2&sort_by=newest&page=${page}`;
      const revRes = await httpClient.fetchText(reviewUrl, { allowNotFound: true });
      if (!revRes.ok || !revRes.text) break;

      const parsedPage = parseReviewsPage(revRes.text);
      if (parsedPage.reviews.length === 0) break;
      allParsedReviews.push(...parsedPage.reviews);

      if (!parsedPage.hasNextPage || page >= parsedPage.maxVisiblePage) {
        break;
      }
    }

    const reviewStats = computeReviewStats(allParsedReviews, nowDate);
    const { opportunityScore, scoreBreakdown } = computeOpportunityScore(appMeta, reviewStats);
    const mvpRecommendation = buildMvpRecommendation(appMeta, reviewStats);

    const record = sanitizeDerivedAppRecord({
      ...appMeta,
      discoverySource: cand.source,
      opportunityScore,
      scoreBreakdown,
      reviewMetrics: reviewStats,
      mvpRecommendation,
      scannedAt: nowDate.toISOString(),
    });

    cache.apps[cand.slug] = {
      scannedAt: nowDate.toISOString(),
      qualified: true,
      record,
    };
    await saveCache(cachePath, cache);

    qualifyingRecords.push(record);
    logger.log(
      `[Stage 2+3][#${qualifyingRecords.length}] ${record.appName} | Score: ${record.opportunityScore}/100 | Unreplied: ${record.reviewMetrics.unrepliedRatePct}% | LastReply: ${record.reviewMetrics.daysSinceLastDevReply}d | VeteransChurn: ${record.reviewMetrics.veteranChurnCount} | TopPain: ${record.mvpRecommendation.primaryPainDriver}`
    );
  }

  // Stage 3: Sort descending by OpportunityScore
  qualifyingRecords.sort((a, b) => b.opportunityScore - a.opportunityScore);

  const outputPayload = {
    reportTitle: '2026 Shopify Niche Opportunity & Gap Intelligence Report',
    generatedAt: nowDate.toISOString(),
    mode,
    compliance: {
      zeroPii: true,
      rawReviewTextStored: false,
      merchantNamesStored: false,
      merchantCountriesStored: false,
      merchantUrlsStored: false,
    },
    scanSummary: {
      candidatesEvaluated: candidates.length,
      qualifyingAppsCount: qualifyingRecords.length,
      rejectedCount: rejectedSummary.length,
      stage1Criteria: 'Paid monthly plan ($X/mo) AND ratingCount >= 30 AND ratingValue <= 4.4',
    },
    apps: qualifyingRecords,
  };

  const jsonOutPath = path.join(outputDir, 'shopify_gap_intelligence.json');
  await fs.writeFile(jsonOutPath, JSON.stringify(outputPayload, null, 2), 'utf8');

  return outputPayload;
}

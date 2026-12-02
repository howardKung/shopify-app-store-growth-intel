export const PAIN_TAG_RULES = [
  {
    tag: 'Pricing Hike / Billing Shock',
    patterns: [
      /\bpric(?:e|ing|ed|es)\b/i,
      /\bexpensiv(?:e|ely)\b/i,
      /\bcharg(?:e|ed|es|ing)\b/i,
      /\bbill(?:ed|ing|s)?\b/i,
      /\brefund(?:s|ed|ing)?\b/i,
      /\bcancel(?:led|ed|ing|lation)?\b/i,
      /\bovercharg(?:e|ed|ing)\b/i,
      /\bhidden fee/i,
      /\bmoney\b/i,
      /\bscam\b/i,
      /\bsubscription/i,
      /\btrial\b/i,
      /\bplan\b/i,
      /\bpay(?:ing|ment|wall)?\b/i,
      /\bdispute|chargeback/i,
      /\bcredit(?:s)?\b/i,
      /\bdouble\s*charg/i,
      /\bcobran(?:ç|c)a|caro|assinatura|cobrando|cobro|precio|reembolso/i,
    ],
  },
  {
    tag: 'Broken After Theme Update',
    patterns: [
      /\btheme\b/i,
      /\bupdat(?:e|ed|ing)\b/i,
      /\bbroke\b/i,
      /\bbroken\b/i,
      /\bdawn\b/i,
      /\bos\s*2\.0\b/i,
      /\blayout\b/i,
      /\bcss\b/i,
      /\bwidget\b/i,
      /\bdisplay(?:ing)?\b/i,
      /\bconflict\b/i,
      /\bliquid\b/i,
      /\bcheckout\b/i,
      /\bstorefront\b/i,
      /\bbutton\b/i,
      /\bchat\s*icon\b/i,
      /\btema|atualiza(?:ç|c)(?:ã|a)o|quebr(?:ou|ado)|actualizaci(?:ó|o)n/i,
    ],
  },
  {
    tag: 'Unresponsive Support',
    patterns: [
      /\bsupport\b/i,
      /\brepl(?:y|ied|ies|ying)\b/i,
      /\brespond(?:ed|ing)?\b/i,
      /\bresponse\b/i,
      /\bcustomer service\b/i,
      /\bticket(?:s)?\b/i,
      /\bchat\b/i,
      /\bemail(?:ed|s)?\b/i,
      /\bignor(?:e|ed|ing)\b/i,
      /\bno help\b/i,
      /\bnot helpful\b/i,
      /\bghost(?:ed|ing)?\b/i,
      /\bagent\b/i,
      /\bunhelpful\b/i,
      /\buseless\b/i,
      /\brude\b/i,
      /\bhelp\s*desk\b/i,
      /\bsuporte|atendimento|sem resposta|soporte|sin respuesta|ayuda/i,
    ],
  },
  {
    tag: 'Buggy Sync / Integration',
    patterns: [
      /\bsync(?:ing|ed|s)?\b/i,
      /\bbug(?:s|gy)?\b/i,
      /\berror(?:s)?\b/i,
      /\bglitch(?:es|y)?\b/i,
      /\bfail(?:ed|ing|s|ure)?\b/i,
      /\bnot work(?:ing)?\b/i,
      /\bdoesn'?t work\b/i,
      /\bdoes not work\b/i,
      /\bdidn'?t work\b/i,
      /\bnever work(?:ed|s)?\b/i,
      /\bstop(?:ped)? work(?:ing)?\b/i,
      /\bapi\b/i,
      /\bwebhook/i,
      /\bintegrat(?:e|ion|ing)\b/i,
      /\binventory\b/i,
      /\bimport(?:ing|ed)?\b/i,
      /\btracking\b/i,
      /\bduplicat(?:e|ed|ing)\b/i,
      /\bconnect(?:ion|ing|ed|s)?\b/i,
      /\bdisconnect(?:ed|ing)?\b/i,
      /\bcrash(?:ed|ing|es)?\b/i,
      /\btemplate(?:s)?\b/i,
      /\bautomat(?:ed|ion)\b/i,
      /\bship(?:ping|ment)?\b/i,
      /\blabel(?:s)?\b/i,
      /\bn(?:ã|a)o funciona|erro(?:s)?|falha|no funciona|error(?:es)?|sincroniza/i,
    ],
  },
  {
    tag: 'Missing Export / Core Feature',
    patterns: [
      /\bexport(?:ing|ed|s)?\b/i,
      /\bcsv\b/i,
      /\bfeature(?:s)?\b/i,
      /\bmissing\b/i,
      /\blimit(?:ed|ation)?\b/i,
      /\bcannot\b/i,
      /\bcan'?t\b/i,
      /\bunable\b/i,
      /\bno option\b/i,
      /\bworkaround\b/i,
      /\bdoesn'?t support\b/i,
      /\bdoes not support\b/i,
      /\bbasic\b/i,
      /\bmanual(?:ly)?\b/i,
      /\buninstall(?:ed|ing)?\b/i,
      /\bsetup\b/i,
      /\bfaltando|recurso|op(?:ç|c)(?:ã|a)o|falta|funci(?:ó|o)n/i,
    ],
  },
  {
    tag: 'Performance / Store Lag',
    patterns: [
      /\bslow(?:ed|ing|s|ly)?\b/i,
      /\bspeed\b/i,
      /\blag(?:gy|ging|s)?\b/i,
      /\bload(?:ing)?\s*time\b/i,
      /\bpagespeed\b/i,
      /\bperformance\b/i,
      /\bheavy\b/i,
      /\bfreez(?:e|ing|es)\b/i,
      /\btimeout\b/i,
      /\bdelay(?:ed|s)?\b/i,
      /\blento|demora|travando|desempenho|rendimiento/i,
    ],
  },
];

export function decodeHtmlEntities(str = '') {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

export function stripHtmlTags(html = '') {
  return decodeHtmlEntities(String(html).replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseEnglishDateToIso(dateStr) {
  if (!dateStr) return null;
  const cleaned = String(dateStr).trim().replace(/\s+/g, ' ');
  const m = cleaned.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!m) return null;
  const parsed = new Date(`${m[1]} ${m[2]}, ${m[3]} UTC`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10);
}

export function parseUsageMonths(text) {
  if (!text) return 0;
  const s = String(text).toLowerCase();

  let m = s.match(/(?:over|about|more than|almost)?\s*(\d+)\s+years?\s+using the app/);
  if (m) return parseInt(m[1], 10) * 12;

  if (/(?:over|about|almost)\s+a\s+year\s+using the app/.test(s)) {
    return 12;
  }

  m = s.match(/(?:over|about|more than|almost)?\s*(\d+)\s+months?\s+using the app/);
  if (m) return parseInt(m[1], 10);

  if (/(?:about|over|almost)\s+a\s+month\s+using the app/.test(s)) {
    return 1;
  }

  return 0;
}

/**
 * Pure in-memory keyword rule classifier.
 * Converts temporary review text into abstract pain-point tags.
 * Raw text MUST NEVER be persisted or returned alongside output records.
 */
export function classifyPainTags(inMemoryReviewText) {
  const text = String(inMemoryReviewText || '').trim();
  if (!text) return [];
  const tags = [];
  for (const rule of PAIN_TAG_RULES) {
    if (rule.patterns.some((rx) => rx.test(text))) {
      tags.push(rule.tag);
    }
  }
  return tags;
}

export function parseSitemapUrls(xml = '') {
  const locs = [...String(xml).matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
  const subSitemaps = [];
  const appSlugs = [];
  const reserved = new Set(['categories', 'collections', 'stories', 'search', 'login', 'partner']);

  for (const url of locs) {
    if (url.endsWith('.xml')) {
      subSitemaps.push(url);
      continue;
    }
    const m = url.match(/^https:\/\/apps\.shopify\.com\/([a-z0-9-]+)\/?$/i);
    if (m && !reserved.has(m[1].toLowerCase())) {
      appSlugs.push(m[1]);
    }
  }
  return {
    subSitemaps: [...new Set(subSitemaps)],
    appSlugs: [...new Set(appSlugs)],
  };
}

export function parseCategoryPage(html = '', categoryHint = '') {
  const cards = String(html).split('data-app-card-handle-value="').slice(1);
  const apps = [];
  const seen = new Set();

  for (const chunk of cards) {
    const endQuote = chunk.indexOf('"');
    if (endQuote <= 0) continue;
    const slug = chunk.slice(0, endQuote).trim();
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);

    const cardSlice = chunk.slice(0, 3500);
    const nameMatch = cardSlice.match(/data-app-card-name-value="([^"]+)"/);
    const ratingMatch = cardSlice.match(
      /<span>\s*([0-9]+(?:\.[0-9]+)?)\s*<span class="tw-sr-only">\s*out of 5 stars/i
    );
    const countMatch = cardSlice.match(/<span class="tw-sr-only">\s*([\d,]+)\s+total reviews\s*<\/span>/i);

    const ratingValue = ratingMatch ? parseFloat(ratingMatch[1]) : null;
    const ratingCount = countMatch ? parseInt(countMatch[1].replace(/,/g, ''), 10) : 0;

    // Extract brief pricing badge from card text
    const priceBadgeMatch = cardSlice.match(
      /<span>\s*•\s*<\/span>\s*<span[^>]*>([^<]+)<\/span>/i
    );
    const pricingBadge = priceBadgeMatch ? decodeHtmlEntities(priceBadgeMatch[1]).trim() : '';

    apps.push({
      slug,
      appName: nameMatch ? decodeHtmlEntities(nameMatch[1]).trim() : slug,
      ratingValue,
      ratingCount,
      pricingBadge,
      discoveredFrom: categoryHint,
    });
  }

  return apps;
}

export function parseAppMainPage(html = '', slug = '') {
  const src = String(html);

  // 1. Parse Schema.org SoftwareApplication JSON-LD
  let ldJson = null;
  const ldMatches = [...src.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      if (parsed && (parsed['@type'] === 'SoftwareApplication' || parsed.aggregateRating)) {
        ldJson = parsed;
        break;
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }

  const h1Match = src.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const appName = ldJson?.name
    ? decodeHtmlEntities(ldJson.name).trim()
    : h1Match
      ? stripHtmlTags(h1Match[1])
      : slug;

  const developerName = ldJson?.brand
    ? decodeHtmlEntities(typeof ldJson.brand === 'string' ? ldJson.brand : ldJson.brand.name || '').trim()
    : 'Unknown Developer';

  let ratingValue =
    ldJson?.aggregateRating?.ratingValue !== undefined
      ? Number(ldJson.aggregateRating.ratingValue)
      : null;
  let ratingCount =
    ldJson?.aggregateRating?.ratingCount !== undefined
      ? Number(ldJson.aggregateRating.ratingCount)
      : null;

  if (ratingValue === null || Number.isNaN(ratingValue)) {
    const rFallback = src.match(/([0-9]+\.[0-9]+)\s*(?:out of 5 stars|<span[^>]*>out of 5 stars)/i);
    ratingValue = rFallback ? parseFloat(rFallback[1]) : null;
  }
  if (ratingCount === null || Number.isNaN(ratingCount)) {
    const cFallback = src.match(/\(([\d,]+)\s*reviews?\)|([\d,]+)\s+total reviews/i);
    const numStr = cFallback ? cFallback[1] || cFallback[2] : null;
    ratingCount = numStr ? parseInt(numStr.replace(/,/g, ''), 10) : 0;
  }

  // 2. Parse structured monthly pricing from pricing plan cards
  const cardParts = src.split('class="app-details-pricing-plan-card').slice(1);
  const paidPrices = [];
  let hasFreePlan = false;

  for (const part of cardParts) {
    const cardWindow = '<div class="app-details-pricing-plan-card' + part.slice(0, 2000);
    const baseAttr = cardWindow.match(/data-plan-base-price="([0-9]+(?:\.[0-9]+)?)"/);
    if (baseAttr) {
      const val = parseFloat(baseAttr[1]);
      if (val === 0) hasFreePlan = true;
      else if (val > 0) paidPrices.push(val);
    }

    const cleanCard = stripHtmlTags(cardWindow);
    if (/\bFree\b/i.test(cleanCard.slice(0, 80)) && !/\$\s*[1-9]/.test(cleanCard.slice(0, 120))) {
      hasFreePlan = true;
    }
    const monthlyMatches = [
      ...cleanCard.matchAll(/\$\s*([0-9]+(?:\.[0-9]+)?)\s*(?:\/\s*|\s+per\s+)(?:month|mo)\b/gi),
    ];
    for (const pm of monthlyMatches) {
      const val = parseFloat(pm[1]);
      if (val === 0) hasFreePlan = true;
      else if (val > 0) paidPrices.push(val);
    }
  }

  // Secondary fallback for pages that render monthly price outside standard card class
  if (paidPrices.length === 0) {
    const cleanSnippet = stripHtmlTags(src);
    const fallbackMatches = [
      ...cleanSnippet.matchAll(/\$\s*([0-9]+(?:\.[0-9]+)?)\s*(?:\/\s*|\s+per\s+)(?:month|mo)\b/gi),
    ];
    for (const pm of fallbackMatches) {
      const val = parseFloat(pm[1]);
      if (val > 0 && val < 5000) paidPrices.push(val);
    }
  }

  const uniquePaidPrices = [...new Set(paidPrices.map((n) => Number(n.toFixed(2))))].sort((a, b) => a - b);
  const minPaidPriceMonthly = uniquePaidPrices.length > 0 ? uniquePaidPrices[0] : null;
  const maxPaidPriceMonthly =
    uniquePaidPrices.length > 0 ? uniquePaidPrices[uniquePaidPrices.length - 1] : null;

  let pricingSummary = 'Free / Unstructured';
  if (minPaidPriceMonthly !== null) {
    const range =
      minPaidPriceMonthly === maxPaidPriceMonthly
        ? `$${minPaidPriceMonthly}/mo`
        : `$${minPaidPriceMonthly}–$${maxPaidPriceMonthly}/mo`;
    pricingSummary = hasFreePlan ? `Free plan + ${range}` : range;
  } else if (hasFreePlan) {
    pricingSummary = 'Free only';
  }

  // 3. Extract category / niche labels from app listing's own detail links (avoiding global navbar links)
  const appDetailCatMatches = [
    ...src.matchAll(
      /href="https:\/\/apps\.shopify\.com\/categories\/([^"?]+)\?[^"]*app_details[^"]*"[^>]*>([^<]+)</gi
    ),
  ];
  const fallbackCatMatches = [
    ...src.matchAll(/href="https:\/\/apps\.shopify\.com\/categories\/([^"?]+)"[^>]*>([^<]+)</gi),
  ];
  const topLevelIgnored = new Set([
    'Sales channels',
    'Finding products',
    'Selling products',
    'Orders and shipping',
    'Store design',
    'Marketing and conversion',
    'Store management',
    'Learn more',
  ]);
  const specificCategories = [];
  for (const m of appDetailCatMatches) {
    const label = decodeHtmlEntities(m[2]).trim();
    if (label && !topLevelIgnored.has(label) && label.length < 60) {
      specificCategories.push(label);
    }
  }
  if (specificCategories.length === 0) {
    for (const m of fallbackCatMatches) {
      const label = decodeHtmlEntities(m[2]).trim();
      if (label && !topLevelIgnored.has(label) && label.length < 60) {
        specificCategories.push(label);
      }
    }
  }

  const builtForShopify = /Built for Shopify/i.test(src);

  return {
    slug,
    appName,
    appUrl: `https://apps.shopify.com/${slug}`,
    developerName,
    category: specificCategories[0] || 'Shopify Niche App',
    ratingValue,
    ratingCount,
    hasFreePlan,
    paidPricesMonthly: uniquePaidPrices,
    minPaidPriceMonthly,
    maxPaidPriceMonthly,
    paidPlanCount: uniquePaidPrices.length,
    pricingSummary,
    builtForShopify,
  };
}

export function passesStage1(appMeta) {
  if (!appMeta) return false;
  if (typeof appMeta.ratingCount !== 'number' || appMeta.ratingCount < 30) return false;
  if (typeof appMeta.ratingValue !== 'number' || appMeta.ratingValue > 4.4) return false;
  if (typeof appMeta.minPaidPriceMonthly !== 'number' || appMeta.minPaidPriceMonthly <= 0) {
    return false;
  }
  return true;
}

/**
 * Parses 1-2 star review page HTML STRICTLY IN MEMORY.
 * NEVER returns raw review text, merchant store name, country, or merchant URLs.
 */
export function parseReviewsPage(html = '') {
  const src = String(html);
  const blocks = src.split(/<div id="review-\d+"/).slice(1);
  const parsedReviews = [];

  for (const rawBlock of blocks) {
    // Isolate up to next sibling/pagination container
    const endMarker = rawBlock.indexOf('data-monorail-waypoint="AppStoreSurfaceWaypoint"');
    const block = endMarker !== -1 ? rawBlock.slice(0, endMarker) : rawBlock.slice(0, 12000);

    // Split merchant review section vs developer reply section BEFORE reading dates/text
    const replySplitIdx = block.indexOf('data-merchant-review-reply');
    const merchantPart = replySplitIdx !== -1 ? block.slice(0, replySplitIdx) : block;
    const replyPart = replySplitIdx !== -1 ? block.slice(replySplitIdx) : '';

    // 1. Star rating (1..5)
    const starMatch = merchantPart.match(/aria-label="([1-5])\s+out of 5 stars"/i);
    const starRating = starMatch ? parseInt(starMatch[1], 10) : null;
    if (starRating === null) continue;

    // 2. Review date
    const dateMatch = merchantPart.match(
      /<div class="tw-text-body-xs tw-text-fg-tertiary">\s*([A-Za-z]+\s+\d{1,2},\s+\d{4})\s*<\/div>/i
    );
    const reviewDate = dateMatch ? parseEnglishDateToIso(dateMatch[1]) : null;

    // 3. Usage duration (in memory only)
    const usageMatch = merchantPart.match(/<div>([^<]*using the app[^<]*)<\/div>/i);
    const usageMonths = usageMatch ? parseUsageMonths(usageMatch[1]) : 0;
    const isVeteran = usageMonths >= 12;

    // 4. In-memory review body extraction -> immediate classification -> discard raw text
    const bodyMatch = merchantPart.match(
      /data-truncate-content-copy[^>]*>([\s\S]*?)<\/div>\s*<button[^>]*data-truncate-content-toggle/i
    );
    const inMemoryBodyText = bodyMatch ? stripHtmlTags(bodyMatch[1]) : '';
    const painTags = classifyPainTags(inMemoryBodyText);

    // 5. Developer reply detection & reply date
    let hasDevReply = false;
    let devReplyDate = null;
    if (replyPart) {
      const replyDateMatch = replyPart.match(/replied\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})/i);
      if (replyDateMatch) {
        hasDevReply = true;
        devReplyDate = parseEnglishDateToIso(replyDateMatch[1]);
      }
    }

    parsedReviews.push({
      starRating,
      reviewDate,
      usageMonths,
      isVeteran,
      hasDevReply,
      devReplyDate,
      painTags,
    });
  }

  // Detect next page availability (handle both ?page=N and &amp;page=N in HTML)
  const nextPageMatch =
    src.match(/rel="next"[^>]*href="[^"]*page=(\d+)/i) ||
    src.match(/aria-label="Next"[^>]*href="[^"]*page=(\d+)/i);
  const pageNumbers = [...src.matchAll(/(?:[?&]|&amp;)page=(\d+)/g)].map((m) =>
    parseInt(m[1], 10)
  );
  const maxVisiblePage = pageNumbers.length > 0 ? Math.max(...pageNumbers) : 1;

  return {
    reviews: parsedReviews,
    hasNextPage: Boolean(nextPageMatch) || maxVisiblePage > 1,
    maxVisiblePage,
  };
}

export function daysBetweenIso(isoEarlier, nowDate = new Date()) {
  if (!isoEarlier) return null;
  const t1 = new Date(`${isoEarlier}T00:00:00Z`).getTime();
  if (Number.isNaN(t1)) return null;
  const nowUtc = Date.UTC(nowDate.getUTCFullYear(), nowDate.getUTCMonth(), nowDate.getUTCDate());
  return Math.max(0, Math.round((nowUtc - t1) / 86_400_000));
}

export function computeReviewStats(reviews = [], nowDate = new Date()) {
  const negReviews = reviews.filter((r) => r.starRating <= 2);
  const sampledNegReviews = negReviews.length;

  let neg30d = 0;
  let neg180d = 0;
  let unrepliedCount = 0;
  let veteranChurnCount = 0;
  let lastDevReplyDate = null;
  const painTagCounts = {};

  for (const r of negReviews) {
    const ageDays = daysBetweenIso(r.reviewDate, nowDate);
    if (ageDays !== null) {
      if (ageDays <= 30) neg30d += 1;
      if (ageDays <= 180) neg180d += 1;
    }

    if (!r.hasDevReply) {
      unrepliedCount += 1;
    } else if (r.devReplyDate) {
      if (!lastDevReplyDate || r.devReplyDate > lastDevReplyDate) {
        lastDevReplyDate = r.devReplyDate;
      }
    }

    if (r.isVeteran) {
      veteranChurnCount += 1;
    }

    if (r.painTags && r.painTags.length > 0) {
      for (const tag of r.painTags) {
        painTagCounts[tag] = (painTagCounts[tag] || 0) + 1;
      }
    } else {
      painTagCounts['General Product Friction'] =
        (painTagCounts['General Product Friction'] || 0) + 1;
    }
  }

  const unrepliedRatePct =
    sampledNegReviews > 0 ? Number(((unrepliedCount / sampledNegReviews) * 100).toFixed(1)) : 0;

  const veteranChurnRatePct =
    sampledNegReviews > 0
      ? Number(((veteranChurnCount / sampledNegReviews) * 100).toFixed(1))
      : 0;

  const daysSinceLastDevReply = lastDevReplyDate
    ? daysBetweenIso(lastDevReplyDate, nowDate)
    : sampledNegReviews > 0
      ? 999
      : null;

  const topPainTags = Object.entries(painTagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([tag, count]) => ({
      tag,
      count,
      sharePct: sampledNegReviews > 0 ? Number(((count / sampledNegReviews) * 100).toFixed(1)) : 0,
    }));

  let abandonmentSignal = 'INSUFFICIENT_DATA';
  if (sampledNegReviews > 0) {
    if (unrepliedRatePct >= 70 || (daysSinceLastDevReply !== null && daysSinceLastDevReply >= 180)) {
      abandonmentSignal = 'CRITICAL_ABANDONED';
    } else if (
      unrepliedRatePct >= 35 ||
      (daysSinceLastDevReply !== null && daysSinceLastDevReply >= 45)
    ) {
      abandonmentSignal = 'HIGH_NEGLECT';
    } else {
      abandonmentSignal = 'ACTIVE_DEFENSE_HIGH_CHURN';
    }
  }

  return {
    sampledNegReviews,
    neg30d,
    neg180d,
    unrepliedCount,
    unrepliedRatePct,
    lastDevReplyDate,
    daysSinceLastDevReply,
    veteranChurnCount,
    veteranChurnRatePct,
    painTagCounts,
    topPainTags,
    abandonmentSignal,
  };
}

export function computeOpportunityScore(appMeta, reviewStats) {
  // 1. Demand & Monetization Proof (0-30)
  const volumePts = Math.min(18, Math.round(Math.log10(Math.max(10, appMeta.ratingCount)) * 6));
  const minP = appMeta.minPaidPriceMonthly || 0;
  const maxP = appMeta.maxPaidPriceMonthly || minP;
  const arpuAnchor = (minP + maxP) / 2;
  const pricePts = arpuAnchor >= 50 ? 12 : arpuAnchor >= 20 ? 10 : arpuAnchor >= 10 ? 7 : 4;
  const demandMonetizationScore = Math.min(30, volumePts + pricePts);

  // 2. Merchant Dissatisfaction Severity (0-25)
  const ratingGap = Math.max(0, 4.5 - (appMeta.ratingValue ?? 4.5));
  const ratingPts = Math.min(15, Math.round(ratingGap * 15));
  const velocityPts = Math.min(10, reviewStats.neg30d * 2 + Math.min(5, Math.floor(reviewStats.neg180d / 3)));
  const dissatisfactionScore = Math.min(25, ratingPts + velocityPts);

  // 3. Developer Abandonment / Neglect Proxy (0-25)
  const unrepliedPts = Math.min(15, Math.round((reviewStats.unrepliedRatePct / 100) * 15));
  const replyGapDays = reviewStats.daysSinceLastDevReply ?? 0;
  const replyLagPts =
    replyGapDays >= 365 ? 10 : replyGapDays >= 180 ? 8 : replyGapDays >= 60 ? 5 : replyGapDays >= 14 ? 2 : 0;
  const neglectScore = Math.min(25, unrepliedPts + replyLagPts);

  // 4. Veteran Switching Urgency (0-20)
  const vetPts = Math.min(14, reviewStats.veteranChurnCount * 2);
  const vetRatePts = Math.min(6, Math.round((reviewStats.veteranChurnRatePct / 100) * 10));
  const veteranUrgencyScore = Math.min(20, vetPts + vetRatePts);

  const totalScore = Math.min(
    100,
    demandMonetizationScore + dissatisfactionScore + neglectScore + veteranUrgencyScore
  );

  return {
    opportunityScore: totalScore,
    scoreBreakdown: {
      demandMonetization: demandMonetizationScore,
      dissatisfactionSeverity: dissatisfactionScore,
      developerNeglect: neglectScore,
      veteranUrgency: veteranUrgencyScore,
    },
  };
}

export function buildMvpRecommendation(appMeta, reviewStats) {
  const specificTopTag = reviewStats.topPainTags?.find((t) => t.tag !== 'General Product Friction')?.tag;
  const topTag = specificTopTag || reviewStats.topPainTags?.[0]?.tag || 'General Product Friction';
  const minP = appMeta.minPaidPriceMonthly || 19;
  const suggestedEntryPrice =
    minP >= 30 ? Math.max(15, Math.round(minP * 0.55)) : Math.max(9, Math.round(minP * 0.75));

  const wedgeByTag = {
    'Pricing Hike / Billing Shock':
      `Launch flat-rate "$${suggestedEntryPrice}/mo no-surprise-tier" alternative with transparent order/usage caps & 1-click self-serve cancellation.`,
    'Broken After Theme Update':
      'Build App-Embed / Theme-App-Extension native version (zero legacy script-tag injection) that survives Shopify OS 2.0 & theme updates.',
    'Unresponsive Support':
      'Lead with "4-hour founder live chat SLA + automated setup health-check" as primary switching hook on Shopify App Store listing.',
    'Buggy Sync / Integration':
      'Focus MVP on idempotent webhook sync + real-time retry queue + visible error audit log so merchants never lose orders silently.',
    'Missing Export / Core Feature':
      'Ship clean 1-click CSV/API export + bulk rules engine right in the entry plan instead of paywalling basic data portability.',
    'Performance / Store Lag':
      'Market "<15KB zero-blocking storefront script + Core Web Vitals safe" lightweight replacement targeting speed-sensitive brands.',
    'General Product Friction':
      'Deliver a streamlined 3-minute onboarding setup wizard solving the core workflow without bloated legacy settings.',
  };

  const pricingGapWindow =
    suggestedEntryPrice < minP
      ? `Incumbent starts at $${minP}/mo (up to $${appMeta.maxPaidPriceMonthly}/mo); sweet spot wedge at $${suggestedEntryPrice}/mo flat.`
      : `Incumbent entry is $${minP}/mo with usage/feature upsells up to $${appMeta.maxPaidPriceMonthly}/mo; undercut mid-tier bloat at $${suggestedEntryPrice}/mo all-inclusive.`;

  return {
    primaryPainDriver: topTag,
    suggestedEntryPriceMonthly: suggestedEntryPrice,
    pricingGapWindow,
    mvpWedge: wedgeByTag[topTag] || wedgeByTag['General Product Friction'],
  };
}

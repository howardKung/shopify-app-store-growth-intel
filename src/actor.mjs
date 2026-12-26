/**
 * Apify Store Actor Entrypoint — Shopify App Store Niche Gap & Review Pain Signals API (Zero-PII).
 * Supports Pay-Per-Event (`shopify-gap-signal-extracted`) with $0 Zero-Charge Protection on 0 matches,
 * while gracefully running in standalone CLI/Docker environments if `apify` SDK is absent.
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runScan } from './scanner.mjs';

export const CHARGE_EVENT_NAME = 'shopify-gap-signal-extracted';

async function loadApifySdk() {
  try {
    return await import('apify');
  } catch {
    return null;
  }
}

async function main() {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const apifyMod = await loadApifySdk();
  const Actor = apifyMod?.Actor;

  if (Actor) {
    await Actor.init();
  }

  try {
    const input = (Actor ? await Actor.getInput() : {}) || {};
    const {
      mode = 'sample',
      targetQualifyingApps = 12,
      maxReviewPages = 2,
      minOpportunityScore = 55,
      categoryFilter = '',
      forceRefresh = true,
    } = input;

    const payload = await runScan({
      rootDir,
      mode: mode === 'top50' ? 'top50' : 'sample',
      targetQualifyingApps: Math.min(50, Math.max(1, Number(targetQualifyingApps) || 12)),
      maxReviewPages: Math.min(5, Math.max(1, Number(maxReviewPages) || 2)),
      forceRefresh: Boolean(forceRefresh),
    });

    const needle = String(categoryFilter || '').trim().toLowerCase();
    const matched = (payload.apps || []).filter((app) => {
      if ((app.opportunityScore || 0) < Number(minOpportunityScore || 0)) return false;
      if (!needle) return true;
      const hay = `${app.appName} ${app.category} ${app.mvpRecommendation?.primaryPainDriver || ''}`.toLowerCase();
      return hay.includes(needle);
    });

    let chargedCount = 0;
    for (const app of matched) {
      let limitReached = false;
      if (Actor) {
        try {
          const res = await Actor.charge({ eventName: CHARGE_EVENT_NAME, count: 1 });
          limitReached = Boolean(res?.eventChargeLimitReached);
        } catch {
          // Non-PPE run mode fallback
        }
        await Actor.pushData({ ...app, charged: true });
      }
      chargedCount += 1;
      if (limitReached) break;
    }

    console.log(
      `[Shopify Gap Actor] Completed | Evaluated=${payload.scanSummary?.candidatesEvaluated || 0} | Emitted=${chargedCount} | ZeroPII=true`
    );
  } finally {
    if (Actor) {
      await Actor.exit();
    }
  }
}

main().catch((err) => {
  console.error('[Shopify Gap Actor] Fatal error:', err);
  process.exit(1);
});

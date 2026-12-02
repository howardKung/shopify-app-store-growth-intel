import fs from 'node:fs/promises';
import path from 'node:path';

export const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export const BACKOFF_SCHEDULE_MS = [15_000, 30_000, 60_000];

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function randomDelayMs(minMs = 1600, maxMs = 2200) {
  if (maxMs <= 0) return 0;
  const lo = Math.max(0, minMs);
  const hi = Math.max(lo, maxMs);
  return Math.floor(lo + Math.random() * (hi - lo + 1));
}

export class RateLimitedHttpClient {
  constructor(options = {}) {
    this.minDelayMs = options.minDelayMs ?? 1600;
    this.maxDelayMs = options.maxDelayMs ?? 2200;
    this.backoffScheduleMs = options.backoffScheduleMs ?? BACKOFF_SCHEDULE_MS;
    this.fetchFn = options.fetchFn ?? globalThis.fetch;
    this.sleepFn = options.sleepFn ?? sleep;
    this.userAgent = options.userAgent ?? DEFAULT_USER_AGENT;
    this.lastRequestAt = 0;
    this.requestCount = 0;
  }

  async fetchText(url, { allowNotFound = false } = {}) {
    const maxAttempts = this.backoffScheduleMs.length + 1;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      // Enforce minimum 1,600ms–2,200ms pacing between outbound HTTP calls
      if (this.requestCount > 0) {
        const targetGap = randomDelayMs(this.minDelayMs, this.maxDelayMs);
        const elapsed = Date.now() - this.lastRequestAt;
        const waitMs = Math.max(0, targetGap - elapsed);
        if (waitMs > 0) {
          await this.sleepFn(waitMs);
        }
      }

      this.lastRequestAt = Date.now();
      this.requestCount += 1;

      let res;
      try {
        res = await this.fetchFn(url, {
          headers: {
            'User-Agent': this.userAgent,
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
            'Cache-Control': 'no-cache',
          },
          redirect: 'follow',
        });
      } catch (err) {
        if (attempt < this.backoffScheduleMs.length) {
          const delay = this.backoffScheduleMs[attempt];
          await this.sleepFn(delay);
          continue;
        }
        throw new Error(`Network error fetching ${url}: ${err.message}`);
      }

      if (res.status === 429 || res.status === 503 || res.status === 502) {
        if (attempt < this.backoffScheduleMs.length) {
          const delay = this.backoffScheduleMs[attempt];
          console.warn(
            `[HTTP ${res.status}] Rate-limited/busy on ${url}. Backing off ${Math.round(delay / 1000)}s (attempt ${attempt + 1}/${this.backoffScheduleMs.length})...`
          );
          await this.sleepFn(delay);
          continue;
        }
        return { status: res.status, ok: false, text: '' };
      }

      if (res.status === 404 && allowNotFound) {
        return { status: 404, ok: false, text: '' };
      }

      if (!res.ok) {
        return { status: res.status, ok: false, text: '' };
      }

      const text = await res.text();
      return { status: res.status, ok: true, text };
    }

    return { status: 429, ok: false, text: '' };
  }
}

export async function loadCache(cacheFilePath) {
  try {
    const raw = await fs.readFile(cacheFilePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.apps && typeof parsed.apps === 'object') {
      return parsed;
    }
  } catch {
    // Missing or invalid cache starts fresh
  }
  return {
    version: 1,
    updatedAt: null,
    categories: {},
    apps: {},
  };
}

export async function saveCache(cacheFilePath, cacheObj) {
  await fs.mkdir(path.dirname(cacheFilePath), { recursive: true });
  cacheObj.updatedAt = new Date().toISOString();
  const tmpPath = `${cacheFilePath}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(cacheObj, null, 2), 'utf8');
  await fs.rename(tmpPath, cacheFilePath);
}

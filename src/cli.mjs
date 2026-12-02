import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runScan } from './scanner.mjs';
import { generateAllReports } from './reportGenerator.mjs';

function parseArgs(argv) {
  const args = {
    mode: 'sample',
    seedFile: null,
    useSitemap: false,
    forceRefresh: false,
    target: null,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--sample') args.mode = 'sample';
    else if (a === '--top50') args.mode = 'top50';
    else if (a === '--sitemap') args.useSitemap = true;
    else if (a === '--force') args.forceRefresh = true;
    else if (a === '--seed-file' && argv[i + 1]) {
      args.seedFile = argv[++i];
    } else if (a === '--target' && argv[i + 1]) {
      args.target = parseInt(argv[++i], 10);
    }
  }
  return args;
}

async function main() {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const opts = parseArgs(process.argv.slice(2));

  const targetQualifyingApps = opts.target || (opts.mode === 'top50' ? 50 : 12);
  const maxReviewPages = opts.mode === 'top50' ? 5 : 2;

  console.log(
    `=== 2026 Shopify Niche Opportunity & Gap Intelligence Engine (${opts.mode.toUpperCase()}) ===`
  );
  console.log(
    `Target qualifying apps: ${targetQualifyingApps} | Max 1-2* review pages/app: ${maxReviewPages} | Zero-PII Mode: STRICT`
  );

  const payload = await runScan({
    rootDir,
    mode: opts.mode,
    seedFile: opts.seedFile,
    useSitemap: opts.useSitemap,
    forceRefresh: opts.forceRefresh,
    targetQualifyingApps,
    maxReviewPages,
  });

  const reportPaths = await generateAllReports(rootDir, payload);
  console.log('\n=== Scan & Report Generation Complete ===');
  console.log(`Qualifying bleeding apps found: ${payload.apps.length}`);
  console.log(`Teaser MD : ${reportPaths.teaserPath}`);
  console.log(`PRO MD    : ${reportPaths.proPath}`);
  console.log(`CSV       : ${reportPaths.csvPath}`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});

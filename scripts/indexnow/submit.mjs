import fs from 'node:fs';
import path from 'node:path';

/**
 * Bing / IndexNow URL submission script for https://jiedianxueyuan.blog
 *
 * Usage:
 *   INDEXNOW_KEY=8f3c9d2e7a4b1f60c8e5d3a9b7f2140e node scripts/indexnow/submit.mjs [--dry-run] [url1 url2 ...]
 *
 * Note:
 *   HTTP 200/202 from api.indexnow.org means the submission was ACCEPTED for processing.
 *   It does NOT guarantee immediate crawling or search engine indexing.
 */

const HOST = 'jiedianxueyuan.blog';
const DEFAULT_KEY = '8f3c9d2e7a4b1f60c8e5d3a9b7f2140e';
const KEY = process.env.INDEXNOW_KEY || DEFAULT_KEY;
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const explicitUrls = args.filter((a) => a.startsWith('https://'));

function collectUrlsFromSitemap() {
  const sitemapPath = path.resolve('dist/sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error('dist/sitemap-0.xml not found. Run `npm run build` before submitting.');
  }
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  return matches.map((m) => m[1]);
}

async function run() {
  const urlList = explicitUrls.length > 0 ? explicitUrls : collectUrlsFromSitemap();
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  if (dryRun) {
    console.log('[DRY RUN] IndexNow payload preview:');
    console.log(JSON.stringify({ ...payload, urlCount: urlList.length, urlList: urlList.slice(0, 10) }, null, 2));
    return;
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  console.log(`Submitted ${urlList.length} URLs using keyLocation=${KEY_LOCATION}`);
  if (res.status === 200 || res.status === 202) {
    console.log('Status: Accepted by IndexNow endpoint (queued for search engine verification/crawling; indexing is not instantaneous).');
  } else {
    const body = await res.text();
    console.error('Submission failed:', body);
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

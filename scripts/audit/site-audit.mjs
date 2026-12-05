import fs from 'node:fs';
import path from 'node:path';
import { validateBrands } from './validate-brands.mjs';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://jiedianxueyuan.blog';

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

function htmlFileToRoute(filePath) {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist/ directory not found. Run `npm run build` first.');
    process.exit(1);
  }

  const htmlFiles = walkHtml(DIST_DIR);
  const routes = new Set(htmlFiles.map(htmlFileToRoute));
  const titles = new Map();
  const descriptions = new Map();
  const issues = [];
  let jsonLdCount = 0;
  let internalLinkCount = 0;
  let brokenLinks = [];
  let missingImages = [];

  for (const file of htmlFiles) {
    const route = htmlFileToRoute(file);
    const html = fs.readFileSync(file, 'utf-8');

    // Title
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (!titleMatch) {
      issues.push(`[TITLE] Missing <title> on ${route}`);
    } else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) issues.push(`[TITLE] Duplicate title "${t}" on ${route} and ${titles.get(t)}`);
      titles.set(t, route);
    }

    // Meta description
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      issues.push(`[DESC] Missing meta description on ${route}`);
    } else {
      const d = descMatch[1].trim();
      if (descriptions.has(d)) issues.push(`[DESC] Duplicate meta description on ${route} and ${descriptions.get(d)}`);
      descriptions.set(d, route);
    }

    // Single H1
    const h1Matches = html.match(/<h1[\s>]/gi) || [];
    if (h1Matches.length !== 1) {
      issues.push(`[H1] Expected exactly 1 <h1> on ${route}, found ${h1Matches.length}`);
    }

    // Canonical
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canonMatch) {
      issues.push(`[CANONICAL] Missing canonical link on ${route}`);
    } else if (!canonMatch[1].startsWith(SITE_ORIGIN)) {
      issues.push(`[CANONICAL] Canonical does not start with ${SITE_ORIGIN} on ${route}: ${canonMatch[1]}`);
    }

    // JSON-LD
    const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
    let ldMatch;
    while ((ldMatch = ldRegex.exec(html)) !== null) {
      try {
        JSON.parse(ldMatch[1]);
        jsonLdCount++;
      } catch (err) {
        issues.push(`[JSON-LD] Invalid JSON-LD on ${route}: ${err.message}`);
      }
    }

    // Internal links (strip inline scripts to avoid matching JS template literals)
    const htmlWithoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const hrefRegex = /href="(\/[^"#?]*)"/gi;
    let hrefMatch;
    while ((hrefMatch = hrefRegex.exec(htmlWithoutScripts)) !== null) {
      const target = hrefMatch[1];
      if (target.startsWith('/_astro/') || target.endsWith('.xml') || target.endsWith('.svg') || target.endsWith('.json') || target.endsWith('.txt')) {
        const assetPath = path.join(DIST_DIR, target.replace(/^\//, ''));
        if (!fs.existsSync(assetPath)) {
          brokenLinks.push(`${route} -> ${target}`);
        }
        continue;
      }
      internalLinkCount++;
      const normalized = target === '/' ? '/' : target.endsWith('/') ? target : `${target}/`;
      if (!routes.has(normalized) && !routes.has(target)) {
        brokenLinks.push(`${route} -> ${target}`);
      }
    }

    // Local images
    const imgRegex = /<img[^>]+src="(\/[^"]+)"/gi;
    let imgMatch;
    while ((imgMatch = imgRegex.exec(html)) !== null) {
      const imgFile = path.join(DIST_DIR, imgMatch[1].replace(/^\//, ''));
      if (!fs.existsSync(imgFile)) {
        missingImages.push(`${route} -> ${imgMatch[1]}`);
      }
    }
  }

  // Required root artifacts
  const requiredArtifacts = [
    'robots.txt',
    'sitemap-index.xml',
    'rss.xml',
    'search-index.json',
    '404.html',
    'favicon.svg',
    'images/og-default.svg',
    '_headers',
    '_redirects',
  ];

  const missingArtifacts = requiredArtifacts.filter((f) => !fs.existsSync(path.join(DIST_DIR, f)));
  for (const m of missingArtifacts) issues.push(`[ARTIFACT] Missing dist/${m}`);

  // Brand DB check
  const brandRes = validateBrands();
  for (const e of brandRes.errors) issues.push(`[BRAND-DB] ${e}`);

  if (brokenLinks.length > 0) {
    issues.push(`[LINKS] Found ${brokenLinks.length} broken internal links: ${brokenLinks.slice(0, 10).join(', ')}`);
  }
  if (missingImages.length > 0) {
    issues.push(`[IMAGES] Found ${missingImages.length} missing images: ${missingImages.join(', ')}`);
  }

  // Verify IndexNow key is NOT embedded in client JS bundles
  const astroAssetsDir = path.join(DIST_DIR, '_astro');
  if (fs.existsSync(astroAssetsDir)) {
    const jsFiles = fs.readdirSync(astroAssetsDir).filter((f) => f.endsWith('.js'));
    for (const jf of jsFiles) {
      const content = fs.readFileSync(path.join(astroAssetsDir, jf), 'utf-8');
      if (content.includes('8f3c9d2e7a4b1f60c8e5d3a9b7f2140e')) {
        issues.push(`[SECURITY] IndexNow key leaked into frontend bundle _astro/${jf}`);
      }
    }
  }

  const summary = {
    totalHtmlPages: htmlFiles.length,
    uniqueTitles: titles.size,
    uniqueDescriptions: descriptions.size,
    jsonLdBlocksValidated: jsonLdCount,
    internalLinksChecked: internalLinkCount,
    brokenLinksCount: brokenLinks.length,
    missingImagesCount: missingImages.length,
    brandRecordsValidated: brandRes.count,
    issuesCount: issues.length,
    issues,
  };

  console.log(JSON.stringify(summary, null, 2));

  if (issues.length > 0) {
    process.exit(1);
  }
}

main();

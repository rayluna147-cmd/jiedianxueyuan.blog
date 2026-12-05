import fs from 'node:fs';
import path from 'node:path';

const RECORDS_DIR = path.resolve('src/data/brands/records');
const REQUIRED_FIELDS = [
  'brandId',
  'brandName',
  'slug',
  'aliases',
  'description',
  'operationHistory',
  'plans',
  'pricing',
  'traffic',
  'trafficCycle',
  'protocols',
  'routes',
  'nodeRegions',
  'platforms',
  'streamingSupport',
  'aiCompatibility',
  'concurrentDevices',
  'customerService',
  'affiliateUrl',
  'officialWebsite',
  'sourceRecords',
  'verificationStatus',
  'lastUpdated',
];

const VALID_STATUSES = new Set([
  'unverified',
  'draft_pending_info',
  'partially_verified',
  'verified_current',
  'independently_tested',
]);

export function validateBrands(dir = RECORDS_DIR) {
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  const errors = [];
  const ids = new Set();
  const slugs = new Set();

  if (files.length === 0) {
    errors.push('No brand JSON records found in src/data/brands/records/');
  }

  for (const file of files) {
    const fullPath = path.join(dir, file);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
    } catch (err) {
      errors.push(`${file}: invalid JSON (${err.message})`);
      continue;
    }

    for (const field of REQUIRED_FIELDS) {
      if (!(field in data)) {
        errors.push(`${file}: missing required field "${field}"`);
      }
    }

    if (ids.has(data.brandId)) errors.push(`${file}: duplicate brandId "${data.brandId}"`);
    ids.add(data.brandId);

    if (slugs.has(data.slug)) errors.push(`${file}: duplicate slug "${data.slug}"`);
    slugs.add(data.slug);

    if (!VALID_STATUSES.has(data.verificationStatus)) {
      errors.push(`${file}: invalid verificationStatus "${data.verificationStatus}"`);
    }

    if (data.affiliateUrl !== null && !/^https?:\/\//.test(data.affiliateUrl)) {
      errors.push(`${file}: affiliateUrl must be null or a valid http(s) URL`);
    }

    if (!Array.isArray(data.plans) || data.plans.length === 0) {
      errors.push(`${file}: plans must be a non-empty array`);
    }

    if (!Array.isArray(data.sourceRecords) || data.sourceRecords.length === 0) {
      errors.push(`${file}: sourceRecords must be a non-empty array`);
    }
  }

  return { count: files.length, files, errors };
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('validate-brands.mjs')) {
  const res = validateBrands();
  if (res.errors.length > 0) {
    console.error('Brand database validation FAILED:');
    for (const e of res.errors) console.error('  -', e);
    process.exit(1);
  }
  console.log(`Brand database validation PASSED: ${res.count} records verified (${res.files.join(', ')})`);
}

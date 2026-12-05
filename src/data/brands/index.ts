import type { BrandRecord } from './schema';

// Dynamically load every JSON file in ./records/ so adding brand-07.json or brand-N.json
// automatically propagates to homepage, /brands/, /brands/[slug]/, ranking, compare, search, and sitemap
// without modifying any page or component source code.
const brandModules = import.meta.glob<{ default: BrandRecord }>('./records/*.json', {
  eager: true,
});

const allBrands: BrandRecord[] = Object.values(brandModules)
  .map((mod) => mod.default)
  .sort((a, b) => {
    const slotA = a.commercialSlot ?? Number.MAX_SAFE_INTEGER;
    const slotB = b.commercialSlot ?? Number.MAX_SAFE_INTEGER;
    if (slotA !== slotB) return slotA - slotB;
    return a.brandId.localeCompare(b.brandId);
  });

export function getAllBrands(): BrandRecord[] {
  return allBrands;
}

export function getFeaturedBrands(limit?: number): BrandRecord[] {
  const featured = allBrands.filter((b) => b.featured);
  return typeof limit === 'number' ? featured.slice(0, limit) : featured;
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return allBrands.find((b) => b.slug === slug);
}

export function getBrandsByTag(tag: string): BrandRecord[] {
  return allBrands.filter((b) => b.categoryTags.includes(tag));
}

export function getBrandFilterFacets() {
  const routes = new Set<string>();
  const protocols = new Set<string>();
  const platforms = new Set<string>();
  const statuses = new Set<string>();

  for (const b of allBrands) {
    b.routes.forEach((r) => routes.add(r));
    b.protocols.forEach((p) => protocols.add(p));
    b.platforms.forEach((pl) => platforms.add(pl));
    statuses.add(b.verificationStatus);
  }

  return {
    routes: Array.from(routes),
    protocols: Array.from(protocols),
    platforms: Array.from(platforms),
    statuses: Array.from(statuses),
  };
}

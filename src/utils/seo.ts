import { SITE } from '@data/site';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export function buildCanonical(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = normalized.endsWith('/') || normalized.includes('.') ? normalized : `${normalized}/`;
  return new URL(withSlash, SITE.domain).toString();
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.fullTitle,
    alternateName: [SITE.name, SITE.enName],
    url: SITE.domain,
    logo: `${SITE.domain}/favicon.svg`,
    description: SITE.description,
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.fullTitle,
    alternateName: SITE.name,
    url: SITE.domain,
    inLanguage: 'zh-CN',
    description: SITE.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.domain}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: buildCanonical(item.href),
    })),
  };
}

export function buildArticleJsonLd(params: {
  type: 'Article' | 'TechArticle' | 'BlogPosting';
  title: string;
  description: string;
  url: string;
  dateModified: string;
  datePublished?: string;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': params.type,
    headline: params.title,
    description: params.description,
    inLanguage: 'zh-CN',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url,
    },
    datePublished: params.datePublished ?? params.dateModified,
    dateModified: params.dateModified,
    author: {
      '@type': 'Organization',
      name: SITE.fullTitle,
      url: SITE.domain,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.fullTitle,
      url: SITE.domain,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.domain}/favicon.svg`,
      },
    },
    image: `${SITE.domain}${SITE.defaultOgImage}`,
    ...(params.keywords && params.keywords.length > 0 ? { keywords: params.keywords.join(', ') } : {}),
  };
}

export function buildFaqJsonLd(items: { question: string; answer: string }[]) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildItemListJsonLd(name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: buildCanonical(item.url),
    })),
  };
}

export function buildCollectionPageJsonLd(name: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url,
    inLanguage: 'zh-CN',
    isPartOf: {
      '@type': 'WebSite',
      name: SITE.fullTitle,
      url: SITE.domain,
    },
  };
}

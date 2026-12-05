import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  const sorted = [...articles].sort((a, b) => a.data.homeOrder - b.data.homeOrder);

  return rss({
    title: SITE.fullTitle,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items: sorted.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: new Date(a.data.updatedAt),
      link: a.data.routePath,
    })),
    customData: '<language>zh-cn</language>',
  });
}

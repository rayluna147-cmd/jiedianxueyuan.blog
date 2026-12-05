import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    routePath: z.string(),
    section: z.enum([
      'airport',
      'reviews',
      'routes',
      'ip',
      'protocol',
      'clients',
      'platform',
      'lab',
      'knowledge',
      'guides',
      'troubleshooting',
      'faq',
    ]),
    sectionLabel: z.string(),
    articleType: z.enum(['Article', 'TechArticle', 'BlogPosting']).default('TechArticle'),
    answerFirst: z.string(),
    keyTakeaways: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    updatedAt: z.string(),
    readingMinutes: z.number().default(12),
    wordCountTarget: z.string().optional(),
    showBrandShowcase: z.boolean().default(false),
    brandTagFilter: z.string().optional(),
    showRouteDiagram: z.boolean().default(false),
    showProtocolMatrix: z.boolean().default(false),
    showClientSwitcher: z.boolean().default(false),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    references: z
      .array(
        z.object({
          label: z.string(),
          note: z.string(),
          url: z.string().optional(),
        })
      )
      .default([]),
    relatedPaths: z.array(z.string()).default([]),
    featuredOnHome: z.boolean().default(false),
    homeOrder: z.number().default(99),
  }),
});

export const collections = { articles };

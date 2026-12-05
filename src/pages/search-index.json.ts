import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllBrands } from '@data/brands';
import { CLIENTS } from '@data/clients';
import { ROUTE_TOPICS } from '@data/routes';
import { IP_TOPICS } from '@data/ips';
import { PROTOCOL_TOPICS } from '@data/protocols';
import { PLATFORMS } from '@data/platforms';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');
  const brands = getAllBrands();

  const items = [
    ...articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      url: a.data.routePath,
      category: a.data.sectionLabel,
      keywords: a.data.keywords,
    })),
    ...brands.map((b) => ({
      title: b.brandName,
      description: b.description,
      url: `/brands/${b.slug}/`,
      category: '品牌数据库',
      keywords: [...b.aliases, ...b.routes, ...b.protocols, b.intendedPositioning],
    })),
    {
      title: '机场排行榜（透明榜单）',
      description: '商业展示序位与客观核验状态分离的机场排行榜。',
      url: '/airport/ranking/',
      category: '核心工具',
      keywords: ['机场排名', '机场排行榜', '榜单'],
    },
    {
      title: '多品牌机场交互式对比工具',
      description: '勾选 2 至 4 家品牌并排比对线路、协议、价格与核验状态。',
      url: '/airport/compare/',
      category: '核心工具',
      keywords: ['机场对比', '多品牌比较', '横向对比'],
    },
    {
      title: '常见问题 FAQ 全集',
      description: '解答机场倍率、防跑路、并发限制、CFW 停更与 Fake-IP 等高频问题。',
      url: '/faq/',
      category: '知识学院',
      keywords: ['FAQ', '倍率', '机场跑路', 'Fake-IP'],
    },
    ...CLIENTS.map((c) => ({
      title: `${c.name} (${c.alias})`,
      description: c.summary,
      url: c.href,
      category: '客户端中心',
      keywords: [c.name, c.alias, ...c.platforms, c.core],
    })),
    ...ROUTE_TOPICS.map((r) => ({
      title: `${r.name} (${r.enName})`,
      description: r.summary,
      url: r.href,
      category: '线路技术',
      keywords: [r.name, r.enName, r.tier],
    })),
    ...IP_TOPICS.map((ip) => ({
      title: `${ip.name} (${ip.enName})`,
      description: ip.summary,
      url: ip.href,
      category: 'IP 专题',
      keywords: [ip.name, ip.enName],
    })),
    ...PROTOCOL_TOPICS.map((p) => ({
      title: p.name,
      description: p.summary,
      url: p.href,
      category: '协议百科',
      keywords: [p.name, p.shortName, p.category],
    })),
    ...PLATFORMS.map((os) => ({
      title: os.name,
      description: os.summary,
      url: os.href,
      category: '系统教程',
      keywords: [os.name, os.enName, ...os.recommendedClients],
    })),
  ];

  // Deduplicate by URL keeping the richer article entry first
  const seen = new Set<string>();
  const deduped = items.filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });

  return new Response(JSON.stringify(deduped), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

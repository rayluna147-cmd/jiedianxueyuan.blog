# 节点学院 NODE ACADEMY (`jiedianxueyuan.blog`)

**先理解线路，再选择节点。**

节点学院是一个基于 **Astro + TypeScript + SSG** 构建的中文代理网络技术博客与品牌数据库平台，面向 **Bing** 与 **Google** 搜索引擎进行深度 SEO / GEO / AEO 优化，支持通过 **GitHub + Cloudflare Pages** 自动化静态部署。

---

## 一、本地开发与构建

### 环境要求

- Node.js `>= 20`（当前开发环境已验证 `v24.13.1`）
- npm `>= 10`

### 安装与运行

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器（默认 http://localhost:4321）
npm run dev

# 3. 执行 TypeScript 与 Astro 静态类型检查
npm run check

# 4. 校验机场品牌数据库结构
npm run validate:brands

# 5. 构建生产静态站点（输出至 dist/）
npm run build

# 6. 本地预览生产构建结果（默认 http://localhost:4321）
npm run preview

# 7. 运行全站 20 项自动化质量与 SEO 审计
npm run audit
```

---

## 二、动态品牌数据库扩展方法（支持无限品牌）

品牌数据完全独立存放于 `src/data/brands/records/*.json`，由 `src/data/brands/index.ts` 通过 `import.meta.glob` 动态聚合。

新增第 7 家及更多品牌时，**无需修改任何首页、导航、排行榜、对比工具或组件代码**：

1. 复制 `src/data/brands/records/brand-01.json` 为 `src/data/brands/records/brand-07.json`。
2. 填入真实的 `brandId`、`brandName`、`slug`、套餐、线路、协议及 `sourceRecords`（尚未核验的字段保持 `null` 或 `待核验` 状态，严禁虚构数据）。
3. 运行 `npm run validate:brands && npm run build`。
4. 新品牌将自动同步至：首页精选/筛选区、`/brands/` 数据库总览、`/brands/[slug]/` 独立档案页、`/airport/ranking/` 排行榜、`/airport/compare/` 对比工具、全站实时搜索索引 `/search-index.json` 以及 `sitemap-0.xml`。

---

## 三、GitHub 仓库推送方法

```bash
# 初始化 Git 仓库（若尚未初始化）
git init
git branch -M main
git add .
git commit -m "feat: initial full build of NODE ACADEMY (jiedianxueyuan.blog)"

# 关联您的 GitHub 仓库（替换为真实仓库地址）
git remote add origin https://github.com/<your-username>/jiedianxueyuan.blog.git
git push -u origin main
```

---

## 四、Cloudflare Pages 部署配置

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选择您的 GitHub 仓库 `jiedianxueyuan.blog`，分支选择 `main`。
3. 填写构建配置：
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**（环境变量）: `NODE_VERSION = 22`（或 `20`）
4. 点击 **Save and Deploy**。此后每次推送至 `main` 分支都会自动触发重建与全球 CDN 分发。

### 正式域名配置 (`https://jiedianxueyuan.blog`)

1. 在 Cloudflare Pages 项目的 **Custom domains** 中点击 **Set up a custom domain**。
2. 输入 `jiedianxueyuan.blog`，Cloudflare 将自动配置 DNS CNAME 记录与 SSL/TLS 证书。
3. 建议在 Cloudflare Rules 中将 `www.jiedianxueyuan.blog` 301 永久重定向至 `https://jiedianxueyuan.blog`，避免主域与 `www` 产生重复索引。

---

## 五、Bing 与 Google 搜索引擎提交及 IndexNow 配置

### 1. Bing Webmaster Tools（核心目标）

1. 访问 [Bing Webmaster Tools](https://www.bing.com/webmasters/) 添加站点 `https://jiedianxueyuan.blog`（支持 DNS TXT 验证或直接从 Google Search Console 导入）。
2. 提交 XML Sitemap：
   `https://jiedianxueyuan.blog/sitemap-index.xml`

### 2. Google Search Console

1. 访问 [Google Search Console](https://search.google.com/search-console) 添加域资源 `jiedianxueyuan.blog`。
2. 在 **站点地图** 中提交 `https://jiedianxueyuan.blog/sitemap-index.xml`。

### 3. Bing IndexNow 主动推送

本站已在 `public/8f3c9d2e7a4b1f60c8e5d3a9b7f2140e.txt` 预置 IndexNow 公开密钥验证文件（密钥未嵌入任何前端 JS 包）。

正式域名上线且能公开访问 `https://jiedianxueyuan.blog/8f3c9d2e7a4b1f60c8e5d3a9b7f2140e.txt` 后，可执行：

```bash
# 先试运行查看推送列表
node scripts/indexnow/submit.mjs --dry-run

# 正式推送全站 Sitemap URL 至 IndexNow
npm run indexnow
```

> 说明：IndexNow 返回 `HTTP 200` 或 `202` 仅代表接口已接收推送队列，不代表搜索引擎已完成抓取或立即收录。

---

## 六、项目目录概览

```text
src/
  components/       # Header, Footer, Hero, Search, BrandGrid, ComparisonTable, RouteDiagram 等 19 个组件
  layouts/          # BaseLayout, ArticleLayout
  pages/            # 首页、品牌数据库、排行榜、对比工具、各专题 Hub、RSS、搜索索引与动态文章路由
  content/articles/ # 45 篇深度中文技术 Markdown 文章
  data/             # 品牌动态数据库 (brands/records/*.json) + 线路/IP/协议/客户端/系统结构化数据
  styles/           # Site DNA 全局样式与动效系统
  utils/            # Canonical 与 JSON-LD 结构化数据生成器
public/             # robots.txt, _headers, _redirects, favicon.svg, og-default.svg, IndexNow key
docs/               # 关键词研究 CSV、架构文档与验收测试报告
scripts/            # 品牌校验、全站 20 项审计脚本与 IndexNow 推送脚本
```

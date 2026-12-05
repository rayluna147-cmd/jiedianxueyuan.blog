export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description?: string }[];
}

export const SITE = {
  name: '节点学院',
  enName: 'NODE ACADEMY',
  fullTitle: '节点学院 NODE ACADEMY',
  domain: 'https://jiedianxueyuan.blog',
  tagline: '先理解线路，再选择节点。',
  description:
    '节点学院（NODE ACADEMY）是专注于中文机场推荐、线路架构原理、代理协议、客户端百科与透明评测方法论的网络技术出版平台。',
  locale: 'zh-CN',
  defaultOgImage: '/images/og-default.svg',
  lastUpdated: '2026-12-05',
  featuredBrandLimit: 6,
  popularSearches: [
    '机场推荐',
    'IEPL 专线',
    'BGP 中转',
    'Clash Verge Rev',
    'Shadowrocket',
    '原生 IP 与住宅 IP',
    'TUN 模式排查',
    'sing-box',
  ],
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/airport/recommend/',
    children: [
      { label: '机场推荐总览', href: '/airport/recommend/', description: '按线路、预算与风险控制梳理选购框架' },
      { label: '梯子推荐专题', href: '/ladder/recommend/', description: '区分传统 VPN 与机场订阅体系' },
      { label: '机场排行榜', href: '/airport/ranking/', description: '商业展示与客观核验维度分离' },
      { label: '多品牌对比工具', href: '/airport/compare/', description: '交互式并排比对线路、协议与状态' },
      { label: '性价比机场', href: '/airport/value/', description: 'BGP 中转与单 GB 成本平衡' },
      { label: '便宜与按量机场', href: '/airport/cheap/', description: '备用容灾与低价风险边界' },
      { label: '稳定与专线机场', href: '/airport/stable/', description: '晚高峰低丢包与高可用架构' },
      { label: '机场怎么选指南', href: '/airport/selection-guide/', description: '从零开始的决策清单与防跑路策略' },
    ],
  },
  {
    label: '品牌数据库',
    href: '/brands/',
  },
  {
    label: '线路技术',
    href: '/routes/',
    children: [
      { label: '线路技术总览', href: '/routes/', description: '跨境链路拓扑与路由分级' },
      { label: '中转线路原理', href: '/routes/relay/', description: '入口-隧道-落地三段式转发' },
      { label: 'BGP 多线网络', href: '/routes/bgp/', description: '自治系统与三网智能路由' },
      { label: '直连线路分析', href: '/routes/direct/', description: '公网直连与现代抗封锁协议' },
      { label: 'IPLC 国际专线', href: '/routes/iplc/', description: '传统点对点物理传输电路' },
      { label: 'IEPL 以太网专线', href: '/routes/iepl/', description: '现代以太网虚拟专线架构' },
      { label: '三网优化指南', href: '/routes/three-network/', description: '电信/联通/移动跨境回程差异' },
      { label: '晚高峰稳定性', href: '/routes/peak-hours/', description: '20:00-23:30 拥堵与 QoS 机制' },
      { label: 'IP 属性专题', href: '/ip/', description: '原生 IP、家宽 IP、住宅 IP 与静态 IP' },
    ],
  },
  {
    label: '协议百科',
    href: '/protocol/',
    children: [
      { label: '协议体系总览', href: '/protocol/', description: '主流代理协议与内核演进' },
      { label: 'Shadowsocks (SS)', href: '/protocol/ss/', description: '轻量 AEAD 加密与专线主力' },
      { label: 'ShadowsocksR (SSR)', href: '/protocol/ssr/', description: '历史演进、停更现状与迁移建议' },
      { label: 'V2Ray / Xray', href: '/protocol/v2ray/', description: 'VMess 到 VLESS + Reality' },
      { label: 'Trojan 协议', href: '/protocol/trojan/', description: 'HTTPS 443 伪装与 TLS 特征' },
      { label: 'sing-box 平台', href: '/protocol/sing-box/', description: '通用代理内核与 Hysteria2 / TUIC' },
      { label: '协议选型指南', href: '/protocol/selection-guide/', description: '按线路与客户端匹配协议' },
    ],
  },
  {
    label: '客户端中心',
    href: '/clients/',
    children: [
      { label: '全平台客户端总览', href: '/clients/', description: '按操作系统筛选推荐客户端' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge/', description: '桌面端主力 Tauri + Mihomo 客户端' },
      { label: 'Clash Meta / Mihomo', href: '/clients/clash-meta/', description: '活跃迭代的核心路由内核' },
      { label: 'Shadowrocket (小火箭)', href: '/clients/shadowrocket/', description: 'iOS 生态全协议标杆客户端' },
      { label: 'Stash', href: '/clients/stash/', description: 'Apple 生态 Clash 规则原生客户端' },
      { label: 'Quantumult X', href: '/clients/quantumult-x/', description: '经典 iOS 脚本分流客户端现状' },
      { label: 'V2RayN', href: '/clients/v2rayn/', description: 'Windows 多核心全能工具' },
      { label: 'v2rayNG', href: '/clients/v2rayng/', description: 'Android 经典开源客户端' },
      { label: 'sing-box 客户端', href: '/clients/sing-box/', description: '官方全平台 SFI/SFA/SFM' },
      { label: 'Clash / CFW 停更说明', href: '/clients/clash-for-windows/', description: '停更历史与安全迁移路径' },
    ],
  },
  {
    label: '系统教程',
    href: '/platform/',
    children: [
      { label: '系统教程总览', href: '/platform/', description: '五大操作系统配置入口' },
      { label: 'Windows 机场教程', href: '/platform/windows/', description: '客户端选型、系统代理与 TUN' },
      { label: 'macOS 机场教程', href: '/platform/mac/', description: 'Apple Silicon 适配与终端代理' },
      { label: 'Android 机场教程', href: '/platform/android/', description: '分应用代理与后台保活' },
      { label: 'iOS / iPhone 教程', href: '/platform/ios/', description: '外区 ID 与客户端横向对比' },
      { label: 'Linux 机场教程', href: '/platform/linux/', description: 'systemd 守护与无头代理部署' },
    ],
  },
  {
    label: '评测实验室',
    href: '/lab/',
    children: [
      { label: '评测实验室总览', href: '/lab/', description: '可复现、可追溯的评测基础设施' },
      { label: '评测方法论', href: '/lab/testing-methodology/', description: '采样口径、数据源分级与防造假原则' },
      { label: '机场测速指标解析', href: '/lab/speed-test/', description: '单线程与多线程测速的真实意义' },
      { label: '延迟指标解析', href: '/lab/latency/', description: 'ICMP、TCPing 与 URL Test 区别' },
      { label: '丢包率与稳定性', href: '/lab/packet-loss/', description: 'TCP 重传、UDP 丢包与 MTR 诊断' },
    ],
  },
  {
    label: '知识学院',
    href: '/knowledge/',
    children: [
      { label: '知识学院总览', href: '/knowledge/', description: '体系化网络技术学习路径' },
      { label: '新手入门指南', href: '/guides/', description: '订阅链接、规则分流与基础配置' },
      { label: 'AI 与流媒体访问', href: '/knowledge/ai-and-streaming-access/', description: 'ChatGPT、Claude、Gemini、Netflix 解锁机制' },
      { label: '故障排查手册', href: '/troubleshooting/', description: '连接失败、DNS 泄露与 TUN 冲突' },
      { label: '常见问题 FAQ', href: '/faq/', description: '倍率、并发、跑路防范与术语答疑' },
    ],
  },
];

export const FOOTER_GROUPS = [
  {
    title: '核心专题',
    links: [
      { label: '机场推荐总览', href: '/airport/recommend/' },
      { label: '梯子推荐专题', href: '/ladder/recommend/' },
      { label: '机场排行榜', href: '/airport/ranking/' },
      { label: '多品牌对比工具', href: '/airport/compare/' },
      { label: '机场品牌数据库', href: '/brands/' },
    ],
  },
  {
    title: '线路与 IP 研究',
    links: [
      { label: '中转线路原理', href: '/routes/relay/' },
      { label: 'BGP 多线网络', href: '/routes/bgp/' },
      { label: 'IEPL / IPLC 专线', href: '/routes/iepl/' },
      { label: '原生 IP 与广播 IP', href: '/ip/native-ip/' },
      { label: '家宽与住宅 IP', href: '/ip/residential/' },
    ],
  },
  {
    title: '客户端与协议',
    links: [
      { label: 'Clash Verge Rev', href: '/clients/clash-verge/' },
      { label: 'Shadowrocket 小火箭', href: '/clients/shadowrocket/' },
      { label: 'sing-box 平台', href: '/clients/sing-box/' },
      { label: 'V2Ray / VLESS', href: '/protocol/v2ray/' },
      { label: '协议选型指南', href: '/protocol/selection-guide/' },
    ],
  },
  {
    title: '出版与透明度',
    links: [
      { label: '关于节点学院', href: '/about/' },
      { label: '编辑原则与评测方法', href: '/editorial-policy/' },
      { label: '商业合作与推广披露', href: '/disclosure/' },
      { label: 'HTML 网站地图', href: '/sitemap/' },
      { label: 'RSS 订阅源', href: '/rss.xml' },
    ],
  },
];

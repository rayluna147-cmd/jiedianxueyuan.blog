export interface RouteTopic {
  slug: string;
  name: string;
  enName: string;
  href: string;
  tier: '基础直连' | '公网中转' | '多线互联' | '企业专线' | '网络特征';
  summary: string;
  latencyProfile: string;
  peakStability: string;
  costTier: string;
  keyMechanism: string;
  bestFor: string;
}

export const ROUTE_TOPICS: RouteTopic[] = [
  {
    slug: 'relay',
    name: '中转线路',
    enName: 'Domestic Relay',
    href: '/routes/relay/',
    tier: '公网中转',
    summary: '通过境内入口节点承接本地流量，经加密隧道转发至海外落地节点，缓解跨网互联与直接封锁问题。',
    latencyProfile: '中低（取决于入口机房与跨境链路）',
    peakStability: '良好（受公网跨境出口负载影响）',
    costTier: '中等（主流性价比区间）',
    keyMechanism: '本地宽带 → 国内入口机 → 跨境隧道 → 海外落地机',
    bestFor: '日常办公、流媒体 1080P/4K、AI 工具与均衡预算用户',
  },
  {
    slug: 'bgp',
    name: 'BGP 多线网络',
    enName: 'BGP Multi-Homed',
    href: '/routes/bgp/',
    tier: '多线互联',
    summary: '入口机房通过边界网关协议（BGP）同时接入电信、联通、移动等自治系统，按最优路由动态选路。',
    latencyProfile: '低且各运营商表现更均衡',
    peakStability: '良好至优秀',
    costTier: '中偏高',
    keyMechanism: '多 AS 广播同一入口 IP，自动匹配访问者所属运营商',
    bestFor: '多运营商切换（家庭宽带 + 手机 5G）、移动/广电宽带用户',
  },
  {
    slug: 'direct',
    name: '直连线路',
    enName: 'Direct Public Route',
    href: '/routes/direct/',
    tier: '基础直连',
    summary: '客户端直接连接海外服务器公网 IP，通常搭配 VLESS-Reality 或 Hysteria2 等现代抗封锁协议降低成本。',
    latencyProfile: '波动较大（高度依赖运营商国际出口）',
    peakStability: '一般（晚高峰易受 QoS 与拥堵影响）',
    costTier: '低（适合按量或入门套餐）',
    keyMechanism: '本地宽带 → 运营商公网国际出口 → 海外服务器',
    bestFor: '轻度查资料、预算有限、作为主力机场之外的容灾备用',
  },
  {
    slug: 'iplc',
    name: 'IPLC 国际专线',
    enName: 'International Private Leased Circuit',
    href: '/routes/iplc/',
    tier: '企业专线',
    summary: '传统点对点物理跨境租用电路，数据不经公共互联网国际出口，提供低抖动与高确定性传输。',
    latencyProfile: '极低且抖动极小',
    peakStability: '极高（几乎不受公网晚高峰拥堵影响）',
    costTier: '高',
    keyMechanism: '境内入口 → 点对点物理专线 → 境外汇聚点 → 目标服务',
    bestFor: '低延迟联机、跨国实时会议、高确定性远程开发与金融业务',
  },
  {
    slug: 'iepl',
    name: 'IEPL 以太网专线',
    enName: 'International Ethernet Private Line',
    href: '/routes/iepl/',
    tier: '企业专线',
    summary: '基于现代以太网与传输网构建的国际私有专线，带宽弹性高于传统 IPLC，是当前高端专线主力架构。',
    latencyProfile: '极低',
    peakStability: '极高',
    costTier: '中高至高',
    keyMechanism: '境内多线入口 → 二层以太网跨境通道 → 境外落地集群',
    bestFor: '晚高峰 4K/8K 视频、高频 AI 协作、主力办公环境',
  },
  {
    slug: 'three-network',
    name: '三网优化线路',
    enName: 'Three-ISP Optimization',
    href: '/routes/three-network/',
    tier: '多线互联',
    summary: '针对中国电信（CN2 GIA/163）、联通（AS9929/4837）、移动（CMI/CMIN2）去程与回程路由分别优化的线路策略。',
    latencyProfile: '按运营商差异显著收窄',
    peakStability: '良好至优秀',
    costTier: '中至高',
    keyMechanism: '分运营商接入优化骨干网，避免普通民用出口绕路',
    bestFor: '希望在不支付纯专线溢价下改善晚高峰回程体验的用户',
  },
  {
    slug: 'peak-hours',
    name: '晚高峰稳定性分析',
    enName: 'Peak Hours Congestion',
    href: '/routes/peak-hours/',
    tier: '网络特征',
    summary: '深入解析每日 20:00–23:30 跨境出口拥堵、运营商 QoS 限速、UDP 阻断与节点超售叠加效应。',
    latencyProfile: '平峰与晚高峰差值是核心鉴别指标',
    peakStability: '决定真实日常体验的分水岭',
    costTier: '取决于底层承载架构',
    keyMechanism: '链路满载 → 缓冲膨胀 → 丢包重传 → 吞吐断崖下降',
    bestFor: '所有希望看懂真实测速与排查晚间卡顿的用户',
  },
];

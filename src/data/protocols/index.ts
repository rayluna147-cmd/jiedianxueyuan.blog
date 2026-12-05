export interface ProtocolTopic {
  slug: string;
  name: string;
  shortName: string;
  href: string;
  category: '传输协议' | '历史协议' | '多协议框架' | '通用代理平台';
  maintenanceStatus: '活跃维护' | '已停止维护' | '持续演进';
  overhead: string;
  antiDetection: string;
  bestScenario: string;
  summary: string;
}

export const PROTOCOL_TOPICS: ProtocolTopic[] = [
  {
    slug: 'ss',
    name: 'Shadowsocks (SS)',
    shortName: 'SS',
    href: '/protocol/ss/',
    category: '传输协议',
    maintenanceStatus: '活跃维护',
    overhead: '极低（移动端省电、高吞吐）',
    antiDetection: '原始直连较弱；在专线/中转隧道内无感',
    bestScenario: 'IEPL / IPLC 专线与可靠 BGP 中转机场的主力传输层',
    summary: '轻量级 AEAD/2022 加密代理协议，因极低的 CPU 消耗和优秀的吞吐效率，在专线与中转架构中依然占据核心地位。',
  },
  {
    slug: 'ssr',
    name: 'ShadowsocksR (SSR)',
    shortName: 'SSR',
    href: '/protocol/ssr/',
    category: '历史协议',
    maintenanceStatus: '已停止维护',
    overhead: '低',
    antiDetection: '过时（特征已被充分研究）',
    bestScenario: '仅用于历史遗留设备兼容，不推荐作为新选型',
    summary: '早期在 Shadowsocks 基础上引入协议与混淆插件的衍生分支，上游早已停止维护，现代内核（Mihomo / sing-box）逐步弃用。',
  },
  {
    slug: 'v2ray',
    name: 'V2Ray / Xray (VMess & VLESS)',
    shortName: 'V2Ray',
    href: '/protocol/v2ray/',
    category: '多协议框架',
    maintenanceStatus: '持续演进',
    overhead: '中等（VLESS 显著低于传统 VMess）',
    antiDetection: '极强（尤其是 VLESS + Reality / XHTTP）',
    bestScenario: '公网直连抗探测场景与多传输载体复杂网络环境',
    summary: '从 Project V 的 VMess 演进到 Xray 的 VLESS + Reality，支持灵活的传输层封装，是公网直连与抗主动探测的代表技术栈。',
  },
  {
    slug: 'trojan',
    name: 'Trojan 协议',
    shortName: 'Trojan',
    href: '/protocol/trojan/',
    category: '传输协议',
    maintenanceStatus: '活跃维护',
    overhead: '中低（标准 TLS 握手开销）',
    antiDetection: '强（标准 HTTPS 443 流量特征与回落机制）',
    bestScenario: '中高端中转/专线机场与对 TLS 规范兼容性要求高的企业网络',
    summary: '直接复用标准 TLS 加密隧道承载代理流量并在非法探测时回落至正常 Web 服务，兼顾稳健性与客户端普及度。',
  },
  {
    slug: 'sing-box',
    name: 'sing-box 通用代理平台',
    shortName: 'sing-box',
    href: '/protocol/sing-box/',
    category: '通用代理平台',
    maintenanceStatus: '活跃维护',
    overhead: '极低（Go 高性能现代架构）',
    antiDetection: '全栈支持（Reality / Hysteria2 / TUIC / ShadowTLS）',
    bestScenario: '全平台统一内核、弱网加速（Hysteria2/TUIC）与现代规则分流',
    summary: '严格来说不是单一传输协议，而是新一代全平台通用代理内核与客户端平台，完整集成新老协议与前沿 QUIC 传输方案。',
  },
];

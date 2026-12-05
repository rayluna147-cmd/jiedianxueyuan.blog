export interface PlatformGuide {
  slug: string;
  name: string;
  enName: string;
  href: string;
  recommendedClients: string[];
  keyFocus: string[];
  summary: string;
}

export const PLATFORMS: PlatformGuide[] = [
  {
    slug: 'windows',
    name: 'Windows 机场教程',
    enName: 'Windows',
    href: '/platform/windows/',
    recommendedClients: ['Clash Verge Rev', 'v2rayN', 'sing-box'],
    keyFocus: ['CFW 停更后的安全迁移', '系统代理与 TUN 虚拟网卡选择', 'Wintun 驱动与端口冲突排查'],
    summary: '覆盖 Windows 10/11 主流开源客户端选型、订阅导入、规则分流、TUN 接管及常见防火墙冲突排查。',
  },
  {
    slug: 'mac',
    name: 'macOS 机场教程',
    enName: 'macOS',
    href: '/platform/mac/',
    recommendedClients: ['Clash Verge Rev', 'Stash', 'sing-box (SFM)'],
    keyFocus: ['Apple Silicon (M 系列) 原生适配', '增强模式与系统网络服务', '终端 CLI / Git / Homebrew 走代理'],
    summary: '面向 macOS 桌面与开发者的完整配置指南，涵盖桌面 GUI 客户端、命令行环境变量与 Fake-IP 注意事项。',
  },
  {
    slug: 'android',
    name: 'Android 机场教程',
    enName: 'Android',
    href: '/platform/android/',
    recommendedClients: ['v2rayNG', 'Clash Meta (Mihomo)', 'sing-box (SFA)'],
    keyFocus: ['分应用代理（绕过国内银行/支付 App）', '国产 ROM 后台省电保活', '移动 5G 与 Wi-Fi 切换不断连'],
    summary: '涵盖 Android 手机和平板的开源客户端部署、电池白名单设置、分应用分流与订阅更新策略。',
  },
  {
    slug: 'ios',
    name: 'iOS / iPhone 机场教程',
    enName: 'iOS & iPadOS',
    href: '/platform/ios/',
    recommendedClients: ['Shadowrocket (小火箭)', 'Stash', 'sing-box (SFI)'],
    keyFocus: ['非中国大陆区 App Store 账号规范', 'Network Extension 内存限制理解', 'Shadowrocket / Stash / QX 选型对比'],
    summary: '详解 iPhone / iPad 客户端获取合规路径、小火箭与 Stash 配置差异、自动更新与流量省电技巧。',
  },
  {
    slug: 'linux',
    name: 'Linux 机场教程',
    enName: 'Linux Desktop & Server',
    href: '/platform/linux/',
    recommendedClients: ['sing-box', 'Mihomo (CLI)', 'Clash Verge Rev'],
    keyFocus: ['systemd 守护进程部署', 'TUN 与 nftables/iptables 透明路由', '桌面环境与无头终端代理配置'],
    summary: '面向 Ubuntu、Debian、Arch 等发行版的桌面与命令行配置指南，涵盖无头核心服务与开发环境代理。',
  },
];

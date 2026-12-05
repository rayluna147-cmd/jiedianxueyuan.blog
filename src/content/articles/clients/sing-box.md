---
title: "sing-box 2026 完全实战指南：SFI/SFA/SFM 官方客户端、.srs 规则集、JSON 远程配置与版本迁移"
description: "深度解析 SagerNet 团队打造的下一代全平台通用代理平台 sing-box：iOS/tvOS (SFI)、Android (SFA)、macOS (SFM) 官方免费开源客户端详解、.srs 二进制规则集内存优化、Remote Profile 与 Sub-Store 订阅转换、大版本语法迁移避坑及高频排障手册。"
routePath: "/clients/sing-box/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "sing-box 是由 SagerNet 团队开发的新一代全平台通用代理内核与官方客户端套件，截至 2026 年与 Mihomo 并列为开源代理领域的两大核心支柱。它彻底打破了过去“内核与客户端各自为战、iOS 端只能买闭源付费软件”的局面，官方直接提供完全免费开源的原生图形客户端：SFI（iOS/iPadOS/tvOS）、SFA（Android）与 SFM（macOS），同时驱动 Windows、Linux 服务器与 OpenWrt 软路由。凭借全协议覆盖、高速编译型 `.srs` 二进制规则集以及现代化的 JSON 路由动作架构，sing-box 已成为追求全平台统一开源体验的进阶用户首选。"
keyTakeaways:
  - "SagerNet 官方直出全平台免费开源原生客户端：SFI（iOS / iPadOS / Apple TV）、SFM（macOS）、SFA（Android），苹果用户在非国区 App Store 搜索 `sing-box VT` 即可免费下载，零付费门槛。"
  - "全面采用 `.srs` 二进制预编译规则集替代笨重的传统 `geosite.dat`/`geoip.dat`，按需加载、内存占用极低，彻底缓解 iOS 50MB NetworkExtension 内存上限导致的断流闪退。"
  - "协议支持站在行业前沿：统一原生集成 VLESS Reality、Hysteria2、TUIC v5、SS-2022、ShadowTLS v3、AnyTLS，甚至原生内置 WireGuard 与 Tailscale 端点实现代理与内网组网合一。"
  - "官方客户端只接受规范的 sing-box JSON 配置文件（Remote Profile 或本地 JSON），不能直接导入 Clash YAML 或 Base64 订阅；非原生机场需配合 Sub-Store 等转换工具生成适配模板。"
  - "sing-box 团队不背负历史包袱，1.10 -> 1.11 -> 1.12+ 等大版本会移除废弃字段（如旧版 geoip/geosite 与入站 sniff），升级客户端大版本前务必核对机场模板或 Sub-Store 转换脚本是否已同步升级。"
keywords:
  - "sing-box"
  - "sing-box 客户端"
  - "SFI"
  - "SFA"
  - "SFM"
  - "SagerNet"
  - "sing-box 订阅转换"
  - "sing-box srs 规则集"
  - "sing-box 版本迁移"
updatedAt: "2026-12-05"
readingMinutes: 28
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "sing-box 的 SFI、SFA、SFM 分别是什么？真的完全免费吗？"
    answer: "它们是 SagerNet 官方基于 sing-box 核心开发的原生图形客户端：SFI 对应 iOS / iPadOS / tvOS，SFM 对应 macOS，SFA 对应 Android。三者全部遵循 GPL-3.0 协议完全免费开源，没有任何内购或订阅费。iOS/macOS/tvOS 版在非中国大陆区 App Store 搜索 `sing-box VT` 即可免费获取，Android 版可在 GitHub Releases 或 Google Play 免费下载。"
  - question: "为什么我把机场的 Clash 订阅或 Base64 订阅粘贴进 sing-box 后直接报错？"
    answer: "sing-box 官方客户端（SFI/SFA/SFM）只解析标准 sing-box JSON 配置文件，无法直接读取 Clash YAML 或纯 Base64 节点列表。请先查看你的机场后台是否提供“sing-box 专用订阅”；如果没有，需要借助 Sub-Store 等可信订阅编排工具将通用订阅实时转换为匹配当前 sing-box 版本的 JSON 远程配置链接。"
  - question: "之前跑得好好的 sing-box 配置，更新了一版客户端怎么突然启动报错 `unknown field` 或 `deprecated`？"
    answer: "sing-box 的大版本演进非常果断，会定期清理旧版已宣布弃用的配置语法（例如 1.11/1.12 系列移除了旧版 geoip/geosite 数据库字段，并将旧版入站 sniff 与 dns 出站统一迁入路由 action 规则）。遇到语法报错时，不要盲目手改，优先刷新机场最新版 sing-box 订阅，或在 Sub-Store 中更新对应的 sing-box 模板脚本。"
  - question: "macOS 上应该下载 App Store 里的 SFM，还是 GitHub 里的独立版（Standalone Edition）？"
    answer: "如果只是常规用 TUN 模式上网且看重 App Store 自动更新与 iCloud 同步，App Store 版够用；但受苹果 Mac App Store 沙盒限制，商店版在系统代理设置和部分底层权限上不如独立版灵活。macOS 进阶用户更建议直接从 GitHub Releases 下载独立 `.dmg` 安装包（Standalone Edition），或者在桌面端搭配 Clash Verge Rev 使用。"
  - question: "Windows 电脑想体验 sing-box 内核，官方有 GUI 客户端吗？"
    answer: "SagerNet 官方目前的图形客户端重点覆盖 Apple 全家桶（SFI/SFM）与 Android（SFA），Windows 端官方仅提供命令行（CLI）二进制核心。Windows 用户如果想用图形界面驱动 sing-box，最省心的方案是直接使用支持多核调度的 v2rayN，或者选用社区成熟的 GUI.for.SingBox、Hiddify 等开源前端。"
references:
  - label: "sing-box 官方文档站"
    note: "最权威的 JSON Schema 配置规范、.srs 规则集编译指南、Route Actions 与大版本 Migration 迁移日志。"
    url: "https://sing-box.sagernet.org/"
  - label: "SagerNet / sing-box 官方 GitHub 仓库"
    note: "核心源码、全平台命令行二进制发行版及 SFA/SFI/SFM 客户端源码仓库（GPL-3.0）。"
    url: "https://github.com/SagerNet/sing-box"
  - label: "Apple App Store 官方页面（sing-box VT）"
    note: "非中国大陆区 App Store 免费下载正版 iOS / iPadOS / macOS / tvOS 客户端。"
    url: "https://apps.apple.com/app/sing-box-vt/id6673731168"
relatedPaths:
  - "/protocol/sing-box/"
  - "/clients/clash-meta/"
  - "/clients/clash-verge/"
  - "/clients/v2rayn/"
  - "/clients/shadowrocket/"
  - "/platform/ios/"
  - "/guides/subscription-and-import/"
featuredOnHome: true
homeOrder: 3
---

## 一、终结碎片化的全平台通用平台：sing-box 与官方客户端套件定位

回顾过去十年的代理工具生态，最让人头疼的始终是**“全平台割裂”**。你在 Windows 上习惯了 Clash 的 YAML 策略组，换到 iPhone 上却发现找不到免费的开源原生客户端，只能花钱买闭源的 [Shadowrocket](/clients/shadowrocket/)、Stash 或 Surge；你在海外 VPS 上用 Xray-core 搭了新协议，回到手机和路由器上却要苦苦等待各个第三方客户端作者挨个适配，每个端配置格式还互不相通。

由开源开发者 **nekohasekai** 领衔的 **SagerNet** 团队打造的 **sing-box**，从立项第一天起就奔着彻底终结这种割裂而去，它的官方口号直截了当：**“The universal proxy platform（全平台通用代理平台）”**。关于它的底层协议设计理念，也可以同步参阅本站的 [sing-box 协议与架构专题](/protocol/sing-box/)。

截至 2026 年，sing-box 已经与 [Mihomo](/clients/clash-meta/) 并列为全球最活跃的两大开源代理内核，而且它做到了另一件极具里程碑意义的事——**内核团队亲自下场维护全平台免费开源的官方原生图形客户端套件**：

- **SFI（sing-box for Apple — iOS / iPadOS / tvOS）**：纯原生 SwiftUI 编写，免费上架非国区 App Store。这让 [iOS 平台](/platform/ios/) 和 Apple TV 用户第一次拥有了**零付费、完全开源、支持 iCloud 同步且不输商业软件**的原生代理客户端。
- **SFM（sing-box for macOS）**：原生 macOS 客户端，提供 App Store 沙盒版与 GitHub 独立增强版两种形态，界面极简克制，常驻菜单栏几乎无存在感。
- **SFA（sing-box for Android）**：采用 Material Design 3 原生界面，支持分应用代理（Per-App VPN）、局域网共享与实时连接监控，完美补齐 [Android 平台](/platform/android/)。
- **全能服务端与网关**：同一套 Go 语言内核直接编译运行在 Windows、Linux 服务器、Docker 容器以及 OpenWrt 软路由（如 HomeProxy 插件）上，真正实现“一套 JSON 配置逻辑打通服务端、软路由、电脑与手机”。

| 维度 | sing-box 2026 生态详细档案 |
| :--- | :--- |
| **当前维护状态** | **极度活跃维护**（SagerNet 核心团队高频发版，持续引领协议与路由架构演进） |
| **官方原生图形客户端** | **SFI**（iOS / iPadOS / tvOS）、**SFM**（macOS）、**SFA**（Android） |
| **桌面与路由覆盖** | Windows（CLI 或通过 v2rayN / GUI.for.SingBox 驱动）、Linux（全架构原生二进制 / systemd）、OpenWrt |
| **底层技术栈与授权** | Go 语言统一核心 + SwiftUI / Kotlin 原生界面，GPL-3.0 完全开源免费 |
| **核心配置标准** | 强类型 JSON 配置文件 + `.srs` 二进制预编译规则集 |

## 二、核心底层技术架构深度拆解：`.srs` 规则集、Route Actions 与全协议矩阵

为什么同样是开源内核，sing-box 能在短短几年内成为新协议的首发阵地，并在内存极其苛刻的 iOS 端站稳脚跟？拆开它的底层设计，有三项工程革新起到了决定性作用。

### 1. `.srs` 二进制规则集：专治 iOS 50MB 内存红线与低配路由 OOM

在老一代代理软件里，分流高度依赖动辄十几兆甚至几十兆的全量文本或全量 `geosite.dat` / `geoip.dat` 文件。桌面电脑内存 16GB/32GB 无所谓，但一上 **iPhone（iOS `NetworkExtension` 扩展被苹果系统硬性锁死在约 50MB 内存上限）** 或 128MB 内存的老款 OpenWrt 路由器，刚加载完一套全量 Geo 数据库内存就见底了，稍微并发开几个网页直接触发系统 OOM 强杀断流。

sing-box 率先全面推行 **SRS（sing-box Rule Set）** 二进制预编译规则集，彻底改变了规则加载模式：
- **极致按需拆分**：不再打包全世界几百个国家的域名库，而是拆成极其精简的独立二进制文件（例如只引用 `geosite-cn.srs`、`geoip-cn.srs`、`geosite-openai.srs`、`geosite-youtube.srs`），单个文件往往只有几十 KB 到几百 KB。
- **编译态紧凑结构**：`.srs` 文件在构建阶段就已经将域名树与 IP 前缀树压缩编译成高效的二进制结构，sing-box 加载时无需再耗费大量 CPU 和临时内存去做文本解析与建树，匹配耗时压到纳秒级。
- **支持远程缓存与自动热更新**：你可以在 JSON 的 `route.rule_set` 里直接填入远程 `.srs` 链接并设置 `update_interval`（例如 `1d`），内核会自动缓存到本地数据库（`cache.db`）并后台静默刷新，既省内存又免去手动搬运 Geo 文件的麻烦。

### 2. 教科书级别的现代协议矩阵与内网组网融合

sing-box 的代码实现极为严谨，几乎所有前沿抗封锁协议都在这里获得了第一时间的一等公民支持：
- **主流 TCP / TLS 协议**：**VLESS（完整支持 XTLS-Vision 与 Reality）**、VMess、Trojan、Shadowsocks（完整实现 **SS-2022**）、**ShadowTLS v3**、**AnyTLS**。
- **新一代 QUIC / UDP 穿透协议**：**Hysteria / Hysteria2**（支持多端口跳跃与带宽拥塞控制）、**TUIC v5**。
- **WireGuard 与 Tailscale 原生端点（Endpoints）融合**：这是很多工程师极度推崇的一点。以前你在 iPhone 上想同时挂代理看 YouTube、又想连回公司或家里的 Tailscale 内网访问 NAS，会发现 iOS 同一时间只允许开启一个 VPN 配置，两者互相踢下线。而在 sing-box 里，**Tailscale 和 WireGuard 可以直接作为原生端点（Endpoint）写进同一个配置里**，外网流量走机场节点，内网 `100.64.0.0/10` 流量直通 Tailscale 组网，一个开关搞定两件事。

### 3. 现代化的 Route Actions（路由动作架构）

在 sing-box 1.11+ 之后的现代架构里，开发团队把原本散落在 `inbounds`（入站）和 `outbounds`（出站）里的杂糅功能全部收拢进了统一的 **Route Actions（路由动作）** 管线：
- 流量进来后，不再由入站粗暴决定要不要探测域名，而是通过路由规则里的 `{"action": "sniff"}` 精准按需嗅探；
- DNS 劫持不再依赖伪造一个叫 `dns-out` 的虚拟出站，而是直接在路由表里写一条 `{"protocol": "dns", "action": "hijack-dns"}`；
- 广告拦截与强制直连也统一成了清晰的 `reject` 动作与策略分流。

这种设计让数据包在内核里的流转路径像流水线一样一目了然，极大地减少了早期配置里极易踩坑的 DNS 回环和逻辑冲突。

## 三、全平台官方正版下载与安装差异详解

sing-box 在不同操作系统上的分发形态和权限边界各有讲究，装之前先看清对应平台的正确获取方式：

### 1. iOS / iPadOS / tvOS（SFI）
- **获取方式**：在 App Store 切换至任意**非中国大陆区 Apple ID**（美区、港区、日区等均可），搜索 **`sing-box VT`**（注意官方上架名称带有 `VT` 后缀，图标为黑底白线几何体，完全免费），直接点击获取安装。
- **Apple TV（tvOS）专属福利**：在客厅的 Apple TV 上同样可以免费装 SFI。你不需要拿遥控器在电视上费劲敲网址，只需要在 iPhone 的 SFI 里打开局域网推送或使用 **Apple TV 扫码同步**，就能直接把手机上调好的 Remote Profile 一键推给客厅电视，轻松解锁 4K 流媒体。
- **iCloud 多端同步**：新建配置时将存储位置选为 **iCloud**，你的 iPhone、iPad 和 Mac 就能自动共享同一套配置，改一次三端生效。

### 2. macOS（SFM）—— 商店版 vs 独立版怎么选？
macOS 用户有两个官方渠道：
1. **Mac App Store 版（`sing-box VT`）**：优势是直接支持 iCloud 与 iPhone 同步配置、自动随商店更新、开箱即用；局限在于受苹果严格的 Mac App Store 沙盒限制，不支持部分非沙盒的系统代理接管能力，仅靠 System Extension 运行 TUN。
2. **GitHub 独立版（Standalone Edition，推荐进阶用户）**：前往 `https://github.com/SagerNet/sing-box/releases` 下载对应版本的 `SFM-x.x.x-universal.dmg`（或按系统版本选择）。独立版不受商店沙盒束缚，完整支持系统代理（HTTP/SOCKS）与更灵活的 TUN 权限控制。

### 3. Android（SFA）
- 前往 `https://github.com/SagerNet/sing-box/releases` 展开 Assets，主流现代安卓手机下载 **`SFA-x.x.x-arm64-v8a.apk`**（如果不确定设备架构可下 `universal.apk`）；有 Play 环境的手机也可以在 Google Play 直接搜索 `sing-box` 免费安装。
- 安装后在 Settings 里可直接配置 **Per-App Proxy（分应用代理）**，将国内银行、微信、外卖等 App 加入绕过名单，并像 [v2rayNG](/clients/v2rayng/) 一样在国产 ROM 里做好后台电池无限制保活。

### 4. Windows 与 Linux / OpenWrt
- **Windows 端**：SagerNet 官方目前没有推出独立的 Windows 原生 GUI，仅发布 `sing-box-x.x.x-windows-amd64.zip` 命令行核心。如果你在 [Windows 平台](/platform/windows/) 想图形化使用 sing-box 内核，最稳妥的做法是安装支持多核调度的 **[v2rayN](/clients/v2rayn/)**（在核心设置中指定 sing-box），或者使用社区活跃的 **GUI.for.SingBox** / **Hiddify**；只有需要跑无人值守后台服务时，才建议直接用官方 CLI 配合 NSSM/systemd 守护。
- **Linux 与软路由**：官方提供全套 `.deb`、`.rpm` 与静态二进制包，配合内置的 systemd service 文件即可一键开机自启；OpenWrt 玩家则推荐搭配 **HomeProxy** 等原生围绕 sing-box 打造的 LuCI 插件。

## 四、Remote Profile（远程 JSON 配置）与订阅转换实战

很多第一次下载 SFI/SFA 的新手，满怀期待地把机场后台的 Clash 链接或者 V2Ray Base64 链接粘进去，结果迎面就是一个红色的 `invalid character` 报错。记住一条铁律：**sing-box 官方客户端只认合法的 sing-box JSON 配置文件**。关于各类订阅格式的完整转换逻辑，也可以结合本站的 [订阅导入与转换实战指南](/guides/subscription-and-import/) 交叉阅读。

### 1. 优先确认机场是否提供原生 sing-box 订阅

随着 2026 年 sing-box 生态的全面普及，越来越多中高端服务商已经在用户面板里提供了开箱即用的原生 sing-box 订阅（或者支持通过识别客户端 `User-Agent` 如 `SFI` / `SFA` / `SFM` 自动下发适配当前版本号的 JSON 配置）。如果你正在物色对多客户端和现代协议适配完善的服务商，可以参考 [机场综合推荐榜](/airport/ranking/) 和 [品牌实测档案](/brands/)——例如 **光年梯**、**极连云**、**速界**、**边缘节点**、**可信云**、**快狸** 等主流服务商的订阅体系通常覆盖了多种现代客户端格式，购买或导入前可在后台订阅中心留意是否有 `sing-box` 专属入口或自动 UA 适配说明。

### 2. 非原生机场的终极解法：用 Sub-Store 生成动态 JSON 模板

如果你的主力机场只提供 Clash YAML 或 Base64 通用订阅，或者机场自带的 sing-box 模板版本太老导致新版 SFI 报错，业内最标准的工程解法是使用开源订阅管理工具 **Sub-Store**（强烈建议自部署在个人 VPS / Docker / Cloudflare Workers 或本地运行，**切勿把带认证 Token 的付费机场订阅随意丢进网上来路不明的陌生公开在线转换站**，以防订阅链接泄露盗刷流量）：

1. 在 Sub-Store 中添加你的原始机场订阅（支持把多个机场和自建 VPS 节点合并成一个“组合订阅”）；
2. 在 Sub-Store 的“文件（Files）”功能中引入一份与你当前 sing-box 客户端版本严格匹配的 JSON 基础模板（包含规范的 `dns`、`inbounds`、`route.rule_set` `.srs` 引用与 `outbounds` 策略组框架）；
3. 挂载对应的 Sub-Store sing-box 转换脚本，自动把原始节点列表注入 JSON 模板的 `outbounds` 中并填充各地区/流媒体策略组（`selector` / `urltest`）；
4. 复制 Sub-Store 生成的最终 JSON 链接，作为 `Remote Profile` 填进 SFI / SFA / SFM。以后无论机场换了多少次节点 IP，你只需要在 sing-box 里点一下更新配置，甚至设成每 12 小时自动更新，就能永远保持丝滑可用。

### 3. SFI / SFA / SFM 首次初始化三步走

拿到合法的 sing-box JSON 远程链接后，配置过程其实比想象中清爽得多：
1. **新建远程配置**：打开 SFI / SFA / SFM -> 切换到 **Profiles（配置）** 标签页 -> 点击新建（`New Profile`） -> Type 选择 **`Remote（远程）`** -> 填入名称与 JSON 订阅链接 -> 打开 **`Auto Update（自动更新）`**（间隔建议设为 720 或 1440 分钟） -> 点击创建并等待拉取校验通过。
2. **启动代理连接**：切回 **Dashboard（仪表盘）** 首页，确认底部已勾选刚刚建好的 Profile，打开右上角或中央的总开关（首次启动需在系统弹窗中允许添加 VPN 配置）。
3. **切换节点与测速**：连上之后，Dashboard 会实时显示当前内存占用、连接数和上下行速率；切到 **Groups（策略组）** 标签页，就能像 Clash 一样看到各个地区分组和流媒体分组，点一下闪电图标即可对组内节点批量做 URLTest 延迟测速，点选心仪节点立即生效。

## 五、版本演进与语法迁移避坑指南（1.10 → 1.11 → 1.12+ 必看）

用 sing-box 踩坑最多、劝退新手最多的环节，不是连不上，而是**“昨天还好好的，今天 App Store 自动更新了一个大版本，打开直接红字报错起不来”**。

这源于 SagerNet 团队非常鲜明的工程脾气：**绝不背负陈旧的历史包袱**。当某个设计被证明不够优雅时，团队会在一个次版本里将其标记为 `deprecated`（弃用警告），然后在下一个或下两个次版本里彻底删除该字段，迫使生态向更干净的新规范迁移。只要掌握下面这四条最核心的语法演进规律，以后看到报错就能一眼秒懂怎么修：

| 演进维度 | 旧版废弃写法（常见于老模板） | 现代规范写法（1.11 / 1.12+ 主流标准） |
| :--- | :--- | :--- |
| **地理规则数据库** | `route.geoip` / `route.geosite` 配合规则里的 `"geoip": ["cn"]`、`"geosite": ["cn"]` | 全面移除旧数据库，改用 `route.rule_set` 挂载 `.srs` 二进制规则集，规则里写 `"rule_set": ["geosite-cn", "geoip-cn"]` |
| **流量嗅探（Sniff）** | 写在 `inbounds` 里的 `"sniff": true`、`"sniff_override_destination": true` | 迁移至 `route.rules` 顶部，通过路由动作写法：`{"action": "sniff"}` |
| **DNS 劫持转发** | 在 `outbounds` 里声明一个 `{"type": "dns", "tag": "dns-out"}`，再路由过去 | 彻底移除 `dns` 类型出站，直接在 `route.rules` 里写：`{"protocol": "dns", "action": "hijack-dns"}` |
| **广告拦截与特殊出站** | 在 `outbounds` 里声明 `{"type": "block", "tag": "block"}` | 直接在路由规则中使用动作：`{"rule_set": "geosite-ads", "action": "reject"}`，无需定义多余的 block 出站 |
| **出站协议字段精简** | 旧版部分独立 DNS 服务器格式与冗余参数 | 1.12+ 进一步统一新版 DNS Server 结构与 `default_domain_resolver`（用于解析代理节点自身域名的默认解析器） |

### 避免被大版本更新“背刺”的三个实用习惯

1. **升级前先看一眼版本号和 Migration 日志**：sing-box 的版本号遵循 `主版本.次版本.修订号`（例如 `1.11.4`）。修订号更新（如 `1.11.3 -> 1.11.4`）通常只修 Bug，放心直接升；**次版本跳跃（如 `1.11.x -> 1.12.0`）大概率包含废弃字段清理**。如果是 iOS/macOS 用户，建议不要盲目第一时间跟进大版本测试版（TestFlight），等手头的机场或 Sub-Store 模板适配完再升级。
2. **用 `sing-box check -c config.json` 提前预检**：在桌面端或服务器上修改 JSON 配置后，不要直接重启服务盲猜，先在终端跑一遍 `sing-box check -c config.json`。内核会精准报出第几行哪个字段已被弃用或格式错误，把隐患消灭在上线前。
3. **保留一份兜底的本地精简配置**：在 SFI/SFA 里，除了主力机场的 Remote Profile，强烈建议额外存一份包含一两个自建备用节点或精简配置的本地 Profile。万一哪天远程订阅模板抽风或大版本更新导致主配置报错，你还能切到备用配置先恢复联网，再去更新模板或查文档。

## 六、DNS 防泄露、Fake-IP 与 TUN 虚拟网卡核心配置解析

sing-box 之所以深受网络工程师喜爱，很大程度上是因为它的 **DNS 引擎和 TUN 虚拟网卡模块写得极其干净可控**。哪怕你不打算从零手写整份 JSON，看懂模板里这几个关键模块在干什么，也能帮你在出问题时精准微调。

### 1. DNS 分流与 `default_domain_resolver` 防死循环

代理软件最容易翻车的底层 Bug 就是 **DNS 泄露（国内运营商看到你访问的海外域名）** 和 **DNS 死循环（解析机场节点域名本身时又把请求送进了还没连上的代理）**。

一份健康的 sing-box 配置，在 `dns` 模块里通常至少划分两类上游解析器：
- **国内直连 DNS（如 `https://dns.alidns.com/dns-query` 或 `223.5.5.5`）**：绑定 `detour: "direct"`（直接走本地物理网卡），专门用来解析 `geosite-cn` 命中的国内域名，以及作为 `default_domain_resolver` 解析机场节点服务器自身的域名，彻底杜绝鸡生蛋的解析死循环。
- **海外代理 DNS（如 `https://dns.google/dns-query` 或 `1.1.1.1`）**：走代理出站解析海外域名，防止本地宽带 DNS 污染，同时避免把你的海外访问记录暴露给本地 ISP。

### 2. Fake-IP 与 Real-IP（Redir-Host）怎么权衡？

在 TUN 模式下，sing-box 原生支持 **Fake-IP**（默认分配 `198.18.0.0/15` 私有保留网段作为虚拟应答 IP）：
- **开启 Fake-IP 的好处**：极速响应（本地瞬间返回假 IP，省去一次真实 DNS 往返）、彻底根治 DNS 泄露、大幅降低 iOS 端并发解析时的内存抖动，尤其适合 iPhone（SFI）与 Apple TV 日常刷流媒体。
- **Fake-IP 的边界与避坑**：某些强依赖真实 IP 连通性检测的软件（例如部分公司内网 VPN、特定联机游戏、需要解析内网局域网 `.local` 域名的设备）遇到 `198.18.x.x` 假 IP 可能会水土不服。规范的模板会把国内域名（`geosite-cn`）和私有局域网域名排除在 Fake-IP 之外，只对海外代理流量启用 Fake-IP，兼顾速度与兼容性。

### 3. TUN 协议栈（`stack`）与 iOS 内存红线调优

在 `inbounds` 的 `tun` 入站配置中，有三个参数最值得关注：
- **`stack`（协议栈）**：
  - **`mixed`**（推荐桌面与大多数移动场景）：TCP 走操作系统原生 `system` 栈保证高吞吐和低 CPU 占用，UDP 走用户态 `gvisor` 栈保证高兼容性；
  - **`system`**：性能最高，但在部分开启了严格防火墙的 Windows 机器上偶发兼容性问题；
  - **`gvisor`**：纯用户态实现，遇到开了 TUN 网页打不开、局域网异常时，切到 `gvisor` 往往药到病除。
- **`auto_route` 与 `strict_route`**：开启 `auto_route: true` 会自动帮你写好系统路由表；在移动端和常规单网卡电脑上可开启 `strict_route: true` 防止流量从物理网卡侧漏，但如果你同时跑着 Docker、虚拟机或复杂的企业多网卡路由，开启 `strict_route` 可能导致宿主机无法访问局域网或容器，此时应将其设为 `false` 并手动维护排除网段（`route_exclude_address`）。
- **iOS（SFI）专享保命技巧**：在 iPhone 上使用 SFI 时，尽量精简 `route.rule_set` 里挂载的规则集数量——只留你真正需要的（比如 `geosite-cn`、`geoip-cn`、`geosite-ads`、`geosite-openai`、`geosite-netflix` 等 5–10 个核心 `.srs`），千万别把全网五六十个冷门规则集一股脑全挂上去，否则在后台内存飙升时极易触碰 iOS 50MB 强杀红线。

## 七、高频故障排查手册

遇到启动报错或连上没网，直接点开 SFI / SFA / SFM 里的 **Logs（日志）** 标签页，把报错关键词对照下表逐一排除：

| 报错关键词 / 故障现象 | 最高概率根因 | 一步到位的排查与修复方法 |
| :--- | :--- | :--- |
| **`json: cannot unmarshal...` 或 `invalid character`** | 导入的不是 sing-box JSON，误贴了 Clash YAML 或 Base64 订阅 | 回到机场后台寻找原生 sing-box 订阅；若无，通过 Sub-Store 转换为标准 JSON 远程链接后再导入 |
| **`unknown field` 或 `deprecated ... removed`** | JSON 模板过旧，包含已被当前新版 sing-box 删除的字段 | 更新机场最新版 sing-box 订阅，或在 Sub-Store 中将模板脚本升级至匹配当前主/次版本（如 1.11 / 1.12） |
| **iOS (SFI) 启动几秒后自动断开，日志无明显报错** | 触发了 iOS NetworkExtension 50MB 内存上限（OOM） | 精简 `rule_set` 数量；确认引用的是轻量 `.srs` 二进制文件而非未编译的 `.json` 规则源码；关闭不必要的过大广告拦截库 |
| **首次启动一直卡在加载界面或报错下载 `.srs` 超时** | 配置里引用的 GitHub Raw 远程 `.srs` 文件在直连网络下被阻断 | 为 `rule_set` 指定可直连访问的 CDN 镜像地址，或先连上不含远程规则集的极简配置拉取缓存后再切回主配置 |
| **macOS 商店版 SFM 无法设置系统代理或部分权限受限** | 受 Mac App Store 沙盒机制限制 | 从 GitHub Releases 下载独立版 **Standalone Edition**（`.dmg`）替换，或在 macOS 上使用 Clash Verge Rev |
| **开了 sing-box 后，无法访问家里局域网 NAS 或路由器** | 缺少私有 IP 直连规则，或 `strict_route` 拦住了局域网段 | 在 `route.rules` 顶部确认存在 `{"ip_is_private": true, "outbound": "direct"}`，并在 TUN 入站检查 `route_exclude_address` |
| **部分网站打不开，日志提示 `no route to host` 或 DNS 超时** | 国内/海外 DNS 配置混淆，或未设置 `default_domain_resolver` | 核对直连 DNS 绑定了 `direct` 出站，且节点域名的解析未形成回环死锁 |

## 八、sing-box 与主流客户端横向对比及最终选型策略

把 **sing-box 官方套件（SFI / SFA / SFM）** 与目前市面上另外三大主流客户端——**[Clash Verge Rev](/clients/clash-verge/)**、**[Shadowrocket（小火箭）](/clients/shadowrocket/)** 以及 **[v2rayN](/clients/v2rayn/)** 放在同一张选型矩阵里，优缺点一目了然：

| 对比维度 | sing-box (SFI/SFA/SFM) | Clash Verge Rev | Shadowrocket (小火箭) | v2rayN (+ v2rayNG) |
| :--- | :--- | :--- | :--- | :--- |
| **全平台官方统一性** | **★★★★★（iOS/tvOS/Mac/Android 官方直出）** | 仅桌面端（iOS 需另买 Stash/小火箭） | 仅苹果生态 | 桌面 + Android 同作者生态 |
| **开源与付费成本** | **全平台 100% 免费开源** | 免费开源 | 闭源，iOS 付费买断（\$2.99） | 免费开源 |
| **协议前瞻性与架构** | **★★★★★（行业前沿，含 Tailscale 融合）** | ★★★★★（Mihomo 双核） | ★★★★★（适配极快） | ★★★★★（Xray + sing-box 多核） |
| **内存控制（尤其 iOS）** | **★★★★★（.srs 极度克制）** | ★★★★☆（Tauri 桌面轻量） | ★★★★★（原生极轻） | ★★★★★（极轻） |
| **新手上手门槛** | 较高（强依赖 JSON 订阅与版本对齐） | **极低（YAML 一键导入）** | **极低（扫码即用）** | 中等（基础路由直观） |
| **最适合的人群** | 追求全平台免费开源统一、机场原生支持 sing-box、或懂 Sub-Store / 自建节点的进阶用户 | Windows/macOS/Linux 桌面端大众首选 | iPhone/iPad 图省心不折腾的常规用户 | Windows 自建节点调试与多核极客 |

### 给不同用户的清晰落地建议

- **如果你是苹果全家桶用户（iPhone + iPad + Mac + Apple TV），不想花钱买闭源软件、且在意开源透明**：**sing-box（SFI + SFM）是目前无可替代的终极答案**。花半小时把机场的原生 sing-box 订阅（或自己搭一套 Sub-Store 转换流）配置进 iCloud，之后手机、平板、电脑、客厅电视四端自动同步，全部免费开源且支持最新的 Reality、Hysteria2 和 `.srs` 分流。
- **如果你同时有“跨境代理 + 访问家里/公司 Tailscale 私有内网”的刚需**：直接上 sing-box，用原生 Tailscale Endpoint 把两套 VPN 合二为一，彻底告别在手机设置里反复切换 VPN 的痛苦。
- **如果你是纯新手，只想花一分钟扫个码就能连上机场刷视频，完全不想管什么是 JSON、什么是 1.11/1.12 语法迁移**：iPhone 端老老实实买个 [Shadowrocket](/clients/shadowrocket/)，Windows/Mac 桌面端装 [Clash Verge Rev](/clients/clash-verge/)，Android 端装 [v2rayNG](/clients/v2rayng/) 或 FlClash，等以后对订阅转换和底层路由有进阶诉求时，再切进 sing-box 生态会顺畅得多。

## 九、实战级现代 JSON 配置结构拆解（读懂每一段在干什么）

很多人对 sing-box 望而却步，主要是打开一个 `.json` 文件看到满屏花括号就头晕。其实把一份规范的 sing-box 1.11 / 1.12+ 现代配置文件拆开来看，它只有**六块清晰的功能积木**。哪怕你平时直接用机场原生订阅或 Sub-Store 生成远程配置，看懂下面这份精简骨架，以后遇到语法报错、DNS 异常或想微调一条直连规则时，你就彻底拥有了自主排查能力：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      { "tag": "dns_remote", "address": "https://1.1.1.1/dns-query", "detour": "Proxy" },
      { "tag": "dns_local", "address": "https://223.5.5.5/dns-query", "detour": "direct" },
      { "tag": "dns_fakeip", "address": "fakeip" }
    ],
    "rules": [
      { "outbound": "any", "server": "dns_local" },
      { "rule_set": "geosite-cn", "server": "dns_local" },
      { "query_type": ["A", "AAAA"], "server": "dns_fakeip" }
    ],
    "fakeip": {
      "enabled": true,
      "inet4_range": "198.18.0.0/15",
      "inet6_range": "fc00::/18"
    },
    "final": "dns_remote"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30", "fdfe:dcba:9876::1/126"],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed"
    }
  ],
  "outbounds": [
    { "type": "selector", "tag": "Proxy", "outbounds": ["Auto", "Node-HK", "Node-US"] },
    { "type": "urltest", "tag": "Auto", "outbounds": ["Node-HK", "Node-US"], "url": "https://www.gstatic.com/generate_204", "interval": "5m" },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": "geosite-ads", "action": "reject" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "Proxy",
        "update_interval": "1d"
      }
    ],
    "final": "Proxy",
    "auto_detect_interface": true
  },
  "experimental": {
    "cache_file": { "enabled": true, "store_fakeip": true }
  }
}
```

逐段拆解上面这份现代骨架里的核心工程细节（注意：1.12+ 版本在 `dns.servers` 等细节字段上已进一步演进为带 `type` 字段的新语法，实际编辑时请务必以你当前客户端版本的官方文档或 `sing-box check` 校验为准）：

1. **`log` 模块**：日常设为 `info` 或 `warn` 即可；只有在排查疑难杂症时才临时改成 `debug`，否则高频写日志会增加手机耗电。
2. **`dns` 模块**：重点看 `detour` 和 `rules` 的先后顺序。国内域名交给 `dns_local`（走 `direct` 物理直连），海外 A/AAAA 查询交给 `fakeip` 瞬间响应，彻底消灭 DNS 泄露。
3. **`inbounds` 模块**：现代官方客户端（SFI/SFA/SFM）统一以 `tun` 作为核心入站。注意老版本里的 `inet4_address` / `inet6_address` 已合并为统一的 `address` 数组，且不再把 `sniff` 写进入站里。
4. **`outbounds` 模块**：`selector` 对应你在客户端 Groups 页面看到的手动选择策略组，`urltest` 对应自动按延迟挑选最快节点的测速组。旧版必须写的 `dns` 和 `block` 两个虚拟出站已经彻底成为历史，列表清爽了一大截。
5. **`route` 模块**：流量进入后的真正大脑。最顶部放 `{"action": "sniff"}` 嗅探真实域名，紧接着 `{"protocol": "dns", "action": "hijack-dns"}` 劫持 DNS 查询，再往下按优先级放行局域网私有 IP（`ip_is_private`）、拦截广告（`action: "reject"`）、直连国内 `.srs` 规则集，最后所有未命中的海外流量落入 `final: "Proxy"`。
6. **`experimental.cache_file`**：**极其重要但常被新手漏掉的配置**。打开它之后，sing-box 会把你上次手动选中的策略组节点、Fake-IP 映射表以及下载好的远程 `.srs` 规则集持久化存入本地 `cache.db`。下次重启软件或手机重启时，不用重新去 GitHub 下载 `.srs` 规则，也不会重置你精心选好的流媒体节点。

## 十、进阶多端协同场景：Apple TV 客厅中心、Tailscale 内网合一与软路由联动

如果你手里不止一台设备，sing-box 真正的威力会在**多端统一协同**时彻底爆发出来。

### 1. 用 Apple TV + SFI 打造零成本客厅 4K 流媒体中心

过去想让客厅里的 Apple TV 看上 4K HDR 的 Netflix、Disney+、YouTube 或 HBO Max，要么得花钱折腾软路由做旁路由网关，要么得在 tvOS 上再花钱买闭源代理软件。现在有了免费开源的 **SFI（tvOS 版）**，整个流程优雅得不可思议：

1. 用同一个非国区 Apple ID 在 Apple TV 的 App Store 里免费搜索下载 **`sing-box VT`**；
2. 提前在你的 iPhone 或 Mac 的 SFI/SFM 里把包含流媒体分组（例如 Netflix 专属新加坡/日本组、Disney+ 专属美西/台湾组）的 Remote Profile 调试通畅；
3. 打开 Apple TV 上的 SFI，进入 Profiles 选择 **Import from iPhone / Scan QR Code（或通过同一局域网扫码推送）**，用 iPhone 扫一下电视屏幕上的二维码，整份远程订阅配置瞬间同步到电视端，全程零遥控器打字；
4. 在 Apple TV 端开启连接，以后只需在 tvOS 界面用遥控器点选策略组即可随时切换地区片库，且完全不影响家里其他手机和电视盒子直连看国内视频，也不用去改家里主路由器的网关设置。

### 2. Tailscale 内网组网与跨境代理二合一（告别 VPN 互斥）

对于家里搭了群晖/飞牛 NAS、或者需要随时用手机 SSH 连回公司/实验室机器的工程师而言，iOS 和 Android 原生系统“同一时间只能激活一个 VPN”的限制曾经让人抓狂——开了 Tailscale 连家里 NAS，就没法挂代理查资料；开了代理查资料，NAS 瞬间失联。

sing-box 原生集成了 **Tailscale Endpoint**（以及 WireGuard Endpoint），让你可以在同一份 JSON 配置里把两条通道无缝缝合：
- 在 `endpoints` 段中填入 Tailscale 节点配置（支持 Auth Key 认证或交互式登录），让 sing-box 直接以一个标准节点的身份加入你的 Tailscale Tailnet；
- 在 `route.rules` 中加一条高优先级规则：凡是目标 IP 命中 Tailscale 专属 CGNAT 网段（`100.64.0.0/10`）或你的私有内网子网路由、以及 `.ts.net` MagicDNS 域名，全部定向转发给 Tailscale 端点；
- 其余流量照常按 `.srs` 规则在国内直连与机场节点之间智能分流。
最终效果是：iPhone 顶部永远只挂着一个 sing-box VPN，却同时实现**国内满速直连 + 海外丝滑分流 + 随时直通家里 NAS 和公司内网**，工程体验堪称一绝。

### 3. 从移动端延伸到 OpenWrt 软路由与 Linux 网关

当你已经习惯了 sing-box 的 `.srs` 规则集和 JSON 路由思维后，向家里网关扩展几乎没有任何学习成本：
- **OpenWrt 软路由**：直接安装社区活跃维护的 **HomeProxy** 插件（原生基于 sing-box 构建），把你在手机上验证好的一套 `.srs` 规则集与 DNS 分流策略平移到路由器端，全屋智能家居、游戏主机、电视盒子连上 Wi-Fi 即享无感分流。
- **Linux 开发机 / 服务器**：直接拉取官方静态编译二进制或 `.deb`/`.rpm` 包，把调好的 `config.json` 丢进 `/etc/sing-box/config.json`，执行 `systemctl enable --now sing-box` 即可作为极其稳健的系统级常驻服务运行；若想可视化查看连接和切换策略组，只需在 `experimental.clash_api` 中开启外部控制端口，用浏览器打开 **Zashboard** 或 **MetaCubeXD** 面板就能远程掌控全局。

### 日常运维与安全提醒

无论你是用机场原生 sing-box 订阅，还是自己用 Sub-Store 拼装模板，记住两条底线：第一，**订阅转换尽量自部署或在本地完成**，不要把带付费鉴权 Token 的机场链接随便贴到陌生第三方公开网站；第二，**关注大版本变更日志**，在 `1.11 -> 1.12 -> 1.13` 这类次版本升级前留出观察窗口，确保模板同步后再一键更新。做到这两点，sing-box 就能成为你跨越多平台、长期免费且完全开源透明的终极网络底座。

## 十一、订阅转换深水区避坑与全平台上线核对清单

在实际帮朋友和读者排查 sing-box 故障的过程中，有超过六成的问题都发生在**“订阅转换”**与**“客户端版本和模板版本错配”**这两个环节。下面把最容易踩坑的几个细节摊开讲透，附上一份可直接照抄执行的上线核对清单。

### 1. Sub-Store 转换 sing-box 模板时的四个高频陷阱

当你手头的机场只提供 Clash YAML 或 Base64 通用订阅，需要借助 Sub-Store 转换出 sing-box 远程 JSON 配置时，务必盯紧以下四点：

1. **严格核对模板声明的 sing-box 目标版本**：社区里流传的 sing-box 转换模板五花八门，有些老教程贴的还是 1.9 或 1.10 时代的旧模板，里面塞满了早已删除的 `geoip` / `geosite` 与旧版入站 `sniff` 字段。拿这种旧模板喂给 2026 年的 SFI / SFA / SFM，启动必然直接报错。挑选转换脚本和 JSON 基础模板时，第一眼先看作者标注的适配版本号（确认支持 1.11 / 1.12+ 现代 Route Actions 与 `.srs` 语法）。
2. **注意 Hysteria2 端口跳跃与特殊传输层字段丢失**：部分早期转换脚本在把 Base64 或 Clash 节点翻译成 sing-box JSON 时，可能会漏掉 Hysteria2 的 `server_ports`（多端口跳跃范围）或者 VLESS 的 `flow: "xtls-rprx-vision"`、Reality `short_id` 字段，导致节点明明在 Clash 或 v2rayN 里能跑满宽带，转到 sing-box 里却连不上或速度腰斩。转完后建议在 Sub-Store 的“预览（Preview）”里抽查一两条主力节点的 JSON 字段是否完整还原。
3. **远程 `.srs` 规则集的首次下载死锁问题**：注意前面精简骨架里的 `download_detour` 参数。如果远程 `.srs` 规则集托管在 GitHub Raw 上，而你在首次启动 sing-box 时还没连上代理，直连 GitHub 很可能直接超时卡死；解决办法是在模板里把 `.srs` 链接指向可靠的国内可直连 CDN 镜像，或者确保 `experimental.cache_file` 开启后，首次拉取成功就会永久缓存在本地 `cache.db` 中。
4. **守住订阅凭据安全红线**：付费机场的订阅链接等同于你的账号密码和流量钱包。如果打算长期使用订阅转换，强烈建议把 Sub-Store 部署在自己的轻量服务器、家里 NAS 的 Docker 容器里，或者在手机本地客户端内闭环运行，**坚决避免把主力机场订阅链接提交到搜索引擎随便找来的陌生第三方公开转换站**。

### 2. SFI / SFA / SFM 全平台上线六步核对清单

无论你是刚在美区 App Store 免费装好 iPhone 版 SFI，还是在 Android 上装好 SFA、在 Mac 上部署完独立版 SFM，正式投入日常使用前按这六步过一遍，能避开绝大部分莫名其妙的断流：

1. **校验配置格式合法性**：确认导入 Remote Profile 的链接返回的是完整合法的 `{ "inbounds": ..., "outbounds": ..., "route": ... }` JSON，而不是 Clash YAML 或 Base64 字符串；桌面与服务端玩家养成先跑 `sing-box check -c config.json` 的习惯。
2. **开启自动更新与本地缓存**：在 Profile 设置里打开 `Auto Update`（如每 12 或 24 小时同步一次），并确认配置内启用了 `experimental.cache_file`，避免每次重启客户端都重置策略组选择或重复拉取规则集。
3. **控制 iOS 端 `.srs` 规则集规模**：在 iPhone（SFI）上切忌贪大求全，只挂载真正高频用到的核心 `.srs` 二进制规则集（国内直连、广告拦截与常用海外服务），把后台常驻内存牢牢压在苹果 50MB 红线以下。
4. **核对国内直连与局域网放行**：连上后随手打开一个国内测速网站和家里路由器/NAS 的内网地址（`192.168.x.x`），确认国内走直连不绕路、内网访问畅通无阻。
5. **苹果多端开启 iCloud 同步**：在 iPhone、iPad、Mac 之间创建 Profile 时选择存储到 iCloud，一端维护、多端同步；客厅 Apple TV 直接用手机 SFI 扫码推送配置。
6. **大版本升级留出缓冲期**：修订号小更新随手升，遇到次版本号大跨越（例如 `1.11 -> 1.12 -> 1.13`）前，先扫一眼官方 Migration 变更日志，确认自己的机场原生订阅或 Sub-Store 模板已同步适配后再升级客户端。

走完这套流程，你就真正跨过了 sing-box 唯一的配置门槛，接下来收获的是全平台免费开源、内存极度克制、协议永远走在前沿的长期舒心体验。

### 3. 上线后的两分钟体检：验证无 DNS 泄露与双栈通畅

配置跑通后，建议顺手做一次两分钟基础体检，确认你的 JSON 模板真的把分流和隐私防护落到了实处：
- **国内与海外分流双向验证**：同时打开国内的 IP 查询页（确认显示为你本地宽带或 5G 运营商真实 IP，证明国内直连生效）与海外 IP / DNS 泄露检测页（确认出口 IP 为所选代理节点，且解析 DNS 服务器归属海外而非国内运营商，证明未发生 DNS 泄露）。
- **切网与休眠恢复验证**：手机从 Wi-Fi 切换到 5G 蜂窝网络，再锁屏静置几分钟重新点亮打开外网页面，观察 SFI / SFA 仪表盘里的内存曲线是否平稳、连接是否能在两秒内自动恢复。如果发现切网假死或内存持续攀升，回到第六节核对 `.srs` 规则集数量与 `strict_route` 参数，微调一次即可长期省心。

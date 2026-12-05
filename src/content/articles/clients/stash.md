---
title: "Stash 2026 完全指南：苹果全家桶原生 Clash/Mihomo 规则客户端、覆写引擎与 Apple TV 网关实战"
description: "深度评测苹果生态（iOS/iPadOS/macOS/tvOS/visionOS）原生 Clash/Mihomo 兼容客户端 Stash：2026 活跃维护现状、全现代协议支持、.stoverride 覆写与 MITM 引擎、iCloud 多端同步、Apple TV 客厅流媒体与网关配置及与小火箭深度对比。"
routePath: "/clients/stash/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "Stash 是截至 2026 年苹果全平台生态（iOS、iPadOS、macOS、tvOS、visionOS）中最成熟、维护最活跃的 Clash / Mihomo 规则兼容客户端。它原生 100% 还原主流机场精心编排的 Clash YAML 多层策略组，完整支持 VLESS Reality、Hysteria2、TUIC v5、Shadowsocks-2022、WireGuard 与链式代理，同时将非侵入式覆写（Override）、HTTP/MITM 重写、iCloud 全家桶同步与 Apple TV（tvOS）客厅流媒体分流融为一体。如果你电脑端主力使用 Clash Verge Rev，或手里有 Apple TV、iPad 和 Mac 希望共享同一套 YAML 规则体系，Stash 是比 Shadowrocket 更具生态一致性的进阶首选。"
keyTakeaways:
  - "全面原生覆盖 iOS、iPadOS、macOS、tvOS（Apple TV）与 visionOS，SwiftUI 界面清爽现代，并通过 iCloud 实现配置文件、覆写与脚本的自动多端同步。"
  - "原生解析 Clash / Mihomo YAML 订阅，机场下发的流媒体、AI、地区自动测速与故障转移策略组可 100% 原汁原味还原，无需二次转换。"
  - "紧跟 Mihomo 现代协议生态，全面支持 VLESS（XTLS-Vision & Reality）、Hysteria2（含端口跳跃）、TUIC v5、SS-2022、WireGuard 与 dialer-proxy 链式住宅落地。"
  - "独具特色的非侵入式覆写（.stoverride）与内置 HTTP/MITM 引擎，在不破坏机场自动更新的前提下轻松叠加个人内网直连、自定义 DNS 与轻量去广告脚本。"
  - "Apple TV（tvOS）端体验极佳，局域网扫码或 iCloud 一键推送配置即可实现客厅 4K 流媒体精准分流，省去额外折腾旁路由的硬件与维护成本。"
keywords:
  - "Stash"
  - "Stash 客户端"
  - "iOS Clash 客户端"
  - "Apple TV 代理客户端"
  - "Stash 覆写"
  - "Stash Override"
  - "Stash 和 Shadowrocket 对比"
  - "tvOS 代理配置"
updatedAt: "2026-12-05"
readingMinutes: 26
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "我已经买过 Shadowrocket（小火箭），还有必要再花钱买 Stash 吗？"
    answer: "如果小火箭已经完全满足你在 iPhone 上的日常需求，不必盲目重复消费。但如果你遇到以下任一痛点：机场提供了极其精细的 Clash YAML 多层策略组（比如按 AI、Netflix、Disney+、日本/新加坡自动测速细分的分组），在小火箭里体验不够原生；或者你买了 Apple TV 想要稳定的 tvOS 客厅分流；又或者你想在 iPhone、iPad、Mac 间通过 iCloud 同步同一套 Clash 规则与覆写，那么升级到 Stash 的体验跃升会非常明显。"
  - question: "Stash 支持 2026 年主流机场的 Hysteria2、VLESS Reality 和 SS-2022 吗？"
    answer: "全面支持。Stash 保持着高频活跃的官方开发节奏，其自研 Clash 兼容内核紧密跟进 Mihomo 协议规范，原生支持 Shadowsocks（含 SS-2022）、VMess、Trojan、VLESS（XTLS-Vision / Reality）、Hysteria2（含端口跳跃）、TUIC v5、WireGuard 以及单节点级 dialer-proxy 链式代理。"
  - question: "Stash 的“覆写（Override）”和桌面端 Clash Verge Rev 的 Merge 有什么区别？"
    answer: "核心工程理念完全一致：都是在不修改远程机场 YAML 源文件的前提下，动态叠加你的个人规则、自定义 DNS、去广告脚本或代理组微调。由于机场订阅每次更新都会覆盖本地主配置，把个人规则写进 Stash 的 .stoverride 覆写文件里，才能保证订阅怎么更新都不会冲掉你的自定义设置。区别在于 Stash 的覆写还深度融合了 HTTP 重写、MITM 与 JS 脚本能力，类似于把 Clash Merge 和 Surge Module 合二为一。"
  - question: "Stash 的 iOS 版、tvOS 版和 macOS 版是买一次全平台通用，还是分开购买的？"
    answer: "Stash 在 App Store 中通常将移动与电视端（iOS / iPadOS / tvOS / visionOS）作为一套应用分发，而原生桌面版 Stash for macOS 往往作为独立应用上架销售（具体定价与捆绑策略可能随商店调整，购买前务必直接在非国区 App Store 页面核实当前支持设备列表）。如果你的预算有限，完全可以只在移动端和 Apple TV 买一套 Stash，而 Mac 与 Windows 桌面端继续搭配完全免费开源的 Clash Verge Rev，两边照样共享同一条机场 Clash 订阅链接。"
  - question: "为什么在 Stash 里直接粘贴机场订阅有时会报错 Failed to parse config？"
    answer: "九成情况是复制错了订阅格式——比如把给 v2rayN/小火箭用的 Base64 通用订阅或 sing-box JSON 链接直接粘贴进了 Stash。Stash 原生吃的是标准 Clash / Mihomo YAML 订阅链接，请回到机场后台明确复制“Clash 订阅”链接；如果极少数小众机场完全不提供 Clash 格式，再通过 Sub-Store 转换后导入。"
references:
  - label: "Stash 官方文档（Stash Wiki）"
    note: "完整收录 YAML 配置字段、.stoverride 覆写语法、HTTP/MITM 引擎、JS 脚本与 Apple TV 部署文档。"
    url: "https://stash.wiki/"
  - label: "Stash 官方 App Store 商店页"
    note: "用于核验正版应用（ID: 1596063349）与最新协议及系统适配更新日志。"
    url: "https://apps.apple.com/app/stash-rule-based-proxy/id1596063349"
  - label: "MetaCubeX / mihomo 配置规范文档"
    note: "用于对照了解现代 Clash/Mihomo YAML 策略组、rule-providers 与协议字段标准。"
    url: "https://wiki.metacubex.one/"
relatedPaths:
  - "/clients/shadowrocket/"
  - "/clients/clash-verge/"
  - "/clients/clash-meta/"
  - "/clients/quantumult-x/"
  - "/clients/sing-box/"
  - "/platform/ios/"
  - "/guides/subscription-and-import/"
featuredOnHome: false
homeOrder: 6
---

## 一、填补苹果全家桶的 Clash 生态拼图：为什么 Stash 是 2026 年的进阶首选

在很长一段时期里，同时使用电脑和苹果移动设备的用户都面临着一种令人抓狂的“生态割裂”：

你在 Windows 或 Mac 桌面端用着 [Clash Verge Rev](/clients/clash-verge/)，享受着机场为你精心编排好的 Clash YAML 策略组——OpenAI/Claude 自动锁定美国家宽落地组、Netflix/Disney+ 自动匹配解锁节点组、日常浏览走香港/日本自动测速组、国内流量精准直连。可一旦切回手里的 iPhone、iPad 或客厅里的 Apple TV，传统的解决方案要么是换成以单节点列表为主的 [Shadowrocket（小火箭）](/clients/shadowrocket/)，要么是去啃语法完全不通的 [Quantumult X（圈 X）](/clients/quantumult-x/) INI 配置，辛辛苦苦在桌面端调好的 YAML 规则和策略逻辑到了移动端几乎全得推倒重来。

**Stash** 的横空出世，就是为了把这块缺失的拼图严丝合缝地补上。

它不是某个开源壳子的草率移植，而是完全面向苹果全家桶（iOS / iPadOS / macOS / tvOS / visionOS）用原生 SwiftUI 打造的现代规则代理客户端。底层跑的是自研高性能 Clash / Mihomo 规则兼容引擎，上层深度融合了苹果生态的 iCloud 自动同步、非侵入式覆写（Override）、HTTP 抓包重写（MITM）、精美直观的实时流量仪表盘以及极其顺滑的 Apple TV 客厅分流体验。

先把 Stash 在 2026 年的真实工程档案列出来，方便你快速定位：

| 核验维度 | Stash 2026 详细档案 |
| :--- | :--- |
| **当前维护状态** | **高度活跃维护**（2026 年持续高频更新，紧跟 Mihomo 协议规范与苹果最新系统特性） |
| **覆盖操作系统** | **苹果全生态**：iOS、iPadOS、macOS（原生桌面版）、tvOS（Apple TV）、visionOS |
| **底层核心架构** | 自研闭源 Clash / Mihomo 规则兼容引擎（深度适配 Apple `NetworkExtension` 框架） |
| **授权与获取方式** | 非中国大陆区 App Store 买断制（无强制年费订阅，移动端约 \$3.99 起，以商店实时标价为准） |
| **正版核验标识** | `Stash - Rule Based Proxy`（App Store ID：`1596063349`） |
| **多端协同能力** | 支持 **iCloud 自动同步** 配置、覆写与脚本；支持手机局域网扫码秒推配置到 Apple TV |
| **核心适用人群** | 桌面端用 Clash Verge Rev 的用户、苹果全家桶（含 Apple TV）用户、偏好精致策略组与原生 UI 的进阶玩家 |

如果你想了解 Stash 在整个苹果移动端工具矩阵里的位置，也可以同步参考我们的 [iOS 代理客户端全景选型指南](/platform/ios/)。

## 二、核心架构与 2026 全协议能力深度拆解

Stash 之所以能在竞争极其激烈的 iOS 付费代理市场站稳脚跟，靠的绝不只是“界面长得像苹果原厂应用”，更在于它把 Clash / Mihomo 生态里最硬核的工程特性毫无缩水地搬进了内存受限的移动端。

### 1. 原汁原味的 Clash / Mihomo 策略组体验
如果你在电脑端用过 Clash 系客户端，打开 Stash 的“策略”页面会有一种瞬间回家的亲切感：
- **全类型策略组原生还原**：完整支持 `select`（手动选择）、`url-test`（按延迟自动择优）、`fallback`（按顺序故障转移）与 `load-balance`（负载均衡）。每个策略组在首页与策略页都以极其清爽的卡片形式呈现，当前命中的具体节点、真实延迟颜色与图标一目了然。
- **组内一键并发测速与细粒度控制**：点击策略组右上角的测速按钮，几秒钟就能完成全组节点的 HTTP 真实握手延迟探测，你可以随时把“AI 专属组”锁定在低风控美国节点，同时把“流媒体组”切到新加坡或台湾解锁节点，互不打架。

### 2. 紧跟 2026 现代协议栈与链式住宅代理
在协议支持上，Stash 完全没有像部分老牌竞品那样停滞不前，而是紧紧咬住上游 Mihomo（Clash.Meta）的标准演进。截至 2026 年，它已原生支持：
- **现代抗封锁协议**：**VLESS**（完整支持 `XTLS-Vision` 流控与 **REALITY** 无证书伪装）、**Trojan**（支持 gRPC / WebSocket / HTTPUpgrade 多种传输层）。
- **新一代 UDP 弱网加速协议**：**Hysteria / Hysteria2**（支持多端口跳跃 `ports` 与自定义上下行速率限制）、**TUIC v5**。在晚高峰跨国丢包严重或手机 5G 信号边缘地带，切换 Hysteria2 策略组对视频加载和网页首屏体验的改善立竿见影。
- **高安全加密与原生隧道**：**Shadowsocks**（完整兼容现代 **SS-2022 / AEAD-2022** 加密算法）、**VMess**、**WireGuard**、HTTP/SOCKS5/SSH。
- **单节点级链式代理（`dialer-proxy`）**：完全兼容 Mihomo 标准的 `dialer-proxy` 字段。只需要在覆写文件里给自己的纯净静态住宅 IP 节点指定一个机场中转节点或策略组作为 `dialer-proxy`，就能在 iPhone 和 Apple TV 上实现丝滑的“专线中转 + 住宅 IP 落地”双跳链路，用来稳稳访问高风控 AI 服务或海外流媒体非常顺手。

### 3. 规则集（`rule-providers`）与 DNS 分流引擎优化
现代机场的 Clash YAML 订阅为了精细分流，往往挂载了大量远程 `rule-providers`（规则集）以及 `GEOSITE` / `GEOIP` 匹配规则。Stash 针对 iOS 严苛的 50MB `NetworkExtension` 内存红线做了深度优化，在解析中型乃至较大型规则集时内存占用控制相当克制。

同时，Stash 的 DNS 引擎完整支持 Clash 生态经典的 **`fake-ip`** 与 **`redir-host`** 两种增强模式：
- 日常推荐保持 **`fake-ip`** 模式：当 App 发起域名请求时，Stash 会在本地微秒级返回一个 `198.18.0.0/16` 虚拟段 IP，省去了本地先向远端 DNS 解析再决定分流的额外往返延迟（RTT），网页打开速度极快，且彻底杜绝本地 DNS 污染。
- 遇到极少数对虚拟段 IP 敏感的公司内网软件或特殊局域网服务时，只需把对应域名加入 `fake-ip-filter` 过滤列表（或者通过覆写一键追加），就能优雅放行真实 IP 解析。

## 三、订阅适配与多机场协同实战

不同客户端在订阅格式上的“脾气”截然不同：小火箭最擅长 Base64 通用订阅，而 Stash 的绝对主场就是 **Clash / Mihomo YAML 订阅**。

打开 [节点学院机场品牌评测库](/brands/) 观察 2026 年的主流服务商配置习惯，无论是注重多线高可用的 **光年梯**、**极连云**，还是覆盖各类差异化线路与现代协议的 **快狸**、**速界**、**边缘节点** 与 **可信云**，大家在后台最用心打磨的往往就是那份 **Clash / Mihomo 专用 YAML 订阅**——里面不仅包含全套现代协议节点，还预置了按地区、流媒体、AI 平台和故障转移编排好的策略组。

在 Stash 中使用这类订阅简直是“天作之合”：
1. 在机场后台复制 **Clash 订阅链接**（或在 Safari 点击一键导入 Stash / Clash），粘贴进 Stash 的“下载配置”栏，几秒钟即可拉取完成。
2. 订阅卡片下方会自动解析并展示当前套餐的**已用流量、剩余流量与到期时间**，支持设置按天/按小时自动后台更新。
3. 如果你手里同时维护着两三家不同机场做主备（比如主力看 [机场排行榜](/airport/ranking/) 选的专线大机场，备用挂一家高性价比 Hysteria2 机场），在 Stash 的“配置文件”列表里可以像切电视频道一样一键切换不同订阅，甚至通过覆写把多个机场的节点聚合进同一套自定义策略组里。

> **小提示**：如果你手头只有某家老机场提供的纯 Base64（v2rayN）订阅链接，而后台完全没有 Clash YAML 接口，直接粘进 Stash 是会报语法错误的。这种情况下，要么先用开源的 **Sub-Store** 转成 Clash 格式，要么阅读我们的 [代理订阅格式与多端导入完全指南](/guides/subscription-and-import/) 理清格式差异。

## 四、灵魂特性：非侵入式覆写（Override）与 HTTP/MITM 引擎实战

如果 Stash 只是一个“套了好看壳子的 Clash”，那它顶多算合格；真正让无数极客愿意掏钱买单的，是它把 Clash 的优雅规则体系和类似 Surge / 圈 X 的网络改造能力无缝捏合在了一起，核心载体就是 **覆写（Override，后缀 `.stoverride`）**。

### 1. 为什么一定要用“覆写”，而不要直接编辑机场 YAML？
机场下发的远程 YAML 订阅是动态更新的——只要机场换了中转入口 IP、加了新节点，你一点更新订阅，本地主 YAML 文件就会被全新覆盖。如果你之前直接手改了主 YAML 里的 `rules` 或 `dns`，一更新全都没了。

**覆写（Override）** 是一层独立挂载在主配置之上的“非侵入式补丁”。你可以同时开启多个 `.stoverride` 覆写开关（比如一个负责“公司内网直连与个人 DNS”，一个负责“屏蔽常见 App 开屏广告”，一个负责“把自己的静态住宅 IP 挂成链式落地”）。每次机场主订阅自动更新时，Stash 都会在内存里自动把你的覆写层重新叠加到最新配置上，**既享受了机场的自动运维，又永远不会丢掉自己的私有规则**。

### 2. 一份可直接抄作业的实用 `.stoverride` 模板
Stash 的覆写文件本质就是极其清爽的 YAML。下面给出一个在日常工程中非常实用的本地覆写示例，包含：**前置自定义分流规则**、**补全 `fake-ip-filter` 防止内网异常**、以及**挂载轻量级 HTTP 去广告重写**：

```yaml
name: "个人私有分流与轻量净化覆写"
desc: "非侵入式追加公司内网直连、AI 域名显式分流与基础广告接口拦截"

# 1. 在机场原有规则最顶部前置插入个人规则（使用 prepend-rules 语法）
prepend-rules:
  - DOMAIN-SUFFIX,corp.internal,DIRECT
  - IP-CIDR,10.20.0.0/16,DIRECT,no-resolve
  - DOMAIN-SUFFIX,openai.com,🚀 节点选择
  - DOMAIN-SUFFIX,anthropic.com,🚀 节点选择
  - DOMAIN-SUFFIX,claude.ai,🚀 节点选择

# 2. 补充 DNS fake-ip 过滤白名单，避免部分局域网设备或游戏联机异常
dns:
  fake-ip-filter:
    - "+.corp.internal"
    - "+.lan"
    - "+.local"
    - "time.*.com"
    - "ntp.*.com"

# 3. 启用轻量级 HTTP 重写与按需 MITM（严格只针对明确广告域名）
http:
  mitm:
    - "ad-api.example.com"
  rewrite:
    - ^https?:\/\/ad-api\.example\.com\/v1\/splash - reject-dict
```

在 Stash 底部进入 **配置 -> 覆写 -> 新建/下载覆写**，把上面的内容保存并拨开右侧开关，不需要重启整个应用，新规则就会瞬间热生效。如果某天怀疑某个去广告覆写误伤了某个 App，直接把那个覆写的开关拨关测试，排查效率比翻几千行大杂烩配置高出几个数量级。

### 3. HTTP 引擎与 MITM 证书信任流程
当你的覆写中包含 `http.rewrite` 或 `http.script`（JavaScript 响应体修改）时，才需要开启 Stash 的 MITM 解密：
1. 进入 **设置 -> HTTP 引擎 -> MITM**，开启开关并点击生成/安装 CA 证书。
2. 前往 iPhone 系统 **设置 -> 通用 -> VPN 与设备管理**，安装刚下载的 Stash 证书描述文件。
3. 前往系统 **设置 -> 通用 -> 关于本机 -> 证书信任设置**，勾选对 Stash 根证书的完全信任。

和所有支持 MITM 的工具一样，务必遵守安全克制铁律：**不要在 `mitm` 列表里乱填通配符 `*`，也不要订阅来路不明的巨型重写覆写包**。这样既能避开银行/支付 App 的 SSL Pinning 证书报错，又能让手机保持极低的后台电量消耗。

## 五、iCloud 全家桶同步与 Apple TV（tvOS）客厅流媒体及网关工作流

如果你手里只有一台 iPhone，Stash 和小火箭之间可能只是“谁界面更好看、谁策略组更顺手”的偏好差异；但只要你同时拥有 **iPhone + iPad + Mac** 或者客厅里摆着一台 **Apple TV 4K**，Stash 的生态协同优势就会瞬间拉开代差。

### 1. iCloud 多端无感同步机制与避坑细节
在 Stash 的 **设置 -> iCloud 同步** 中打开开关后，你的远程订阅列表、本地配置文件、`.stoverride` 覆写规则以及自定义 JS 脚本都会通过 Apple iCloud Drive 自动加密同步到同一 iCloud 账号下的所有苹果设备。
- 你在 Mac 或 iPhone 上新增一条公司内网直连覆写，几秒钟后拿起 iPad，规则已经静默同步到位，完全不需要反复微信传文件或重新粘贴订阅。
- **注意一个实操细节**：iCloud 同步走的是你手机**系统设置顶部的个人主 iCloud 账号**，而不是 App Store 账号！也就是说，即便你是在 App Store 用美区副号买断的 Stash，只要买完切回你日常的国区主账号（或始终保持系统 iCloud 为你自己的主账号），iCloud 同步照样丝滑工作，且彻底与 App Store 下载账号隔离，既安全又省心。

### 2. Apple TV（tvOS）客厅 4K 流媒体分流完整实战
在 tvOS 17 之前，想在 Apple TV 上流畅看 Netflix 4K、Disney+、YouTube 4K、Apple TV+ 或 HBO Max，几乎必须去买一台 N1/R2S/x86 软路由刷 OpenWrt 折腾旁路由，稍微一断电或者网关一抽风，全家人连爱奇艺、B 站都看不了。

自从苹果在 tvOS 17 及后续版本正式向第三方开发者开放原生 VPN（NetworkExtension）接口后，**Apple TV 直接安装 Stash 成了目前客厅流媒体最优雅、零额外硬件成本的终极方案**。完整部署只需四步：

1. **在 Apple TV 上安装正版 Stash**：在 Apple TV 的设置里将 App Store 账号切换到你购买过 Stash 的海外 Apple ID，进入 App Store 搜索 `Stash` 免费下载（tvOS 版与 iOS 版通常共享移动端买断授权，具体以商店标注为准）。
2. **用手机向 Apple TV 一键下发配置（两种方式）**：
   - **方式 A（局域网扫码推送，最快）**：确保 iPhone 和 Apple TV 连在同一个客厅 Wi-Fi 下。打开 Apple TV 上的 Stash，界面会显示一个同步二维码或局域网同步入口；打开手机端 Stash 进入同步/配置推送，扫一下电视屏幕，几秒钟就能把手机里调好的 Clash YAML 订阅与流媒体覆写完整同步到电视端，彻底告别拿 Apple TV 遥控器一个字母一个字母输超长订阅链接的折磨。
   - **方式 B（iCloud 自动拉取）**：如果 Apple TV 的主 iCloud 账号与手机一致，直接在电视端开启 iCloud 同步，配置列表会自动出现。
3. **验证流媒体策略组分流**：在 Apple TV 端 Stash 的策略页面里，把 `Netflix` / `Disney+` / `YouTube` / `国际流媒体` 等策略组指定到支持原生解锁的高带宽节点，把 `国内媒体` 与 `China` 保持 `DIRECT` 直连。启动后，客厅电视看 YouTube 4K 60fps 丝滑秒开，切回国内爱优腾、B 站或连接家里 NAS 放蓝光原盘（Infuse）照样跑满局域网内网千兆，完全不绕路。
4. **进阶玩法：把 Apple TV 变成客厅轻量旁路网关**：
   - 在局域网内，如果你家里还有 Nintendo Switch、PlayStation 5、智能投影仪或访客手机临时需要走一下代理，可以在 Apple TV 端 Stash 的设置中开启 **局域网代理共享 / 网关模式**（视 tvOS 版本与 Stash 网关功能支持情况，常规可开启 HTTP/SOCKS5 局域网监听端口，或在路由器/终端手动将网关与 DNS 指向 Apple TV 的固定局域网 IP）。
   - 相比专门折腾一台 24 小时嗡嗡响的工控软路由，Apple TV 4K（尤其是带千兆网口的以太网版）本身功耗极低、芯片算力强劲、A 系列处理器跑 ChaCha20/AES-GCM 与 Hysteria2 加解密绰绰有余，关机休眠时也能保持极高的网络稳定性，是很多苹果全家桶家庭目前最省心的客厅网络中枢方案。

### 3. Mac 桌面端协同策略：买 Stash for macOS 还是搭配免费 Clash Verge Rev？
很多用户会在 Mac 端纠结要不要单独再买一份原生 `Stash for macOS`：
- **追求极致苹果原生体验与 iCloud 无缝联动**：如果你预算充裕、非常看重 macOS 菜单栏的 SwiftUI 原生质感、希望 Mac 与 iPhone/Apple TV 的覆写和脚本通过 iCloud 自动双向同步，原生 `Stash for macOS` 的体验确实非常精致。
- **追求最高性价比或双系统办公（Mac + Windows）**：完全没必要强求买 macOS 版。你可以在 iPhone、iPad、Apple TV 上用 Stash，而在 Mac 和 Windows 电脑上全部使用免费开源的 **[Clash Verge Rev](/clients/clash-verge/)**。由于两边原生吃的都是同一套 Clash / Mihomo YAML 订阅链接，策略组逻辑完全一致，零额外花销就能实现跨平台体验统一（Windows 端部署细节可参考 [Windows 客户端实战指南](/platform/windows/)）。

## 六、正版获取、四步初始化与实时仪表盘排障法

### 1. 正版购买与账号安全提醒
与所有海外代理应用一样，Stash 不在中国大陆区 App Store 上架。请使用你**自己注册的美区、港区或日区 Apple ID** 在 App Store 搜索 `Stash`（核验 App ID：`1596063349`）购买安装。再次强调安全底线：**绝对不要在 iPhone 系统“设置 -> iCloud”处登录任何陌生共享账号**，以免遭遇远程锁机勒索。

### 2. 新手四步初始化工作流
1. **下载 Clash 订阅**：打开 Stash 首页，点击最顶部的当前配置文件栏 -> 点击“下载配置” -> 粘贴机场提供的 **Clash / Mihomo 订阅链接** 并填好名称保存。
2. **确认出站模式为“规则模式”**：在首页的“出站模式”卡片中，确保选中 **`规则模式（Rule）`**（对应国内直连、国外按策略组走代理），切勿长期误选“全局代理”或“全部直连”。
3. **测速与微调策略组**：切到底部 **策略** 标签页，点击右上角闪电图标发起全组测速。观察各策略组（尤其是 `节点选择`、`AI 平台`、`流媒体`）的延迟表现，确认主力节点已选中健康低延迟线路。
4. **启动连接并按需开启覆写**：回到首页点击 **“启动”**（首次运行会弹窗请求添加 iOS VPN 配置，验证面容 ID 允许即可）。随后再按第四节的方法，按需挂载自己的 `.stoverride` 私有分流或轻量去广告覆写。

### 3. 用好 Stash 首页的实时仪表盘与请求日志
Stash 的首页仪表盘不只是为了好看，它还是极其高效的排障工具：
- **实时速率曲线与流量统计**：一眼看清当前网络吞吐是否跑满、今日/本月代理流量消耗是否异常暴涨（如果发现锁屏待机时流量异常飙升，立刻点进连接列表就能抓出偷跑流量的后台 App）。
- **出口 IP 与地理归属自检**：仪表盘支持直接展示当前外网出口 IP 与所在地区，打开 ChatGPT 或 Netflix 前扫一眼，就知道当前落地 IP 对不对。
- **实时请求日志（Requests）**：遇到“某个 App 打不开”或“某个国内网站变慢”，点进底部 **请求** 日志，直接搜索该 App 的域名，界面会精确告诉你：**这条请求具体命中了哪一条规则（例如 `GEOIP,CN` 还是 `MATCH` 兜底）、最终走了哪个策略组和节点、耗时多少毫秒**。定位分流问题几乎不需要盲猜。

## 七、高频故障排查手册

把 Stash 日常运维中最容易碰到的六类典型问题整理成速查方案：

### 故障 1：导入订阅时报错 `Failed to parse config` 或提示格式无效
- **根因**：最常见原因是复制错了链接类型（把 Base64 通用订阅或 sing-box JSON 填进了 Stash）；其次是极少数老机场的 YAML 里包含非法缩进或已废弃的语法。
- **解决**：回到机场用户后台，明确复制标注为 **Clash / Mihomo / Stash** 的专用订阅链接。若该订阅域名在本地网络被阻断超时，可先临时借用其他可用节点或手机热点拉取，或在机场官网更换备用订阅域名。

### 故障 2：订阅导入成功，但部分 Hysteria2 / VLESS Reality 节点消失或无法连接
- **根因**：一是手机上的 Stash 版本过于陈旧（停留在旧版本未更新）；二是机场下发的协议参数里用到了最新实验性字段。
- **解决**：用购买 Stash 时的海外 Apple ID 登录 App Store，检查并更新 Stash 到 2026 年最新版本；同时检查手机系统时间是否开启“自动设置”（Reality/VMess/SS-2022 均对时间误差敏感）。

### 故障 3：挂在后台一段时间后自动断流，状态栏 VPN 图标消失
- **根因**：几乎 100% 是触发了 iOS `NetworkExtension` 约 50MB 的严格内存上限（OOM 强杀）。常见诱因是机场主订阅或你挂载的第三方覆写里，引入了几个体积高达数十 MB、包含几十万条域名的巨型远程 `rule-providers`（特别是大杂烩广告拦截规则集）。
- **解决**：打开“配置 -> 覆写”，逐个关闭非核心的大型去广告覆写包；如果是机场主订阅自带了过于臃肿的规则集，可联系机场更换精简版规则模板，或者用覆写替换掉超大的第三方广告规则集，稳定性会立刻恢复。

### 故障 4：开启 MITM 覆写后，银行、证券或支付 App 无法联网或闪退
- **根因**：金融类 App 的 **SSL Pinning（证书固定）** 安全机制拒绝了本地 MITM 证书。
- **解决**：进入“配置 -> 覆写”，暂时关闭最近新增的去广告/脚本覆写验证；定位到具体覆写后，把对应金融 App 的域名从 `http.mitm` 中移除，或通过 `skip-proxy` 绕过本地代理处理。

### 故障 5：在公司内网或连接本地 NAS / 打印机时，域名打不开或提示连接异常
- **根因**：Clash 体系默认的 `fake-ip` 模式把部分私有局域网域名也拦截返回了 `198.18.0.x` 虚拟 IP，导致局域网设备无法建立直连。
- **解决**：按第四节的 `.stoverride` 模板，把公司内网域名后缀（如 `+.corp.internal`）和局域网本地后缀（`+.local`、`+.lan`）加入 `dns.fake-ip-filter` 白名单，同时在 `prepend-rules` 中强制设为 `DIRECT`。

### 故障 6：Apple TV 局域网扫码推送配置失败，或电视重启后断网
- **根因**：一是手机与 Apple TV 未处于同一局域网子网（例如一个连了 5GHz 主路由、一个连了访客 Wi-Fi 或开启了 AP 隔离）；二是 Apple TV 休眠唤醒后 VPN 未设置为按需连接。
- **解决**：确认路由器关闭了“AP 隔离”，且手机与 Apple TV 在同一网段内重新扫码（或直接改用 iCloud 同步下发）；在 Apple TV 端 Stash 设置中确认开启自动重连 / 按需连接（On Demand），休眠唤醒即可秒连恢复。

## 八、与 Shadowrocket、Quantumult X、sing-box (SFI) 深度横向对比及 2026 选购结论

把 Stash 放进 2026 年整个苹果代理生态里和其他三款代表产品同台对比，各自的边界其实非常清楚：

| 对比维度 | Stash | Shadowrocket (小火箭) | Quantumult X (圈 X) | sing-box (SFI) |
| :--- | :--- | :--- | :--- | :--- |
| **Clash / Mihomo 策略组原生度** | **★★★★★（最原生、100% 还原）** | ★★★☆☆（偏节点列表） | ★★☆☆☆（需转换） | ★☆☆☆☆（JSON 体系） |
| **UI 美观度与苹果原生质感** | **★★★★★（SwiftUI 标杆）** | ★★★☆☆（传统实用工具风） | ★★★★☆ | ★★★☆☆（极简工程风） |
| **Apple TV (tvOS) 客厅体验** | **★★★★★（原生 + 扫码/iCloud 同步）** | 有限/体验一般 | 不支持 | 支持（但需手动维护 JSON） |
| **2026 现代协议支持** | **★★★★★（紧跟 Mihomo 全协议）** | **★★★★★（全协议第一梯队）** | **★★☆☆☆（维护放缓、缺 Hy2/TUIC）** | **★★★★★（原厂内核最早落地）** |
| **覆写 / 模块 / 脚本扩展** | **★★★★☆（.stoverride + MITM）** | ★★★★☆（.sgmodule + MITM） | **★★★★★（历史脚本生态最深）** | ★★☆☆☆（侧重路由，无 MITM 重写） |
| **App Store 价格与门槛** | 约 \$3.99，Clash 用户零门槛 | **约 \$2.99，全网门槛最低** | 约 \$7.99，配置较繁琐 | **免费开源，JSON 门槛较高** |

### 2026 年的清晰选型建议
- **强烈推荐选择 Stash 的人群**：
  1. 你在 Windows / Mac 桌面端本来就在用 **[Clash Verge Rev](/clients/clash-verge/)**，希望手机、平板和电脑共用同一套 Clash YAML 订阅与策略组逻辑；
  2. 你拥有 **Apple TV 4K**，想用最优雅、零软路由折腾的方式解决客厅 Netflix / Disney+ / YouTube 4K 与国内爱优腾的精准分流；
  3. 你注重原生苹果设计美学、实时流量仪表盘，并希望用清爽的非侵入式覆写（`.stoverride`）兼顾自定义规则与轻量去广告。
- **更适合选其他工具的人群**：
  - 如果你只用一台 iPhone，手头大量节点是自建 VPS 单节点二维码或纯 Base64 订阅，只想花最少的钱（2.99 美元）一步到位，**[Shadowrocket（小火箭）](/clients/shadowrocket/)** 依然是最省心的选择；
  - 如果你是重度 BoxJS 脚本与接口重写老玩家且机场保留了传统协议，可继续保留 **[Quantumult X](/clients/quantumult-x/)**；
  - 如果你坚持 100% 免费开源且全平台统一使用 JSON 配置，**[sing-box (SFI)](/clients/sing-box/)** 是最硬核的极客答案。

在 2026 年的苹果生态里，**Stash 把“现代全协议能力”、“原生 Clash 策略组还原”、“优雅的覆写引擎”与“iPhone + iPad + Mac + Apple TV 全家桶协同”这四件事同时做到了高水准**。对于已经步入 Clash/Mihomo 生态、追求多端一致与省心体验的苹果用户来说，它就是当下最值得投资的进阶主力客户端。

## 九、进阶实战附录：链式住宅 IP 覆写、Apple TV 网关拓扑与省电运维建议

如果你已经把 Stash 确立为苹果全家桶的主力客户端，下面这三份来自真实生产与家庭网络的工程实战方案，能帮你把 Stash 的潜力彻底榨干。

### 1. 用 `.stoverride` 零痛感接入“机场中转 + 纯净住宅 IP 落地”链式代理
很多做海外社媒运营、跨境电商、或者重度依赖 Claude / ChatGPT / 流媒体纯净出口的用户，往往会单独租一条静态住宅 SOCKS5 或 VLESS 节点作为最终出口，但直接从国内直连住宅 IP 延迟高、丢包惨重。借助 Stash 原生支持的 Mihomo `dialer-proxy` 特性，你完全不需要改动机场主订阅，只需要新建一份独立覆写，就能把机场的专线高速节点变成你的专属前置中转：

```yaml
name: "静态住宅 IP 链式落地覆写"
desc: "通过机场香港/美国专线中转，最终由自购纯净住宅 IP 出公网"

# 1. 追加自购的纯净落地节点，并用 dialer-proxy 指向机场现有的策略组或单节点名
proxies:
  - name: "🇺🇸 静态住宅落地"
    type: socks5
    server: 203.0.113.88
    port: 10800
    username: "your_user"
    password: "your_password"
    udp: true
    dialer-proxy: "🚀 节点选择"

# 2. 新建一个专门使用该落地节点的策略组（或插入现有分组）
proxy-groups:
  - name: "🏠 纯净住宅出口"
    type: select
    proxies:
      - "🇺🇸 静态住宅落地"
      - "🚀 节点选择"

# 3. 将高风控平台或特定工作域名精准指向纯净住宅出口
prepend-rules:
  - DOMAIN-SUFFIX,anthropic.com,🏠 纯净住宅出口
  - DOMAIN-SUFFIX,claude.ai,🏠 纯净住宅出口
  - DOMAIN-SUFFIX,openai.com,🏠 纯净住宅出口
  - DOMAIN-SUFFIX,chatgpt.com,🏠 纯净住宅出口
```

把上面的 `server`、账号密码以及 `dialer-proxy` 里的策略组名换成你自己的实际名称，启用覆写并同步到 iCloud，你的 iPhone、iPad、Mac 和 Apple TV 就全员同步拥有了低延迟、低风控的双跳住宅链路。

### 2. Apple TV 充当客厅轻量网关的三种网络拓扑取舍
很多苹果全家桶用户在 Apple TV 上装好 Stash 后，都会进一步想问：“能不能顺便让客厅里的其他设备（如游戏机、智能电视、访客手机）也借道 Apple TV 上网？”在家庭局域网中，常见的部署拓扑有三种，各有清晰边界：

| 拓扑方案 | 实现方式 | 优点 | 局限与注意事项 |
| :--- | :--- | :--- | :--- |
| **方案一：仅本机分流（最推荐多数家庭）** | 只在 Apple TV 上开启 Stash，不改动家里的主路由器 | 零故障风险，彻底不影响家人日常 Wi-Fi，Apple TV 独享 4K 流媒体精准分流 | 其他设备（手机/电脑）各自装 Stash 或 Clash Verge Rev 独立分流 |
| **方案二：单设备手动指定代理端口（最适合主机玩家）** | 在 Apple TV 端 Stash 开启局域网 HTTP/SOCKS5 共享端口，给 Apple TV 分配固定局域网 IP，在 Switch/PS5/电视盒子的 Wi-Fi 高级设置里手动填入该 IP 与端口 | 按需接入，完全不干扰家里其他正常设备，排障极简单 | 部分不支持手动设代理的物联网设备或纯 UDP 游戏联机需要网关层接管 |
| **方案三：全屋旁路网关指向** | 给 Apple TV 绑定静态内网 IP，将需要代理的终端（或主路由 DHCP 下发）的默认网关与 DNS 指向 Apple TV | 局域网内免装客户端设备均可透明分流 | 强烈建议搭配带千兆有线网口的 Apple TV 4K 使用；Apple TV 若意外断电或重启，指向它的终端会短暂断网，务必保留主路由一键切回能力 |

工程上最稳妥的家庭组合其实是 **方案一 + 方案二**：日常手机、电脑和平板各跑各的客户端（通过 iCloud 共享同一套 Stash 配置，桌面端配免费 Clash Verge Rev），Apple TV 自己稳稳扛起客厅大屏 4K 流媒体分流，只有在给 Switch / PS5 下大体积海外游戏更新包时，才临时手动把主机代理指向 Apple TV 的局域网端口，兼顾了极高的网络可靠性和零维护心智负担。

### 3. 长期驻留的省电与稳定性调优清单
最后分享三条能让 Stash 在 iOS 端常年不掉线、不发烫的日常维护习惯：
- **严格控制远程规则集（`rule-providers`）体积**：定期点开“配置 -> 规则集”检查总规则条数。对于普通用户而言，一套 2 万至 5 万条以内的精简规则已经足以覆盖 99.9% 的日常国内直连与海外分流需求，盲目堆叠超过 20 万条的巨型广告黑名单只会大幅推高内存占用并增加 OOM 强杀概率。
- **关闭非必要的全局抓包记录**：排查完某个 App 的分流规则后，记得不要长期开启高负载的“保存完整 HTTP 报文体（Body Capture）”选项，避免长时间高吞吐看 4K 视频时造成多余的内存与磁盘读写压力。
- **善用“按需连接（On Demand）”与 SSID 排除**：如果你家里已经部署了成熟的 OpenWrt 软路由透明代理，可以在 Stash 设置中把家里 Wi-Fi 名称加入直连或暂停规则列表——进家门连 Wi-Fi 自动退让不双重代理，出门切回 5G 自动无感接管，这才是现代苹果生态代理工具最理想的使用境界。

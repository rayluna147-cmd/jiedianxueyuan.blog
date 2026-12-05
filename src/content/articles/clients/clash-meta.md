---
title: "Clash Meta (Mihomo) 内核完全指南：协议栈、MRS 二进制规则集、DNS/Sniffer 与 sing-box 深度对比"
description: "从底层工程视角全面解析 Clash 生态事实标准开源内核 Mihomo（原 Clash.Meta，MetaCubeX/mihomo）：更名背景、全套现代协议栈（VLESS Reality / Hysteria2 / TUIC v5 / SS-2022 / AnyTLS）、MRS 二进制规则集、Sniffer 与精细 DNS 引擎、Linux/OpenWrt 部署排障以及与 sing-box 的深度横评。"
routePath: "/clients/clash-meta/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "Clash.Meta 已于 2023 年底正式更名为 Mihomo（官方仓库 MetaCubeX/mihomo），是截至 2026 年整个 Clash 规则代理生态事实上的唯一主力开源内核。它采用 Go 语言编写并以 GPL-3.0 开源，向下高度兼容原版 Clash YAML，同时原生支持 VLESS Reality、Hysteria2、TUIC v5、Shadowsocks-2022、AnyTLS 等全套现代协议、高性能 .mrs 二进制规则集、Sniffer 域名嗅探与全开源 TUN/TProxy 透明代理，驱动着 Clash Verge Rev、FlClash、OpenClash、Nikki 等几乎所有主流客户端。"
keyTakeaways:
  - "Mihomo 就是原 Clash.Meta 的正式新名称，由 MetaCubeX 团队持续维护，不是重写的新项目，与机场面板标注的 Clash.Meta 完全互通。"
  - "原生覆盖 VLESS Reality、Hysteria2（含端口跳跃）、TUIC v5、SS-2022、AnyTLS、WireGuard 与 dialer-proxy 链式代理，彻底补齐原版内核的协议代差。"
  - "MRS（Mihomo Rule Set）将万级域名与 IP 规则预编译为紧凑二进制结构，把内存占用和规则重载耗时压缩到传统文本 YAML 的零头。"
  - "借助 respect-rules DNS 分流与 TLS/HTTP/QUIC 域名嗅探器（Sniffer），可在 TUN 与透明代理下精准遏制 DNS 泄露与纯 IP 漏判。"
  - "普通桌面与手机用户无需手动折腾内核，直接安装 Clash Verge Rev 等 GUI 即可；Linux 网关与 OpenWrt 软路由则应按 CPU 指令集选用匹配的 Mihomo 二进制。"
keywords:
  - "Mihomo"
  - "Clash.Meta"
  - "Clash Meta 内核"
  - "MetaCubeX"
  - "MRS 规则集"
  - "Mihomo vs sing-box"
  - "OpenClash 内核"
  - "VLESS Reality Mihomo"
updatedAt: "2026-12-05"
readingMinutes: 29
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "Mihomo 和 Clash.Meta 到底是什么关系？为什么很多机场面板里依然写着 Clash Meta？"
    answer: "两者是完全同一个内核项目。2023 年底原版 Dreamacro Clash 删库后，原 Clash.Meta 开发团队为了彻底去品牌化、剥离原版 Clash 的历史包袱，正式将仓库更名为 MetaCubeX/mihomo。由于行业称呼习惯，不少机场后台和旧文档依然保留了“Clash.Meta”或“Clash Meta / Mihomo”的写法，配置语法与订阅完全互通。"
  - question: "普通电脑或手机用户需要单独去 GitHub 下载 Mihomo 二进制文件吗？"
    answer: "不需要。绝大多数现代图形客户端——例如桌面端的 Clash Verge Rev、FlClash、Mihomo Party、v2rayN，以及移动端的 Clash Meta for Android——都内置了 Mihomo 内核，并且在软件设置页提供了一键在线更新功能。只有在 Linux 无头服务器、树莓派或 OpenWrt 软路由（如 OpenClash / Nikki / ShellCrash）手动部署时，才需要按 CPU 架构单独下载官方 Release 二进制。"
  - question: "Mihomo 的 Stable（稳定版）和 Alpha（预览版）怎么选？"
    answer: "日常稳定使用一律推荐 Stable 正式版，稳定性和内存控制经过了长期压测；只有当你使用的机场抢先上线了最新实验协议（例如新版 AnyTLS 特性），或者急需某个刚刚合入主干的 Bug 修复时，才需要临时切换到 Alpha 分支。"
  - question: "在老旧 x86 软路由上运行 Mihomo 提示 Illegal instruction（非法指令）怎么解决？"
    answer: "这是因为你在不支持 AVX2 指令集的老款 CPU（如 J1900、N3150 或部分老旧 VPS 宿主机）上误装了 mihomo-linux-amd64-v3 版本。去官方 Releases 重新下载 mihomo-linux-amd64-compatible（或 v1）版本替换即可立刻正常运行。"
  - question: "2026 年该选 Mihomo 还是 sing-box？"
    answer: "如果你主要使用机场订阅，希望在 Windows/macOS 桌面、OpenWrt 软路由和苹果设备（配合 Stash）之间享受最成熟的规则生态与最低折腾成本，Mihomo 依然是最稳妥的选择；如果你偏爱严谨的 JSON 配置自动化、想在极低内存嵌入式设备上压榨极致开销，或者追求全平台统一官方客户端（SFI/SFA/SFM），sing-box 会非常顺手。"
references:
  - label: "MetaCubeX / mihomo 官方 GitHub 仓库"
    note: "Mihomo 内核唯一官方开源源码与全平台全架构预编译二进制发布源（GPL-3.0）。"
    url: "https://github.com/MetaCubeX/mihomo"
  - label: "MetaCubeX 官方知识库（Mihomo Wiki）"
    note: "权威的 Mihomo 配置手册，涵盖全协议参数、MRS 规则集编译、DNS 架构、Sniffer 与 TUN 调优。"
    url: "https://wiki.metacubex.one/"
  - label: "MetaCubeX / meta-rules-dat 规则仓库"
    note: "官方维护的 GeoSite、GeoIP 以及预编译 .mrs 二进制规则集上游仓库。"
    url: "https://github.com/MetaCubeX/meta-rules-dat"
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/clash/"
  - "/clients/sing-box/"
  - "/clients/v2rayn/"
  - "/clients/stash/"
  - "/airport/ranking/"
featuredOnHome: false
homeOrder: 5
---

## 一、从 Clash.Meta 到 Mihomo：更名始末与 2026 生态全景

在 2023 年 11 月原版 Dreamacro Clash 与 Clash for Windows 突然归档删库的那几天里，整个中文代理社区并没有出现真正意义上的断层。之所以能在一周内完成无缝切换，全靠早就深耕多年的社区开源分支 **Clash.Meta** 顶在了最前面。

删库潮之后，原 Clash.Meta 团队（MetaCubeX 组织）做出了一个非常务实的工程决策：彻底摘掉“Clash”的旧招牌，将项目正式更名为 **Mihomo**，主仓库定址 `MetaCubeX/mihomo`。这次更名并非另起炉灶重写代码，而是去品牌化与社区独立治理的里程碑——既延续了原版 Clash 最深入人心的 YAML 声明式配置基因，又彻底甩掉了过去“开源版缺核心功能、高级特性全锁在闭源 Premium 里”的历史包袱。

在深入折腾配置之前，依然要先明确它的架构定位：**Mihomo 是一个纯 Go 语言编写的无界面代理核心（Proxy Core）**。它没有自带托盘图标、没有按钮窗口，启动后只干三件硬核的事：读取 YAML 配置文件、在本地端口或虚拟网卡/透明代理层接管并转发流量、通过 `external-controller` 对外提供标准化的 RESTful 控制 API 和实时 WebSocket 日志流。

正是这种高度解耦的“动力总成”设计，让 Mihomo 在 2026 年撑起了整个中文代理工具最庞大的上层生态版图：

- **桌面端 GUI 矩阵**：驱动着目前装机量最大的 [Clash Verge Rev](/clients/clash-verge/)，以及 FlClash、Mihomo Party、Clash Nyanpasu 等活跃开源客户端；同时也能作为可选核心被 [v2rayN](/clients/v2rayn/) 直接调用。
- **移动端生态**：Android 端驱动 Clash Meta for Android（CMFA）与跨平台的 FlClash；苹果生态的 [Stash](/clients/stash/) 虽然采用自研内核，但在语法、MRS 兼容与策略组逻辑上也长期紧跟 Mihomo 规范。
- **软路由与家庭网关**：驱动 OpenWrt 上装机量庞大的 OpenClash（将核心切换至 Meta/Mihomo）、专为 Mihomo 打造的轻量化透明代理插件 **Nikki（原 MihomoTProxy）**，以及覆盖 Linux 服务器与硬路由的一键脚本 **ShellCrash**。
- **Web 远程控制台**：在无头服务器、NAS 或路由器上独立运行 Mihomo 时，配合 **Metacubexd**、**Zashboard** 或 **Yacd-meta** 等开源静态 Web 面板，打开局域网浏览器就能像桌面软件一样丝滑地切节点、看实时流量拓扑和测速。

| 维度 | Mihomo (原 Clash.Meta) 2026 实况档案 |
| :--- | :--- |
| **当前维护状态** | **极度活跃**（MetaCubeX 核心维护组与庞大开源社区高频提交，Stable 与 Alpha 双轨发布） |
| **覆盖系统与架构** | Windows、macOS、Linux、FreeBSD、Android；提供 `amd64`（v1/v2/v3/compatible）、`arm64`、`armv7`、`mips`、`mipsle`、`riscv64` 全套预编译包 |
| **编程语言与协议** | Go 语言，GPL-3.0 完全开源（TUN、规则集、嗅探器等全部高级特性零闭源黑盒） |
| **行业生态位置** | Clash YAML 规则生态的唯一事实标准核心，与 sing-box 并列 2026 年两大开源主力内核 |

## 二、全协议栈深度拆解：吃透 2026 全部主流与前沿协议

原版 Clash 时代最让工程师头疼的，是内核作者对新协议极其保守，导致用户想用 VLESS Reality 或 Hysteria 就被迫放弃整套 Clash 规则体系。Mihomo 从诞生第一天起就把“协议全覆盖”当成核心竞争力，截至 2026 年，它几乎囊括了所有投入生产环境的现代代理协议。

### 1. VLESS + XTLS-Vision + Reality：TCP 抗干扰的绝对主力

在当前主流跨境网络架构里，**VLESS Reality** 几乎成了 TCP 隧道的标配。传统 TLS 代理（如 Trojan、VMess+TLS）要求节点服务器必须自己买域名、申请并定期续签 TLS 证书，不仅运维繁琐，而且如果自建站点伪装粗糙，极易被主动探测识别。

Reality 的精妙之处在于“借壳生蛋”：服务端不需要自己持有域名和证书，而是直接指向海外某个支持 TLS 1.3 与 H2 的真实大型网站作为伪装目标（`servername`），通过预设的公钥（`public-key`）和 `short-id` 在握手阶段完成身份认证。对于中间审查设备来说，你的握手流量和访问真实大站几乎毫无二致；搭配 **XTLS-Vision** 流控（`flow: xtls-rprx-vision`）消除内部 TLS 嵌套时的包长特征，稳定性和吞吐表现都非常扎实。Mihomo 对 VLESS Reality 和 uTLS 指纹模拟（`client-fingerprint: chrome / firefox / safari / randomized`）提供了完整的原生支持。

### 2. Hysteria2 与 TUIC v5：QUIC/UDP 弱网加速双璧

传统的基于 TCP 的代理协议，在遇到跨国晚高峰严重丢包（例如普通直连线路丢包率飙升）时，TCP 原生的拥塞控制算法会迅速缩减发送窗口，导致带宽断崖式下跌、看视频卡成 PPT。

**Hysteria2** 和 **TUIC v5** 都是构建在 UDP / QUIC 协议之上的现代破局方案：
- **Hysteria2**：主打激进的 Brutal 拥塞控制算法，允许客户端与服务端明确声明上下行带宽预期，在高丢包链路上硬扛出远超传统 TCP 的吞吐表现。针对部分运营商对单一 UDP 端口限速（QoS）的问题，Mihomo 原生支持 Hysteria2 的 **端口跳跃（`ports: 20000-40000` 与 `hop-interval`）**，按周期自动切换目标 UDP 端口，极大降低了单端口被限速的概率。
- **TUIC v5**：同样基于 QUIC，强调极致的低握手延迟（支持 0-RTT 快速建连）与对 UDP 流量转发的原生友好（支持 `native` 与 `quic` 两种 UDP 转发模式），非常适合对首包响应敏感的网页浏览、语音通话和联机游戏场景。

### 3. Shadowsocks-2022 与 AnyTLS：老牌专线进化与前沿探索

很多人误以为 Shadowsocks 已经过时，实际上在优质 IPLC/IEPL 内网专线和 BGP 中转机场里，轻量低开销的 SS 协议依然占据很大比重。Mihomo 完整支持 **Shadowsocks-2022**（如 `2022-blake3-aes-128-gcm`、`2022-blake3-aes-256-gcm`、`2022-blake3-chacha20-poly1305`），通过引入时间戳和独立会话密钥，彻底堵死了老版 SS 协议在抗重放攻击和协议特征上的历史短板，同时保持了极低的 CPU 加密开销，对软路由极其友好。

此外，针对近年来围绕“代理内部嵌套 TLS（TLS-in-TLS）”产生的流量特征研究，社区推出了更为轻巧的 **AnyTLS** 协议，通过灵活的填充策略规避握手与前几包长度指纹。Mihomo 同样在第一时间跟进了 AnyTLS 支持，保证用户在协议演进浪潮中永远不会掉队。

### 4. WireGuard 原生接入与 `dialer-proxy` 链式代理

Mihomo 允许直接把标准 **WireGuard** 配置（包括 Cloudflare WARP 或自建 WireGuard 节点）写进 `proxies` 列表里，像普通节点一样参与策略组测速与精细分流，不再需要装一个独立的 WireGuard 客户端去抢占全局网卡。

更强悍的是 **`dialer-proxy`（链式代理 / 前置代理）** 能力：你可以在任意一个出站节点里指定 `dialer-proxy: 某策略组或某节点名`，让发往该节点的流量先经过前置节点中转，再由目标节点落地。

在实际工程使用中，这套能力与主流机场订阅配合得天衣无缝。以节点学院 [机场综合排行榜](/airport/ranking/) 和 [品牌评测中心](/brands/) 收录的 1 至 6 名主流品牌（光年梯、极连云、快狸、速界、边缘节点、可信云）为例，这些品牌普遍同时部署了 Shadowsocks、Trojan 与 VLESS 等多协议节点池，并提供原生的 Clash/Mihomo 订阅格式。你可以直接用 Mihomo 拉取这些品牌的订阅作为高速稳定的日常主力通道；如果某项业务（例如海外金融、特定 AI 账号或跨境电商后台）对落地 IP 纯净度有极严苛的要求，只需在配置里追加一个住宅 IP 落地节点，并把它的 `dialer-proxy` 指向主力机场的策略组，就能用极低成本搭出一条“高速中转 + 纯净原生落地”的稳健双跳链路。

## 三、MRS 二进制规则集与现代路由引擎：把内存压到极致

如果你以前在 128MB 或 256MB 内存的硬路由（比如老款 MT7621 路由器）上跑过原版 Clash，一定经历过噩梦般的 **OOM（内存溢出重启）**：只要订阅里多塞了几个包含上万条广告拦截域名和国内直连域名的 YAML 规则集，内核一启动内存直接飙红，整个路由器当场死机。

导致内存爆炸的罪魁祸首，是传统文本规则集的解析开销。无论是 `yaml` 还是 `text` 格式的规则文件，内核每次启动和重载时都要把几十兆纯文本读进内存，逐行做词法切分、去除引号和注释、再在堆内存里动态构建庞大的前缀树（Trie）或基数树，期间产生的临时对象和 Go GC 内存尖峰非常恐怖。即便后来引入了 `geosite.dat` / `geoip.dat` 二进制数据库，单文件体积依然偏大且按需拆分不够灵活。

Mihomo 给出的革命性解法是 **MRS（Mihomo Rule Set）预编译二进制规则集**。

### 1. MRS 为什么这么快、这么省内存？

MRS 的核心思想是把“耗时的文本解析与树结构构建”全部前置到云端编译阶段（通常通过 GitHub Actions 每天定时将上游规则仓库编译为 `.mrs` 二进制文件）：

- **极致紧凑的二进制布局**：`.mrs` 文件内部已经按高度优化的紧凑数据结构排布完毕，并配合高效压缩，同等规模的规则集体积远小于文本 YAML。
- **毫秒级加载与极低内存峰值**：Mihomo 内核加载 `.mrs` 时无需逐行跑文本解析器，直接反序列化映射进内存匹配引擎，冷启动与规则热更新耗时从数秒骤降到毫秒级，RAM 占用直接砍掉一大半。
- **精细按需拉取**：相比动辄十几兆、包含全球冷门分类的完整 `geosite.dat`，你可以只按需订阅自己真正用得到的几个 `.mrs` 规则集（比如 `cn.mrs`、`private.mrs`、`openai.mrs`、`github.mrs`），既省磁盘空间又省流量。

### 2. 在 Mihomo 配置中实战接入 MRS 规则集

目前社区维护最稳定、更新最勤快的 MRS 上游仓库就是官方的 `MetaCubeX/meta-rules-dat`（位于 `meta` 分支下）。在 `config.yaml` 中使用 `rule-providers` 挂载 MRS 规则集非常简洁，关键在于把 `format` 设为 `mrs`，并正确匹配 `behavior`（仅支持 `domain` 或 `ipcidr` 两种高性能行为模式）：

```yaml
rule-providers:
  private_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/private.mrs"
    path: ./ruleset/private_domain.mrs
    interval: 86400

  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn_domain.mrs
    interval: 86400

  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs"
    path: ./ruleset/cn_ip.mrs
    interval: 86400

rules:
  - RULE-SET,private_domain,DIRECT
  - RULE-SET,cn_domain,DIRECT
  - RULE-SET,cn_ip,DIRECT,no-resolve
  - MATCH,🚀 节点选择
```

对于需要自行维护公司内网域名列表或私人黑名单的工程师，Mihomo 二进制程序本身就自带编译命令行工具，一行命令就能把自己的文本规则编译成 `.mrs`：
```bash
# 将 domain 类型的文本规则编译为二进制 .mrs 文件
mihomo convert-ruleset domain text my-domains.txt my-domains.mrs
```

### 3. 声明式逻辑组合规则与子规则（`AND` / `OR` / `NOT` / `SUB-RULE`）

除了 MRS 之外，Mihomo 的路由引擎还彻底淘汰了当年原版 Clash Premium 里又慢又难维护的 Python 风格 Script 脚本路由，取而代之的是原生执行效率极高的声明式逻辑组合规则：

- **屏蔽特定浏览器或应用上的 UDP 443（QUIC）流量**，迫使浏览器回退到更稳定的 TCP/TLS 代理链路：
  ```yaml
  - AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((RULE-SET,cn_ip)))),REJECT
  ```
- **精准限定特定进程只在访问海外 IP 时才走指定落地组**，访问局域网或国内依然直连：
  ```yaml
  - AND,((PROCESS-NAME,Code.exe),(NOT,((RULE-SET,cn_ip)))),🚀 开发专用组
  ```

这套路由表达式不仅清晰易读、支持任意层级嵌套，而且完全在 Go 原生代码里高速执行，几乎不产生额外解释器开销。

## 四、DNS 架构、Fake-IP 与 Sniffer 域名嗅探的协同工程

把代理内核跑起来只需要五分钟，但把代理内核调教到“国内网站全走本地高速 CDN、海外网站绝不泄露本地 DNS、开启透明代理后手机和电脑 App 零漏判”，核心功底全在 **DNS 与 Sniffer 嗅探器** 的配合上。Mihomo 在这一块的设计可以说是目前所有代理内核里工程化程度最高、可调参数最细致的。

### 1. 理清 Mihomo 的四层 DNS 职责划分

很多新手照抄网上的配置，把国内 DNS、海外 DoH 乱七八糟全塞进同一个 `nameserver` 数组里，结果触发并发抢答：国内网站被海外 DNS 解析到美国机房（看国内视频卡死），海外域名又被本地运营商抢答污染。

在 Mihomo 的现代 DNS 设计里，一定要按职责把四组 DNS 彻底拆开：

1. **`default-nameserver`（引导解析器）**：只能填纯 IP 地址（例如 `223.5.5.5`、`119.29.29.29`）。它唯一的任务就是解析后面 DoH/DoT 服务器自身的域名（比如把 `dns.alidns.com` 或 `doh.pub` 解析成 IP），不参与任何普通上网域名的解析。
2. **`proxy-server-nameserver`（代理节点域名专用解析器）**：专门用来解析机场订阅里节点服务器本身的域名。通常填入国内稳定的加密 DoH（`https://223.5.5.5/dns-query`、`https://doh.pub/dns-query`）。这一层独立出来极其关键——能彻底打破“节点域名想走代理 DNS 解析，但代理还没建连”的鸡生蛋死锁。
3. **`direct-nameserver`（直连出口解析器）**：当开启 `respect-rules: true` 后，所有命中 `DIRECT` 规则的国内域名都会交给这组国内加密 DNS 解析，确保腾讯、阿里、B 站、国内云盘和 CDN 拿到离你物理位置最近的本地边缘节点。
4. **`nameserver` + `respect-rules: true`（主解析器与规则跟随）**：开启 `respect-rules: true` 是 Mihomo 近年最具含金量的 DNS 特性之一。开启后，Mihomo 在发起对外 DNS 查询前，会先拿待解析的域名去跑一遍分流规则：命中直连就走 `direct-nameserver`；命中代理节点或策略组，DNS 查询请求本身就会穿过对应的代理通道发往海外上游（如 `https://dns.google/dns-query` 或 `https://1.1.1.1/dns-query`），彻底断绝本地运营商窥探和抢答污染的可能。如果还想对公司内网域名做特例处理，只需在 `nameserver-policy` 中单独绑定内网 DNS IP 即可。

### 2. Fake-IP 与 Redir-Host 怎么选，以及 `fake-ip-filter` 避坑

在透明代理（软路由或桌面 TUN）场景下，Mihomo 提供两种 DNS 响应模式：

- **`fake-ip` 模式（绝大多数场景首选）**：内核拦截局域网或本机的 DNS 查询，不等待漫长的远端解析，直接秒回一个 `198.18.0.1/16` 网段里的虚拟 IP，同时在内存维护映射表。等实际流量到达内核时，通过虚拟 IP 反查真实域名并执行分流，最终把域名直接交给远端代理服务器在出口端解析。优势是网页首包极快、彻底免疫本地 DNS 污染。
- **`redir-host` 模式（特定排障与强真实 IP 场景）**：内核老老实实先拿到真实 IP 返回给系统。缺点是首包延迟高、容易受本地污染干扰；只有在运行某些严格校验本机真实公网 IP 的特殊企业软件、或排查极少数与 Fake-IP 冲突的硬件设备时才需要考虑切回。

使用 `fake-ip` 时，必须把一批不能返回虚拟地址的系统与局域网域名放进 `fake-ip-filter` 白名单，否则会出现 Windows 右下角小地球显示“无 Internet 访问”、苹果设备 iCloud 同步转圈、局域网打印机失联、或者部分网游语音/联机掉线的问题。常规必加的过滤集合包括：局域网后缀（`+.lan`、`+.local`）、系统网络连通性探针（`+.msftconnecttest.com`、`+.msftncsi.com`）、NTP 时间同步域名、以及 STUN/TURN 穿透服务域名。也可以直接引用社区维护好的 `fake-ip-filter.mrs` 二进制规则集，一行配置省心省力。

### 3. Sniffer 域名嗅探器：补齐最后一块分流短板

即便 DNS 调得再完美，现代操作系统和应用程序依然有大量“绕过本地 DNS”的行为：比如 Chrome/Edge 悄悄开启了浏览器内置 DoH、Telegram 或游戏客户端直接向硬编码 IP 发起连接、或者手机上的某些 App 缓存了上次连蜂窝网络时拿到的真实 IP。这些流量直接带着纯 IP 冲进 Mihomo 时，域名规则根本无从匹配，只能被迫落入 IP 规则或兜底策略，极易导致误判。

打开 Mihomo 的 **`sniffer`** 模块后，内核会在连接建立的最初几个数据包里做轻量级协议窥探：
- 对 TCP 443 等端口解析 **TLS ClientHello** 报文中的明文 **SNI（Server Name Indication）** 扩展字段；
- 对 TCP 80 / 8080 等端口解析 **HTTP Host** 请求头；
- 对 UDP 443 端口解析 **QUIC Initial** 握手包中的 SNI。

只要成功嗅探出真实域名（配合 `parse-pure-ip: true` 与 `force-dns-mapping: true`），Mihomo 就会用这个还原出来的域名重新走一遍规则引擎，把原本漏网的纯 IP 流量精准送回正确的策略组。唯一需要注意的小坑是：像苹果推送服务（`+.push.apple.com`）、米家智能家居心跳（`Mijia Cloud`）以及部分使用非标准 TLS 握手的局域网私有协议，最好写进 `sniffer.skip-domain` 跳过嗅探，避免造成连接异常中断。

## 五、全平台部署实战：Linux 网关、OpenWrt 软路由与桌面端策略

对于普通桌面和手机用户，再次强调一句省心原则：**你完全不需要手动去 GitHub 下载 Mihomo 二进制文件**。Windows / macOS / Linux 直接装 [Clash Verge Rev](/clients/clash-verge/)，Android 装 Clash Meta for Android 或 FlClash，它们都已经内置了 Mihomo 内核并支持应用内一键更新。

真正需要直接和 Mihomo 原生二进制打交道的，是 **Linux 无头服务器、NAS 容器用户以及 OpenWrt 软路由玩家**。下面这套经过大量生产机器验证的部署规范，能帮你避开 90% 的坑。

### 1. 选对 CPU 指令集架构，避开第一步就崩溃

前往 `https://github.com/MetaCubeX/mihomo/releases` 展开编译产物列表时，很多人会被十几个 `amd64` 和 `arm` 后缀看花眼。按设备硬件对号入座即可：

- **现代 x86_64 软路由与主力 VPS**（近十年内的 Intel Core / N100 / N5105 / AMD Ryzen / EPYC，支持 AVX2 指令集）：首选 **`mihomo-linux-amd64-v3`**，编译器启用了高级向量指令优化，加解密吞吐最高。
- **老旧 x86 工控机与低配虚拟化 VPS**（如经典 J1900、N3150、老款至强或宿主机未透传 AVX 指令的 KVM 虚拟机）：务必选择 **`mihomo-linux-amd64-compatible`**（或 `v1`），保证 100% 稳定启动不报非法指令。
- **ARM64 单板机与高端硬路由**（树莓派 3B+/4/5、NanoPi R2S/R4S/R6S、香橙派、联发科 MT7981/MT7986/Filogic 820/830、高通 IPQ60xx/IPQ807x）：选择 **`mihomo-linux-arm64`**。
- **老款 32 位 ARM 与 MIPS 路由器**：按 `uname -m` 输出对应选择 `armv7`、`mips-softfloat` 或 `mipsle-softfloat`（如老款 MT7621 路由器通常为 `mipsle-softfloat`）。

### 2. Linux 服务器 systemd + Web 面板标准化部署流程

在 Ubuntu / Debian 等标准 Linux 网关或开发机上裸跑 Mihomo，用 `systemd` 托管是最干净稳定的方式：

1. 解压二进制并放到标准路径，赋予执行权限：
   ```bash
   gzip -d mihomo-linux-amd64-v3-*.gz
   sudo mv mihomo-linux-amd64-v3-* /usr/local/bin/mihomo
   sudo chmod +x /usr/local/bin/mihomo
   sudo mkdir -p /etc/mihomo
   ```
2. 把你的配置文件放到 `/etc/mihomo/config.yaml`。如果想在局域网浏览器里可视化管理节点、看实时连接和日志，在 `config.yaml` 里加上外部控制与自动拉取 Web 面板配置（推荐当前维护最活跃的 **Zashboard** 或官方 **Metacubexd**）：
   ```yaml
   external-controller: 0.0.0.0:9090
   secret: "请替换为高强度随机密码"
   external-ui: ui
   external-ui-url: "https://github.com/Zephyruso/zashboard/releases/latest/download/dist.zip"
   ```
   **安全提醒**：只要把 `external-controller` 监听在 `0.0.0.0`，就必须设置强密码 `secret`，并且通过防火墙（`ufw` / `nftables`）禁止公网访问 `9090` 端口，只允许受信任的局域网管理段访问。
3. 编写 `/etc/systemd/system/mihomo.service` 守护服务文件，限制好能力集并配置异常自动拉起（`Restart=on-failure`、`LimitNOFILE=1048576`），执行 `sudo systemctl enable --now mihomo` 即可开机自启。
4. 如果需要把这台 Linux 机器做成全屋旁路由网关，可以在 `config.yaml` 中开启 `tun` 模式（推荐 `stack: mixed`、`auto-route: true`）或配置原生 `tproxy-port` 配合 `nftables` 实现零拷贝级高性能透明代理，同时记得在 `/etc/sysctl.conf` 中开启 `net.ipv4.ip_forward = 1`。

### 3. OpenWrt 软路由生态：OpenClash 还是 Nikki？

在 OpenWrt 平台上，驱动 Mihomo 的两大主流插件各有拥趸：
- **OpenClash**：历史最悠久、教程最多、图形化选项最全。如果你已经装了 OpenClash，只需进入“插件设置 -> 版本更新”，把内核切换为 **Meta（Mihomo）** 最新稳定版即可享用全部新协议与 MRS 规则集。
- **Nikki（原 MihomoTProxy）**：专为现代 Mihomo 和 OpenWrt `fw4`（nftables）防火墙从头设计的新生代插件。代码极其精简、没有繁琐的历史兼容包袱、原生支持 TProxy 与 TUN 双模式切换，对熟悉 Mihomo YAML 配置的用户来说，运行效率和排障清爽度都非常出色。
- **ShellCrash**：如果你的路由器不是 OpenWrt（例如华硕梅林固件、小米/红米官方 SSH 破解版、群晖 NAS 或普通 Linux 开发板），用纯 Shell 脚本驱动的 ShellCrash 可以几分钟内完成 Mihomo 内核部署、定时任务与防火墙透明代理配置。

## 六、生产环境高频故障排查手册

在服务器和软路由上直接运维 Mihomo 时，遇到报错不要盲目重装，先执行 `mihomo -t -d /etc/mihomo` 做一次静态配置校验，再看 `journalctl -u mihomo -n 100` 里的原始日志，绝大多数问题都能在两分钟内定位根因。

1. **启动秒退并报错 `Illegal instruction`（核心已转储）**
   - **根因**：下载的二进制指令集版本高于设备 CPU 实际支持的微架构级别（最常见于在老款 x86 CPU 上运行 `amd64-v3`）。
   - **解决**：执行 `lscpu | grep avx2` 检查 CPU 是否支持 AVX2；若输出为空，立即换装 `mihomo-linux-amd64-compatible` 版本。
2. **首次启动卡死，日志刷屏 `GeoSite.dat / GeoIP.dat / country.mmdb download failed`**
   - **根因**：你的配置里引用了传统 `GEOIP` / `GEOSITE` 规则，Mihomo 首次运行会尝试直连 GitHub 拉取数据库，而在未接通代理的网络环境下直连 GitHub 经常超时。
   - **解决**：两个方向——一是彻底拥抱现代化，改用前文介绍的轻量 `.mrs` 规则集并配置可控的镜像前缀；二是先在有代理的电脑上手动下载 `geoip.dat`、`geosite.dat` 和 `country.mmdb`，通过 SCP 上传到 `/etc/mihomo/` 目录，再启动服务。
3. **软路由开启透明代理后，局域网设备打不开网页但能 ping 通 IP**
   - **根因**：典型 DNS 劫持链路或 `fake-ip` 未生效问题。常见于 OpenWrt 的 `dnsmasq` 与 Mihomo 的 `dns.listen` 端口冲突，或者防火墙没有把局域网设备的 53 端口请求正确转发给 Mihomo。
   - **解决**：检查 `netstat -tulnp | grep 53` 确认端口占用关系；在 Mihomo 配置里将 `dns.listen` 设为非冲突端口（如 `0.0.0.0:1053`），由 `dnsmasq` 将上游指向 `127.0.0.1#1053` 并关闭 `dnsmasq` 自身的本地缓存，或者直接通过 `nftables` 将局域网 DNS 流量定向到 Mihomo 监听端口。
4. **节点全部显示 `Timeout` 超时，但手机连同一个机场订阅完全正常**
   - **根因**：软路由或无头 Linux 机器经常因为没有主板电池或 NTP 同步失败，导致系统时间漂移超过 1 分钟。VLESS、VMess、Trojan 和 Shadowsocks-2022 等协议对客户端与服务端的时间差有严格校验，时间一歪全线握手被拒。
   - **解决**：终端输入 `date` 核对当前时间，若偏差明显，启用 `chrony` 或 `systemd-timesyncd` 同步一次网络时间即可瞬间恢复。
5. **高并发下载（如 PT/BT 或大文件拉取）时日志提示 `too many open files`**
   - **根因**：Linux 默认单进程文件描述符上限通常只有 `1024`，面对现代浏览器多连接和 BT 并发极易耗尽句柄导致新连接被拒。
   - **解决**：在 `systemd` 单元文件的 `[Service]` 段明确加入 `LimitNOFILE=1048576`，执行 `systemctl daemon-reload && systemctl restart mihomo` 彻底根治；同时务必将 BT/PT 端口或下载机 IP 设为直连，避免海量连接白白穿过代理核心。

### 4. 多机场聚合与策略组动态编排实战（`proxy-providers`）

如果你同时订阅了两到三家服务商作为“主力专线 + 备用容灾”组合——例如同时持有节点学院 [机场综合排行榜](/airport/ranking/) 中光年梯、极连云、快狸、速界、边缘节点、可信云等不同定位的订阅——传统做法是在客户端里手动来回切换配置文件。但在 Mihomo 里，你可以用一套极其优雅的原生机制 **`proxy-providers` 配合 `include-all` 与正则过滤**，把多家机场的节点自动汇总到同一份配置文件里，按地区动态编组并自动测速故障转移。

这套机制的核心逻辑分三步走：

1. **声明外部节点集合（`proxy-providers`）**：把各个机场的订阅链接分别挂在 `proxy-providers` 下，配置好 `interval`（如每 12 小时自动静默刷新一次）和 `health-check`（健康检查地址推荐 `https://www.gstatic.com/generate_204`，并显式开启 `lazy: true`，确保只有在策略组真正被流量命中时才触发后台测速，大幅节省移动设备电量与无意义的后台探针流量）。同时利用 `override.additional-prefix` 给不同机场的节点自动加上品牌前缀，防止不同机场里都叫“香港 01”的节点发生重名冲突。
2. **利用 `include-all: true` 与 `filter` / `exclude-filter` 自动按地区编组**：过去手写配置最痛苦的就是每次机场增删节点，策略组里的节点名字就得跟着手动改。在 Mihomo 里，你只需要给地区策略组加上 `include-all: true` 和一行正则过滤表达式（例如香港组写 `filter: "(?i)港|hk|hongkong|hong kong"`，美国组写 `filter: "(?i)美|us|unitedstates|united states"`，同时用 `exclude-filter` 统一剔除包含“剩余流量|套餐到期|官网|倍率”的公告类节点），内核每次拉取最新订阅时都会自动把节点分门别类塞进对应分组，真正实现零人工维护。
3. **合理组合 `url-test`、`fallback` 与 `load-balance`**：
   - 日常追求最快响应的地区组（如香港、新加坡自动组），使用 `url-test` 并设置合理的 `tolerance`（容差值，例如 `50` 毫秒）。容差值非常重要——如果设得太小，节点延迟轻微波动几毫秒就会触发频繁切换，反而导致长连接（如 SSH、在线会议、游戏房间）频繁断线重连。
   - 对出口 IP 稳定性要求极高的业务（如海外网银、AI 账号、跨境店铺），切忌用 `url-test` 或 `load-balance` 到处漂移，应使用 `select` 手动锁死单一节点，或用 `fallback` 配合较高测速间隔作为纯断线兜底。
   - 只有在批量爬虫、多线程拉取大文件且目标站点不校验会话 IP 一致性时，才建议启用 `load-balance`（负载均衡），并按需选择 `consistent-hashing`（一致性哈希，同一目标域名尽量固定走同一节点）或 `round-robin`（轮询）。

### 5. 底层性能调优：TUN 三大协议栈与 Linux TProxy 透明代理取舍

在软路由和高带宽桌面环境中，很多用户会疑惑：同样是接管全系统流量，Mihomo 提供的 **TUN 模式（`gvisor` / `system` / `mixed`）** 和 Linux 专有的 **TProxy 透明代理** 到底有什么区别，跑千兆宽带时该怎么选？

- **TUN 的三种协议栈取舍**：
  - **`system` 栈**：直接借助操作系统内核的 TCP/IP 协议栈处理数据包，吞吐量最高、CPU 占用最低，但在部分系统路由环境或复杂 NAT 穿透场景下偶尔会出现兼容性边角问题。
  - **`gvisor` 栈**：完全在用户态运行 Google 开源的 gVisor 网络栈，跨平台兼容性拉满，不挑操作系统版本，但在千兆级大流量满载时，用户态内存拷贝和 CPU 开销明显高于 `system`。
  - **`mixed` 栈（当前绝大多数桌面端与软路由默认首选）**：取长补短的黄金折中——TCP 流量走高速的 `system` 栈扛住大文件下载和高清视频吞吐，UDP 流量走兼容性极佳的 `gvisor` 栈处理 QUIC、游戏和语音，兼顾了速度与稳定。
- **Linux 网关的终极形态：TProxy + nftables**：如果你在 x86 软路由（如 N100）或 ARM64 单板机（如 R4S/R6S）上追求极致转发性能，**原生 TProxy 透明代理通常比 TUN 模式更胜一筹**。TUN 模式需要把数据包在内核态与用户态虚拟网卡设备之间反复拷贝封装，而 TProxy 直接在 Linux 内核 Netfilter/nftables 钩子层完成透明劫持并交给 Mihomo 监听端口，省去了虚拟网卡封装损耗，在千兆甚至 2.5G 局域网满速转发时 CPU 占用显著更低。这也是 OpenWrt 新兴插件 Nikki 默认力推 TProxy 模式的根本原因。
- **持久化状态与连接保活细节**：在生产级 `config.yaml` 里，强烈建议在 `profile` 区块显式开启 `store-selected: true` 和 `store-fake-ip: true`。前者保证路由器或电脑重启后，你手动选好的各个策略组节点不会全部重置回第一个默认项；后者把 Fake-IP 的域名映射表持久化到缓存数据库，避免重启内核的瞬间，浏览器和手机里缓存了旧 `198.18.0.x` 地址的连接全部报废。同时，开启 `tcp-concurrent: true` 与合理的 `keep-alive-interval`（例如 `15` 至 `30` 秒），既能加速多 IP 域名建连，又能防止移动网络或家用光猫 NAT 表老化提前掐断空闲长连接。

### 6. IPv6 双栈分流策略与安全加固底线

如今国内家庭宽带和校园网基本已经普及了原生 IPv6 地址，这在给直连带来便利的同时，也成了很多 Mihomo 用户“明明开了代理却泄露真实地址”或者“海外网页半天打不开”的隐蔽雷区。

在 Mihomo 配置里处理 IPv6 遵循一条非常务实的工程原则：**先确认你的出口代理节点与上游机场是否完整支持 IPv6 转发，再决定是否放开全局 IPv6**。
- 如果你使用的机场节点以 IPv4 出口为主（或者部分落地节点未配置 IPv6 出口），而在 Mihomo 的 `dns` 中开启了 `ipv6: true`，局域网设备就可能拿到海外网站的 AAAA 记录并试图通过本地宽带的原生 IPv6 直连出去，轻则撞墙超时卡顿数秒才回退到 IPv4，重则直接绕过代理规则造成 IP 泄露。在这种环境下，最稳妥的做法是在 Mihomo 顶层及 `dns` 区块里明确将 `ipv6` 设为 `false`，或者在软路由侧仅对国内直连流量放行 IPv6，让海外代理流量彻底走干净可控的 IPv4 隧道。
- 相反，如果你明确在使用支持双栈出站的高规格线路或自建 IPv6 落地节点，并且需要访问纯 IPv6 资源（如部分高校科研网或特定 PT 站），再将 `ipv6: true` 打开，并确保 `rules` 与 `.mrs` 规则集同时覆盖 IPv6 的国内段与保留段，避免出现“IPv4 走了代理、IPv6 却裸奔直连”的分裂状态。

最后是常被软路由和服务器玩家忽视的**安全加固三条底线**：第一，无论是在局域网 NAS 还是云端 VPS 上运行 Mihomo，只要 `external-controller` 监听地址不是纯本地 `127.0.0.1`，就必须设置高强度随机 `secret`，并且绝不把 `9090` 管理端口暴露在公网防火墙之外——一旦控制端口裸奔，攻击者可以直接通过 REST API 篡改你的节点、读取你的订阅配置文件甚至把你的服务器当跳板；第二，如果开启了 `allow-lan: true` 供全家设备共享代理，在校园网、合租公寓或公司办公网等非完全可信局域网内，务必配置 `authentication` 用户名密码或用 `lan-allowed-ips` 严格限定白名单网段；第三，定期核查外部 `rule-providers` 与 `external-ui-url` 的来源仓库，只使用官方 `MetaCubeX` 或广受社区审计的开源镜像，防止恶意第三方规则集暗中劫持关键域名路由。

## 七、Mihomo vs sing-box：2026 两大开源核心深度横评与选型结论

走到 2026 年，代理内核的江湖格局非常清晰：**Mihomo** 与 SagerNet 主导的 **[sing-box](/clients/sing-box/)** 共同构成开源世界的双子星。两者都采用 Go 语言编写，都几乎覆盖了全部前沿协议，也都各自拥有高性能二进制规则集（`.mrs` 对 `.srs`）。但它们在设计哲学、配置体验与生态重心上存在本质差异，选错方向往往意味着多花十倍的折腾时间。

| 核心对比维度 | Mihomo (原 Clash.Meta) | sing-box (SagerNet) |
| :--- | :--- | :--- |
| **配置文件格式** | YAML（人类可读性强，原生支持注释与锚点复用） | JSON（结构严格，极适合程序与自动化模板生成，无原生注释） |
| **版本语法稳定性** | 极高（非常重视向下兼容，老配置升级内核通常无缝平滑） | 偏激进（大版本迭代时常废弃旧字段、重构规则语法，需跟进迁移） |
| **机场原生订阅开箱率** | **行业绝对第一**（99% 机场默认优先提供 Clash/Mihomo 订阅） | 高（主流机场已广泛跟进，但部分中小机场仍需借助转换器） |
| **规则集与低内存表现** | 优秀（`.mrs` 规则集已大幅压低内存，轻松胜任主流软路由） | **极佳**（从零设计的通用平台架构，极低内存嵌入式设备优势突出） |
| **官方与社区客户端生态** | 第三方社区百花齐放（Clash Verge Rev、FlClash、OpenClash、Nikki） | 官方亲儿子全平台统一（iOS SFI / Android SFA / macOS SFM） |
| **服务端与多入站能力** | 偏重客户端与透明代理网关场景 | 客户端与服务端一体化通用平台，既能当客户端也能当多协议服务端 |

### 工程选型结论

- **优先选择 Mihomo 的场景**：
  1. 你是绝大多数日常机场订阅用户，希望把节点学院 [机场综合排行榜](/airport/ranking/) 里光年梯、极连云、快狸、速界、边缘节点、可信云等主流品牌的订阅复制进来就能开箱即用，不想每次核心大版本升级都去重构一遍配置文件语法。
  2. 你在桌面端深度依赖 [Clash Verge Rev](/clients/clash-verge/) 的 Merge/Script 覆写体验，在苹果生态使用 [Stash](/clients/stash/)，或者在家庭软路由上运行 OpenClash / Nikki，需要一套统一、可读性高且注释友好的 YAML 规则体系贯穿所有设备。
- **优先考虑 sing-box 的场景**：
  1. 你习惯用脚本、模板引擎或 Sub-Store 全自动生成配置，极其偏爱严格无歧义的 JSON 结构与官方直出的全平台客户端（SFI/SFA/SFM）。
  2. 你需要在内存极其捉襟见肘的超低配硬路由上压榨每一兆 RAM，或者希望用同一套二进制核心同时承担自建 VPS 服务端（多协议入站）与本地客户端职责。

在 2026 年的代理技术版图里，Mihomo 早已不是原版 Clash 的“平替”，而是凭全开源协议栈、`.mrs` 二进制规则引擎与精细化 DNS/Sniffer 架构完成全面超越的现代基础设施。无论你是通过桌面 GUI 间接享受它的红利，还是在 Linux 与软路由上亲手编排每一条 YAML 规则，吃透 Mihomo 这套核心逻辑，就能在未来很长一段时间里从容应对各种复杂的网络环境变化。

---
title: "Clash 原版内核完全指南：历史演进、停更始末、安全避坑与 2026 迁移方案"
description: "从工程视角复盘 Dreamacro 原版 Clash 内核的技术架构、开源版与 Premium 闭源版的演进脉络、2023 年底归档删库始末，深度剖析旧版内核在 2026 年失效的底层原因、仿冒下载站安全风险以及全平台平滑迁移至 Mihomo 与 Clash Verge Rev 的实操路线。"
routePath: "/clients/clash/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "由开发者 Dreamacro 编写的原版 Clash 内核（包括 GPL-3.0 开源版与闭源免费分发版 Clash Premium）已于 2023 年 11 月初正式停止维护并从 GitHub 删库。截至 2026 年，原版 Clash 不支持 VLESS Reality、Hysteria2、TUIC v5、Shadowsocks-2022 与 AnyTLS 等现代传输协议，也没有任何安全补丁维护。切勿从搜索引擎里的第三方下载站或网盘获取所谓“原版复活包”，应直接迁移至社区继任内核 Mihomo（原 Clash.Meta）以及 Clash Verge Rev、Stash 等活跃客户端。"
keyTakeaways:
  - "狭义的 Clash 是 Dreamacro 用 Go 语言编写的无界面命令行代理内核，CFW、ClashX、CFA 只是围绕它构建的图形外壳。"
  - "原版 Clash 凭借声明式 YAML、多维策略组与 Fake-IP 机制奠定了现代规则代理的行业标准，但在 2023 年 11 月已彻底退出历史舞台。"
  - "2026 年主流机场订阅普遍启用 VLESS Reality、Hysteria2 与 .mrs 二进制规则集，强行用原版内核解析会直接报错或丢弃大量可用节点。"
  - "原版删库后搜索引擎涌现大量高仿官网，分发捆绑剪贴板劫持木马与窃密程序的安装包，所有替代客户端必须认准官方 GitHub 开源仓库。"
  - "Mihomo 在配置语法上高度向下兼容原版 Clash YAML，配合 Clash Verge Rev 的覆写机制，老用户几乎可以零成本完成迁移。"
keywords:
  - "Clash"
  - "Clash 原版"
  - "Dreamacro Clash"
  - "Clash 删库"
  - "Clash 停更"
  - "Clash 替代方案"
  - "Mihomo 迁移"
  - "Clash Verge Rev"
updatedAt: "2026-12-05"
readingMinutes: 26
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "现在还能继续使用以前硬盘里备份的原版 Clash 内核吗？"
    answer: "强烈不建议。首先是协议代差问题，当前主流服务商已普遍部署 VLESS Reality、Hysteria2 或 Shadowsocks-2022 节点，原版内核无法解析这些字段，导入订阅时会直接报错或悄悄丢弃节点；其次是安全风险，原版内核和当年配套的旧版 GUI 已经多年没有安全更新，依赖库（如旧版 Electron、Go 标准库 TLS 栈）存在大量公开漏洞。"
  - question: "以前在原版 Clash 里用的机场订阅链接，可以直接导入 Mihomo 或 Clash Verge Rev 吗？"
    answer: "可以。Mihomo 内核对原版 Clash 的 YAML 语法保持了极高的向下兼容性。只要你的订阅本身仍在有效期内，直接把链接粘贴到 Clash Verge Rev、FlClash 或 Stash 中即可正常拉取，甚至会因为客户端携带了现代 User-Agent 而自动解锁服务商下发的新协议节点。"
  - question: "原版 Clash 开源版和当年的 Clash Premium 有什么区别？"
    answer: "开源版采用 GPL-3.0 协议，仅提供基础的规则匹配与 Shadowsocks、VMess、Trojan 等协议支持；闭源免费的 Clash Premium 则是当年作者单独维护的二进制发行版，独家内置了 TUN 虚拟网卡、Rule Providers 外部规则集、Script 脚本路由和 GeoIP 扩展。2023 年底两者同步停更，现在这些高级能力已全部由完全开源的 Mihomo 原生实现并大幅超越。"
  - question: "搜索引擎排在前面的 clash-for-windows.com、clashforwindows.org 或 clash.dev 下载站可信吗？"
    answer: "一律不要信任。原版 Clash 与 CFW 删库后，大量黑产团队抢注近似域名并做 SEO 竞价排名，页面伪装成“2026 官方中文最新版”，实际提供的安装包往往被植入了剪贴板加密货币地址替换木马、浏览器凭证窃取程序或静默后台代理。获取客户端只认准官方 GitHub 仓库。"
  - question: "卸载旧版 Clash 客户端后整个电脑都断网了怎么恢复？"
    answer: "这是因为卸载前没有关闭“系统代理（System Proxy）”，操作系统仍然把所有网页请求发往已经关闭的本地端口（通常是 127.0.0.1:7890）。Windows 用户打开“设置 -> 网络和 Internet -> 代理”，手动关闭“使用代理服务器”即可立刻恢复；macOS 用户则在“系统设置 -> 网络 -> 对应网卡 -> 代理”中取消勾选网页代理、安全网页代理和 SOCKS 代理。"
references:
  - label: "MetaCubeX / mihomo 官方仓库"
    note: "Clash 生态当前的事实标准开源继任内核，向下兼容原版 YAML 并支持全套现代传输协议与 MRS 规则集。"
    url: "https://github.com/MetaCubeX/mihomo"
  - label: "Clash Verge Rev 官方仓库"
    note: "桌面端主流社区继任 GUI，基于 Tauri + Rust 构建并内置 Mihomo 内核，支持 Windows / macOS / Linux。"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "MetaCubeX 官方知识库（Mihomo Wiki）"
    note: "Mihomo 内核的完整配置手册，包含从原版 Clash 迁移时的字段变更与废弃项说明。"
    url: "https://wiki.metacubex.one/"
relatedPaths:
  - "/clients/clash-meta/"
  - "/clients/clash-verge/"
  - "/clients/clash-for-windows/"
  - "/clients/sing-box/"
  - "/airport/ranking/"
featuredOnHome: false
homeOrder: 20
---

## 一、先理清一个根深蒂固的误区：原版 Clash 到底是什么？

在日常交流、论坛求助甚至很多机场的帮助文档里，“Clash”这个词经常被混为一谈。新手口中的“我装了个 Clash”，可能指的是 Windows 上的 Clash for Windows（CFW），也可能是 macOS 上的 ClashX，或者是 Android 手机上的 Clash for Android（CFA）。但如果从软件工程的视角把这套体系拆开看，**狭义的原版 Clash 根本不是一款带界面的桌面软件，而是由开发者 Dreamacro 使用 Go 语言编写的跨平台命令行代理内核（Proxy Core）**。

这种“内核与外壳分离”的架构，是理解整个 Clash 生态生死演变的钥匙。内核本身只有一个几十兆的二进制可执行文件，启动后不弹窗、没有托盘图标，只负责读取本地的 `config.yaml`，在指定端口（默认混合端口 `7890`）监听流量、执行规则匹配、建立加密隧道，同时通过 `external-controller`（默认 `127.0.0.1:9090`）暴露一组 RESTful HTTP API 和 WebSocket 日志流。我们在屏幕上看到的节点卡片、延迟测速按钮、流量折线图和系统代理开关，全都是第三方图形界面（GUI）调用这组本地接口画出来的壳子。

为什么一套无界面的命令行内核，能在短短几年内统一中文跨境网络工具的半壁江山？把时间拨回到 2018 年之前，就能体会它带来的代际跨越。

在 Clash 出现以前，桌面端主流方案是 Shadowsocks 客户端配合 PAC（Proxy Auto-Config）自动代理脚本。PAC 的本质是一段运行在浏览器或系统代理层里的 JavaScript 函数，里面塞着一份靠人工维护的 `gfwlist` 域名表。这套机制在纯 HTTP/HTTPS 网页时代勉强够用，但到了移动互联网与现代开发环境里，缺陷暴露无遗：

1. **无法覆盖非浏览器流量**：终端里的 `git`、`curl`、`pip`、游戏客户端以及走 UDP 协议的语音和视频通话，压根不理会 PAC 脚本。用户要么切到全局模式导致国内网站和局域网全部绕路，要么在每个软件里单独手配 SOCKS5 代理，维护成本极高。
2. **DNS 污染导致分流反复失效**：本地运营商的明文 UDP 53 端口极易返回被污染的虚假 IP，而传统客户端缺乏内置的加密 DNS 分流架构，经常出现“明明域名在直连表里却解析到海外黑洞 IP”或者“代理域名在本地先触发了一次污染查询”的尴尬。
3. **节点管理停留在手工切换阶段**：多地区节点需要用户肉眼盯着列表手动点选，一旦某条香港或日本线路在晚高峰波动，或者看流媒体需要切到新加坡、用开发工具需要切到美国，就得反复切全局节点，根本谈不上按业务维度自动调度。

原版 Clash 用三项极其克制但切中要害的工程设计，把这些问题一次性打包解决了：

- **声明式 YAML 配置范式**：把端口配置、DNS 逻辑、节点清单（`proxies`）、策略组（`proxy-groups`）和分流规则（`rules`）全部收束到一份结构清晰的 YAML 文件中。人类能直接看懂、能加注释，机场面板后端也能用极低的开发成本动态拼装。从此“复制订阅链接 -> 一键导入 Clash”成了整个行业的通用语言。
- **多维策略组与自动化调度**：通过 `select`（手动选择）、`url-test`（按 HTTP 204 延迟自动择优）、`fallback`（按顺序故障转移）和 `load-balance`（负载均衡）四种基础策略组的嵌套组合，普通用户也能用一份配置同时实现“日常网页走自动测速组、流媒体走指定地区组、办公直连走 DIRECT、广告域名直接 REJECT”。
- **内置 DNS 引擎与 Fake-IP 机制**：这是原版 Clash 在体验上最让人惊艳的杀手锏。在传统 Redir-Host 模式下，客户端必须先拿到真实 IP 才能判断归属地，首包延迟高且容易撞上本地 DNS 污染。Fake-IP 模式则干脆由 Clash 内置 DNS 拦截解析请求，立即向操作系统返回一个保留地址段（通常是 `198.18.0.1/16`）内的虚拟 IP，同时在内存里记录“虚拟 IP <-> 原始域名”的映射表。等应用程序的 TCP/UDP 流量真正发到内核时，Clash 根据映射表瞬间还原出原始域名进行规则匹配，既把本地解析延迟压到近乎为零，又把真正的远程 DNS 解析推迟到了代理出口端执行。

正是这三板斧，让 Dreamacro 的原版 Clash 从一个极客玩具成长为事实上的行业基础设施。

## 二、开源版与闭源 Premium 的双轨史，以及 2023 年底删库始末

很多后来入坑的用户并不清楚，原版 Clash 在历史上其实长期存在两条并行分支：**开源核心版（Clash Core）** 与 **闭源免费版（Clash Premium）**。这段双轨制历史，直接埋下了后来社区分裂与重构的伏笔。

早期的 Clash 开源版采用 GPL-3.0 协议，代码完全透明，但它只提供基础功能。随着用户对透明代理、游戏加速和大规模规则集的需求爆发，Dreamacro 选择把最核心的进阶能力放进了不开源、但免费提供预编译二进制文件的 **Clash Premium** 分支里。当年 Premium 版独家垄断的关键特性包括：

- **TUN 虚拟网卡模式**：能够在操作系统三层网络栈直接创建虚拟网卡接管全部 TCP/UDP 流量，是解决命令行工具、游戏客户端和 UWP 应用不走系统代理的终极方案。
- **Rule Providers（外部规则集）**：允许把动辄几千上万条的规则拆分到外部托管文件里按周期自动拉取更新，避免把几百 KB 的规则硬塞进主配置文件。
- **Script 与 Shortcuts 逻辑路由**：支持用 Python 风格表达式编写复杂的条件组合规则（例如“目标端口为 443 且进程名为 Chrome 且非国内 IP”）。
- **Tracing 性能追踪与扩展 GeoIP 支持**。

双轨制在很长一段时间内运转良好，毕竟 CFW、ClashX Pro 等主流桌面客户端都直接内置了 Premium 内核，普通用户用起来毫无感知。但从工程社区的健康度来看，这种模式隐含着两个致命隐患：一是**单点依赖过重**，核心高级功能的源码掌握在极少数人手里，社区既无法审计代码，也无法在协议演进滞后时自己提 PR 修补；二是**协议策略极其保守**，面对 2022 至 2023 年间兴起的 VLESS、XTLS-Vision、Reality、Hysteria 等新型抗干扰协议，原版内核出于代码洁癖和设计哲学考量，始终拒绝合入。

正是在这种背景下，社区衍生分支 **Clash.Meta** 悄然崛起。它基于开源版 Clash 二次开发，把 Premium 闭源的 TUN、Rule Providers 等能力全部用开源代码重写了一遍，并大刀阔斧地接入了 VLESS、Hysteria、TUIC、WireGuard 等新协议。

真正的转折点发生在 **2023 年 11 月初**。整个事件的发展速度远远超出大多数人的预料，几乎在一周之内完成了行业洗牌：

1. **2023 年 11 月 2 日**，Windows 端装机量最大的图形客户端 **Clash for Windows（CFW）** 的作者 Fndroid 突然宣布停止更新，并迅速清空、删除了 GitHub 主仓库。
2. **随后极短时间内**，原版内核作者 Dreamacro 将 **Clash 开源主仓库归档并删除**，同时下线了 Clash Premium 的所有发布页与二进制归档。
3. **多米诺骨牌效应随即爆发**：macOS 端的 **ClashX / ClashX Pro**、Android 端的 **Clash for Android（CFA）**、以及原版 **Clash Verge** 等一批直接绑定原版命名与内核的项目，在几天内陆续宣布停更、删库或归档。

当时中文互联网上一度流传“Clash 彻底死了、代理工具要倒退十年”的恐慌言论。但站在 2026 年回头复盘，2023 年 11 月的删库潮并不是规则代理生态的终结，反而是一次彻底的“去中心化出清”。因为代码早已在社区分支中完成了全开源接力：Clash.Meta 迅速更名为 **Mihomo**（仓库迁至 `MetaCubeX/mihomo`），剥离了原版历史包袱；原版 Clash Verge 由社区接手重启为 **Clash Verge Rev**；路由器端的 OpenClash 与新兴的 Nikki、ShellCrash 全面转向 Mihomo 内核；而另一条技术路线上的 **sing-box** 也在同一时期加速成熟。

换句话说，原版 Clash 的肉身在 2023 年底已经入土为安，而它的配置思想和生态遗产，已经完整继承到了以 Mihomo 为代表的现代开源体系里。

## 三、技术拆解：为什么 2026 年继续死守原版 Clash 会处处碰壁？

时至今日，依然有不少老用户在贴吧、电报群或者工单里问：“我电脑里还留着 2023 年备份的 Clash for Windows 和原版 Premium 内核，平时好像还能凑合打开网页，真的有必要换吗？”

作为一线折腾过无数配置文件和抓包日志的工程师，答案非常明确：**不是“建不建议换”，而是原版内核在 2026 年的真实网络环境里已经属于实质性残废状态**。即便你手里还握着老版本安装包，继续运行它会立刻撞上四堵硬墙。

### 1. 协议代差：现代机场的核心节点它根本认不出来

2023 年之前的机场，主力协议还是 Shadowsocks（AEAD 加密）、VMess 和 Trojan。但这套老三样在面对持续升级的流量特征识别与主动探测时，抗封锁成本和运维风险都在走高。到了 2025—2026 年，无论是主打高稳定专线中转的头部服务商，还是强调性价比的直连或边缘中转方案，协议栈都已经完成了全面换代：

- **VLESS + XTLS-Vision + Reality**：彻底省去自签或购买证书的烦恼，直接借用真实大站的 TLS 指纹完成无特征伪装，已经成为当前最主流的 TCP 抗干扰协议。
- **Hysteria2 与 TUIC v5**：基于 QUIC/UDP 架构的现代传输协议，配合拥塞控制算法与端口跳跃（Port Hopping），在晚高峰跨国高丢包链路上表现远胜传统 TCP 隧道。
- **Shadowsocks-2022**：修复了旧版 SS 协议在抗重放攻击与加密套件上的历史短板，被大量中转专线重新启用。
- **AnyTLS**：针对现代 TLS 嵌套特征（TLS-in-TLS）进行优化的新兴轻量化传输方案，在不少前沿节点池中已经落地。

而原版 Clash（含最终版 Premium）的协议支持永远定格在了 2023 年：它对上述新协议**一个都不原生支持**。当你把现代机场的订阅链接塞进原版 Clash 时，内核解析器读到 `type: vless`、`type: hysteria2`、`reality-opts` 或 `cipher: 2022-blake3-aes-128-gcm` 时，轻则把这些主力节点全部静默丢弃，导致你列表里只剩寥寥几个老旧备用节点；重则直接抛出 YAML 解析异常，整个配置文件加载失败，直接断网。

比如在节点学院 [机场综合排行榜](/airport/ranking/) 和 [品牌评测中心](/brands/) 收录的 1 至 6 名主流品牌（光年梯、极连云、快狸、速界、边缘节点、可信云）中，各家普遍同时提供 Shadowsocks、Trojan 与 VLESS 等多协议混合节点池，并根据客户端能力下发适配的规则模板。如果你用停更三年的原版内核去拉取这些服务商的订阅，要么彻底错失 VLESS 等新协议节点的可用性，要么在订阅自动更新后直接触发语法报错。

### 2. 规则引擎性能瓶颈与格式断代

现代网络的分流复杂度比五年前高了不止一个量级：除了常规的国内外分流，用户还要精细区分 AI 服务（OpenAI、Claude、Gemini、Perplexity）、各区流媒体（Netflix、Disney+、YouTube、TikTok）、代码托管与容器镜像源（GitHub、Docker Hub、npm）、游戏联机平台以及本地局域网段。

原版 Clash 的规则引擎依赖纯文本 YAML 或传统 `.list` 文件加载，在内存里构建基础的前缀树与线性遍历结构。一旦规则条目突破两三万条，原版内核不仅启动解析慢、冷启动耗时拉长，在内存受限的路由器或轻薄本上还会吃掉惊人的 RAM。

为了解决这个问题，现代内核早已转向预编译的二进制规则集——Mihomo 推出了 **`.mrs`（Mihomo Rule Set）**，sing-box 推出了 **`.srs`**。现在很多机场下发的默认订阅模板里，已经把 `rule-providers` 的格式直接切成了 `format: mrs`。原版 Clash 根本不认识 `format: mrs` 字段，一旦拉取这类配置就会立刻卡死在规则初始化阶段。

### 3. 缺乏现代 Sniffer 域名嗅探与精细化 DNS 隔离

在 2026 年的浏览器和移动应用生态里，HTTP/3（QUIC）、应用内置 DoH（如 Chrome/Firefox 默认开启的安全 DNS）以及硬编码 IP 直连非常普遍。如果客户端只靠传统的域名规则匹配，经常会出现“应用自己绕过本地 DNS 拿到了 IP，流量进入内核时只剩下纯 IP 地址，结果命中了错误的 IP 规则或者被迫走了默认兜底组”的现象。

现代 Mihomo 内核内置了完整的 **Sniffer 域名嗅探器**，可以在流量握手阶段从 TLS ClientHello 的 SNI 字段或 HTTP Host 里实时反推真实域名，再送回规则引擎重新判定；同时支持 `respect-rules` 和 `nameserver-policy` 让 DNS 查询本身也严格走分流链路，彻底杜绝 DNS 泄露。原版 Clash 既没有完善的开源 Sniffer，也不具备现代化的 DNS 分流策略，在访问风控极严的 AI 平台或金融类服务时，很容易因为 DNS 出口与代理出口地区不一致而触发风控拦截。

### 4. 安全补丁归零与历史组件漏洞

原版内核和老版本 GUI 停更已经超过三年，这意味着：
- 底层 Go 语言运行时、加密库（`crypto/tls`）以及当年 Electron 客户端内置的古老 Chromium 内核存在大量已公开的高危 CVE 漏洞，永远不会再有修复补丁。
- 早期部分旧版 GUI 曾暴露过远程代码执行（RCE）或恶意配置文件 XSS 注入漏洞——只要用户不小心导入了一个构造恶意的第三方订阅 YAML，攻击者就能在本地执行任意系统命令。

继续在主力工作电脑上运行一套停更三年的网络底层软件，无异于把操作系统的网络大门敞开在公网上。

| 失效维度 | 原版 Clash (2023 最终版) 真实表现 | 现代 Mihomo 内核表现 |
| :--- | :--- | :--- |
| **现代协议解析** | 不支持 VLESS Reality / Hy2 / TUIC / SS-2022 / AnyTLS，导入即报错或丢节点 | 全协议原生支持，紧跟上游标准持续迭代 |
| **规则集加载** | 仅支持文本/YAML，无法识别 `.mrs` 二进制规则集，大规则表内存飙升 | 原生支持 `.mrs` 二进制规则集，毫秒级加载，低内存占用 |
| **域名嗅探与防泄漏** | 缺乏完整 Sniffer，容易被应用内置 DoH 或纯 IP 请求绕过规则 | 内置 TLS/HTTP/QUIC 嗅探与 `respect-rules` 精细 DNS 隔离 |
| **系统适配与安全** | 停止更新超三年，存在已知依赖漏洞，新系统（Win11 新版/macOS 新版）兼容性差 | 活跃社区维护，及时跟进新版操作系统网卡驱动与安全补丁 |

## 四、高仿官网与“原版复活包”：删库潮后最凶险的安全陷阱

原版 Clash 和 CFW 删库后，留下的巨大搜索流量真空并没有消失，反而成了网络黑产眼里的肥肉。如果你现在打开任意搜索引擎，输入“Clash 下载”、“Clash for Windows 官网”或者“Clash 2026 中文最新版”，排在首页前几条的结果里，有相当一部分都是精心伪装的**高仿钓鱼站点**。

这些站点通常把域名起得极其逼真，比如带有 `clash-for-windows`、`clashverge`、`clash-download`、`clash.dev` 等字样的各类 `.com` / `.org` / `.net` / `.cc` 组合。打开网页后，UI 甚至做得比开源项目原本的 README 还要精致，配有中文图文教程、高速网盘直链和“绿色免安装汉化版”字样。但一旦你下载并双击运行了里面的 `.exe` 或 `.dmg`，等待你的往往不是顺畅的跨境网络，而是隐蔽的资产收割。

过去两年安全社区分析过的仿冒 Clash 投毒样本，主要有四类高频作案手法：

1. **剪贴板劫持木马（Clipper）**：程序在后台静默驻留，实时监控你的系统剪贴板。只要你复制了比特币、以太坊、USDT（TRC20/ERC20）等加密货币钱包地址，木马会在毫秒内将其偷偷替换成外观首尾相似的攻击者地址。很多用户转账确认前只扫了一眼开头和结尾，资金转出后彻底无法追回。
2. **凭证与密钥窃密（InfoStealer）**：这类恶意安装包会在你正常上网的表象下，悄悄打包读取 Chrome/Edge/Firefox 浏览器保存的密码和 Cookie、Telegram Desktop 的 `tdata` 登录会话目录、本地 `~/.ssh` 私钥文件以及各类云厂商 CLI 凭证，再通过加密通道回传到远程控制端。
3. **静默挂载恶意流量与广告劫持**：部分二次打包的安装包表面上确实内置了代理内核，能让你正常导入机场订阅，但它在底层偷偷改写了本地分流规则，将电商、金融或搜索流量劫持到攻击者控制的中间人服务器，或者把你的电脑变成住宅代理肉鸡池的一部分对外出租带宽。
4. **“原版复活整合包”诱导付费**：另一些灰产站倒不至于直接下毒，而是把开源免费的 Mihomo 或 Clash Verge Rev 换个皮肤、去掉版权声明，包装成“独家复活版 Clash”，再捆绑高价劣质机场或弹出强制付费会员墙。

想要彻底避开这些坑，只需要死守三条铁律：

- **第一，只认准官方 GitHub 开源仓库的 Releases 页面**。任何没有公开源码、没有 GitHub Actions 公开构建记录、只靠百度/必应/Google 广告位或第三方软件下载站分发的安装包，一律视为不可信。记住两个最常用的核心源：内核认准 `https://github.com/MetaCubeX/mihomo`，桌面端主力 GUI 认准 `https://github.com/clash-verge-rev/clash-verge-rev`。
- **第二，养成核对文件校验值（SHA256）的习惯**。如果你因为网络环境限制，不得不通过朋友传文件或者镜像站中转下载安装包，务必回到 GitHub 官方 Release 页面查看官方公布的 `SHA256` 校验值，并在本地终端用命令比对（Windows PowerShell 执行 `Get-FileHash 安装包路径 -Algorithm SHA256`，macOS/Linux 执行 `shasum -a 256 安装包路径`），哪怕有一位字符对不上，立刻删除。
- **第三，警惕一切“群文件里的绿色优化版”**。哪怕是在某些机场的用户交流群里，如果有人自发上传来历不明的“去广告精简版”、“内置永久免费节点版”，也绝对不要直接运行。正规服务商（例如节点学院 [品牌评测中心](/brands/) 中的光年梯、极连云、快狸、速界、边缘节点、可信云等头部品牌）在用户后台提供客户端指引时，通常会直接指向官方开源发布页或提供可验证来源的镜像，不会诱导用户运行来历不明的魔改二进制。

## 五、2026 全平台平滑迁移路线图：从原版 Clash 到现代生态

告别原版 Clash 并不需要推倒重来。得益于社区继任者对 YAML 语法的高度兼容，只要按部就班执行下面这套标准化迁移流程，绝大多数人可以在 15 分钟内完成全设备切换，而且不会丢失自己攒了多年的自定义分流规则。

### 第一步：按设备平台锁定活跃继任客户端

不同操作系统下，原版 Clash 家族都有极其成熟的开源或原生继任方案，按需对号入座即可：

- **Windows / macOS / Linux 桌面端**：首选 [Clash Verge Rev](/clients/clash-verge/)。它用 Tauri + Rust 重写了整个客户端，彻底告别了当年 CFW（Electron）动辄吃掉三四百兆内存的毛病，默认内置 Mihomo 稳定版与 Alpha 双内核切换，原生支持简体中文、TUN 服务模式、WebDAV 云同步以及图形化覆写配置。如果你同时需要折腾 Xray 裸节点或者习惯 Base64 节点列表管理，也可以搭配 [v2rayN](/clients/v2rayn/) 使用。
- **Android 移动端**：原版 Clash for Android 停更后，最平滑的替代品是同源的 **Clash Meta for Android（CMFA）** 或跨平台新秀 **FlClash**（Flutter 界面 + Mihomo 内核，桌面与手机交互高度统一）。如果你对规则分流要求偏轻量，或者想尝试另一套核心生态，[v2rayNG](/clients/v2rayng/) 和 [sing-box (SFA)](/clients/sing-box/) 也是非常稳健的选择。
- **iOS / iPadOS / macOS / tvOS 苹果生态**：如果你希望在 iPhone 和 Mac 上原汁原味地复用 Clash YAML 配置、策略组和覆写脚本，[Stash](/clients/stash/) 是最贴合 Clash 习惯的选择，且支持 iCloud 跨设备同步；如果追求通用性、一次买断全协议通吃且上手门槛最低，[Shadowrocket](/clients/shadowrocket/) 依然是 iOS 端常青树。
- **OpenWrt 软路由与 Linux 网关**：如果你在软路由上跑着 OpenClash，不需要卸载重装整套插件，只需要在插件设置里把运行内核从早已停止更新的原版/Premium 内核切换为最新版的 [Mihomo（Meta）内核](/clients/clash-meta/) 即可；如果是新部署软路由透明代理，直接选用专为 Mihomo 打造的 **Nikki**（原 MihomoTProxy）或轻量脚本 **ShellCrash**，配置更清爽、资源占用更低。

### 第二步：无损导出旧配置与自定义规则

很多老用户迟迟不肯换客户端，是因为以前在原版 Clash 里费劲调教过一堆个性化规则——比如公司内网 ERP 域名直连、私有 GitLab 服务器不走代理、特定 AI 服务指定美国节点、或者自建了本地 DNS 映射。直接卸载旧软件确实容易把这些心血弄丢，所以在动手前先做一次规范备份：

1. 打开旧版客户端的配置目录（例如老 CFW 在 `C:\Users\<用户名>\.config\clash\profiles`），把里面你自己手改过的 YAML 文件，或者当年写在 CFW `Mixin` / `Parsers` 里的自定义片段，全部复制保存到一个独立的纯文本备忘文件里。
2. 重点只提取三类真正有价值的个人资产：
   - **自定义 `rules` 条目**（如 `DOMAIN-SUFFIX,corp.example.com,DIRECT`、`IP-CIDR,10.20.0.0/16,DIRECT`）。
   - **特定 `dns` 映射或 `fake-ip-filter` 白名单**（比如某些内网 NAS 域名、特定网游反作弊域名）。
   - **自建落地节点片段**（如果以前在机场订阅之外自己手动加过自建 VPS 的链式落地节点）。
3. **不要**把整个 2023 年的老 YAML 原封不动当成新配置永久运行。机场节点 IP、端口和协议都在持续轮换，老配置只用来提取你的个性化规则，节点本身一定要通过最新订阅重新拉取。

### 第三步：导入最新订阅并用“覆写机制”挂载个人规则

完成新客户端（以 Clash Verge Rev 为例）安装后，千万不要再像早年那样直接去改远程订阅的源文件——那样只要点一次“更新订阅”，你辛辛苦苦加的规则就会被服务器下发的新文件冲得一干二净。

正确且一劳永逸的迁移做法如下：

1. 登录你正在使用的机场后台（如果你正在评估更换或新增主力/备用线路，可以参考节点学院 [机场综合排行榜](/airport/ranking/) 中的 1 至 6 名品牌——光年梯、极连云、快狸、速界、边缘节点、可信云，在对应后台复制标准的 **Clash / Mihomo 订阅链接**）。
2. 在 Clash Verge Rev 的“订阅”页面粘贴链接并导入。此时客户端会自动携带现代 User-Agent 向服务端请求配置，服务端识别到 Mihomo 生态后，会自动下发包含 VLESS Reality、Hysteria2 等现代协议以及 `.mrs` 规则集的完整配置。
3. 把第二步备份下来的个人规则，写入 Clash Verge Rev 的 **全局扩展覆写配置（Merge）** 中，利用 `prepend-rules` 将你的个人直连或指定分流规则置顶。这样一来，哪怕机场每天自动刷新订阅，你的自定义规则都会稳稳地叠加在最前面生效。
4. 先在“代理”页面确认模式处于 **规则（Rule）**，对主策略组测一次延迟，选好可用节点，再测试打开国内外常用网站、终端 `git pull` 以及你依赖的办公内网系统，确认全部符合预期。

### 第四步：旧版软件的“无痛退场”清理

在确认新客户端运行稳定后，再来清理旧版 Clash。这里有一个新手和老手都栽过跟头的关键顺序：**必须先在旧版软件内部彻底关闭代理，再执行卸载**。

1. 临时退出新客户端，重新打开一次旧版 Clash（如 CFW 或 ClashX）。
2. 在旧软件中明确关闭 **System Proxy（系统代理）**、**TUN Mode（虚拟网卡模式）**，以及关闭 **Start with Windows / 开机自启**。
3. 如果旧软件安装过 **Service Mode（服务模式）**，务必先在软件内点击 `Manage -> Uninstall` 卸载掉旧的 Windows 系统服务，否则残留的旧服务会在后台继续占用网卡配置或与新客户端的服务名打架。
4. 全部关闭并完全退出旧软件进程（在任务管理器或活动监视器里确认没有残留的 `clash-win64.exe`、`clash-core-service.exe`）后，再通过系统卸载程序卸载旧版，并手动删除残留的配置目录（清理前确认已备份好个人规则）。

## 六、迁移过渡期高频故障排查手册

即便严格按步骤操作，从停更三年的老架构跨入现代 Mihomo 生态，偶尔还是会遇到一些系统层面的“历史遗留病”。下面这五类故障占了日常求助的九成以上，照着排查基本都能当场解决。

### 故障 1：卸载旧版 Clash 后整个电脑断网，浏览器提示 `ERR_PROXY_CONNECTION_FAILED`
- **根因**：卸载旧版前忘了关系统代理，操作系统的代理开关依然指向已经不存在的 `127.0.0.1:7890`。
- **排查与修复**：
  - **Windows 10/11**：打开 `设置 -> 网络和 Internet -> 代理 -> 手动设置代理 -> 编辑`，把“使用代理服务器”直接关掉并保存。如果发现开关被灰掉或重启后又自动弹回，按 `Win + R` 输入 `regedit`，定位到 `HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings`，把 `ProxyEnable` 改为 `0` 并清空 `ProxyServer`。
  - **macOS**：在终端执行 `networksetup -listallnetworkservices` 查看当前网卡名（如 `Wi-Fi`），再依次执行关闭网页代理、安全网页代理和 SOCKS 代理的命令，或直接在“系统设置 -> 网络 -> Wi-Fi -> 详细信息 -> 代理”里取消全部勾选。
  - **Linux / 终端**：检查 `~/.bashrc`、`~/.zshrc` 或 `/etc/environment` 里是否以前手动写死过 `export http_proxy=http://127.0.0.1:7890`，删掉后重新 `source` 即可。

### 故障 2：旧版与新版同时安装，启动 Mihomo 报错 `bind: address already in use`
- **根因**：原版 Clash 与现代 Mihomo 默认都使用 `7890` 作为混合代理端口、`9090` 作为外部控制 API 端口。如果旧版客户端还在后台托盘里或者残留了开机自启的服务进程，新客户端就会抢不到端口而启动失败。
- **排查与修复**：Windows 下用管理员身份打开 PowerShell，运行 `netstat -ano | findstr :7890` 查出占用该端口的 PID，再去任务管理器详细信息里找到对应进程彻底结束并禁用自启；macOS/Linux 则运行 `lsof -i :7890` 定位元凶。原则上同一台电脑只保留一套主力代理客户端运行，切勿让两套内核同时抢占系统代理和虚拟网卡。

### 故障 3：把老 YAML 导入 Mihomo 后日志刷屏出现 `deprecated`（弃用警告）
- **根因**：原版 Clash 时代的一些字段（例如旧式 `fallback-filter` 语法、老版 `experimental` 实验开关、或者过时的 `cfw-bypass` 字段）在 Mihomo 中已经被更规范的配置项替代。
- **排查与修复**：大部分 `deprecation warning` 只是提醒，不会立刻阻断上网。但如果你想让配置彻底现代化，建议直接改用机场最新下发的 Mihomo 原生订阅，再通过 Merge 覆写开启 `unified-delay: true`（统一延迟测试，剔除握手误差，测速更贴近真实体感）和 `find-process-mode: strict`，不要一直修修补补 2022 年的老配置模板。

### 故障 4：迁移后部分国内 App、局域网设备或 Docker 镜像拉取异常
- **根因**：往往是开启了 Fake-IP 与 TUN 模式，但没有把本机局域网网段或特殊内网域名放进 `fake-ip-filter` 与直连规则，导致内网请求拿到了 `198.18.0.x` 虚拟 IP，或者因为旧版残余的虚拟网卡路由表未清空造成环路。
- **排查与修复**：先重启一次操作系统清空 Windows/macOS 遗留的旧虚拟网卡路由表；然后在 Clash Verge Rev 的覆写配置中确认 `dns.fake-ip-filter` 包含 `+.lan`、`+.local`、`+.msftconnecttest.com` 等基础过滤项，并将本地局域网段（`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`）明确设为 `DIRECT`。

### 故障 5：在老版订阅转换站（Subconverter）转完链接后，新协议节点全丢了
- **根因**：很多流传多年的公共免费 Subconverter 后端实例长期没人更新，底层代码还停留在只认识原版 Clash 字段的年代。一旦把现代机场（包含 VLESS Reality 或 Hysteria2）的链接丢进去转换，旧后端会直接过滤掉不认识的节点。
- **排查与修复**：如果机场本身已经提供原生 Clash/Mihomo 订阅，**直接导入原链接，不要多此一举经过第三方订阅转换**——既保留全部现代协议，又避免把自己的订阅密钥泄露给公网未知服务器。如果确实有合并多个机场订阅、按地区正则重分组的高级需求，建议在本地或自有 VPS 上部署开源的 **Sub-Store**，或者直接利用 Mihomo 原生的 `proxy-providers` 聚合功能完成多源管理。

### 迁移实操附录：原版 Clash YAML 到 Mihomo 的关键字段演进清单

如果你手里有一份自己维护多年的手写配置文件，打算在不依赖机场默认模板的前提下手动升级为现代 Mihomo 配置，只需要重点核对以下六个高频字段的演进关系，就能一次性消除绝大多数兼容性隐患：

1. **代理协议与传输层升级**：原版配置中只有 `ss`、`vmess`、`trojan` 三大主力，迁移后可以在 `proxies` 中直接引入 `type: vless`（搭配 `flow: xtls-rprx-vision` 与 `reality-opts`）、`type: hysteria2`（支持 `ports` 端口跳跃与 `up`/`down` 带宽声明）以及 `type: tuic`。同时，建议在全局配置顶部开启 `unified-delay: true` 与 `tcp-concurrent: true`，前者统一不同协议的延迟测试口径，后者允许内核并发建立多条 TCP 握手并择优复用，实测能明显压低网页首屏打开时间。
2. **规则集从 YAML/Text 平滑切换为 MRS**：早年原版 Premium 的 `rule-providers` 只支持 `format: yaml` 或 `format: text`。迁移到 Mihomo 后，凡是社区已有预编译版本的规则集（如 MetaCubeX 官方规则仓库维护的 `geosite` 与 `geoip` 集合），都建议把 `format` 改为 `mrs` 并指向对应的 `.mrs` 文件链接。规则集加载时间会从秒级降到毫秒级，内存占用也能砍掉一大截。
3. **补齐 `sniffer` 域名嗅探配置块**：原版开源内核没有这项配置，导致开启 TUN 后经常漏判纯 IP 连接。迁移后强烈建议在主配置或覆写文件中显式开启 `sniffer: { enable: true, parse-pure-ip: true }`，并对 `TLS`（443、8443）、`HTTP`（80、8080-8880）和 `QUIC`（443）端口启用嗅探，同时将容易与嗅探冲突的局域网或苹果推送域名加入 `skip-domain` 白名单。
4. **DNS 分流加上 `respect-rules: true` 与 `proxy-server-nameserver`**：原版 Clash 时代最折磨人的问题之一，是机场节点域名本身如果被本地 DNS 污染，整个代理就起不来，且国外域名解析容易在本地泄露。Mihomo 把解析职责拆得非常清晰：用 `proxy-server-nameserver` 专门解析代理服务器节点自身的域名（走国内高速加密 DNS 如阿里/腾讯 DoH），用 `nameserver` 处理国外解析，并配合 `respect-rules: true` 让 DNS 流量严格跟随主分流规则，彻底告别“国内网站绕去海外 CDN”和“海外域名本地抢答”的双重顽疾。
5. **TUN 协议栈参数现代化**：老版 Premium 配置文件里的 `tun` 区块参数简陋，经常在 Windows 上遇到网卡路由接管不彻底的问题。迁移到 Mihomo 后，将 `tun.stack` 设为 `mixed`（TCP 走系统栈保证高吞吐、UDP 走 gVisor 栈保证兼容性），并开启 `auto-route: true`、`auto-detect-interface: true` 与 `strict-route: true`，即可在绝大多数桌面与软路由环境中实现开箱即用的三层透明接管。
6. **逻辑组合规则替代复杂脚本**：当年很多极客在原版 Premium 里写 Python 风格的 `script` 路由，迁移后不仅维护麻烦，还容易拖慢转发吞吐。在 Mihomo 里，原本需要写脚本的复杂条件（例如“某进程访问非国内 IP 且目标端口为 443”）现在都可以用原生的 `AND`、`OR`、`NOT` 和 `SUB-RULE` 声明式规则直接表达，可读性和执行效率都远胜老版脚本路由。

## 七、横向复盘：原版 Clash、Mihomo 与 sing-box 怎么看、怎么选？

把时间拉长到 2026 年这个节点，代理内核已经从当年“Dreamacro 一家独大”演变成 **Mihomo** 与 **sing-box** 双雄并立的健康格局。下面这张对比表能帮你快速建立清晰的技术坐标系：

| 核心维度 | 原版 Clash (Dreamacro) | Mihomo (原 Clash.Meta) | sing-box (SagerNet) |
| :--- | :--- | :--- | :--- |
| **当前维护状态** | 已删库停更（2023 年 11 月） | 极度活跃（Clash 生态唯一主力） | 极度活跃（新生代统一平台内核） |
| **配置文件格式** | 经典 Clash YAML | 增强版 Clash/Mihomo YAML | 结构化 JSON |
| **现代协议覆盖** | 仅停留在 SS / VMess / Trojan | 全面支持 VLESS Reality / Hy2 / TUIC / SS-2022 / AnyTLS | 全面支持，新协议跟进与原生架构整合度极高 |
| **规则集与性能** | 纯文本规则，万级规则内存开销高 | 支持预编译 `.mrs` 二进制规则集，兼顾速度与内存 | 支持预编译 `.srs` 二进制规则集，嵌入式低内存优势明显 |
| **机场开箱即用率** | 已大面积失效/报错 | **行业最高**（几乎所有主流机场默认首选适配） | 高（主流机场普遍提供，部分老旧小机场仍需转换） |
| **从原版迁移成本** | — | **极低**（YAML 语法高度无缝衔接，学习曲线几乎为零） | 中等（需适应 JSON 语法，规则结构与 Clash 差异较大） |

对于曾经的资深 Clash 老用户来说，迁移路径其实没有任何纠结的必要：

- **绝大多数日常与办公用户**：直接落脚到 **Mihomo 生态**。桌面端装 [Clash Verge Rev](/clients/clash-verge/)，苹果设备配 [Stash](/clients/stash/)，软路由跑 OpenClash（切 Mihomo 内核）或 Nikki。你过去几年积累的所有规则思维、策略组习惯都能原封不动地延续下去，而且能直接对接市面上几乎所有主流机场的原生订阅。
- **偏好极简统一与 JSON 自动化的进阶玩家**：可以同步了解 [sing-box](/clients/sing-box/) 生态。它在官方全平台客户端（SFI/SFA/SFM）统一性与极低内存设备上的表现非常扎实，适合愿意自己维护脚本化配置或自建多协议入站出站的工程用户。

原版 Clash 用优雅的声明式配置和 Fake-IP 架构开启了一个时代，这一点值得所有从业者和用户记住。但软件工程从来不讲情怀——面对停更三年、协议断代且满街高仿木马的旧版本，果断卸载清理、切换到完全开源且持续演进的 Mihomo 与 Clash Verge Rev，才是 2026 年最稳妥、最省心的做法。

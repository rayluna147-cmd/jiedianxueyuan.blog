---
title: "Quantumult X（圈 X）2026 深度评测：重写/MITM/BoxJS 生态护城河、协议滞后现状与坦诚选购建议"
description: "客观评估经典 iOS 代理与网络调试神器 Quantumult X（圈 X）在 2026 年的真实处境：拆解其 HTTP 重写、MITM 解密、JS Task 与 BoxJS 自动化优势，直面官方迭代放缓与现代协议缺失短板，给出清晰的新手避坑与老玩家迁移建议。"
routePath: "/clients/quantumult-x/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "Quantumult X（简称圈 X 或 QX，非国区 App Store 售价约 7.99 美元）曾凭借无与伦比的 HTTP/HTTPS 重写（Rewrite）、MITM 抓包解密、定时 JavaScript 任务（Task）与庞大的中文 BoxJS 自动化生态，长期稳居 iOS 高阶网络工具神坛。但站在 2026 年客观审视，其官方大版本协议迭代已经明显放缓，面对如今主流机场普及的 Hysteria2、TUIC v5、Shadowsocks-2022 及新版 VLESS Reality 节点时存在明显兼容短板。如果你只是想稳定高速地使用现代机场，2026 年不建议新手花 7.99 美元首选圈 X，直接选 Shadowrocket 或 Stash 体验好得多；仅推荐对成熟 QX 重写去广告、接口抓包调试或定时脚本有明确刚需的进阶老玩家。"
keyTakeaways:
  - "核心护城河依然稳固：精细化 HTTP/HTTPS 重写、直观的网络活动瀑布流日志、Cron 定时 JS 脚本引擎（Task）以及深度融合的 BoxJS 社区生态。"
  - "2026 年最大痛点在于官方更新步伐显著放缓，底层代理协议长期停留在传统 Shadowsocks、VMess、Trojan 及受限 VLESS 阶段，无法原生吃下 Hysteria2、TUIC v5 等现代弱网高速节点。"
  - "专有 INI 配置文件语法与现代主流 Clash YAML / sing-box JSON 均不互通，往往需要机场专门适配或额外挂载 Sub-Store / 资源解析器，转换时不支持的协议节点会被直接丢弃。"
  - "千万不要照搬 2021—2023 年流传的过时“网络大杂烩懒人配置”，失效的远程规则与臃肿的 MITM 重写包极易导致断网、高耗电和系统 OOM 闪退。"
  - "7.99 美元的买断价格明显高于 Shadowrocket（2.99 美元）与 Stash（3.99 美元），纯代理上网用户建议优先转向后者；重度脚本玩家若需现代协议可评估 Stash、Loon 或 Surge。"
keywords:
  - "Quantumult X"
  - "圈 X"
  - "Quantumult X 2026"
  - "QX 配置教程"
  - "QX 重写与 MITM"
  - "BoxJS"
  - "Quantumult X 值得买吗"
  - "圈 X 和小火箭对比"
updatedAt: "2026-12-05"
readingMinutes: 25
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "2026 年还值得花 7.99 美元买 Quantumult X 吗？"
    answer: "对绝大多数普通用户来说，不值得。如果你的核心诉求是稳定连接现代机场（尤其是以 VLESS Reality、Hysteria2、TUIC v5 为主力的线路）、刷流媒体、用 AI 工具，花 2.99 美元买 Shadowrocket 或 3.99 美元买 Stash 无论在协议兼容性还是易用性上都全面胜出。只有当你明确依赖某套现成的 QX 专属去广告重写、移动端接口抓包调试或定时 JS 脚本时，圈 X 才依然有购买价值。"
  - question: "为什么我把机场订阅导进 Quantumult X 后，节点少了一大半，甚至直接报错“解析失败”？"
    answer: "通常由两个原因叠加造成：第一是格式不对，QX 不能直接解析 Clash YAML 订阅，必须在机场后台复制“Quantumult X 专用订阅”或在资源设置中挂载解析器脚本；第二是协议被过滤，如果你用的机场下发的是 Hysteria2、TUIC v5、SS-2022 或部分新版 Reality 节点，QX 底层内核无法识别，拉取或经由 Sub-Store 转换时会自动将这些节点剔除。"
  - question: "我早就买过 Quantumult X，现在主力机场升级了 Hysteria2 节点，该怎么取舍？"
    answer: "先确认你的机场后台是否仍保留了稳定的传统 Trojan、VMess 或 Shadowsocks（非 SS-2022）线路——如果有，你可以继续在 QX 里挂这些节点，保住原有的去广告重写与定时脚本；如果机场已经全面转向 Hysteria2/Reality，建议将主力日常代理迁到 Stash 或 Shadowrocket，如今这两款活跃客户端也已经支持了大部分通用去广告模块与轻量脚本。"
  - question: "开启 Quantumult X 的 MITM 和去广告重写后，手机明显发热耗电正常吗？"
    answer: "属于预期内的物理开销。MITM 意味着手机本地的 NetworkExtension 进程必须对所有命中 hostname 的 HTTPS 连接做实时 TLS 拆包解密、跑正则或 JavaScript 修改响应体、再重新加密发给 App，CPU 消耗远高于纯流量转发。建议精简重写订阅，只保留自己每天高频使用的三五个 App 规则，坚决删掉动辄几百条的大杂烩重写包。"
  - question: "为什么网上很多教程推荐直接导入“某大佬的一键懒人配置”，导入后反而经常断网？"
    answer: "因为圈 X 生态最繁荣的时期集中在 2020—2023 年，当年广泛流传的许多“全能懒人配置”里引用了大量 GitHub 远程分流和重写链接，到了 2026 年其中不少仓库已经删库、改名或停止维护，甚至部分测速端点（server_check_url）也已失效。把失效链接硬灌进配置文件，轻则策略组报错、测速全超时，重则直接触发规则死循环断网。"
references:
  - label: "Quantumult X 官方 App Store 页面"
    note: "用于核验正版开发者 Cross Utility Limited（ID: 1443988620）与版本更新历史。"
    url: "https://apps.apple.com/app/quantumult-x/id1443988620"
  - label: "Quantumult X 官方示例配置仓库"
    note: "官方维护的标准配置文件模板、策略组语法与重写字段参考文档。"
    url: "https://github.com/crossutility/Quantumult-X"
relatedPaths:
  - "/clients/shadowrocket/"
  - "/clients/stash/"
  - "/clients/sing-box/"
  - "/clients/clash-verge/"
  - "/platform/ios/"
  - "/guides/subscription-and-import/"
featuredOnHome: false
homeOrder: 12
---

## 一、昔日的 iOS 脚本与重写之王：为什么 2026 年必须重新审视圈 X

在苹果 iOS 网络工具的编年史里，**Quantumult X（中文玩家几乎都叫它“圈 X”或“QX”）** 拥有一种其他代理软件很难复制的传奇气质。在 2020 年到 2023 年那段黄金时期，[Shadowrocket（小火箭）](/clients/shadowrocket/) 解决的是“怎么花最少的钱、最快连上外网”，而圈 X 解决的则是极客群体更深层的折腾欲——**怎么把 iPhone 上每一条进出的 HTTP/HTTPS 流量彻底掌控在自己手里**。

那个年代，圈 X 在中文极客圈几乎成了一种亚文化：人们在 Telegram 频道里交流怎么写正则去掉主流资讯与视频 App 的开屏广告，用它挂载定时 JavaScript 脚本每天零点自动领积分和签到，用它搭建本地虚拟页面 **BoxJS** 统一管理几十个脚本的 Cookie 与参数，甚至不少移动端测试工程师直接拿圈 X 当随身抓包工具（移动端 Charles / Proxyman 平替）来调试线上接口。

但技术工具从来没有永恒的护城河，尤其在代理协议演进极快的跨境网络领域。到了 **2026 年**，如果我们继续照着三四年前的老测评无脑把 Quantumult X 捧成“iOS 必买神软”，那就是对新读者极不负责的误导。

先把 Quantumult X 在 2026 年的真实工程档案摆出来：

| 核验维度 | Quantumult X (圈 X) 2026 详细档案 |
| :--- | :--- |
| **当前维护状态** | **维护显著放缓**（官方长期缺乏底层新协议大版本革新，以基础 iOS 系统适配与小修小补为主） |
| **覆盖操作系统** | iOS、iPadOS、macOS（仅 Apple Silicon M 系列芯片以 iPadOS/iOS 兼容形态运行，无独立原生 Mac 版） |
| **底层内核架构** | 自研闭源内核（基于 Apple `NetworkExtension` 框架） |
| **授权与售价** | 非中国大陆区 App Store 买断制（美区约 **\$7.99**，属于中高价位段） |
| **正版开发者核验** | `Cross Utility Limited`（App Store 唯一 ID：`1443988620`） |
| **2026 定位评估** | **从“全能代理主力”退居为“特定场景的 HTTP 重写/调试工具”** |

这篇文章不吹不黑，既把圈 X 至今依然令人惊艳的重写、MITM 与脚本引擎拆解清楚，也把它在 2026 年面对现代机场协议时的真实无力感摊开来讲透，帮你决定到底该不该掏这 7.99 美元，以及手里已经买了圈 X 的老玩家该如何平滑过渡。

## 二、核心护城河深度拆解：Rewrite、MITM、JS Task 与 BoxJS 自动化生态

如果圈 X 在代理协议上已经开始掉队，为什么直到 2026 年依然有大量老玩家舍不得把它从首屏卸掉？原因很简单：在 **“手机本地可编程 HTTP 中间件”** 这个细分赛道上，圈 X 当年打下的底子和生态惯性实在太深厚了。

### 1. 精细到字节级的 HTTP/HTTPS 重写引擎（Rewrite）
圈 X 的 `[rewrite_local]` 与 `[rewrite_remote]` 是它最核心的看家本领。相比普通代理软件只能按域名做粗粒度的 `REJECT`（直接拒绝连接，往往导致 App 界面留下大块空白错误框或反复重试卡顿），圈 X 的重写引擎支持十余种极其细腻的响应动作：
- **`reject-200` / `reject-img` / `reject-dict` / `reject-array`**：针对不同接口返回伪造的空 JSON 对象 `{}`、空数组 `[]` 或 1x1 透明像素图，既干掉了开屏和信息流广告，又骗过 App 客户端的容错逻辑，不会出现白屏卡死。
- **`302` / `307` 重定向与 `request-header` / `response-header` 修改**：常用于清理网址追踪参数（比如自动剥离分享链接里的追踪后缀）、强制跳转无广告网页版或修改 User-Agent。
- **`script-request-body` / `script-response-body`**：直接把命中的 HTTP 请求体或响应体交给内置 JavaScript 引擎做 JSON 反序列化、精准剔除广告字段后再序列化回传。这种“外科手术式”的流量改造，正是圈 X 去广告体验极度干净的底层原因。

### 2. 移动端最好用的“网络活动”实时日志与 MITM 抓包
对于开发者和进阶玩家来说，圈 X 底部自带的 **网络活动（Network Activity）** 监控界面堪称教科书级别。每打开一个 App，页面里会以极高清晰度滚动展示每一条连接：
- 完整显示目标域名、真实解析 IP、命中的分流规则（Filter）、走过的策略组与最终落地节点。
- 精确到毫秒的 DNS 解析耗时、TCP/TLS 握手耗时与上下行流量字节数。
- 一旦开启 MITM，点击任意一条命中的 HTTPS 请求，可以直接在手机上查看完整的 Request Header、Response Header 和明文 JSON Body。很多时候在外面排查线上接口 Bug 或抓某个 App 的分流域名，掏出手机点开圈 X 比背电脑开抓包软件快得多。

### 3. 内置定时脚本引擎（Task）与 BoxJS 生态
大多数代理软件只管“流量经过时拦截”，而圈 X 额外内置了一套完整的 **Cron 定时任务调度引擎（`[task_local]`）**。你可以按标准 Cron 表达式（例如每天早上 8:05）自动在后台触发一段远程或本地 JavaScript 脚本，用来执行信息聚合推送、查询服务器状态、获取汇率天气提醒，或者运行社区共享的轻量自动化脚本，并直接通过 iOS 系统通知栏把执行结果推给你。

围绕这套引擎，中文社区诞生了著名的 **BoxJS** 生态：通过在圈 X 中挂载一条指向本地虚拟域名（如 `boxjs.com` / `boxjs.net`）的重写脚本，你可以在手机 Safari 浏览器里直接打开一个美观的可视化 Web 控制台，统一管理所有脚本的开关、持久化变量、会话备份与订阅源，彻底摆脱了在纯文本配置文件里手改参数的痛苦。

### 4. 圈 X 专有配置文件的核心骨架长什么样？
为了让没用过圈 X 的读者直观感受它的配置风格，下面展示一段精简后的标准圈 X 配置文件结构（它采用独立的 INI 分段语法，与 Clash YAML 完全不同）：

```ini
[general]
# 节点可用性测试端点（务必保持有效，避免使用已失效的旧地址）
server_check_url = http://cp.cloudflare.com/generate_204
geo_location_checker = http://ip-api.com/json/?lang=zh-CN, https://github.com/KOP-XIAO/QuantumultX/raw/master/Scripts/IP_API.js
network_check_url = http://www.baidu.com/
excluded_routes = 192.168.0.0/16, 172.16.0.0/12, 100.64.0.0/10, 10.0.0.0/8

[dns]
server = 223.5.5.5
server = 119.29.29.29

[policy]
# 策略组定义：静态选择与自动延迟测速
static = 🚀 节点选择, proxy, direct, img-url=https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Rocket.png
url-latency-benchmark = ⚡ 自动测速, server-tag-regex=.*, check-interval=600, tolerance=50

[server_remote]
# 机场 QX 专用订阅地址（更新周期单位为秒）
https://example.com/sub/qx-token, tag=主力机场, update-interval=86400, opt-parser=false, enabled=true

[filter_remote]
# 远程分流规则集引用
https://example.com/rules/china.list, tag=国内直连, force-policy=direct, update-interval=86400, enabled=true

[rewrite_remote]
# 远程重写去广告订阅（按需精简，切勿贪多）
https://example.com/rewrite/clean.conf, tag=轻量去广告, update-interval=86400, enabled=true

[mitm]
# 仅对明确需要重写解密的少量域名开启 MITM，严禁填写 *
hostname = api.example-ad.com, track.example-app.com
```

从这段结构也能一眼看出圈 X 的设计气质：**极其清晰、高度模块化，但也带着浓郁的“独立王国”色彩**——每一段语法都是圈 X 自己定义的。

## 三、2026 年的三大现实短板：维护放缓、新协议掉队与跨端割裂

聊完圈 X 令人着迷的强项，我们必须把镜头拉回 2026 年的真实网络环境，直面它如今最致命的三块短板。

### 1. 最大硬伤：新一代代理协议全面滞后
过去三年（2023–2026），全球跨境代理协议经历了一次彻底的换代潮。为了应对更精细的 TLS 指纹识别、主动探测和晚高峰跨境链路丢包，开源社区与商业机场全面转向了新一代协议栈：**VLESS + XTLS-Vision + REALITY**、**Hysteria2（含端口跳跃）**、**TUIC v5**、**Shadowsocks-2022（AEAD-2022）** 以及 **AnyTLS**。

而 Quantumult X 由于官方开发节奏大幅放缓，在底层协议支持上已经明显掉队。看看下面这张 2026 年协议支持对照表就能瞬间明白问题有多现实：

| 2026 主流协议 | Quantumult X (圈 X) 现状 | Shadowrocket (小火箭) | Stash (Clash 兼容) |
| :--- | :--- | :--- | :--- |
| **Shadowsocks (旧版 AEAD)** | 原生支持 | 原生支持 | 原生支持 |
| **Shadowsocks-2022 (AEAD-2022)** | **不支持 / 缺失** | 原生支持 | 原生支持 |
| **VMess / Trojan** | 原生支持 | 原生支持 | 原生支持 |
| **VLESS + XTLS-Vision + Reality** | **缺失或受限（无法完整适配最新特性）** | 原生完整支持 | 原生完整支持 |
| **Hysteria2（QUIC 弱网加速）** | **不支持** | 原生完整支持 | 原生完整支持 |
| **TUIC v5** | **不支持** | 原生完整支持 | 原生完整支持 |
| **AnyTLS** | **不支持** | 原生支持 | 跟进支持 |

这意味着什么？打开 [节点学院品牌评测库](/brands/) 看看 2026 年大家常用的各类机场——无论是 **光年梯**、**极连云**、**快狸**，还是 **速界**、**边缘节点**、**可信云**，许多服务商为了兼顾抗封锁与晚高峰速率，早已把主力高速节点切换到了 VLESS Reality、Hysteria2 或 SS-2022。如果你花 7.99 美元买了圈 X，兴冲冲把订阅导进去，极有可能发现一半以上的好节点直接消失不见，或者压根解析不出来，最后只能挑剩下的老旧兼容节点凑合用——这在 2026 年显然非常憋屈。

### 2. 专有语法孤岛与脆弱的订阅转换链路
如今的桌面端（Windows / macOS / Linux）和软路由生态，几乎已经被 **Clash / Mihomo YAML** 和 **sing-box JSON** 两套标准一统天下。而圈 X 坚持自己独立的 INI 配置与单行节点语法，导致你在电脑上用 [Clash Verge Rev](/clients/clash-verge/) 调得漂漂亮亮的配置和策略组，到了圈 X 里一行都复用不了。

为了把通用订阅塞进圈 X，用户通常不得不依赖两种曲线救国方案：
- 在圈 X 里挂载社区开发者写的第三方“资源解析器（Resource Parser）”JS 脚本，每次更新订阅都在手机端跑一遍脚本把 Clash/Base64 硬翻译成 QX 语法；
- 或者自己部署开源工具 **Sub-Store** 做中转订阅转换。

但无论哪种转换，都只能解决“格式翻译”，**绝对变不出内核本身不支持的协议**——转换器遇到 Hysteria2 或 TUIC v5 节点时，唯一的做法就是静默过滤掉。更麻烦的是，一旦某个机场微调了 YAML 里的字段写法，老旧的资源解析器脚本就可能直接报错 `Parse Error`，把原本 10 秒钟的更新订阅变成半小时的排障噩梦。

### 3. 7.99 美元的定价与苹果生态跨端体验落差
在 App Store 里，Shadowrocket 只要 2.99 美元，原生支持 iOS/macOS/Apple TV 且完美兼容 Clash YAML 的 [Stash](/clients/stash/) 也只要 3.99 美元左右。相比之下，Quantumult X 7.99 美元的定价几乎是小火箭的近三倍，却既不支持 Apple TV（tvOS），也没有针对桌面端重绘的原生 macOS 界面（在 M 系列 Mac 上只是硬套 iPad 窗口运行），更别提和 Windows 桌面端协同了。站在 2026 年的性价比天平上，如果你用不上它最核心的深度脚本重写生态，多花这笔钱其实非常不划算。

## 四、订阅兼容性与 Sub-Store 桥接实务

如果你手里已经买过 Quantumult X，或者因为特定的去广告和调试刚需依然打算继续使用它，那么把“订阅适配”这件事理顺，能帮你少踩 80% 的坑。关于各种订阅格式的底层差异，也可以同步参考我们的 [代理订阅格式与多端导入指南](/guides/subscription-and-import/)。

### 1. 优先确认机场是否提供“传统协议 + QX 专用订阅”
在把一家机场塞进圈 X 之前，先登录后台核实两件事：
1. **看面板按钮**：有没有明确提供 **“复制 Quantumult X 订阅”** 或 **“一键导入 Quantumult X”**。只要机场原生维护了 QX 专用接口，直接把链接填进 `[server_remote]` 就不需要挂载额外的资源解析器，稳定性最高、内存开销最小。
2. **看底层节点协议**：如果该机场在 [机场排行榜与评测参考](/airport/ranking/) 中以现代纯 Hysteria2 / VLESS Reality 为主打，且后台已经彻底下线了传统的 Shadowsocks、VMess 和 Trojan 入口，那就不要硬往圈 X 里塞了——换客户端比折腾转换器省心一百倍；如果像光年梯、极连云、可信云等兼容面较广的服务商那样仍保留了稳定的传统 Trojan / SS / VMess 线路，圈 X 依然可以稳稳驱动这些节点。

### 2. 当机场只有 Clash / Base64 订阅时的两种桥接方式
- **方案 A（推荐）：自建或托管 Sub-Store 中转**。在自己的 VPS、Docker 或 Cloudflare Workers 上部署开源的 Sub-Store，把机场的原始订阅作为源，输出目标选择 `Quantumult X`。Sub-Store 会自动完成语法映射，并干净地过滤掉 QX 不支持的 Hysteria2 / TUIC / SS-2022 节点，避免圈 X 本地解析报错。
- **方案 B（轻量备用）：启用资源解析器（Resource Parser）**。在圈 X 设置的 `[general]` 里配置社区维护的活跃解析器脚本链接，并在对应 `[server_remote]` 订阅条目中打开“资源解析器（`opt-parser=true`）”开关。注意不要使用三年前早已断更的旧版解析脚本，否则遇到新版 Clash 字段（如 `smux`、`reality-opts`）极易直接崩溃。

## 五、干净配置工作流：避开过时“懒人配置”坑，从零搭建极简高稳定 QX

过去几年，新手折腾圈 X 最惨烈的翻车现场，几乎清一色是**从搜索引擎或贴吧里随手复制了一个 2021—2022 年的“全能神级懒人配置 URL”，直接覆盖了整份主配置**。

为什么这种做法在 2026 年极其危险？因为一份大杂烩懒人配置里通常塞进了四五十条远程 GitHub 链接——涵盖分流规则、十几个策略组图标、几十套去广告重写、上百个 MITM 域名和一堆你根本不用的签到脚本。三年过去，里面的 GitHub 仓库一半已经 404，部分测速 URL 已经失效，更糟的是开启了几百个 `hostname` 的 MITM 解密，直接把 iOS 仅有的 50MB NetworkExtension 内存挤爆，手机发烫、电量掉得飞快、打开 App 动不动断流。

**2026 年配置 Quantumult X 的正确工程姿势是“做减法”——用官方默认骨架，只叠加你真正需要的三层最小组件：**

### 第一步：正版获取与安全核验
同样严守苹果海外账号安全红线：在非中国大陆区 App Store 认准开发者 `Cross Utility Limited`（App ID：`1443988620`）用个人海外 Apple ID 购买安装，**严禁在系统设置 iCloud 登录陌生共享账号**。更多苹果移动端账号与安全细节见 [iOS 代理客户端完全指南](/platform/ios/)。

### 第二步：最小化初始化配置（四步成型）
1. **挂载节点订阅**：点击圈 X 主界面右下角的风车图标进入设置 -> 找到“节点”下的 **资源（`[server_remote]`）** -> 点击右上角 `+` 号，填入机场提供的 QX 专用订阅链接（或 Sub-Store 输出的 QX 链接）并保存。
2. **挂载精简分流规则**：进入 **分流 -> 引用（`[filter_remote]`）**，仅导入目前仍在 2026 年持续自动更新的精简规则集（例如仅保留：局域网直连、核心广告拦截、AI/流媒体分流、中国大陆直连四组），切忌导入几十万行的巨型黑名单。
3. **核验运行模式与测速端点**：
   - 长按或点击右下角风车图标，确认处于 **彩色图标（规则分流模式）**，不要误点成“全部直连”或“全部代理”。
   - 打开底部“配置文件 -> 编辑”，检查 `[general]` 里的 `server_check_url` 是否为可用端点（推荐 `http://cp.cloudflare.com/generate_204`）。
4. **按需开启重写与 MITM（纯代理用户可直接跳过）**：
   - 只有在明确需要去某个 App 开屏广告或调试抓包时，才进入 **重写 -> 引用** 添加经核验的精简重写规则。
   - 进入 **MITM -> 生成证书 -> 配置证书**，安装描述文件后，务必前往 iPhone 系统 **设置 -> 通用 -> 关于本机 -> 证书信任设置** 手动打开完全信任。
   - 如果需要挂载 BoxJS 管理定时脚本，按同样流程添加 BoxJS 的重写引用与对应的 `boxjs.com` / `boxjs.net` 域名到 `[mitm]` 的 `hostname` 中，切记不要盲目把整个 `hostname` 列表塞满陌生域名。

## 六、老用户续命与高频故障排查手册

针对目前仍在主力或副主力运行 Quantumult X 的老用户，下面把日常最容易撞上的六个故障原因和排查动作整理成速查清单：

### 故障 1：更新订阅后节点列表空空如也，或提示“解析失败 / 无效节点”
- **根因**：最常见是把 Clash YAML 链接直接填进了 `[server_remote]` 且没开资源解析器；其次是机场节点全面切换到了 Hysteria2 / TUIC / SS-2022，QX 过滤后有效节点归零。
- **排查**：在 Safari 打开该订阅链接（或用文本查看），看明文里节点格式是不是 `trojan=` / `vmess=` / `shadowsocks=` 开头；如果不是，去机场后台换 QX 专用链接或经由 Sub-Store 转换。若节点协议全是 Hy2/TUIC，则说明该机场已不适配 QX，需更换客户端。

### 故障 2：开启 MITM 后，支付宝、银行 App、Apple Pay 或部分游戏提示“网络错误 / 证书不受信任”
- **根因**：金融与高安全级别 App 普遍部署了 **SSL Pinning（HTTPS 证书固定）**，一旦检测到通信链路被本地 MITM 证书重新签发，会立刻主动熔断连接以防窃密。
- **排查**：打开圈 X 的 `[mitm]` 配置段，检查是否不小心混入了通配符 `*` 或该银行/支付 App 的域名。将对应域名从 `hostname` 中剔除（或在前面加减号 `-*.bank.com` 显式排除），然后重启圈 X 连接即可恢复。

### 故障 3：点节点延迟测试全盘超时（灰色叉号），但连上去其实能上网（或反之）
- **根因**：`[general]` 中的 `server_check_url` 指向了一个已被屏蔽、限流或早已下线的老旧测试网址（比如某些老懒人配置里硬编码的失效页面）。
- **排查**：编辑主配置文件，把 `server_check_url` 统一改为 `http://cp.cloudflare.com/generate_204`，保存后重新测速即可恢复准确延迟显示。

### 故障 4：规则分流完全不生效，访问国内网站也走了海外节点
- **根因**：一是右下角风车模式误切到了“全部代理（蓝色/纯色图标）”；二是 `[filter_remote]` 里的国内直连规则源失效（404 没拉下来），导致所有国内流量一路穿透掉进了最底部的 `final, proxy` 兜底策略。
- **排查**：先长按右下角确认处于“规则分流”；再进入“分流 -> 引用”点右上角更新，观察每条远程规则的更新时间与命中条数，删掉拉取失败的死链接，换上活跃维护的国内直连规则集。

### 故障 5：手机异常发烫、电量消耗明显加快，或后台经常自动断开
- **根因**：MITM 解密过载 + 巨型重写/去广告规则触发 iOS `NetworkExtension` 内存上限（OOM）。
- **排查**：进入“设置 -> 重写”和“MITM”，暂时关闭非必需的重写订阅，把 `[mitm]` 中的 `hostname` 数量压缩到 30 个以内，同时清理掉不再使用的 `[task_local]` 定时脚本，通常续航和稳定性会立竿见影地回到正常水平。

### 故障 6：部分海外网站打不开，但“网络活动”里显示已经走了代理节点
- **根因**：DNS 污染或 IPv6 干扰。老旧配置文件中如果配了不稳定的远程 DoH，或者国内运营商分配的异常 IPv6 与节点不兼容，会导致握手卡死。
- **排查**：在 `[dns]` 中保留简洁的国内可靠 DNS（如 `223.5.5.5`、`119.29.29.29`）并加一行 `no-ipv6`，通常能直接解决大部分疑难卡顿。

## 七、2026 年坦诚选购与迁移建议：谁该买、谁别买、老玩家怎么选替代品

把 Quantumult X 放到 2026 年整个 iOS 代理客户端坐标系里横向对比，各家定位其实已经分化得非常清晰：

| 对比维度 | Quantumult X (圈 X) | Shadowrocket (小火箭) | Stash | Loon / Surge | sing-box (SFI) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **App Store 售价** | 约 \$7.99 | **约 \$2.99** | 约 \$3.99 | Loon 约 \$7.99 / Surge \$49.99+ | **免费开源** |
| **2026 维护活跃度** | **明显放缓** | 活跃高频 | 活跃高频 | 活跃高频 | 活跃高频 |
| **现代协议完整度** | **偏弱（缺 Hy2/TUIC/SS-2022）** | 极强（全齐） | 极强（全齐） | 强（主流现代协议均已跟进） | 极强（原厂内核） |
| **重写与脚本生态** | **极强（历史积累最深）** | 良好（支持 `.sgmodule`） | 强（支持 `.stoverride` 与脚本） | **极强（高阶活跃平替）** | 基础（无 MITM 重写） |
| **Clash 策略组原生度** | 差（需转换） | 基础 | **最原生（100% 还原）** | 需转换/插件 | JSON 独立体系 |
| **2026 推荐评级** | **仅限特定重写刚需** | **大众默认首选** | **Clash 与苹果全家桶首选** | 预算充足的重度脚本玩家 | 免费开源极客首选 |

### 给三类用户的直白结论

1. **刚入坑 iOS 代理的新手，或核心诉求是“稳、快、便宜地连现代机场”**：
   **明确建议不要买 Quantumult X。** 7.99 美元花下去，既要折腾过时的专有 INI 配置，又用不上机场最新的 Hysteria2 和 VLESS Reality 节点，纯属花钱买罪受。直接花 2.99 美元买 **[Shadowrocket（小火箭）](/clients/shadowrocket/)**，或者如果你电脑端在用 [Clash Verge Rev](/clients/clash-verge/)、希望多端一套 Clash 订阅，直接买 **[Stash](/clients/stash/)**，体验会比圈 X 顺滑得多。

2. **手里已经买了圈 X，且目前机场仍有稳定传统协议的老玩家**：
   **不必急着立刻卸载，但建议精简减负。** 把陈年失效的懒人配置清掉，保留最核心的国内分流与你真正离不开的少数几个去广告重写/抓包工具，圈 X 作为随身 HTTP 调试器和轻量代理依然非常称手。

3. **手里已经买了圈 X，但因为机场全面升级 Hysteria2 / VLESS Reality 而被迫寻找接班人的脚本玩家**：
   - 如果你希望兼顾 **现代全协议 + 苹果全家桶（iPhone/Mac/Apple TV）+ 轻量覆写去广告**：平滑迁移至 **[Stash](/clients/stash/)** 是性价比最高的路线，大部分社区热门去广告规则如今都有现成的 `.stoverride` 覆写版本。
   - 如果你的核心刚需就是 **重度插件化脚本、去广告与深度网络抓包调试**，且预算充足：可以评估仍在高频迭代的 **Loon**（插件生态极其贴近圈 X 玩家习惯）或旗舰级的 **Surge**。
   - 如果你只想零成本体验最新全协议且不在乎 MITM 重写：免费开源的 **[sing-box (SFI)](/clients/sing-box/)** 随时可以装进手机做主力或备用。

Quantumult X 曾用极具想象力的工程设计定义了 iOS 高级网络工具的黄金年代，它值得每一份来自老玩家的敬意。但买软件是为了解决 2026 年当下的真实联网问题，而不是为三年前的情怀买单——认清它在协议演进上的客观代差，按自己的真实需求做选择，才是最理性的消费决策。

## 八、进阶实战附录：重写规则解剖、安全调试技巧与配置迁移路线

如果你手里正握着 Quantumult X，无论是打算把它当作随身抓包调试器继续物尽其用，还是准备把积累多年的个人分流与去广告规则平滑迁往 Stash 或 Shadowrocket，下面这套实战附录能直接帮你落地。

### 1. 看懂并手写一条安全、克制的 QX 重写规则
很多老玩家只知道到处抄别人的远程重写链接，却从没点开看过里面写了什么。这其实非常危险——一份恶意重写完全可以把你的账号请求头转发到陌生域名。自己能看懂基本语法，才敢放心开启 MITM。

圈 X 的 `[rewrite_local]` 遵循极其直白的三段或四段式结构：`匹配正则 + url + 动作类型 (+ 可选脚本路径)`。下面用三个真实开发与日常场景演示最常用的安全写法：

```ini
[rewrite_local]
# 场景一：干掉某个明确已知的开屏广告 JSON 接口（返回空 JSON 对象，防止 App 报错卡死）
^https?:\/\/ad-api\.example\.com\/v1\/splash\/config url reject-dict

# 场景二：自动剥离某些分享链接里的追踪参数并做 302 干净重定向
^https?:\/\/share\.example\.com\/article\/(\d+)\?utm_.*$ url 302 https://share.example.com/article/$1

# 场景三：调用本地/远程 JS 脚本对特定接口响应体做精准字段裁剪（仅修改 JSON 里的 ads 数组）
^https?:\/\/feed\.example\.com\/v2\/timeline url script-response-body https://your-trusted-repo.example.com/scripts/clean-feed.js

[mitm]
# 严格遵循最小权限原则：只把上面三条规则实际涉及到的精确域名写进 hostname
hostname = ad-api.example.com, share.example.com, feed.example.com
```

对应的 `clean-feed.js` 响应体处理脚本也并不神秘，本质就是把 `$response.body` 解析成对象，过滤掉带广告标记的条目，再调用 `$done()` 交还给圈 X 引擎：

```javascript
// 精简示例：安全剔除时间线 JSON 中的推广条目
try {
  let obj = JSON.parse($response.body);
  if (obj && Array.isArray(obj.items)) {
    obj.items = obj.items.filter(item => !item.is_ad && item.type !== "promotion");
  }
  $done({ body: JSON.stringify(obj) });
} catch (e) {
  // 解析异常时原样放行，绝不破坏正常业务数据
  $done({});
}
```

写好规则后，切到圈 X 底部 **网络活动** 面板，打开目标 App 触发一次请求，就能在列表里清楚看到该请求左侧是否打上了 `REWRITE` 标记、状态码是否变成了 `200` 或 `302`。这种所见即所得的即时反馈，正是圈 X 至今仍被不少移动端开发和测试工程师保留在主力机里的根本原因。

### 2. 如何把圈 X 积累的分流与去广告规则平滑迁到 Stash / Shadowrocket？
当你决定因为 Hysteria2 或 VLESS Reality 协议把主力代理切换到 [Stash](/clients/stash/) 或 [Shadowrocket](/clients/shadowrocket/) 时，过去在圈 X 里一点点整理出来的自定义分流规则（公司内网、个人站点、指定走直连或代理的冷门域名）其实不需要重写，只需要做一次简单的语法映射：

| 规则类型 | Quantumult X (`[filter_local]`) | Stash / Clash YAML (`rules`) | Shadowrocket (`.conf` / `.sgmodule`) |
| :--- | :--- | :--- | :--- |
| **精确域名匹配** | `host, api.corp.com, direct` | `DOMAIN,api.corp.com,DIRECT` | `DOMAIN,api.corp.com,DIRECT` |
| **域名后缀匹配** | `host-suffix, corp.com, direct` | `DOMAIN-SUFFIX,corp.com,DIRECT` | `DOMAIN-SUFFIX,corp.com,DIRECT` |
| **域名关键词匹配** | `host-keyword, internal, direct` | `DOMAIN-KEYWORD,internal,DIRECT` | `DOMAIN-KEYWORD,internal,DIRECT` |
| **IP 网段匹配** | `ip-cidr, 10.20.0.0/16, direct` | `IP-CIDR,10.20.0.0/16,DIRECT,no-resolve` | `IP-CIDR,10.20.0.0/16,DIRECT,no-resolve` |
| **中国 IP 归属** | `geoip, cn, direct` | `GEOIP,CN,DIRECT` | `GEOIP,CN,DIRECT` |

对照上表就能看出规律：圈 X 的 `host` 系列关键字就是 Clash/小火箭里的 `DOMAIN` 系列关键字，只需要在文本编辑器里做一次全局批量替换（`host-suffix` -> `DOMAIN-SUFFIX`、`host-keyword` -> `DOMAIN-KEYWORD`、`host,` -> `DOMAIN,`），把策略名 `direct` / `proxy` 统一改成大写 `DIRECT` / `PROXY`（或 Stash 里对应的策略组名），五分钟就能把几百条个人私有分流规则原封不动地搬进新客户端的覆写文件（`.stoverride`）或模块文件（`.sgmodule`）中。

至于原本在圈 X 里用的主流社区去广告脚本，如今绝大多数活跃维护的规则作者都已经同步发布了 **Clash/Stash 覆写版** 和 **Shadowrocket/Loon 模块版**。切换客户端后，直接去原作者仓库拉取对应新客户端格式的链接即可，无需硬啃圈 X 专属脚本格式转换器，既保住了清爽的日常浏览体验，又彻底打通了 2026 年全套高速低延迟代理协议。

### 3. 定时 Task 与 BoxJS 安全治理：哪些脚本该留，哪些该删
很多老玩家之所以迟迟不敢清理圈 X，是因为手机里躺着一套跑了两三年的 BoxJS 面板和十几个定时签到/通知脚本。站在 2026 年的隐私与安全视角，对这些历史遗留脚本做一次彻底盘点非常有必要：

1. **高危凭证类脚本建议果断停用**：早年社区流行通过 MITM 自动抓取电商、支付、出行、内容社区 App 的会话 Cookie 存进 BoxJS，再每天定时自动签到领几分钱积分。一方面，如今各大主流平台的风控接口频繁升级，老旧抓取脚本大概率早已失效报错；另一方面，远程 JS 脚本只要被作者更换代码或仓库易主，就能直接把你持久化在 BoxJS 里的明文登录态 Cookie 打包外传，为了几分钱羊毛暴露主账号登录凭证完全得不偿失。
2. **只保留“无敏感凭证 + 代码可审计”的工具型脚本**：例如查询服务器到期提醒、油价/汇率变动播报、特定 RSS 或开源项目更新推送、单域名纯净去广告等不涉及个人核心账号 Cookie 的轻量脚本。并且最好将确认安全的小脚本 Fork 到自己的私有仓库或直接存为圈 X 本地脚本，杜绝上游远程文件被静默投毒的风险。
3. **善用 iOS 快捷指令（Shortcuts）与 URL Scheme 做极简运维**：如果你把圈 X 保留为“按需开启的抓包调试器或副主力工具”，可以在苹果自带的“快捷指令”里配合圈 X 的 URL Scheme（如 `quantumult-x:///ui` 或通过快捷指令动作触发模式切换、更新远程资源），做到平时关闭不耗电，需要排查某个 App 接口、验证某条分流规则或抓包看请求头时一键拉起，用完一键退出。

归根结底，给 Quantumult X 找到正确的生态位，比强迫它去干 2026 年不擅长的事重要得多。把它从“必须扛住全部最新高速节点的主力梯子”降级为“精简、干净、随手可用的移动端 HTTP 调试与重写利器”，同时把日常高吞吐、低延迟的现代节点交给 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/)，才是兼顾效率与情怀的最优解。

### 4. 2026 年多设备混搭实战：圈 X 与桌面端如何低成本共存
现实中很多老玩家并不是“非黑即白”地只用一款软件：电脑上是 Windows/Mac 跑着 [Clash Verge Rev](/clients/clash-verge/)，iPhone 上留着早年买过的 Quantumult X 用来做轻量去广告和抓包调试。这种跨生态混搭最让人头疼的，就是**每次换机场或者机场新增节点，两边都得折腾一遍**。

在 2026 年，打通这套混搭最省力的工程方案就是引入 **Sub-Store** 作为个人订阅聚合中枢：
1. **单一数据源统一托管**：把你购买的主力机场（例如光年梯、极连云、快狸、速界、边缘节点或可信云等）以及自建 VPS 节点的原始订阅统一录入 Sub-Store，再根据地区、倍率和协议做一次清洗与重命名。
2. **按客户端能力自动分流输出**：
   - 给桌面端 **Clash Verge Rev**（或苹果全家桶的 **Stash**）输出完整的 **Clash / Mihomo 订阅**，保留全部 VLESS Reality、Hysteria2、TUIC v5 与 SS-2022 满血高速节点；
   - 给手机端 **Quantumult X** 单独输出一条 **QX 专用订阅**，由 Sub-Store 自动过滤掉圈 X 无法解析的新协议，只下发圈 X 原生稳定支持的 Trojan、VMess 与传统 Shadowsocks 节点。
3. **建立“协议退场”灰度监测机制**：每隔一两个月，在更新圈 X 订阅后扫一眼有效节点数量。如果某天发现主力机场在圈 X 里能识别的可用节点越来越少、或者仅存的传统协议晚高峰开始频繁丢包，那就是明确的迁移信号——此时你无需手忙脚乱，直接把手机端的主力代理切到 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/)，而 Sub-Store 里原本维护好的聚合订阅源一秒钟就能无缝对接新客户端，实现真正的零阵痛平滑换代。

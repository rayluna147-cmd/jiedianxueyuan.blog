---
title: "Clash for Windows (CFW) 深度解析：停更风险警示、汉化包投毒剖析与 2026 零断网迁移指南"
description: "全面复盘 Clash for Windows（小猫咪）2023 年 11 月停更事件与 v0.20.39 终版现状，从工程层面拆解第三方汉化包 app.asar 篡改木马原理，提供完整的 Service Mode 卸载、System Proxy 清理与 Clash Verge Rev 零断网迁移手册。"
routePath: "/clients/clash-for-windows/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "Clash for Windows（简称 CFW，中文社区俗称“小猫咪”）已于 2023 年 11 月 2 日由作者 Fndroid 正式停止维护并清空官方 GitHub 发布仓库，最后一个官方版本永远定格在 v0.20.39。截至 2026 年，继续运行 CFW 面临三重硬伤：内置的旧版 Clash Premium 内核早已无法解析 VLESS Reality、Hysteria2、TUIC v5 等现代节点；多年未更新的 Electron/Chromium 运行时暴露大量本地高危漏洞；搜索引擎和网盘中泛滥的“CFW 2026 汉化破解版”绝大多数属于篡改 app.asar 的木马重打包。请立刻停止寻找或使用任何 CFW 魔改包，按照本文步骤清理系统服务后无缝迁移至开源活跃的 Clash Verge Rev。"
keyTakeaways:
  - "CFW 官方版本最终停留在 v0.20.39（2023 年 11 月 2 日删库），历史上从未设立过独立商业官网，也没有官方简体中文版。"
  - "网盘与仿冒站流传的“CFW 最新汉化版”本质是重新打包的 Electron app.asar 文件，具备完整 Node.js 系统权限，极易植入剪贴板劫持与浏览器凭证窃取代码。"
  - "旧版 Clash Premium 内核与 2026 年主流机场（如支持 Mihomo 规范的多协议订阅）彻底脱节，导入新节点会直接触发 unsupported proxy type 或整份配置解析失败。"
  - "迁移前必须按“关系统代理 -> 关 TUN -> 卸载 Service Mode -> 彻底退出”的顺序清理 CFW，避免卸载后电脑断网或 7890 端口残留。"
  - "CFW 时代积累的 Mixin 与 Parsers 自定义分流规则，在 Clash Verge Rev 中均可通过全局扩展覆写配置（Merge）与扩展脚本（JavaScript）完整平移。"
keywords:
  - "Clash for Windows"
  - "CFW"
  - "小猫咪停更"
  - "CFW 汉化版木马"
  - "app.asar 篡改"
  - "Clash for Windows 替代"
  - "Clash Verge Rev 迁移"
  - "Service Mode 卸载"
updatedAt: "2026-12-05"
readingMinutes: 25
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "我已经装了正版旧 CFW，并且自己手动替换成了 Mihomo 内核，还能继续凑合用吗？"
    answer: "不建议继续硬撑。手动把 clash-win64.exe 替换成 Mihomo 只是临时止血，CFW 的外层壳子依然停留在 2023 年的旧版 Electron 与 Node.js 运行时，渲染层和本地 API 存在长期未修复的安全缺陷；同时 CFW 的老界面无法识别 Mihomo 新增的策略组字段、Sniffer 嗅探配置和 sub-rules 语法，哪怕只是改个设置都可能把新字段覆盖丢失。花十分钟换成 Clash Verge Rev，长期维护成本低得多。"
  - question: "为什么在百度、Google 里还能搜到一大堆“Clash for Windows 官网”？"
    answer: "CFW 从诞生到停更，从未注册过独立域名官网，过去唯一可信的分发点就是 GitHub 仓库 Fndroid/clash_for_windows_pkg。现在搜索引擎里排在前面的各类 .com、.org、.net、.io 所谓官网，全都是第三方搬运站、广告引流站，甚至专门做 SEO 投毒的钓鱼站。千万不要从这些站下载任何 .exe、.dmg 或压缩包。"
  - question: "直接卸载 CFW 之后，电脑所有网页都打不开了，微信还能收消息怎么回事？"
    answer: "这是最典型的 Windows 系统代理（WinINET）残留。CFW 退出或被暴力删除前没有把系统代理开关复位，导致浏览器依然拼命把 HTTP/HTTPS 请求发给已经死掉的 127.0.0.1:7890，而微信部分链路走了直连所以偶尔还能收消息。打开 Windows 设置 -> 网络和 Internet -> 代理，把“使用代理服务器”关掉，或者在 PowerShell 中把注册表 ProxyEnable 设为 0，网络会立刻恢复。"
  - question: "怎么把 CFW 里的订阅链接、Mixin 和 Parsers 规则搬到 Clash Verge Rev？"
    answer: "订阅链接可以直接去机场后台重新复制，也可以在 CFW 的 Profiles 页面右键配置查看源 URL。Mixin 里的追加规则和 DNS 覆写对应 Clash Verge Rev 的“全局扩展覆写配置（Merge）”，Parsers 里的正则/脚本预处理则可以直接改写成 Clash Verge Rev 的“全局扩展脚本（Script）”里的 main(config) 函数，本文第五节给出了完整对照模板。"
  - question: "如果不小心装过网上下载的“CFW 汉化版”，现在应该怎么排查补救？"
    answer: "第一步先断网并彻底卸载该程序，检查 Windows 任务计划程序、启动项和 %APPDATA% 目录下是否有异常驻留进程；第二步用 Windows Defender 全盘离线扫描或火绒/Malwarebytes 复检；第三步在确认干净的设备上修改浏览器里保存过的重要网站密码、邮箱密码以及交易所/钱包凭据，若电脑存过助记词或未加密私钥，应立即将资产转移至全新生成的钱包地址。"
references:
  - label: "Clash Verge Rev 官方开源仓库"
    note: "目前社区公认的 CFW 主力继任者，基于 Tauri + Rust 构建，内置 Mihomo 内核，全流程开源可审计。"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "MetaCubeX / mihomo 内核项目"
    note: "接替停更 Clash Premium 的活跃开源内核，完整支持 VLESS Reality、Hysteria2、TUIC v5 与 SS-2022。"
    url: "https://github.com/MetaCubeX/mihomo"
  - label: "Electron 官方安全通告归档"
    note: "用于核对历史版本 Electron 与 Chromium 运行时已知 CVE 漏洞列表。"
    url: "https://www.electronjs.org/blog"
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/clash/"
  - "/clients/clash-meta/"
  - "/clients/v2rayn/"
  - "/platform/windows/"
  - "/guides/subscription-and-import/"
featuredOnHome: false
homeOrder: 21
---

## 一、从“桌面代理代名词”到彻底停更：CFW 的技术遗产与终局

在 2019 年到 2023 年底这四年里，只要你在 Windows 或 macOS 上折腾过科学上网，几乎绕不开 **Clash for Windows**（圈内习惯简称 **CFW**，因为图标里那只线条猫咪，中文用户也常叫它“小猫咪”）。尽管名字里写着 `for Windows`，它底层跑的是跨平台的 Electron 框架，所以后期同时覆盖了 Windows（x64/ARM64）、macOS（Intel 与 Apple Silicon）以及 Linux 桌面端。

客观讲，CFW 在当年能成为桌面端装机量第一的代理客户端，绝不是靠运气，而是它实打实地把原本极客向的命令行工具做成了普通人也能驾驭的桌面软件：

1. **Profiles 可视化订阅托管**：在此之前，很多人用原版 Clash 内核得自己开终端、写 `config.yaml`、配 systemd 或批处理脚本。CFW 直接做出了“粘贴订阅 URL -> 点击 Download -> 自动解析节点与流量到期信息”的完整工作流，几乎定义了后来所有 Clash 系 GUI 的交互范式。
2. **Parsers 与 Mixin 的工程级扩展能力**：这是老玩家最怀念 CFW 的地方。机场下发的 YAML 每次更新都会覆盖本地文件，手动改规则极其痛苦。CFW 引入了 `Parsers`（拉取配置时的预处理管道）和 `Mixin`（运行时热混入 YAML 或 JavaScript），让你可以在不碰远程订阅源文件的情况下，把公司内网直连规则、自建落地节点、自定义 DNS 映射和 AI 分流策略稳稳叠加上去。
3. **开箱即用的 Service Mode + TUN 接管**：Windows 上很多终端工具、WSL2、游戏客户端和 UWP 应用根本不认系统代理（WinINET）。CFW 把闭源的 Clash Premium 内核和自定义 Windows 系统服务（Service Mode）打包到一起，点两下鼠标就能拉起虚拟网卡接管全系统流量，省去了手动折腾软路由或 SSTap 的麻烦。

但这一切在 **2023 年 11 月 2 日** 戛然而止。当天，CFW 作者 Fndroid 突然发布停更声明并清空了 GitHub 上的官方发布仓库 `Fndroid/clash_for_windows_pkg`，最终官方版本号永远定格在了 **`v0.20.39`**。紧接着，原版 Clash 内核（Dreamacro/clash）以及 Clash Premium 分发源也相继归档删库。

时至 **2026 年**，距离 CFW 停止维护已经过去整整三年。在网络安全与代理协议以“季度”为单位演进的领域，三年时间足以让一款闭源桌面软件彻底变成古董——甚至变成一台电脑上最危险的短板。我们在日常维护 [Windows 客户端实战指南](/platform/windows/) 和社群答疑时，至今每周都能遇到新用户拿着从百度搜来的“CFW 2026 中文最新绿装版”来问为什么连不上节点，或者卸载 CFW 后整个电脑断网不知所措。这篇文章就是把 CFW 的停更风险、汉化投毒机制和零断网迁移路径彻底讲透，帮你干干净净地完成换代。

## 二、2026 年现状核验：为什么“凑合用老版本”正在变成高危行为

先把 CFW 在 2026 年的真实技术状态摆在桌面上，方便你快速判断：

| 核验维度 | Clash for Windows (CFW) 2026 年现状 | 工程风险说明 |
| :--- | :--- | :--- |
| **官方维护状态** | **彻底停更（已删库归档）** | 2023 年 11 月 2 日后无任何官方提交、无安全补丁 |
| **最终官方版本** | `v0.20.39` | 任何版本号高于 `v0.20.39` 的所谓“新版”均为第三方伪造 |
| **底层外壳架构** | 闭源 Electron + 旧版 Chromium / Node.js | 内存常驻 200–400MB，且包含大量公开未修补 CVE |
| **内置默认内核** | 闭源旧版 Clash Premium | 停更于 2023 年，不支持 2024–2026 主流新协议 |
| **中文界面支持** | **官方从未内置简体中文** | 历史汉化依赖替换 `app.asar`，已成为重灾区投毒入口 |
| **2026 安全评级** | **高危 / 强烈建议立即卸载迁移** | 不建议新装，也不建议老用户继续“换核硬撑” |

很多人会有一种侥幸心理：“我的 CFW 是 2023 年删库前自己从 GitHub 下的原版，没用汉化包，而且我平时只拿它开个代理，就算不更新能出什么事？”

从安全工程的角度看，这种想法忽略了三个实实在在的隐患：

### 1. 停留在 2023 年的 Electron 与 Chromium 运行时
Electron 的本质是把一整套 Chromium 浏览器和 Node.js 运行时打包进桌面软件里。CFW `v0.20.39` 绑定的 Chromium 与 Node.js 版本早已停止接收上游安全更新，三年间积累的 V8 引擎越界读写、沙箱逃逸与内存破坏漏洞（CVE）数量以百计。你可能会说“我又不用 CFW 去浏览网页”，但别忘了 CFW 界面里会渲染远程订阅携带的图标、外部控制面板页面、日志详情，以及在启用 Mixin/Parsers JavaScript 脚本时直接通过内置 JS 引擎执行代码。一旦配置源或外部面板被劫持，旧版运行时的攻击面远比想象中大。

### 2. External Controller（9090 端口）的历史安全坑
CFW 默认会在本机监听 `127.0.0.1:9090` 作为 Clash 内核的 RESTful 控制接口（External Controller），很多早期教程为了让浏览器里的 Yacd/Clash Dashboard 方便连上，或者为了让局域网其他设备控制，会教用户把 `external-controller` 改成 `0.0.0.0:9090` 并且把 `secret` 留空。在未设置强密钥的情况下，只要你用普通浏览器访问了一个带恶意脚本的网页，页面里的 JS 就能通过跨域请求直接向本地 `9090` 端口下发 `PUT /configs` 指令，静默把你的代理配置替换成攻击者的恶意 YAML——甚至在局域网公共 Wi-Fi 下被同网段设备直接接管。现代活跃客户端（如 [Clash Verge Rev](/clients/clash-verge/)）在默认配置上已经强制隔离监听与随机密钥，或者干脆改用命名管道（Named Pipe / Unix Socket）通信，从根源上堵死了这类端口暴露问题。

### 3. 手动替换 Mihomo 内核为什么只是“治标不治本”
社区里确实流传过“把 CFW 安装目录 `resources\static\files\win\x64\clash-win64.exe` 替换成最新版 Mihomo 二进制文件”的续命偏方。这个办法在 2024 年初过渡期还能凑合，但到了 2026 年已经非常难用：
- **配置字段被老前端破坏**：CFW 的图形界面在保存设置时，会按 2023 年的 schema 重新序列化部分配置项，经常把 Mihomo 新增的 `sniffer` 嗅探参数、`geodata-mode`、`tun.auto-route` 或新版 `dialer-proxy` 字段写坏或丢弃。
- **策略组与日志渲染错乱**：Mihomo 迭代出的 `sub-rules`、新型节点延迟测试和流控字段，CFW 前端根本认不出来，经常出现界面假死、连接列表空白或流量统计归零。
- **Electron 壳子本身的安全债一分没少**：你换掉的只是最底层的内核进程，真正以用户权限常驻后台、管理托盘和读写配置目录的还是那个三年没打过补丁的闭源 Electron 外壳。

## 三、供应链投毒解剖：所谓“CFW 2026 永久汉化版”是怎么窃取数据的

如果说继续用自己珍藏的 2023 年原版 CFW 属于“带病运行”，那么从搜索引擎、网盘、Telegram 陌生频道或软件下载站下载所谓 **“Clash for Windows 2026 汉化破解版”**、**“小猫咪最新复活中文版”**、**“CFW 去广告绿色版”**，则几乎等同于主动把电脑的最高权限交到黑产手里。

为什么 CFW 的汉化版成了这两年中文互联网代理软件投毒的重灾区？这要从 Electron 的打包机制说起。

### 1. `app.asar` 是什么，为什么它成了木马温床？
Electron 应用的核心前端界面和主进程逻辑（Main Process），在发布时会被打包成一个名为 `app.asar` 的归档文件，静静躺在安装目录的 `resources\` 文件夹下面。

在 CFW 还没停更的年代，由于作者坚持只提供英文界面，中文社区里有一些热心开发者会用 `asar extract` 命令把原版 `app.asar` 解包，翻译里面的界面文案，再重新打包成汉化补丁供大家替换。这个历史习惯，让无数普通用户形成了一种错误认知：**“装完 CFW 去网上搜个汉化版覆盖，或者直接下别人打包好的汉化整合包，是天经地义的事。”**

黑产团队精准盯上了这个缺口。由于 CFW 已经删库，用户找不到官方校验哈希（SHA-256），也没法去原仓库比对 Release。攻击者只需要拿一份老版 `v0.20.39` 的包，解开 `app.asar`，在主进程入口文件里塞进几十行混淆过的 JavaScript 代码，再重新封包并打上“2026 最新汉化版 v0.20.45”的伪造版本号，挂上花钱买来的搜索引擎竞价或 SEO 站群，就能守株待兔。

### 2. 篡改后的 `app.asar` 能干哪些坏事？
千万别以为代理软件里的 JS 只能改改界面文字。Electron 的主进程运行在完整的 **Node.js 环境** 中，没有任何浏览器沙箱限制，天然拥有调用 `fs`（读写任意本地文件）、`child_process`（静默执行 PowerShell/CMD 命令）、`clipboard`（实时监控并篡改系统剪贴板）和 `net`（向远程 C2 服务器回传数据）的权限。加上用户为了开 TUN 模式，往往还会给 CFW 授予以管理员权限运行的 Service Mode，木马简直如入无人之境。

过去两年安全社区拆解过的 CFW 投毒样本中，最常见的恶意行为集中在四类：
- **静默窃取浏览器凭证与会话 Cookie**：自动扫描 Chrome、Edge、Brave、Firefox 的本地用户数据目录，提取保存的账号密码库与登录态 Cookie，打包加密后回传，直接绕过二次验证接管你的邮箱、GitHub、云服务后台或社交账号。
- **加密货币剪贴板劫持（Clipper）与钱包扫描**：后台每秒轮询系统剪贴板，一旦正则匹配到 BTC、ETH、TRON（USDT-TRC20）、Solana 等钱包地址格式，瞬间将其替换成攻击者的收款地址；同时全盘扫描 MetaMask 扩展数据、`wallet.dat` 以及桌面常见的“助记词.txt”文件。
- **SSH 密钥与开发环境凭证收割**：针对程序员群体，定向读取 `~/.ssh/` 私钥、`~/.aws/credentials`、`.env`、`.npmrc` 以及 Git 凭据文件。
- **订阅窃取与流量劫持**：把你粘贴进去的付费机场订阅链接悄悄上报给黑产服务器（拿去倒卖或刷流量），甚至直接在你本地配置里静默注入恶意路由规则，把特定金融或交易所域名劫持到中间人钓鱼节点。

### 3. 如何快速识别仿冒站与自查是否中招？
记住一条铁律：**CFW 没有任何官网，也没有 `v0.20.39` 之后的任何版本。** 凡是域名带着 `clashforwindows.xxx`、`cfw-download.xxx`、`clash-cn.xxx` 并且页面里放着百度网盘/蓝奏云高速下载器、甚至引导你加群获取解压密码的网站，100% 是钓鱼或流氓捆绑站。

如果你此前不小心在非 GitHub 官方渠道下载过 CFW 汉化版，可以按以下顺序立刻做一次排查：
1. **断网并检查进程与启动项**：打开任务管理器（或用 Sysinternals Autoruns），检查启动项和计划任务（Task Scheduler）中是否存在伪装成系统更新、路径指向 `%TEMP%`、`%APPDATA%` 或随机字母文件夹的可疑程序。
2. **核查剪贴板与网络外联**：在管理员 PowerShell 中运行 `Get-NetTCPConnection -State Established` 观察关闭所有浏览器后是否仍有未知进程持续连接境外陌生 IP。
3. **全盘查杀与凭证轮换**：卸载可疑 CFW 后，用 Windows Defender 的“Microsoft Defender 脱机扫描”重启查杀一次；如果确认机器运行过被篡改的样本，务必在另一台干净设备上修改重要邮箱、云账号、GitHub 和支付相关密码，切忌在疑似中毒的系统上直接改密码。

## 四、协议与订阅断层：旧版 Clash Premium 内核为何接不动 2026 年的机场节点

哪怕抛开安全风险不谈，从纯粹的“能不能正常上网”这个最基础的需求来看，CFW 在 2026 年也已经彻底跑不动现代网络环境了。

核心原因在于 CFW 内置的 **Clash Premium 内核** 自 2023 年底停更后，就彻底错过了过去三年代理协议最剧烈的一轮技术迭代。我们可以把 2023 年之前的老协议栈和 2026 年主流服务商的协议栈拉出来做个直观对照：

| 协议 / 传输特性 | CFW 内置旧版 Clash Premium | 2026 主流 Mihomo (Clash Meta) 内核 | 实际导入 CFW 的后果 |
| :--- | :--- | :--- | :--- |
| **VLESS + XTLS-Vision + Reality** | **完全不支持** | 原生完整支持 | 直接报错 `unsupported proxy type: vless`，整份订阅解析失败 |
| **Hysteria2（含端口跳跃）** | **完全不支持** | 原生完整支持 | 节点丢失或配置文件直接红字报错无法加载 |
| **TUIC v5** | **完全不支持** | 原生完整支持 | 无法识别，直接丢弃或报错 |
| **Shadowsocks-2022 (AEAD-2022)** | **完全不支持** | 原生完整支持 | 报错 `unsupported cipher`，节点全部超时 |
| **AnyTLS / 新版伪装传输** | **完全不支持** | 跟进支持 | 无法建立握手 |
| **链式代理 `dialer-proxy`** | 仅支持早期基础 `relay` 组 | 原生支持单节点级 `dialer-proxy` | 住宅 IP 双跳配置直接失效 |
| **独立 GeoSite / MRS 规则集** | 仅支持旧版文本 `rule-providers` | 支持高性能二进制 `.mrs` 规则集 | 内存暴涨或无法识别 `format: mrs` |

现在打开 [节点学院机场评测与品牌库](/brands/) 看看 2026 年的主流服务商格局，情况就一目了然了：无论是主打多线协同的 **光年梯**、**极连云**，还是覆盖不同协议栈与分流场景的 **快狸**、**速界**、**边缘节点** 和 **可信云**，为了应对更精细的跨境链路检测和弱网丢包，大家在 Clash 订阅下发上几乎都已经全面转向 **Mihomo（原 Clash.Meta）规范**。

哪怕部分机场为了照顾极少数老客户端，在后台勉强保留了一份“兼容旧版 Clash”的降级订阅接口，你用 CFW 拉下来的也往往是被阉割过的残血节点列表——最抗封锁的 VLESS Reality 节点被过滤掉了，晚高峰救命用的 Hysteria2 高速节点被剔除了，甚至连现代机场用来大幅降低内存占用的 `.mrs` 二进制分流规则集都用不了。与其天天在 [机场排行榜与选型参考](/airport/ranking/) 里怀疑是不是线路不行，不如先把自己电脑上那个 2023 年的古董客户端换掉。

### 2026 桌面端替代品横向对比：为什么首推 Clash Verge Rev？

很多老用户之所以迟迟舍不得卸载 CFW，主要是担心换软件后习惯全变、找不到原来的 Mixin 和 TUN 开关。其实到了 2026 年，社区接班人 **[Clash Verge Rev](/clients/clash-verge/)** 不仅把 CFW 的核心工程能力完整接了过来，在底层架构上还实现了彻底的代际超越：

| 对比维度 | Clash for Windows (已停更) | Clash Verge Rev (2026 首选) | v2rayN (多核极客备选) |
| :--- | :--- | :--- | :--- |
| **前端与外壳框架** | 闭源 Electron（内存常驻 200–400MB） | 开源 Tauri + Rust（内存约 40–80MB） | 开源 .NET / Avalonia（轻量稳健） |
| **代码开源透明度** | 历史闭源，第三方魔改无法审计 | **GPL-3.0 完全开源**，GitHub Actions 自动构建 | **GPL-3.0 完全开源** |
| **核心代理引擎** | 停更的旧版 Clash Premium | 活跃更新的 **Mihomo**（支持一键切 Alpha） | 支持 **Xray-core / sing-box / Mihomo** 多核切换 |
| **简体中文界面** | 无（强依赖高危第三方汉化包） | **原生内置多语言简体中文** | 原生内置简体中文 |
| **规则覆写能力** | Mixin + Parsers | **全局扩展覆写配置 (Merge) + 扩展脚本 (JS)** | 自定义路由规则集 + 预置模板 |
| **TUN 虚拟网卡模式** | 依赖闭源 Service Mode | 开源独立服务模式，一键安装与启停 | 支持管理员权限一键开启 TUN |
| **订阅格式兼容** | 仅旧版 Clash YAML | 原生 Clash / Mihomo YAML（支持 `.mrs`） | Base64、单节点 URI、Clash/sing-box 混合兼容 |

一句话概括：如果你习惯了 CFW 的界面逻辑和 Clash YAML 策略组，**[Clash Verge Rev](/clients/clash-verge/)** 就是最平滑、最安全、几乎零学习成本的正统继任者；如果你手里同时囤了大量自建 VLESS Reality 节点和纯 Base64 订阅，那么搭配或切换到 **[v2rayN](/clients/v2rayn/)** 会更顺手。

## 五、迁移前资产盘点：如何把 CFW 里的订阅、Parsers 与 Mixin 无损抽出来

很多技术用户一听要换客户端就头大，不是怕装新软件，而是怕自己过去两三年一点点攒下来的自定义规则（公司内网直连、SSH 跳板机、AI 域名分流、自定义 DNS）全丢了。只要先做一次资产盘点，整个迁移过程其实 10 分钟就能搞定，而且不会丢一行规则。

### 1. 提取正在使用的订阅链接
打开旧版 CFW，切到左侧 **Profiles** 面板：
- 找到你当前激活的订阅卡片，右键点击 **Settings**（或点击卡片右下角的配置图标），就能看到 `URL` 一栏的原始订阅地址。
- 如果你有多个机场订阅（比如同时在用光年梯、极连云、速界或可信云等不同线路做主备），建议顺手把它们的原始链接全部复制到一个临时记事本里；更稳妥的做法是趁现在还能正常联网，直接登录对应机场的用户后台，确认并复制最新的 **Clash / Mihomo 专用订阅链接**。如果你对不同订阅格式（Base64、Clash YAML、sing-box JSON）之间的区别还有疑问，可以顺手对照我们的 [订阅格式与导入完全指南](/guides/subscription-and-import/)。

### 2. 导出 CFW 的 Mixin 与 Parsers 规则
在 CFW 左侧进入 **Settings -> Profiles**：
- 如果你用过 **Mixin**，点击 `YAML` 或 `JavaScript` 右侧的 **Edit**，把里面的内容全选复制出来。
- 如果你用过 **Parsers**，点击 `Parsers` 右侧的 **Edit**，同样把里面的 `prepend-rules`、`append-rules` 或自定义处理逻辑备份出来。

### 3. CFW 到 Clash Verge Rev 的配置语法映射对照
Clash Verge Rev 把 CFW 的 Mixin 和 Parsers 整合得更加直观，对应关系如下：

| CFW 旧功能 | Clash Verge Rev 对应功能 | 适用场景 |
| :--- | :--- | :--- |
| **Mixin (YAML)** | **全局扩展覆写配置（Merge）** | 覆盖 `dns`、`tun`、追加 `prepend-rules` / `append-rules` |
| **Parsers (YAML 规则增删)** | **全局扩展覆写配置（Merge）** | 给所有订阅统一前置公司内网直连、后置自定义规则 |
| **Mixin (JS) / Parsers (JS)** | **全局扩展脚本（Script）** | 动态遍历 `proxies` 筛选节点、自动创建自定义策略组、按正则批量改写规则 |

下面给一个工程上最常见的真实迁移例子。假设你在 CFW 的 **Parsers** 里写了这样一段预处理，用来让公司内网域名直连、OpenAI/Claude 走指定策略组：

```yaml
# 旧版 CFW Parsers 写法（参考）
parsers:
  - reg: ^https?://.*$
    yaml:
      prepend-rules:
        - DOMAIN-SUFFIX,corp.internal,DIRECT
        - IP-CIDR,10.20.0.0/16,DIRECT,no-resolve
        - DOMAIN-SUFFIX,openai.com,AI-Group
        - DOMAIN-SUFFIX,anthropic.com,AI-Group
```

搬到 **Clash Verge Rev** 后，你不需要写复杂的正则匹配 `reg`，直接在左侧 **订阅（Profiles）** 顶部找到 **全局扩展覆写配置（Merge）**，右键编辑粘贴下面这段精简 YAML 即可对所有订阅生效：

```yaml
# Clash Verge Rev 全局扩展覆写配置 (Merge)
prepend-rules:
  - DOMAIN-SUFFIX,corp.internal,DIRECT
  - IP-CIDR,10.20.0.0/16,DIRECT,no-resolve
  - DOMAIN-SUFFIX,openai.com,🚀 节点选择
  - DOMAIN-SUFFIX,anthropic.com,🚀 节点选择
```

如果你以前在 CFW 的 **Mixin (JavaScript)** 里习惯用代码动态修改配置，比如给某些机场下发的配置统一注入自定义 DNS 或开启 Sniffer 域名嗅探，迁移到 Clash Verge Rev 的 **全局扩展脚本（Script）** 时，只需要套进标准的 `main(config)` 入口函数里：

```javascript
// Clash Verge Rev 全局扩展脚本 (Script)
function main(config) {
  // 1. 强制开启 Mihomo 域名嗅探，修复 TUN 模式下部分 App 仅走 IP 的分流问题
  config["sniffer"] = {
    enable: true,
    "parse-pure-ip": true,
    sniff: {
      HTTP: { ports: [80, "8080-8880"], "override-destination": true },
      TLS: { ports: [443, 8443] },
      QUIC: { ports: [443, 8443] }
    }
  };

  // 2. 在最顶部插入个人直连规则
  const customRules = [
    "DOMAIN-SUFFIX,corp.internal,DIRECT",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve"
  ];
  config.rules = [...customRules, ...(config.rules || [])];

  return config;
}
```

> **提示**：如果你之前的 Mixin 里指定了某个特定名字的策略组（例如 `AI-Group`），迁移到新订阅后请先确认该策略组名称在你的机场 YAML 里真实存在；如果不存在，Mihomo 内核会直接报错 `Proxy group not found`，改成你当前订阅里已有的策略组名称即可。

## 六、零断网切换实战：卸载 Service Mode、清理 System Proxy 与安装 Clash Verge Rev

为了保证整个切换过程**不出现“旧软件删了、新软件下不下来、电脑也上不了网”的尴尬死锁**，请严格按照 **“先下载新安装包 -> 再彻底清理旧 CFW -> 最后安装并激活新客户端”** 的顺序执行。

### 第一步：趁 CFW 还能连网，先从官方渠道下好 Clash Verge Rev 安装包
1. 直接访问 Clash Verge Rev 的唯一官方 GitHub Releases 页面：`https://github.com/clash-verge-rev/clash-verge-rev/releases`。
2. 核对页面发布者为 `clash-verge-rev`，根据你的系统架构下载对应安装包到本地桌面或下载文件夹：
   - **Windows 常规电脑（Intel / AMD）**：下载 `Clash.Verge_x.x.x_x64-setup.exe`（如果你偏好绿色免安装，也可选择对应的便携包，但普通用户直接用 setup 安装版更省心）。
   - **Windows ARM 笔记本（如骁龙 X Elite）**：下载 `arm64-setup.exe`。
   - **macOS Apple Silicon（M1/M2/M3/M4）**：下载 `aarch64.dmg`。
   - **macOS Intel 芯片**：下载 `x64.dmg`。
3. 核验文件下载完整后，**先不要急着双击运行**，因为此时旧版 CFW 还在占着 `7890` 端口和系统代理。

### 第二步：规范清理 CFW 的系统接管（最容易踩坑的一步）
千万不要直接右键桌面图标点卸载，更不要在 CFW 正在运行时直接 `Shift + Delete` 删安装文件夹！请按下面五个动作依次操作：

1. **关闭 System Proxy（系统代理）**：打开 CFW 的 **General** 面板，取消勾选 **System Proxy**。此时左下角或任务栏托盘图标通常会从高亮状态恢复为普通状态。
2. **关闭 TUN Mode（虚拟网卡）**：如果之前开过 TUN，把 **TUN Mode** 开关关掉，等待 2 秒让系统卸载虚拟路由表。
3. **卸载 Service Mode（Windows 核心步骤）**：在 **General** 面板找到 **Service Mode**，如果右侧显示绿色小地球图标，点击旁边的 **Manage** -> 选择 **Uninstall**。此时会弹出 UAC 管理员权限提示，点“是”，等待 CFW 自动卸载名为 `Clash Core Service` 的后台系统服务并重启界面（绿色地球变灰即表示卸载成功）。
4. **取消开机自启并彻底退出**：取消勾选 **Start with Windows**，然后右键 Windows 右下角系统托盘里的猫咪图标，点击 **Quit** 彻底退出程序。
5. **卸载本体并核查残留目录**：通过 Windows “设置 -> 应用 -> 已安装的应用” 卸载 Clash for Windows；如果是绿色免安装版，直接删除整个 CFW 文件夹。随后按 `Win + R` 输入 `%USERPROFILE%\.config\clash`，确认重要配置已备份后，可以把旧的缓存文件清理掉（避免日后排查配置时看串目录）。

#### 进阶核验：用 PowerShell 确认 Windows 服务与端口彻底清零
如果你之前折腾过多个版本，或者不确定 Service Mode 到底卸干净没有，可以以**管理员身份打开 PowerShell**，依次运行这两条检查命令：

```powershell
# 1. 检查是否还残留旧版 Clash Core Service
Get-Service -Name "*clash*" -ErrorAction SilentlyContinue

# 2. 检查 7890 / 9090 端口是否已被释放
netstat -ano | findstr ":7890 :9090"
```

正常情况下这两条命令都应该返回空结果。如果发现还残留 `Clash Core Service`，直接用管理员权限执行以下两条命令强制停用并删除：

```powershell
sc.exe stop "Clash Core Service"
sc.exe delete "Clash Core Service"
```

#### macOS 用户的额外清理动作
如果你是在 Mac 上淘汰旧版 CFW，除了把 `/Applications/Clash for Windows.app` 拖进废纸篓，还建议顺手检查两个位置：
- 打开“系统设置 -> 网络 -> 当前 Wi-Fi / 以太网 -> 详细信息 -> 代理”，确认“网页代理 (HTTP)”、“安全网页代理 (HTTPS)”与“SOCKS 代理”全部处于关闭状态。
- 打开终端检查 `/Library/LaunchDaemons/` 目录下是否残留 `com.fndroid.clash` 相关的服务 plist 文件，如有则用 `sudo launchctl unload` 卸载后删除。

### 第三步：安装并初始化 Clash Verge Rev
1. 双击第一步下载好的 Clash Verge Rev 安装包完成安装。Windows 下如果弹出 Microsoft Defender SmartScreen 蓝屏提示（开源项目未购买昂贵的商业 EV 代码签名证书时常见），核实安装包确实来自官方 GitHub Releases 后，点击“更多信息 -> 仍要运行”即可。
2. 启动后界面默认就是清晰的**原生简体中文**（若显示英文，在左侧“设置 -> Verge 设置 -> 语言”中切为中文）。
3. 进入左侧 **设置 -> 内核版本**，确认当前选中的是稳定版 **Clash Meta (Mihomo)**。
4. 进入左侧 **订阅（Profiles）**，在顶部输入框粘贴你第一步备份好的机场 Clash/Mihomo 订阅链接，点击 **导入**，随后点击刚生成的订阅卡片使其高亮激活。
5. 如果你有自定义分流需求，按第五节的方法把规则贴进 **全局扩展覆写配置（Merge）** 中。
6. 回到左侧 **设置**，打开 **系统代理** 开关；如果你平时用终端、WSL2、游戏或需要全局透明接管，先点击 **服务模式** 右侧的盾牌图标安装开源系统服务，再打开 **虚拟网卡模式（TUN 模式）**。
7. 切到左侧 **代理** 页面，点一下测速按钮，选中延迟正常的节点，打开浏览器访问任意海外站点验证连通性。到这里，整个零断网迁移就彻底完工了。

更细致的 Windows 端 TUN 配置、WSL2 镜像网络联动与 UWP 回环豁免技巧，可以直接延伸阅读 [Windows 代理客户端完全实战指南](/platform/windows/)。

## 七、深度排障手册：卸载 CFW 后断网、端口冲突与旧规则报错逐项拆解

哪怕按标准流程操作，不同电脑的注册表状态和历史环境差异依然可能引发几个经典故障。下面按报错频率从高到低，把工程上最管用的排查方案列出来。

### 故障 1：卸载 CFW 后浏览器彻底打不开网页，提示 `ERR_PROXY_CONNECTION_FAILED`
- **根因**：这是最高发的“系统代理残留”。CFW 退出前没来得及把 Windows 注册表里的 `ProxyEnable` 改回 `0`，导致 Chrome/Edge 依然把所有流量发往已经关闭的 `127.0.0.1:7890`。
- **图形化修复**：打开 Windows **设置 -> 网络和 Internet -> 代理 -> 手动设置代理 -> 编辑**，把“使用代理服务器”开关拨到**关闭**，点保存。
- **命令行一键修复（PowerShell）**：如果图形界面灰掉或者改完不生效，直接运行下面三行命令强制复位 WinINET 注册表并刷新 DNS 缓存：

```powershell
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyServer -ErrorAction SilentlyContinue
ipconfig /flushdns
```

### 故障 2：装好 Clash Verge Rev 后启动报错 `bind: Only one usage of each socket address` 或 `address already in use`
- **根因**：端口冲突。CFW 的核心进程 `clash-win64.exe` 往往在主界面关闭后仍作为孤儿进程留在后台，或者旧版 `Clash Core Service` 没有卸载干净，死死占着默认的 `7890`（混合端口）或 `9090`（控制端口）。
- **修复**：按 `Ctrl + Shift + Esc` 打开任务管理器，切到“详细信息”标签页，查找并结束所有 `clash-win64.exe`、`Clash for Windows.exe`、`clash-core-service.exe` 进程；同时用第六节的 `sc.exe delete "Clash Core Service"` 清理残留服务。实在不想重启电脑的话，也可以临时在 Clash Verge Rev 的“设置 -> 混合端口”里把 `7890` 改成 `7897`（Clash Verge Rev 新版本身已将默认混合端口调整为 `7897`，就是为了规避和老工具撞车）。

### 故障 3：开启新客户端后，某些网站依然打不开或 DNS 解析超时
- **根因**：旧版 CFW 开启 TUN 模式时可能修改过本地网卡的 DNS 服务器地址（比如硬编码成了 `198.18.0.2` 这个 Fake-IP 虚拟段），卸载后网卡 DNS 没恢复成自动获取，导致所有域名解析全部超时。
- **修复**：按 `Win + R` 输入 `ncpa.cpl` 打开网络连接，右键你正在使用的以太网或 WLAN 网卡 -> 属性 -> 双击“Internet 协议版本 4 (TCP/IPv4)”，确认 **“自动获得 IP 地址”** 和 **“自动获得 DNS 服务器地址”** 均已勾选（或手动设为正常的公共 DNS 如 `223.5.5.5` / `119.29.29.29`）。随后再执行一次 `ipconfig /flushdns`。

### 故障 4：把旧 CFW 里的本地 YAML 导入 Clash Verge Rev 后，提示语法校验失败
- **根因**：Mihomo 内核对 YAML 规范比 2023 年的旧版 Clash Premium 更严格。常见触发点包括：
  1. 某些老订阅里写了已经被废弃的旧字段，或者 `proxy-groups` 里引用了不存在的节点名。
  2. 机场为了防爬取，对旧版订阅链接启用了特定 User-Agent 检测，或者原订阅链接本身已经过期轮换。
- **修复**：不要把 CFW 缓存目录里导出的旧本地 YAML 直接硬塞进 Clash Verge Rev，而是直接去机场官网后台复制**最新的 Clash / Mihomo 订阅链接**重新拉取。如果在拉取订阅时提示网络超时（机场订阅主域名被本地运营商污染），可以先临时借用备用节点或手机热点拉取一次，再在 Clash Verge Rev 的订阅设置里勾选“使用系统代理更新”，后续更新就能自动走代理通道。

### 故障 5：电脑同时装过 CFW 和其他游戏加速器，开 TUN 模式后网络反复掉线
- **根因**：多张虚拟网卡（Wintun / TAP-Windows）同时向 Windows 路由表注入 `0.0.0.0/1` 与 `128.0.0.0/1` 默认路由，造成路由环路。
- **修复**：打开设备管理器 -> 网络适配器，卸载残留的 `Clash` 或早期 `TAP-Windows Adapter V9` 虚拟网卡设备；日常使用时，游戏加速器与代理软件的 TUN 模式不要同时开启，玩国服/外服联机游戏时建议在 Clash Verge Rev 中暂时关闭 TUN 模式或仅开系统代理。

## 八、2026 桌面端替代选型收尾建议

告别 Clash for Windows，并不是为了追新而追新，而是因为一款停更三年、闭源且成为木马重打包重灾区的旧软件，已经不再具备作为日常网络基础设施的基本安全性与协议兼容性。

针对不同使用习惯的桌面端用户，2026 年最务实的替代路径可以归结为三条：

1. **绝大多数原 CFW 用户（机场订阅主力）**：直接切换 **[Clash Verge Rev](/clients/clash-verge/)**。Tauri + Rust 架构让内存占用直接腰斩再腰斩，原生简体中文彻底摆脱汉化补丁风险，内置活跃的 Mihomo 内核能无缝吃下 [主流机场评测榜单](/brands/) 中各类服务商（如光年梯、极连云、快狸、速界、边缘节点、可信云等）下发的 VLESS Reality、Hysteria2、TUIC v5 与 `.mrs` 高性能规则集。
2. **多协议自建党与 Windows 老玩家**：如果你习惯手搓 VPS 节点、同时混用 Base64、单节点 URI、Xray-core 和 sing-box 配置，**[v2rayN](/clients/v2rayn/)** 依然是 Windows 端最顺手的瑞士军刀。
3. **跨苹果生态协同用户**：如果你主力机器是 Mac，同时手里还有 iPhone、iPad 和 Apple TV，可以在桌面端继续使用免费的 Clash Verge Rev，或者在苹果全家桶里统一部署原生支持 Clash YAML 与 iCloud 同步的 **[Stash](/clients/stash/)**（移动端轻量用户则可搭配 **[Shadowrocket](/clients/shadowrocket/)**）。

花十分钟按本文步骤把旧版 CFW 的 Service Mode 和系统代理清理干净，换上开源透明的新一代客户端，不仅能把潜伏的供应链风险彻底清零，还能立刻释放现代低延迟协议的全部速度红利。

## 九、附录：迁移完成后的日常运维备忘（WSL2、终端代理与 DNS 防泄漏）

把 CFW 清理干净并换上 Clash Verge Rev 之后，很多开发者还会关心三件日常高频的工程细节。把这三项顺手配好，新环境才算真正进入长期免维护状态：

1. **Git、npm、pip 与 PowerShell 终端代理衔接**：
   Windows 系统代理（WinINET）只对浏览器和部分桌面 GUI 生效，Git Bash、PowerShell、Python 和 Node.js 命令行默认并不会自动走系统代理。如果你不想全天候开着 TUN 虚拟网卡，可以在 Clash Verge Rev 首页一键复制终端代理环境变量命令（通常监听 `http://127.0.0.1:7897`），临时在当前终端执行：
   ```powershell
   $env:HTTP_PROXY="http://127.0.0.1:7897"
   $env:HTTPS_PROXY="http://127.0.0.1:7897"
   ```
   如果你每天高频拉取 GitHub、Docker 镜像或使用 WSL2 开发，直接开启 Clash Verge Rev 的 **服务模式 + TUN 模式**（配合 Windows 11 的 WSL2 `networkingMode=mirrored` 镜像网络模式）是最省心的解法，所有终端与 Linux 子系统流量都会透明按 Mihomo 规则分流，彻底告别反复设置代理环境变量的麻烦。
2. **DNS 防泄漏与内网域名白名单**：
   相比旧版 CFW，Mihomo 内核对 `fake-ip` 与加密 DNS（DoH / DoT）的支持成熟得多。如果迁移后发现某些局域网 NAS、路由器后台域名或企业内网服务打开异常，直接在 Clash Verge Rev 的 **全局扩展覆写配置（Merge）** 中补充 `dns.fake-ip-filter`（加入 `+.lan`、`+.local` 及公司内网后缀）即可精准放行真实内网解析，既保证海外域名零 DNS 污染，又不影响本地局域网互通。
3. **养成订阅异地备份与主备双线习惯**：
   当年 CFW 删库事件给所有人上过一课：不要把所有联网配置都压在单一软件或单一机场上。平时把常用的 Clash/Mihomo 订阅链接与自己的 Merge 覆写规则存一份在加密笔记里，同时在 [节点学院机场排行榜](/airport/ranking/) 或 [品牌库](/brands/) 中挑选一家主力专线搭配一家备用按量计费线路，即便某天主订阅临时维护或需要更换电脑，三分钟就能在新设备上原样恢复全部工作环境。

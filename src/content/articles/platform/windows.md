---
title: "Windows 机场配置完全教程：主流客户端选型、系统代理、TUN 模式、WSL2 与深度排障"
description: "面向 Windows 10/11 用户的系统级代理实战手册，深入拆解 Clash Verge Rev、v2rayN 与 sing-box 选型、CFW 停更后的安全迁移、WinINET 系统代理与 Wintun TUN 虚拟网卡差异、UWP 回环豁免、WSL2 镜像网络联动以及端口占用与防火墙排障。"
routePath: "/platform/windows/"
section: "platform"
sectionLabel: "系统教程"
articleType: "TechArticle"
answerFirst: "Windows 10/11 环境建议直接从持续维护的开源客户端 Clash Verge Rev（Mihomo 内核）或 v2rayN（多核心）入手，彻底放弃已停更的 Clash for Windows；日常浏览器场景使用系统代理配合规则分流即可，涉及 WSL2、Git/PowerShell 终端、UWP 商店、Docker 或联机游戏时，再启用基于 Wintun 驱动与 Service Mode 的 TUN 虚拟网卡接管。"
keyTakeaways:
  - "已归档停更的 Clash for Windows (CFW) 既不支持 Hysteria2 / VLESS Reality 等现代传输协议，也无法获得安全更新，卸载前务必先关闭系统代理与服务模式再迁移到 Clash Verge Rev 或 v2rayN。"
  - "系统代理依赖 WinINET 注册表键值，只对主动读取系统设置的浏览器和部分桌面程序生效，原生终端、游戏客户端和大部分 UDP 流量会直接绕过。"
  - "Wintun TUN 模式在三层路由表接管整机流量，搭配 Service Mode 可免去每次右键管理员启动，但要留意与公司 VPN、Hyper-V 虚拟交换机和杀软的驱动冲突。"
  - "Windows 11 22H2 及以上版本的 WSL2 可开启 mirrored 镜像网络模式，配合 autoProxy 或宿主 TUN 模式彻底告别传统 NAT 下手动填宿主机 IP 的折腾。"
  - "遇到端口被占用、内核启动失败时，优先用 netsh 检查 Hyper-V/WSL2 动态保留端口段，把混合端口改到 17897 或 27890 这类避开保留区间的高位端口。"
keywords:
  - "Windows 机场教程"
  - "Clash Verge Rev Windows"
  - "v2rayN 配置"
  - "Windows TUN 模式"
  - "Wintun 驱动"
  - "WSL2 代理 mirrored"
  - "UWP 回环豁免"
  - "Windows 系统代理排查"
updatedAt: "2026-12-05"
readingMinutes: 24
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "Windows 上以前装的 Clash for Windows 还能凑合用吗？"
    answer: "不建议继续使用。Clash for Windows 及其内置的老版 Clash 内核早已停止维护，缺少对 VLESS Reality、Hysteria2、TUIC 等主流协议的支持，许多机场（如光年梯、极连云等提供的 Mihomo/Clash Meta 订阅）的新节点在老内核里根本无法解析，而且旧版 Electron 壳子也存在已知漏洞。把订阅链接导出后直接迁移到 Clash Verge Rev 即可。"
  - question: "系统代理和 TUN 模式需要同时打开吗？"
    answer: "绝大多数情况下不需要。开启 TUN 模式后，除排除路由和直连段外的系统流量都会进入 Wintun 虚拟网卡统一由内核分流；如果同时把系统代理也开着，浏览器走 HTTP 代理端口、终端走 TUN 网卡，两条链路混在一起，出问题时看连接日志和排查抓包工具（如 Fiddler、Charles）会非常麻烦。"
  - question: "电脑异常关机或直接杀掉客户端后，所有网页都打不开了怎么办？"
    answer: "这是典型的系统代理注册表残留。打开 Windows「设置 -> 网络和 Internet -> 代理 -> 手动设置代理」，把「使用代理服务器」关掉就能立刻恢复；如果习惯命令行，也可以在 PowerShell 里把 HKCU 注册表下的 ProxyEnable 设为 0。"
  - question: "开了 TUN 模式之后，为什么部分国内软件反而断网或者延迟暴增？"
    answer: "常见原因集中在四点：一是 Service Mode 没真正跑起来，Wintun 网卡创建失败或权限不足；二是 Windows Defender 或第三方安全软件把 wintun.dll 或内核进程拦截了；三是 Fake-IP 缓存残留叠加本地 DNS 缓存未刷新；四是机器上同时装了其他 VPN、校园网客户端或游戏加速器，抢占了 0.0.0.0/0 默认路由。"
  - question: "WSL2 里执行 apt、git、curl 总是连接宿主机代理失败，怎么彻底解决？"
    answer: "如果你用的是 Windows 11 22H2 及以上版本，最省心的办法是在用户目录的 .wslconfig 中启用 networkingMode=mirrored 与 autoProxy=true，让 WSL2 直接共享宿主机的回环地址 127.0.0.1 与代理配置，不需要再写脚本动态抓 /etc/resolv.conf 里的宿主机 IP。"
  - question: "Microsoft Store、Xbox 应用或网易云 UWP 版开代理后一直提示无网络怎么办？"
    answer: "Windows 对 UWP 沙盒应用默认施加了网络回环隔离（Network Isolation），禁止它们访问 127.0.0.1。在 Clash Verge Rev 或 v2rayN 里打开自带的 UWP 回环豁免工具勾选对应应用，或者直接切到 TUN 模式即可解决。"
references:
  - label: "Clash Verge Rev 官方仓库"
    note: "基于 Tauri 与 Mihomo (Clash.Meta) 内核的跨平台开源代理客户端，Windows 端支持服务模式与 Wintun。"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "v2rayN 官方仓库"
    note: "Windows 平台老牌多核心开源客户端，可自由切换 Xray-core、sing-box 与 Mihomo 内核。"
    url: "https://github.com/2dust/v2rayN"
  - label: "Wintun 官方文档"
    note: "WireGuard 团队开发的高性能 Windows 三层虚拟网卡驱动架构与实现说明。"
    url: "https://www.wintun.net/"
  - label: "Microsoft WSL 高级网络配置文档"
    note: "微软官方关于 .wslconfig 中 mirrored 镜像网络模式、autoProxy 与 dnsTunneling 的参数说明。"
    url: "https://learn.microsoft.com/en-us/windows/wsl/wsl-config"
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/v2rayn/"
  - "/clients/clash-for-windows/"
  - "/troubleshooting/dns-and-tun-guide/"
  - "/guides/subscription-and-import/"
  - "/airport/ranking/"
  - "/brands/"
featuredOnHome: false
homeOrder: 99
---

Windows 是中文桌面用户基数最大、同时网络协议栈历史包袱也最重的操作系统。一台日常既要打游戏、开微信和国内网银，又要写代码、跑 WSL2、拉 Docker 镜像、刷海外技术文档的 Windows 电脑，网络环境远比表面上看起来复杂得多。很多人装好客户端、导入订阅、点下开关，浏览器里能打开 Google 就以为万事大吉，结果转头打开 PowerShell 跑 `git clone` 超时，进 Microsoft Store 提示离线，开个联机游戏延迟飙红，或者某天蓝屏重启后整台电脑彻底断网。

这些问题归根结底，都不是「节点不行」或者「软件坏了」，而是没有把 Windows 底层的网络接管边界、注册表代理机制、Wintun 虚拟网卡驱动、防火墙策略以及 WSL2/UWP 这些系统子模块的关系理顺。这篇指南会从工程实操的角度，把 Windows 10/11 下从选客户端、安全迁移、日常分流到进阶调优与深度排障的完整链路拆透，让你既知道「怎么点」，也明白「为什么这么配」。

---

## 一、先搞懂 Windows 网络代理的两条底层路径

在 Windows 里谈代理，绕不开两个经常被混为一谈的概念：**系统代理（System Proxy）** 和 **虚拟网卡模式（TUN Mode）**。如果你分不清它们在操作系统里的落点，后面调规则、查故障基本都是在蒙。

```text
路径 A：应用层系统代理（WinINET / WinHTTP）
[Chrome / Edge / 部分桌面软件]
   └── 读取 HKCU\...\Internet Settings 注册表
        └── 主动发往 127.0.0.1:7897 (HTTP/SOCKS5) ──> 代理内核分流 ──> 物理网卡

[PowerShell / Git / 游戏 / UWP / 大部分原生 UDP 程序]
   └── 压根不读 WinINET 注册表 ──> 直接走物理网卡 ──> 代理完全不生效

路径 B：网络层虚拟网卡接管（Wintun TUN Mode）
[整机几乎所有 TCP / UDP / ICMP 流量]
   └── 命中系统路由表高优先级默认路由 (Metric 更低)
        └── 进入 Wintun 虚拟网卡 (L3 IP 包)
             └── 代理内核解析连接、劫持 DNS、按规则分流
                  ├── 命中直连规则 ──> 绑定物理网卡出口直连
                  └── 命中代理规则 ──> 加密封装后经物理网卡发往机场节点
```

### 1. 系统代理到底改了什么？

当你在客户端里拨动「系统代理」开关时，程序并没有往系统内核里塞任何驱动，它干的事情非常朴素：调用 Windows API 修改当前用户的注册表路径 `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings`，把 `ProxyEnable` 改成 `1`，把 `ProxyServer` 写成类似 `127.0.0.1:7897`，同时往 `ProxyOverride` 写入一串本地绕过地址。

这套机制叫做 **WinINET**。它的优点是零侵入、零权限要求、几乎不吃额外 CPU，也不会碰路由表，所以局域网访问打印机、NAS、路由器后台通常稳如泰山。但它的短板也一样致命：

- **只靠应用程序「自觉」**：浏览器（Chrome、Edge、Firefox 设置为使用系统代理时）和部分 Electron 应用会主动去读这份注册表。而大量 CLI 工具（`git`、`curl`、`pip`、`npm`、`go`）、系统服务（走独立的 WinHTTP，需要 `netsh winhttp` 单独配置）、绝大多数游戏客户端、以及走 UDP 的语音/联机软件，根本不理会 WinINET。
- **无法处理真正的三层路由与原生 UDP**：HTTP 代理本身不承载原生 UDP；即便混合端口支持 SOCKS5，绝大多数 Windows 桌面程序也不会自动走 SOCKS5 UDP Associate。
- **容易出现「退出残留」**：如果客户端崩溃、被杀软强杀，或者电脑突然断电，注册表里的 `ProxyEnable=1` 没来得及改回 `0`，下次开机客户端没启动，但浏览器依然死磕 `127.0.0.1:7897`，于是表现为「整机断网」。

### 2. TUN 虚拟网卡模式为什么能接管全局？

TUN 模式走的是完全不同的路线。客户端借助 WireGuard 团队开源的 **Wintun** 驱动（`wintun.dll`），在 Windows 的「网络连接（ncpa.cpl）」里凭空变出一块虚拟网卡。接着内核会往 Windows 路由表里注入优先级极高（跃点数 Metric 很小）的路由条目，同时把这块虚拟网卡的 DNS 指向内核内部监听的虚拟地址（常见如 `198.18.0.2`）。

这样一来，不管某个软件支不支持代理设置，只要它往外发 IP 数据包，Windows 网络栈查完路由表就会把包扔进 Wintun 网卡，再由 Mihomo 或 sing-box 内核在用户态还原出 TCP/UDP 会话，套上你的分流规则。这也是为什么开启 TUN 之后，游戏客户端、终端命令、UWP 商店和各种冷门桌面软件能「无感出海」的根本原因。当然，代价是需要管理员权限或后台服务（Service Mode），并且要面对多网卡路由抢占、Fake-IP 缓存与安全软件误报等进阶问题。

---

## 二、Windows 客户端选型与 CFW 停更后的安全迁移

早些年提到 Windows 代理客户端，十个人里八个都在用 Clash for Windows（CFW）。但自从 2023 年底 CFW 作者删库停更、原版 Clash 内核归档之后，继续守着硬盘里那个几年前的安装包已经成了明显的技术债。现代机场的订阅早就在大面积切换 VLESS Reality、Hysteria2、TUIC v5、AnyTLS 这类新协议，如果你在 [节点学院客户端导航](/clients/) 里对比过各家更新记录，会发现目前 Windows 端真正值得托付日常主力的，已经收束到以下三套开源方案。

### 主流开源客户端横向对比

| 维度 | Clash Verge Rev | v2rayN | sing-box GUI（Hiddify / GUI.for.SingBox） |
| :--- | :--- | :--- | :--- |
| **底层内核** | Mihomo (Clash.Meta) | 多核心（Xray / sing-box / Mihomo 自由切换） | sing-box 原生内核 |
| **前端架构** | Tauri (Rust + WebView2)，内存占用低 | .NET 桌面原生（WinForms/WPF/Avalonia） | Flutter 或 WebView 封装 |
| **订阅格式** | 标准 Clash / Mihomo YAML 订阅 | 通用 Base64、v2ray、Clash、sing-box JSON | sing-box JSON 或内置转换 |
| **规则分流体验** | 极强，策略组、Rule-Providers、覆写脚本最顺手 | 强，支持可视化编辑路由规则与多核心混用 | 极强，规则表达能力现代且统一 |
| **TUN / 服务模式** | 内置一键安装 Service Mode，开箱即用 | 支持开启 TUN（需管理员权限启动） | 支持系统服务/管理员 TUN |
| **典型适合人群** | 绝大多数日常用户、CFW 老用户、习惯策略组分流者 | 喜欢节点列表直观测速、自建与机场混用的技术用户 | 全平台统一 sing-box 配置栈的开发者 |

实际选型不用纠结太久：

- **首选 Clash Verge Rev**：如果你买的是主流机场服务——无论是注重稳态的 **光年梯**、线路覆盖广的 **极连云**，还是主打轻量与多端适配的 **快狸**、**速界**、**边缘节点**、**可信云**（可在 [品牌目录](/brands/) 与 [机场推荐榜单](/airport/ranking/) 核对各家支持的订阅协议）——绝大多数商家都会直接提供开箱即用的 Clash Meta / Mihomo 订阅链接。Clash Verge Rev 的界面逻辑最贴近当年的 CFW，同时把 Electron 换成了轻得多的 Tauri，后台常驻内存通常能压在几十 MB 到一百多 MB，且内置了完整的服务模式、覆写（Merge / Script）和 UWP 回环工具。
- **首选 v2rayN**：如果你手里既有机场订阅，又有自己搭的 VPS 节点，经常需要批量测试真实延迟、看节点列表一目了然地切节点，或者想在同一套界面里自由切换 Xray-core 与 sing-box 内核，v2rayN 在 Windows 端的工具属性无可替代。
- **首选 sing-box 客户端**：如果你在 macOS、Android、软路由上都统一跑 sing-box 配置，不想维护两套规则语法，直接上官方生态或成熟的 sing-box GUI 会更省心。

> **关于下载源的红线提醒**：千万不要在中文搜索引擎里直接搜「Clash Verge 下载」然后点进带广告标或者高仿官网的下载站。这几年针对 Windows 代理软件的供应链投毒非常猖獗，假安装包里经常捆绑窃取浏览器 Cookie、加密货币钱包或远程控制的木马。所有开源客户端一律去 GitHub 官方仓库的 Releases 页面下载：
> - Clash Verge Rev：核对仓库路径 `clash-verge-rev/clash-verge-rev`，Windows 64 位常规电脑下载 `Clash.Verge_x.x.x_x64-setup.exe`（ARM64 笔记本如骁龙 X Elite 选 `arm64-setup.exe`）。
> - v2rayN：核对仓库路径 `2dust/v2rayN`，新手直接选 `v2rayN-windows-64-With-Core.zip` 或带 `-SelfContained` 的完整包，省得自己再装 .NET Desktop Runtime。

### 从 Clash for Windows (CFW) 干净迁移的标准步骤

很多人迁移失败，是因为直接把旧 CFW 文件夹删了，结果系统服务和注册表代理还留在后台，新装的 Clash Verge Rev 一起动就报端口冲突或驱动占用。按下面五步走，五分钟就能无痛切换：

1. **备份真实订阅链接**：打开旧版 CFW，进入 `Profiles` 页面，右键你正在用的配置，复制原始的 `URL`（HTTPS 订阅地址）存到记事本里。千万不要只导出本地的 `.yaml` 缓存文件，本地文件不会自动更新节点。如果服务商后台单独区分了「原版 Clash 订阅」和「Clash Meta / Mihomo 订阅」，趁这次迁移直接去机场面板换用后者，具体订阅导入差异可参考 [订阅链接导入与更新指南](/guides/subscription-and-import/)。
2. **先卸载 CFW 的 Service Mode 与 TUN**：在 CFW 的 `General` 页面，把 `TUN Mode` 和 `System Proxy` 开关全部关掉；接着点 `Service Mode` 右侧的 `Manage`，点击 `Uninstall` 卸载旧版后台服务。这一步不做，旧的 `Clash Core Service` 会一直占着后台。
3. **检查残留服务与卸载软件**：打开 PowerShell（管理员），执行 `Get-Service | findstr -i clash` 确认已经没有残留的旧服务。如果还有，运行 `sc.exe delete "Clash Core Service"`（按查到的实际服务名替换）彻底清理，然后再去 Windows 控制面板卸载 CFW。
4. **安装 Clash Verge Rev 并导入订阅**：安装时建议不要放进带中文或特殊符号的路径（默认 `C:\Program Files\Clash Verge` 即可）。打开软件后进入「订阅（Profiles）」，粘贴刚才的订阅链接点击导入。
5. **核对内核版本与协议解析**：进入「设置 -> Clash 设置 -> Clash 内核」，确认当前运行的是最新的 Mihomo 内核；再切回「代理（Proxies）」页面，确认 Hysteria2、VLESS Reality 等节点都能正常测出延迟（HTTP 延迟测试而非单纯 ICMP Ping）。

---

## 三、标准部署流程：Clash Verge Rev 与 v2rayN 实战

拿到新客户端后，别急着一上来就把所有高级开关全拍亮。先按标准流程把「规则模式 + 系统代理」跑通，确认基础链路健康，再按需叠加 TUN、WSL2 和终端联动。

### 1. Clash Verge Rev 核心配置细节

- **订阅更新策略**：右键已导入的订阅选择「编辑信息」，将自动更新间隔（Update Interval）设为 `1440` 分钟（24 小时）或 `720` 分钟。不要设成 10 分钟、30 分钟这种高频轮询，部分机场（比如主打高并发防刷的节点服务商）会在 Cloudflare 或后端接口对频繁拉取订阅的 IP 触发 429 限流。首次导入走直连域名，日常如果发现订阅更新失败，可以勾选该配置里的「使用系统代理更新」作为兜底。
- **端口规划（强烈建议避开默认冲突段）**：在「设置 -> Clash 设置 -> 端口设置」里，默认混合端口往往是 `7897` 或 `7890`。如果你的电脑装了 Hyper-V、Docker Desktop 或 WSL2，Windows 经常把 `7000-9000` 之间的某段端口划进动态保留区。建议干脆提前把混合端口改成 `17897` 或 `27890`，能省掉后面一大半莫名其妙的「核心启动失败」。
- **代理模式选择**：
  - **规则模式（Rule）**：95% 时间的唯一推荐。国内站点和国内 IP 段走 `DIRECT` 直连，海外目标按策略组走对应地区节点。
  - **全局模式（Global）**：只在怀疑某网站没被规则覆盖、或者临时排查分流问题时切过去试一下。长期开全局访问国内网银、淘宝、B 站或局域网设备，不仅绕路卡顿，还极易触发国内 App 的异地风控。
  - **直连模式（Direct）**：用于快速对比「是不是本地宽带本身抽风」。
- **系统代理与绕过列表（Bypass）**：打开「系统代理」开关后，点开旁边的「系统代理设置」，确认「绕过列表」里包含以下地址：
  ```text
  localhost;127.*;10.*;172.16.*;172.17.*;172.18.*;172.19.*;172.20.*;172.21.*;172.22.*;172.23.*;172.24.*;172.25.*;172.26.*;172.27.*;172.28.*;172.29.*;172.30.*;172.31.*;192.168.*;<local>
  ```
  如果你在公司内网办公，有内部域名（例如 `*.corp.internal` 或 `*.oa.company.com`），也一并加进分号分隔的绕过列表里。

### 2. v2rayN 核心配置细节

v2rayN 解压即用，非常适合放到 `D:\Tools\v2rayN` 这类纯英文非系统盘目录（避免 C 盘权限问题）：

1. **添加订阅分组**：顶部菜单「订阅分组 -> 订阅分组设置 -> 添加」，填入备注和机场订阅地址。如果机场给的是 Clash YAML 链接而你想在 v2rayN 里跑，新版本 v2rayN 已支持直接解析或通过内核转换，但优先使用商家提供的通用/v2ray/sing-box 订阅会更干净。
2. **更新路由规则库**：首次使用务必点一下顶部「检查更新 -> 更新 Geo 文件」，把 `geosite.dat` 和 `geoip.dat` 更新到最新版本，否则很多新近上线的国内域名或 CDN 段会误走代理。
3. **选择路由方案**：在主界面底部把路由切换为「绕过大陆（V4）」或自定义分流方案；把系统代理模式设为「自动配置系统代理」。
4. **节点测速的正确姿势**：不要只看 `Ctrl+P` 的 TCP Ping（那只是测到中转入口机房的延迟，落地挂了一样显示 20ms）。选中节点后按 `Ctrl+R` 跑「测试真连接延迟（Real Delay）」，能返回有效毫秒数才代表整条链路真正通畅。

---

## 四、进阶接管：Wintun TUN 模式与 Service Mode 深度配置

当你开始遇到下面这些场景时，单靠系统代理就已经捉襟见肘了：
- 打开 Steam / Epic / Xbox / 战网更新或联机，系统代理对 UDP 联机和游戏客户端基本无效；
- 使用 Discord 语音、Telegram 桌面端通话、Zoom/Teams 跨国会议；
- 在 VS Code、JetBrains IDE、Cursor 或终端里跑各种不遵守环境变量的构建工具与语言包管理器（如 Cargo、Go proxy、Gradle、Maven）；
- 运行不支持代理设置的第三方桌面客户端或 UWP 应用。

此时就该启用基于 **Wintun** 的 TUN 虚拟网卡模式。

### 1. 为什么一定要装 Service Mode（服务模式）？

Windows 属于权限隔离严格的系统，普通用户权限运行的 GUI 程序没有资格创建虚拟网卡，也改不动系统路由表。以前不少教程教人「右键客户端 -> 属性 -> 始终以管理员身份运行」，这种做法有两个很难受的副作用：一是每次开机自启都会被 Windows UAC 拦截，导致开机自启失效；二是高权限进程无法从普通权限资源管理器拖拽文件，且整个前端 WebView 都跑在管理员权限下，安全面扩大。

**Service Mode 的解法优雅得多**：它会向 Windows 服务管理器（`services.msc`）注册一个轻量级守护服务（例如 `Clash Verge Service`），仅由这个后台服务以 `SYSTEM` 权限托管 Mihomo 内核与 Wintun 驱动，而前端界面依然以普通用户权限运行。

在 Clash Verge Rev 中部署步骤：
1. 进入「设置 -> 系统设置」，点击「服务模式」右侧的安装图标，在弹出的 UAC 窗口点「是」。
2. 等待状态灯变绿显示「已激活」（如果提示安装失败，通常是 360、火绒或 Windows Defender 拦截了服务注册，先将软件目录加入信任区再重试）。
3. 回到设置页，关闭「系统代理」，打开「虚拟网卡模式（TUN Mode）」。

### 2. TUN 关键参数怎么调才稳？

点开 Clash Verge Rev 的 TUN 设置面板，里面有几个核心参数直接决定吞吐量、CPU 占用和兼容性：

- **网络堆栈（Stack）**：
  - `mixed`（推荐首选）：TCP 走 `system` 栈、UDP 走 `gvisor` 栈，兼顾了高吞吐下的低 CPU 占用与 UDP 转发稳定性。
  - `system`：全走系统网络栈，性能最好、延迟最低，但在极少数装了奇葩驱动或安全软件的电脑上可能偶发连接异常。
  - `gvisor`：全用户态协议栈，兼容性最强，但在千兆宽带跑满速下载时 CPU 占用会明显高于前两者。
- **MTU 值**：默认 `9000` 在多数 Windows 环境下没问题；如果你发现开启 TUN 后大文件传输卡顿、部分 HTTPS 网页加载一半卡死（典型的分片黑洞现象），把 MTU 降到 `1500` 或 `1400` 往往立竿见影。
- **自动路由（Auto Route）** 与 **自动检测出口（Auto Detect Interface）**：保持开启。内核会自动扫描当前活跃的默认网关（以太网或 Wi-Fi），把代理出口死死绑在物理网卡上，避免流量在虚拟网卡里形成死循环。
- **严格路由（Strict Route）**：这个开关要谨慎。开启后内核会施加更严厉的路由策略，防止多网卡或 Windows 某些后台服务绕过 TUN 泄露真实 DNS/IP；但副作用也很明显——如果你同时连着公司内网 VPN、局域网共享文件夹、或者本机开了热点给手机用，开启 Strict Route 很可能导致内网直接失联。日常家用建议关闭，仅在有严格防泄露需求时再开。
- **DNS 劫持（DNS Hijack）**：保持默认的 `any:53` 与 `tcp://any:53`，配合内核的 Fake-IP 或 Redir-Host 策略接管所有 53 端口 DNS 查询。关于 Fake-IP 与 Redir-Host 的底层差异及污染排查，建议精读 [DNS 污染与 TUN 模式排查指南](/troubleshooting/dns-and-tun-guide/)。

### 3. 开启 TUN 后的验证方法

别凭感觉猜 TUN 到底生没生效，用两条最直接的命令验证：

```powershell
# 1. 查看是否出现 Wintun / Meta / sing-box 虚拟网卡及 IP 地址
ipconfig /all | Select-String -Pattern "Meta|sing-box|Wintun|198\.18\." -Context 1,3

# 2. 不设置任何环境变量，直接用 curl 测试海外连通性与 DNS 解析
curl.exe -v --connect-timeout 5 https://www.google.com/generate_204
```

如果 `ipconfig` 能看到虚拟网卡被分配了类似 `198.18.0.1` 的地址，且 `curl.exe` 在未配置 `HTTP_PROXY` 的前提下返回 `HTTP/1.1 204 No Content`，说明三层接管已经彻底跑通。

---

## 五、Windows 特色场景专项：UWP 回环、WSL2 镜像网络与开发终端

Windows 之所以比其他桌面系统更容易在代理配置上踩坑，是因为它内部同时存在三套相对独立的运行子系统：传统 Win32 桌面程序、沙盒化的 UWP（Universal Windows Platform）应用、以及运行在轻量级 Hyper-V 虚拟机里的 WSL2（Windows Subsystem for Linux）。这三块各自有脾气，需要分开处理。

### 1. UWP 应用回环豁免（解决 Microsoft Store / Xbox 断网）

只要你用的是「系统代理」模式，打开 Microsoft Store、Xbox、微软天气、OneNote UWP 版或者部分从商店安装的客户端，十有八九会遇到「请检查网络连接」的提示。

原因在于微软为 UWP 沙盒设计了一层 **网络回环隔离机制（AppContainer Network Isolation）**——出于安全考虑，默认禁止 UWP 应用访问本机回环地址 `127.0.0.1` 或 `::1`。系统代理恰好把所有请求导向 `127.0.0.1:7897`，结果 UWP 读到了系统代理配置，一往 `127.0.0.1` 发包就被系统内核拦下来了。

解决办法有两种：

- **图形工具一键解除**：在 Clash Verge Rev 里进入「设置 -> 系统设置 -> 打开 UWP 工具」（v2rayN 在「设置 -> 启用 UWP 回环豁免」），在弹出的 `EnableLoopback` 窗口里勾选 `Microsoft Store`、`Xbox` 以及其他需要联网的商店应用，或者点 `Exempt All` 再点 `Save Changes`。
- **命令行精准放行**：如果你不想全选，也可以用管理员 PowerShell 借助系统自带的 `CheckNetIsolation.exe` 查看或放行指定包名：
  ```powershell
  # 查看当前已解除回环限制的 UWP 应用列表
  CheckNetIsolation LoopbackExempt -s

  # 为 Microsoft Store 单独添加回环豁免
  CheckNetIsolation LoopbackExempt -a -n="Microsoft.WindowsStore_8wekyb3d8bbwe"
  ```
- **直接切 TUN 模式**：开启 TUN 后流量不再走 `127.0.0.1` 回环，而是走虚拟网卡三层路由，UWP 隔离问题自然就不存在了。

### 2. WSL2 代理联动：从传统 NAT 切换到 Windows 11 Mirrored 镜像模式

很多在 Windows 上写代码的工程师最头疼的就是 WSL2。早期 WSL2 默认跑在独立的虚拟交换机 NAT 网络下，Linux 内部看到的 `127.0.0.1` 是虚拟机自己的回环，根本不是 Windows 宿主机的代理端口。以前大家不得不在 `.bashrc` 里写一堆复杂的脚本，去 `/etc/resolv.conf` 里抠宿主机网关 IP，还要在客户端里打开 `Allow LAN` 并给 Windows 防火墙放行 `vEthernet (WSL)` 网卡，既脆弱又麻烦。

如果你已经升级到 **Windows 11 22H2（内部版本 22621.2359 及以上）** 且 WSL 核心已更新到 2.0+，现在有官方的终极解法：**Mirrored（镜像网络模式）**。

在 Windows 用户主目录（`C:\Users\<你的用户名>\.wslconfig`）中创建或编辑该文件，写入以下配置：

```ini
[wsl2]
# 开启镜像网络模式，让 WSL2 直接共享宿主机的网络接口与 127.0.0.1 回环
networkingMode=mirrored
# 自动把 Windows 宿主机的系统代理同步为 WSL2 内的环境变量
autoProxy=true
# 启用 DNS 隧道，避免传统模式下 DNS 查询被宿主机防火墙或 VPN 截断
dnsTunneling=true
# 同步宿主机防火墙规则
firewall=true

[experimental]
# 自动回收闲置内存（可选）
autoMemoryReclaim=gradual
# 允许 WSL2 内的回环流量与宿主机互通
hostAddressLoopback=true
```

保存后在 PowerShell 里执行一次彻底重启：

```powershell
wsl --shutdown
```

重新进入 Ubuntu 或 Debian 发行版，你会发现两件非常爽的事：
1. **如果你宿主机开的是系统代理**：`autoProxy=true` 会自动在 WSL2 里注入对应的代理设置，你可以直接在终端里跑 `env | grep -i proxy` 看到生效的地址，而且直接指向 `127.0.0.1`，再也不用开启危险的 `Allow LAN`。
2. **如果你宿主机开的是 TUN 模式**：如果发现 WSL2 里 `curl` 依然超时，检查 Clash Verge Rev 的 TUN 设置里是否开启了 `dns-hijack`，并把 WSL2 内的 `autoProxy` 设为 `false`（防止系统代理与 TUN 叠加冲突），或者在宿主机确认 `networkingMode=mirrored` 配合 `dnsTunneling=true` 已生效。

对于仍停留在 **Windows 10** 无法使用 `mirrored` 模式的旧环境，退而求其次的稳妥做法是：
- 宿主机开启 Clash Verge Rev / v2rayN 的 TUN 模式（此时只要开启 `dnsTunneling` 或在客户端关闭 `Strict Route`，多数 WSL2 流量可直接随宿主机网关走 TUN）；
- 或者在客户端打开「允许局域网连接」，并在管理员 PowerShell 中仅放行 WSL 虚拟网卡访问代理端口，避免向外部 Wi-Fi 暴露：
  ```powershell
  New-NetFirewallRule -DisplayName "WSL Proxy Allow" -Direction Inbound -InterfaceAlias "vEthernet (WSL)" -Action Allow
  ```

### 3. 不开 TUN 时，开发终端与 Git 的轻量级环境变量方案

有些企业办公电脑装了严格的内网准入软件（比如深信服 EasyConnect、Cisco AnyConnect、FortiClient），开启 TUN 会和公司 VPN 抢路由表导致内网 OA、GitLab 全部失联。这种环境下最稳的做法是：**只开系统代理，终端按需挂环境变量**。

你可以把下面两个函数写进 PowerShell 配置文件（执行 `notepad $PROFILE` 打开）：

```powershell
# 假设本地混合代理端口为 17897（按你客户端实际端口修改）
function proxy_on {
    $env:HTTP_PROXY  = "http://127.0.0.1:17897"
    $env:HTTPS_PROXY = "http://127.0.0.1:17897"
    $env:ALL_PROXY   = "socks5://127.0.0.1:17897"
    $env:NO_PROXY    = "localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
    Write-Host "PowerShell 代理已开启 -> 127.0.0.1:17897" -ForegroundColor Green
}

function proxy_off {
    Remove-Item Env:HTTP_PROXY, Env:HTTPS_PROXY, Env:ALL_PROXY, Env:NO_PROXY -ErrorAction SilentlyContinue
    Write-Host "PowerShell 代理已关闭" -ForegroundColor Yellow
}
```

对于 **Git**，强烈建议按域名定向配置代理，而不要粗暴地写全局 `http.proxy`，否则拉公司内网 GitLab 或国内 Gitee 仓库时会绕道海外：

```powershell
# 仅针对 GitHub 走本地代理
git config --global http.https://github.com.proxy http://127.0.0.1:17897
git config --global https.https://github.com.proxy http://127.0.0.1:17897

# 若使用 SSH 协议克隆 GitHub（端口 22 被封或太慢时，可改走 443 端口并经代理隧道）
# 在 C:\Users\<用户名>\.ssh\config 中写入：
# Host github.com
#   Hostname ssh.github.com
#   Port 443
#   User git
#   ProxyCommand connect -H 127.0.0.1:17897 %h %p
```

---

## 六、防火墙、端口保留冲突与杀毒软件拦截排查

Windows 环境下有三大「隐形杀手」，它们报错时往往不给明确提示，只会表现为客户端启动失败、核心反复重启或者开了 TUN 却没有任何流量通过。

### 1. Hyper-V / WSL2 动态端口保留导致核心启动失败

这是 Windows 10/11 上出现频率最高、最让新手摸不着头脑的坑。你会看到 Clash Verge Rev 弹窗提示 `listen tcp 127.0.0.1:7897: bind: An attempt was made to access a socket in a way forbidden by its access permissions`（权限禁止访问套接字），用 `netstat -ano` 查 `7897` 端口却发现根本没有任何进程占着它。

真相是：Windows 的 **WinNAT / Hyper-V** 会在每次开机时，随机向系统申请一大批 TCP 端口段作为「排除端口范围（Excluded Port Range）」，供容器和虚拟机内部使用。一旦 `7890`、`7897` 或 `10808` 恰好落进这个区间，普通程序去 `bind` 就会直接报错。

用一条命令就能现场抓包验证：

```powershell
netsh interface ipv4 show excludedportrange protocol=tcp
```

你会看到类似下面这样的输出：

```text
协议 tcp 端口排除范围
开始端口    结束端口
----------  --------
      7852      7951
      8052      8151
```

看到 `7852 - 7951` 了吗？`7897` 正好被锁死在里面。

**解决思路有两条：**
1. **最省事的办法**：把客户端的混合端口改到避开动态起始区间的端口，比如 `17897`、`27897` 或 `37890`。
2. **一劳永逸调整 Windows 动态端口池**：如果你还跑着其他本地开发服务经常撞车，可以用管理员 PowerShell 把 Windows 动态端口起始位置挪到高位（例如从 `49152` 开始），然后重启电脑：
   ```powershell
   netsh int ipv4 set dynamicport tcp start=49152 num=16383
   netsh int ipv4 set dynamicport udp start=49152 num=16383
   ```

### 2. Windows Defender 与第三方杀毒软件误杀内核或 Wintun 驱动

代理内核（`mihomo.exe`、`xray.exe`、`sing-box.exe`）因为内置了加密隧道与网络劫持逻辑，加上 `wintun.dll` 属于底层虚拟网卡驱动，经常被 Windows Defender、火绒、360 安全卫士或迈克菲判定为可疑行为。一旦杀软在后台默默把 `mihomo.exe` 隔离了，客户端界面还能打开，但所有节点延迟全变 `Timeout`，切换任何订阅都毫无反应。

处理方式非常直接：
1. 打开 **Windows 安全中心 -> 病毒和威胁防护 -> 保护历史记录**，查看最近是否有针对 `mihomo`、`verge-mihomo`、`v2rayN` 或 `wintun.dll` 的拦截记录；如果有，点击「操作 -> 还原」。
2. 在 **病毒和威胁防护设置 -> 管理设置 -> 排除项 -> 添加或删除排除项** 中，将客户端的**安装目录**与**配置数据目录**（Clash Verge Rev 的配置目录通常位于 `%APPDATA%\io.github.clash-verge-rev.clash-verge-rev`）加入文件夹排除列表。
3. 如果电脑上装了 360 或火绒，检查其「网络防护 / 驱动防护 / ARP 防火墙」日志，放行内核进程与 Service Mode 服务。

### 3. Windows 防火墙网络配置文件与「允许局域网连接」的安全边界

很多用户想让家里的 PS5、Nintendo Switch、Apple TV 或手机连电脑共享代理，于是随手打开了客户端里的 **允许局域网连接（Allow LAN）**，结果手机连不上。

排查顺序如下：
1. 先看 Windows 当前连接的网络类型：打开「设置 -> 网络和 Internet -> Wi-Fi / 以太网」，确认网络配置文件设为 **专用网络（Private）**。Windows 默认把新连接的 Wi-Fi 归类为「公用网络（Public）」，公用网络下防火墙会默认拦截绝大多数入站连接。
2. 检查 Windows Defender 防火墙入站规则，确保 `mihomo.exe` 或客户端端口在「专用」配置文件下处于允许状态。
3. **安全底线**：在咖啡馆、酒店、机场候机厅或公司公共 Wi-Fi 下，**务必关闭 Allow LAN**。因为绝大多数桌面客户端的本地混合端口默认没有开启账号密码鉴权，只要你在公用网络里打开 Allow LAN 且防火墙放行了，同一局域网下的任何人只要扫到你的内网 IP 和端口，就能白嫖你的机场流量，甚至借你的节点发起违规请求。如果确实需要长期局域网共享，务必在客户端配置 `authentication` 加上用户名和密码。

---

## 七、Windows 高频故障深度排查清单

遇到连不上、变慢或异常断流时，不要盲目重装软件或者反复换订阅，对照下面这张排障表逐项定位，通常两分钟就能锁定根因：

| 故障现象 | 常见根因 | 精准诊断与修复动作 |
| :--- | :--- | :--- |
| **浏览器打不开海外网站，但节点测速正常** | Chrome/Edge 开启了内置 DoH（安全 DNS），绕过了本地内核的 Fake-IP 分流；或 QUIC（HTTP/3）被运营商 UDP 限速干扰 | 在浏览器设置中搜索「安全 DNS」，将其改为「使用当前服务提供商」；调试时访问 `chrome://net-internals/#dns` 点击 Clear host cache，必要时在 `chrome://flags` 中临时关闭 `Experimental QUIC protocol` 测试 |
| **开了 TUN 后，国内游戏/微信/网银卡顿或掉线** | 订阅里的 GeoIP/GeoSite 规则过旧；或者 Fake-IP 缓存了旧记录导致国内域名被错分流 | 在客户端里手动更新一次订阅和规则集；清空 Fake-IP 缓存并在终端执行 `ipconfig /flushdns`；检查代理模式是否误切到了「全局（Global）」 |
| **所有节点测速全部 Timeout，但本地宽带正常** | Windows 系统时间偏差超过 90 秒（VMess/TLS 握手直接拒绝）；或杀软隔离了内核进程 | 右键任务栏时钟 ->「调整日期和时间」-> 点击「立即同步」；检查客户端日志页是否报错核心未运行 |
| **客户端正常退出或电脑蓝屏后，整机网页打不开** | 系统代理注册表 `ProxyEnable` 残留为 `1` | 打开「设置 -> 网络和 Internet -> 代理 -> 手动设置代理 -> 关闭」；或运行 `Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings' -Name ProxyEnable -Value 0` |
| **同时装了游戏加速器或公司 VPN 后彻底断网** | 多块虚拟网卡同时向系统路由表注入 `0.0.0.0/0` 默认路由，引发路由循环或优先级抢占 | 在终端运行 `route print -4` 查看 `0.0.0.0` 条目数量；同一时间只允许**一个**软件开启 TUN/虚拟网卡模式，打游戏用加速器时请先关闭机场客户端的 TUN |
| **千兆宽带跑不满速，单线程速度卡在几十 Mbps** | TUN 模式选了 `gvisor` 导致单核 CPU 瓶颈；或代理节点本身线路负载高 / 协议 MTU 分片异常 | 将 TUN 堆栈切为 `mixed` 或 `system`；在客户端「连接（Connections）」页查看当前流量实际命中的是哪个节点；结合 [机场推荐榜单](/airport/ranking/) 对比当前套餐（如光年梯、极连云、快狸、速界、边缘节点、可信云等）对应地区的专线节点负载，手动切换低负载入口 |
| **订阅导入报错 SSL / TLS Handshake Failed** | 订阅域名在国内直连被干扰、本地开启了抓包代理（Fiddler/Charles）证书冲突，或系统根证书陈旧 | 先关闭其他抓包工具；尝试去机场官网获取最新的备用订阅域名；若已有可用节点，勾选「通过代理更新订阅」再试 |

### 学会看「连接（Connections）」和「日志（Logs）」面板

真正把 Windows 代理用明白的分水岭，在于出问题时不再瞎猜，而是点开 Clash Verge Rev 左侧的 **连接（Connections）** 页面：

1. 在顶部搜索框输入你打不开的域名（例如 `github.com` 或 `openai.com`）。
2. 看 **规则（Rule）** 这一列：如果它显示 `DIRECT`，说明你的分流规则没命中它，需要检查订阅规则或加一条自定义覆写；如果它显示命中了某个策略组（如 `AI`、`Proxy`），再看后面的 **链路（Chain）** 实际落在了哪个节点上。
3. 看 **上传 / 下载字节数**：如果上传一直涨、下载始终是 `0 B`，说明请求发出去了但远端节点没回包，大概率是节点落地挂了、端口被阻断，或者目标服务屏蔽了该节点 IP。
4. 如果你用的是多套餐组合（比如日常主力用 **光年梯** 或 **极连云**，备用配一个 **快狸**、**速界** 或 **可信云** 的按量套餐），在「连接」页看清是规则问题还是单节点问题，能帮你省掉大量无效切换。

---

## 八、日常运维与长期稳定建议

把一套 Windows 代理环境配到「几个月不用管、随时稳如老狗」，靠的不是堆砌复杂脚本，而是守住几条朴素的工程习惯：

1. **精简常驻工具，拒绝「套娃」**：电脑里不要同时开着 Clash Verge Rev 的 TUN、v2rayN 的系统代理、再加上浏览器里的 SwitchyOmega 插件。每多一层转发，排查难度就翻一倍。常规用户选定「Clash Verge Rev + 系统代理（日常） / 按需开 TUN」一套方案就足够覆盖 99% 的桌面需求。
2. **定期更新内核与规则，但别盲目追每日构建版**：Mihomo 和 sing-box 的正式发行版（Stable Release）通常每隔几周才发一次，稳定性远高于 Alpha/Beta 测试版。客户端和内核保持在近两三个月内的正式版即可，没必要每天盯着更新。
3. **养成配置备份习惯**：如果你在 Clash Verge Rev 里写了自定义的覆写规则（比如公司内网域名直连、自定义 AI 分流策略组、局部屏蔽广告规则），把这些覆写片段单独保存在本地笔记或私有仓库里。这样以后重装系统或换新电脑时，只需重新导入机场订阅 + 贴回覆写配置，三分钟就能还原整套工作环境。
4. **善用「直连对比法」定位责任边界**：每次遇到某个海外服务打不开、或者本地宽带突然变慢，第一时间把客户端切到「直连模式」测一下国内站点，再切回「规则模式」换两个不同地区的节点（比如从香港切到日本或新加坡）测一下目标站。三步之内就能明确区分是「本地宽带抽风」「Windows 网卡/DNS 异常」「单节点波动」还是「目标网站本身宕机」。

如果你在配置过程中遇到了更底层的 DNS 泄露、Fake-IP 冲突或 IPv6 双栈回落问题，可以继续延伸阅读 [DNS 污染与 TUN 模式排查指南](/troubleshooting/dns-and-tun-guide/)；如果还在挑选适合自己宽带与使用场景的客户端和线路方案，也可以对照 [客户端工具总览](/clients/) 与 [主流机场评测与品牌库](/brands/) 做进一步匹配。

---

## 九、进阶实战：解决任务栏「小地球」误报与全局覆写（Merge）模板

很多 Windows 10/11 老手在跑通 TUN 模式后，还会遇到两个非常经典、但普通新手教程很少讲透的细节问题：一个是右下角网络图标突然变成「小地球（无 Internet 访问）」，另一个是每次机场更新订阅后，自己辛苦加的公司内网规则全被覆盖掉了。

### 1. 为什么开了 TUN 后，任务栏网络图标会变成「小地球」？

尽管网页和游戏都能正常打开，但右下角 Wi-Fi/以太网图标却显示一个断网的小地球，导致部分依赖系统网络状态接口的软件（如 Office 365 激活、OneDrive 同步、Teams 登录、Microsoft Store）误以为电脑离线而拒绝工作。

根因在于 Windows 的 **NCSI（网络连接状态指示器）** 机制。系统会定时向 `www.msftconnecttest.com` 和 `dns.msftncsi.com` 发起明文探测，并校验返回 IP 与文本内容。如果这两个域名被内核的 Fake-IP 池劫持，或者被分流到延迟极高/偶发丢包的海外节点，Windows 就会判定「当前无互联网连接」。

解决起来非常简单：把微软的探测域名写进 `fake-ip-filter` 并强制走 `DIRECT` 直连即可。

### 2. 用 Clash Verge Rev 全局扩展配置（Merge）一劳永逸保存自定义规则

绝对不要直接去改订阅拉下来的原始 `.yaml` 文件！因为只要明天自动更新一次订阅，你手改的所有内容都会被瞬间清空。正确姿势是打开 Clash Verge Rev 的 **订阅（Profiles）** 页面，右键顶部的 **全局扩展配置（Merge）** ->「编辑文件」，把你的个性化规则写在这里，它会在每次加载订阅时自动合并进去：

```yaml
# Clash Verge Rev 全局扩展配置（Merge）实用参考
dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "dns.msftncsi.com"
    - "www.msftncsi.com"
    - "www.msftconnecttest.com"
    - "msftconnecttest.com"
    - "msftncsi.com"
    - "time.windows.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "xbox.*.*.microsoft.com"
    - "xnotify.xboxlive.com"

prepend-rules:
  # 强制微软连通性探测走直连，彻底消除任务栏小地球误报
  - DOMAIN,www.msftconnecttest.com,DIRECT
  - DOMAIN,dns.msftncsi.com,DIRECT
  # 公司内网或家庭 NAS 域名强制直连（按需替换为你自己的域名）
  - DOMAIN-SUFFIX,corp.internal,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
```

保存后在配置页点一下刷新，这套覆写就会跨越所有机场订阅生效——不管你哪天从 **光年梯** 切换到 **极连云**，或者临时启用 **快狸**、**速界**、**边缘节点**、**可信云** 的备用线路，你的微软防误报规则、公司内网直连和本地 NAS 路由全都原封不动保留下来，再也不用重复配置。

### 3. 办公电脑的「浏览器物理隔离」双轨方案

如果你的 Windows 电脑装有严格的金融/政企内网客户端、无法开启 TUN 甚至连修改系统代理都会触发公司安全审计报警，还有一套零侵入的降维方案：

1. 在 Clash Verge Rev 里**同时关闭**「系统代理」和「TUN 模式」，仅保持客户端在后台监听本地混合端口（例如 `127.0.0.1:17897`）。
2. 在工作专用浏览器（如 Edge）里什么都不装，完全走公司内网与直连。
3. 另装一个独立的 Chrome 或 Chrome 独立配置文件（Profile），装上开源扩展 **ZeroOmega**（原 SwitchyOmega 的 Manifest V3 维护版），新建一个指向 `127.0.0.1:17897` 的情景模式，并在该浏览器里开启代理。

这样一来，你的 Windows 注册表、路由表和公司 VPN 纹丝不动，所有内网 OA、财务系统、钉钉、企业微信完全感知不到代理存在，而你在独立浏览器里查 GitHub、看海外技术文档、跑 AI 工具依然丝滑流畅。这套双轨架构在合规要求极高的企业研发环境里非常实用。

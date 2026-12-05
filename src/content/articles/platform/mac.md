---
title: "macOS 机场配置完全指南：Apple Silicon 适配、增强模式、终端开发与苹果生态共存"
description: "面向 macOS（Apple Silicon M 系列与 Intel）的系统级代理实战教程，涵盖 Clash Verge Rev、Stash 与 sing-box (SFM) 选型、Gatekeeper 隔离属性处理、SystemConfiguration 系统代理与 utun/Network Extension 增强模式对比、Terminal/Git/Homebrew/Docker 代理配置，以及 AirDrop、iCloud 与 Fake-IP 共存方案。"
routePath: "/platform/mac/"
section: "platform"
sectionLabel: "系统教程"
articleType: "TechArticle"
answerFirst: "macOS 用户优先根据预算与使用习惯在免费开源的 Clash Verge Rev（Mihomo 内核）、原生低功耗的商业软件 Stash 或官方 sing-box (SFM) 之间选择；Apple Silicon 机型务必下载 arm64 原生包。日常网页访问用系统代理最省心，终端与容器开发推荐通过 zsh 快捷函数精准控制，或在做好 fake-ip-filter 与局域网豁免的前提下启用增强模式（TUN / Network Extension）。"
keyTakeaways:
  - "M1/M2/M3/M4 芯片设备必须安装 aarch64/arm64 原生客户端，避免内核经 Rosetta 2 转译造成高并发下载时掉速与发热。"
  - "未公证开源 dmg 首次打开被提示「已损坏」属于 Gatekeeper 隔离机制，核验官方仓库来源后用 xattr 移除 com.apple.quarantine 即可。"
  - "macOS 系统代理绑定在具体的网络硬件服务（Wi-Fi、雷雳网卡、Type-C 拓展坞）上，插拔拓展坞切换网卡时需确保客户端自动同步或改用 TUN。"
  - "zsh、Homebrew、git、npm、pip 等 POSIX 命令行工具默认无视 macOS 系统 HTTP 代理，需要配合 shell 代理函数或开启 TUN 接管。"
  - "开启增强模式（TUN / Fake-IP）时，必须关闭 iCloud 专用代理（Private Relay），并将 *.local、苹果推送域名与局域网组播段排除在外，避免 AirDrop、隔空播放与连续互通失灵。"
keywords:
  - "macOS 机场教程"
  - "Mac 代理客户端"
  - "Clash Verge Rev Mac"
  - "Stash macOS"
  - "sing-box SFM"
  - "Mac 终端代理"
  - "Apple Silicon 代理"
  - "macOS Fake-IP AirDrop"
updatedAt: "2026-12-05"
readingMinutes: 24
wordCountTarget: "10000+"
faq:
  - question: "从 GitHub 下载的 macOS 客户端打开时提示「已损坏，无法打开，你应该将它移到废纸篓」怎么办？"
    answer: "这不是文件真的损坏，而是开源项目没有花钱向苹果购买商业开发者证书并提交 Notarization（公证），被 macOS Gatekeeper 的隔离属性（quarantine）拦截。确认文件下载自官方 GitHub Releases 后，在终端运行 sudo xattr -r -d com.apple.quarantine \"/Applications/应用名.app\" 即可正常打开。"
  - question: "为什么 Safari 和 Chrome 都能打开 Google，但终端里的 brew、git clone 和 curl 依然超时？"
    answer: "macOS 的系统代理保存在 SystemConfiguration 框架中，只有浏览器和部分遵循 CFNetwork / NSURLSession 的原生应用会读取它。绝大多数命令行工具（curl、git、brew、npm、pip、uv）只认 http_proxy / https_proxy / all_proxy 环境变量，或者需要你在客户端开启 TUN / 增强模式从网卡层统一接管。"
  - question: "开了 TUN 或增强模式之后，AirDrop 找不到设备、通用控制卡顿或者打印机连不上怎么办？"
    answer: "AirDrop、Handoff、隔空播放（AirPlay）与 Bonjour 服务依赖局域网组播、点对点 Wi-Fi（AWDL）和 *.local mDNS 解析。请确保客户端配置已排除 192.168.0.0/16、10.0.0.0/8、172.16.0.0/12、224.0.0.0/4、fe80::/10 路由，并将 *.local、*.lan 及常见苹果本地发现域名加入 fake-ip-filter。"
  - question: "Stash、Clash Verge Rev 和 sing-box (SFM) 在 macOS 上到底怎么选？"
    answer: "如果追求免费开源且希望和 Windows 电脑保持一致的操作逻辑，选 Clash Verge Rev；如果是深度苹果全家桶用户，看重 macOS/iOS 通过 iCloud 自动同步配置、原生 Network Extension 休眠稳定性与极低待机耗电，Stash 非常值得买断；如果习惯用纯 sing-box JSON 规则或需要原厂极简体验，选官方 SFM。"
  - question: "Mac 合盖休眠再打开后，经常前几秒所有网页都打不开，要等一会儿或者重启客户端才好，是什么原因？"
    answer: "Mac 深度休眠时物理网卡断电，原先与机场服务器建立的 TCP 长连接会被运营商 NAT 网关静默回收。唤醒瞬间浏览器复用旧连接就会卡在半开状态。建议在客户端开启休眠自动重置连接选项，或者使用基于原生 Network Extension 的客户端，遇卡顿时手动点击一次关闭全部活跃连接（Close All）即可秒恢复。"
  - question: "macOS 上使用代理需要关闭 iCloud 专用代理（Private Relay）吗？"
    answer: "强烈建议关闭。iCloud+ 自带的专用代理会在 Safari 与系统 DNS 层面套一层苹果自己的双跳加密中继，与本地机场客户端的规则分流、Fake-IP 机制叠加后，极易导致国内网站绕路、Safari 网页白屏或规则完全失效。"
references:
  - label: "Clash Verge Rev macOS 发行版"
    note: "提供 Apple Silicon (aarch64) 与 Intel (x64) 双架构 dmg 安装包，内置 Mihomo 内核与服务模式。"
    url: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
  - label: "sing-box Apple 客户端文档 (SFM)"
    note: "sing-box 官方针对 macOS Network Extension 的架构、系统扩展与部署文档。"
    url: "https://sing-box.sagernet.org/"
  - label: "Apple NetworkExtension 开发文档"
    note: "苹果官方关于 NEPacketTunnelProvider 虚拟网卡隧道框架的技术参考。"
    url: "https://developer.apple.com/documentation/networkextension/nepackettunnelprovider"
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/stash/"
  - "/clients/sing-box/"
  - "/troubleshooting/dns-and-tun-guide/"
  - "/guides/subscription-and-import/"
  - "/airport/ranking/"
  - "/brands/"
featuredOnHome: false
homeOrder: 99
---

在 macOS 上配置代理，表面上看起来比 Windows 干净得多——没有杂乱的注册表，也没有动不动就弹拦截框的第三方杀软。但真正把 Mac 当主力生产力工具用上几个月，你会发现苹果生态有自己一整套非常固执的脾气：Gatekeeper 动不动给开源软件贴个「已损坏」封条；插上办公室的 Type-C 拓展坞切到有线网，原本好好的系统代理突然失效；浏览器能秒开海外文档，终端里敲个 `brew update` 却原地卡死；开了 TUN 模式想省事，结果 AirDrop 搜不到旁边的 iPhone、iCloud 同步转圈、公司 VPN 一连上去整个内网都炸了。

这篇教程按 macOS 真实的网络栈结构展开，从 Apple Silicon 与 Intel 的架构选包、Gatekeeper 安全放行、SystemConfiguration 与 `utun` / Network Extension 的底层区别，一路讲到开发者最常用的终端/Git/Homebrew/Docker 代理联动，以及苹果全家桶（AirDrop、iCloud、Continuity）与 Fake-IP 和平共处的实战细节。

---

## 一、macOS 代理架构的底层逻辑：三条流量接管路径

macOS 脱胎于 Darwin/BSD 内核，网络配置的高度规范化让代理软件在系统里的介入方式非常清晰，主要分成三大类：

```text
路径 1：SystemConfiguration 系统代理（networksetup）
[Safari / Chrome / 原生 App]
   └── 读取当前活跃网络服务 (Wi-Fi / USB LAN) 的 HTTP/HTTPS/SOCKS 设置
        └── 发往 127.0.0.1:7897 ──> 代理内核分流 ──> 物理网卡

[Terminal / zsh / brew / git / docker]
   └── 默认忽略 SystemConfiguration ──> 直连物理网卡（除非配置环境变量）

路径 2：特权助手 + utun 虚拟网卡（开源客户端常见 TUN 模式）
[全机流量]
   └── 经由提权后台 Helper 创建 utunX 设备，接管 BSD 路由表与系统 DNS
        └── Mihomo / sing-box 内核分流 ──> 绑定物理接口出口

路径 3：Apple Network Extension（NEPacketTunnelProvider）
[全机流量]
   └── 经苹果官方沙盒 VPN 扩展框架接管（系统状态栏显示 VPN 图标）
        └── Stash / sing-box SFM 原生内核处理，休眠唤醒与权限管理最规范
```

理解这三条路径的差异，后面选客户端和调参数就不会盲从：

1. **系统代理（System Proxy）**：客户端通过调用 `networksetup` 或 SystemConfiguration API，把代理地址写进当前活跃硬件网卡（比如 `Wi-Fi`）的设置里。优点是**对系统零侵入**，完全不碰路由表，AirDrop、隔空播放、局域网 Time Machine 备份、公司内网 VPN 几乎零冲突，笔记本续航也最省电。缺点是只管遵循系统代理的应用，终端和大量开发工具不认它，而且换网卡（比如从 Wi-Fi 插上网线）时，如果客户端没做好监听同步，新网卡可能压根没写代理。
2. **特权 Helper 驱动的 utun 模式**：以 Clash Verge Rev、ClashX Meta 为代表。由于普通应用没权限创建 `utun` 网卡和改路由表，这类软件会让你输入一次开机密码，安装一个常驻的后台服务（LaunchDaemon）。它的好处是兼容所有开源内核最新特性、配置高度自由；代价是与企业 VPN 抢路由时排查门槛略高。
3. **苹果原生 Network Extension（NEPacketTunnelProvider）**：以 Stash、sing-box 官方 SFM（Standalone / App Store 版）为代表。它们走的是苹果官方推荐的 VPN 扩展通道，不需要到处提权改系统文件，在 macOS 休眠唤醒、Wi-Fi 与热点切换时的连接恢复通常比普通 Helper 更顺滑，缺点是受苹果沙盒内存上限和签名机制约束，且部分商业软件需要付费买断。

---

## 二、macOS 主流客户端横向选型与 Apple Silicon 选包

如果你之前在 [节点学院客户端导航](/clients/) 浏览过，会发现 macOS 端的客户端梯队比 Windows 更加分化——既有跨平台开源主力，也有专为苹果生态打磨的原生 App。

| 客户端 | 授权与获取 | 底层架构与内核 | 接管方式 | 适合人群与典型场景 |
| :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | 免费开源 (GitHub) | Tauri + Mihomo (Clash.Meta) | 系统代理 + Service Mode (`utun`) | 跨 Windows/macOS 双平台办公、需要完整 Mihomo 规则与覆写脚本的绝大多数用户 |
| **Stash** | 付费买断（外区 App Store / 官网） | 纯 Swift 原生 + Clash 规则体系 | 系统代理 + 原生 Network Extension | Mac + iPhone + iPad 苹果全家桶用户，看重 iCloud 同步配置、低待机耗电与原生 UI |
| **sing-box (SFM)** | 免费开源 (App Store / GitHub) | Swift 原生 + sing-box 内核 | 原生 Network Extension | 熟悉 sing-box JSON 配置、追求最新协议（Hysteria2 / TUIC / Reality）与极简原生的开发者 |
| **ClashX Meta** | 免费开源 (GitHub) | Objective-C/Swift + Mihomo | 系统代理 + 增强模式 | 习惯顶部菜单栏极简图标、从经典 ClashX 迁移过来的老 Mac 用户 |

**给不同用户的直白建议：**
- **如果你刚换 Mac，或者同时用一台 Windows 台式机**：直接装 **Clash Verge Rev**。你的机场订阅（不管是 **光年梯**、**极连云**、**快狸** 还是 **速界**、**边缘节点**、**可信云**，各家订阅格式支持可在 [品牌目录](/brands/) 查阅）在两边导入的方式、策略组名字、覆写语法完全一致，零学习成本。
- **如果你是重度苹果生态用户，且不想折腾终端提权**：买一份 **Stash**（或用同生态的原生客户端）。原生 Swift 写出来的网络扩展在合盖休眠、连手机热点、切办公室 Wi-Fi 时省心程度确实高一截，待机功耗几乎察觉不到。
- **如果你喜欢轻量化且全部节点都切到了现代协议**：直接上 **sing-box (SFM)**。注意 SFM 有两个版本：App Store 版本受沙盒限制（比如某些高级系统级特性受限，但自动更新方便），GitHub 发布的 Standalone 版本（`SFM-x.x.x-universal.pkg`）支持更完整的系统扩展能力。

### Apple Silicon（M1 / M2 / M3 / M4）选包千万别下错

很多刚买 M 系列 MacBook 的用户习惯性在 GitHub Releases 里点第一个 `x64.dmg`，安装完看着也能打开，其实是 macOS 默默通过 **Rosetta 2** 在后台做指令集转译。对于普通的文档软件，转译多吃点电无所谓；但代理内核是 7×24 小时处理每一帧网络加密解密（AES-GCM / ChaCha20 / TLS）的高频 I/O 进程，一旦经由 Rosetta 2 转译，不仅跑高速下载时吞吐量打折、延迟抖动变大，还会让原本冰凉的 MacBook Air 莫名其妙发热掉电。

下载时务必核对文件名后缀：
- **M1 / M2 / M3 / M4 全系芯片**：下载包含 `aarch64.dmg`、`arm64.dmg` 或 `universal.dmg` 的安装包。
- **2020 年及以前的 Intel 芯片 Mac**：下载 `x64.dmg` 或 `x86_64.dmg`。

装完之后可以打开「活动监视器（Activity Monitor）」，切到「CPU」标签，搜索 `mihomo` 或 `Clash Verge`，看「种类（Kind）」这一列是不是显示 **Apple**。如果显示的是 **Intel**，说明你下错架构了，立刻换原生 arm64 包。

---

## 三、安装与 Gatekeeper「已损坏」权限放行

从 App Store 装的软件（比如 SFM、外区下载的 Stash）自带苹果官方签名，双击就能跑。而从 GitHub 下载的开源 `.dmg` 安装包（如 Clash Verge Rev、ClashX Meta），拖进 `/Applications` 后第一次双击，macOS 往往会弹出一个非常吓人的提示：

> **「Clash Verge.app」已损坏，无法打开。你应该将它移到废纸篓。**

或者：

> **无法打开「Clash Verge」，因为 Apple 无法检查其是否包含恶意软件。**

不要慌，也不要去网上下什么来路不明的「破解版」。这纯粹是 macOS 的 **Gatekeeper** 安全机制在起作用：浏览器下载的文件会被系统自动打上一个名为 `com.apple.quarantine` 的扩展属性（xattr）；当应用没有花钱向苹果提交开发者公证（Notarization）时，macOS 就会直接拦截。

**前提：务必确认你的安装包确实下载自官方 GitHub Releases（核对仓库用户名与校验值）。** 确认无误后，按下面任一方式放行：

### 方法一：终端移除隔离属性（最快、最彻底）

打开「终端（Terminal）」，执行：

```bash
# 以 Clash Verge Rev 为例（如果应用名不同，把引号里的路径换成你实际拖进 Applications 的名字）
sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
```

输入你的 Mac 开机密码（终端输入密码时屏幕上不会显示星号，输完直接按回车即可）。执行完毕后没有任何报错，再双击启动应用就能顺利进入主界面。

### 方法二：系统设置图形界面放行

如果你在 macOS Sequoia（15.x）或 Sonoma（14.x）上只遇到了「无法验证开发者」提示：
1. 先点击弹窗里的「完成」或「好」关掉它。
2. 打开「系统设置 -> 隐私与安全性」，往下滚动到「安全性」区域。
3. 你会看到一行提示：「已阻止使用『Clash Verge』，因为来自身份不明的开发者」，点击右侧的 **仍要打开**，输入密码或按 Touch ID 确认即可。

---

## 四、基础配置：订阅导入、分流模式与多网卡系统代理

以 **Clash Verge Rev** 为例，把日常浏览环境配稳只需要四步：

### 1. 导入订阅与规避拉取限流

打开 Clash Verge Rev，进入「订阅（Profiles）」，粘贴你正在使用的机场订阅链接（如果你还不清楚不同客户端对应哪种订阅格式、或者导入时提示 YAML 解析报错，可以先看一遍 [订阅链接导入与排错指南](/guides/subscription-and-import/)）。

成功拉取后，右键该订阅配置 ->「编辑信息」：
- 将自动更新间隔设为 `1440` 分钟（24 小时）。
- 如果你使用 **光年梯**、**极连云**、**快狸**、**速界** 这类同时提供多协议节点的机场，记得优先从商家后台复制专门标注为 `Clash Meta / Mihomo` 的订阅地址，这样才能完整解析 Hysteria2、VLESS Reality 等抗干扰更强的现代节点。

### 2. 模式选择与策略组微调

切到「代理（Proxies）」页，确认顶部处于 **规则（Rule）** 模式。在主力策略组里，建议优先手动选一个延迟低、晚高峰不抖动的香港/日本/新加坡节点，而不是完全依赖自动测速组（URL-Test）频繁跳来跳去。对于需要固定地区 IP 的服务（例如 ChatGPT、Claude、美区流媒体或开发 API），在对应的细分策略组里单独锁定美国或新加坡原生落地节点。

### 3. 开启系统代理与检查绕过列表

在「设置（Settings）」里打开「系统代理（System Proxy）」。此时你可以去验证系统底层是否真正生效——打开终端输入：

```bash
# 查看 Wi-Fi 接口当前的 HTTP / HTTPS / SOCKS 代理状态
networksetup -getwebproxy Wi-Fi
networksetup -getsecurewebproxy Wi-Fi
networksetup -getsocksfirewallproxy Wi-Fi
```

正常情况下，你会看到 `Enabled: Yes`、`Server: 127.0.0.1` 以及对应的混合端口（比如 `7897`）。

### 4. Type-C 拓展坞与多网卡切换的隐蔽坑

macOS 用户（尤其是 MacBook Pro 外接显示器 + 拓展坞办公的用户）经常遇到一个诡异现象：在家连 Wi-Fi 代理好好的，一到公司插上带网口的 Type-C 拓展坞，浏览器突然打不开海外网站了。

原因就在于前面讲的 **SystemConfiguration 按硬件服务分别存储代理**。当你插上有线网卡时，macOS 会把默认流量切换到 `USB 10/100/1000 LAN` 或 `Thunderbolt Ethernet`，而你的代理设置刚才只写进了 `Wi-Fi`。

应对办法很明确：
- 在 Clash Verge Rev 的「设置 -> 系统代理设置」中，打开 **系统代理自动守护（System Proxy Guard）**，让客户端定期检测当前活跃的网络服务并自动补写代理。
- 顺手把常用局域网与本地回环地址加进绕过列表：`127.0.0.1, localhost, *.local, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 169.254.0.0/16`。
- 如果你每天要在公司有线网、会议室 Wi-Fi、iPhone 个人热点之间来回切换五六次，直接启用后面要讲的 **增强模式 / TUN** 会比维护多网卡系统代理省心得多。

---

## 五、增强模式与 TUN 虚拟网卡深度配置

当你需要让不支持系统代理的软件（终端工具、IDE 插件、Docker 容器、macOS 虚拟机、部分 Electron 桌面程序或原生 UDP 应用）统统自动按规则分流时，就需要启用 **TUN 模式**（在 Stash、ClashX Meta 等客户端里常被称为「增强模式 / Enhanced Mode」）。

### 1. 不同客户端开启 TUN 的正确姿势

- **Clash Verge Rev**：
  1. 进入「设置 -> 系统设置」，点击 **服务模式（Service Mode）** 安装后台提权服务，输入开机密码完成授权。
  2. 服务灯变绿后，关闭「系统代理」，打开 **虚拟网卡模式（TUN Mode）**。
  3. 点开 TUN 详细设置：堆栈建议选 `mixed` 或 `system`；`Auto Route` 与 `Auto Detect Interface` 保持开启；`Strict Route` 日常办公建议关闭，避免影响局域网和公司内网。
- **Stash**：
  - 在顶部菜单栏或主界面直接打开「增强模式（Enhanced Mode）」，首次启用时 macOS 会弹出「『Stash』想添加 VPN 配置」，点击「允许」并输入开机密码即可。Stash 会通过苹果官方 `NEPacketTunnelProvider` 拉起虚拟接口，无需手动安装第三方 LaunchDaemon。
- **sing-box (SFM)**：
  - 在配置文件的 `inbounds` 中配置 `tun` 入站（通常配合 `auto_route: true` 与 `strict_route: false`），在 SFM 界面启用开关并授予系统 VPN 权限即可。

### 2. 如何验证 macOS 的 `utun` 路由是否生效？

开启 TUN 后，在终端执行下面两条命令，一眼就能看清虚拟网卡和默认路由有没有接管成功：

```bash
# 查看新建的 utun 接口（通常能看到 198.18.0.1 这类 Fake-IP 网段地址）
ifconfig | grep -A 3 "utun"

# 查看内核是否接管了系统默认 DNS 与路由
scutil --dns | head -n 30
```

如果 `ifconfig` 里能看到绑定了 `198.18.0.1` 的 `utunX` 设备，且 `scutil --dns` 中主 resolver 指向了 `198.18.0.2` 或本地回环，说明增强模式已经在内核层稳稳接管。关于 Fake-IP 的工作原理、DNS 泄露检测和污染排障，可以延伸阅读 [DNS 污染与 TUN 模式排查指南](/troubleshooting/dns-and-tun-guide/)。

---

## 六、macOS 开发者核心实战：Terminal、Git、Homebrew 与 Docker

macOS 是程序员主力机占比最高的系统，而「浏览器畅通无阻，终端里 `brew install`、`git clone`、`npm install`、`pip install`、`docker pull` 集体超时」几乎是每位 Mac 开发者必经的痛点。

如果你因为公司 VPN 或局域网原因不想长期开 TUN，完全可以用下面这套**精准可控的 CLI 代理方案**，只让真正需要出海的工具走本地混合端口（下文假设端口为 `7897`，请替换为你客户端实际监听的端口）。

### 1. 在 `~/.zshrc` 中封装按需开关函数

千万不要把 `export http_proxy=...` 直接裸写在 `~/.zshrc` 里永久生效！一旦哪天你关了代理客户端，或者你在本地跑微服务调试 `localhost` 请求，残留的环境变量会让各种奇怪的 CLI 脚本疯狂报错。最优雅的做法是封装一对开关函数：

```bash
# 写入 ~/.zshrc
function proxy_on() {
  local port="${1:-7897}"
  export http_proxy="http://127.0.0.1:${port}"
  export https_proxy="http://127.0.0.1:${port}"
  export all_proxy="socks5://127.0.0.1:${port}"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,.local,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  export NO_PROXY="$no_proxy"
  echo "终端代理已开启 -> 127.0.0.1:${port}"
}

function proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "终端代理已关闭"
}
```

保存后执行 `source ~/.zshrc`。平时干活时，需要更新 Homebrew 或拉海外包就敲一下 `proxy_on`，干完活敲一下 `proxy_off`，干净利落。同时定义了小写和大写环境变量（`http_proxy` 与 `HTTP_PROXY`），是为了兼顾 `curl`、`brew`、`pip`、`uv`、`go`、`npm` 等不同工具的大小写读取习惯。

### 2. Git 定向代理（HTTPS 与 SSH 443 端口双方案）

为了防止给 Git 配代理后把公司内网 GitLab 或国内代码仓库也拖进海外节点，强烈建议**只针对 `github.com` 单独生效**：

```bash
# 方案 A：HTTPS 方式克隆/推送 GitHub
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897
```

如果你习惯用 SSH（`git@github.com:...`），`http_proxy` 环境变量对 SSH 是无效的。更麻烦的是，部分宽带或机场节点对 22 端口有限制。可以在 `~/.ssh/config` 中把 GitHub SSH 改走 443 端口并经由 macOS 自带的 `nc`（netcat）通过本地代理转发：

```text
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

配置完成后运行 `ssh -T git@github.com` 验证，看到 `You've successfully authenticated` 就说明 SSH 隧道彻底打通。

### 3. Homebrew、npm / pnpm、Python (uv / pip) 避坑要点

- **Homebrew**：只要在当前终端执行了 `proxy_on`，`brew update` 和 `brew install` 就会自动走代理拉取 GitHub 源码与 Bottle 二进制包。注意不要同时在 `~/.zshrc` 里混配过期的国内镜像环境变量（如 `HOMEBREW_BOTTLE_DOMAIN`），否则容易出现版本索引不同步。
- **Node.js 生态（npm / yarn / pnpm）**：现代版本的 `npm` 和 `pnpm` 会读取 `https_proxy`，但如果你以前为了提速手动执行过 `npm config set registry ...`，拉取某些刚发布的新包时可能还是走镜像源。需要直连官方源时用 `npm config set registry https://registry.npmjs.org/` 恢复即可。
- **Docker Desktop / OrbStack / Colima 拉取镜像**：
  - **Docker Desktop**：打开 `Settings -> Resources -> Proxies`，开启 `Manual proxy configuration`，填入 `http://127.0.0.1:7897`（新版 Docker Desktop 会自动把它映射给 Linux 虚拟机内的守护进程，不必再填宿主机局域网 IP），并在 Bypass 里加上 `localhost,127.0.0.1`。
  - **OrbStack**：苹果芯片开发者越来越偏爱 OrbStack，因为它原生支持自动读取 macOS 系统代理（在 OrbStack 设置里确认开启「Auto-detect proxy」即可），配合宿主机 TUN 模式也能无感拉取 `ghcr.io` 与 `docker.io` 镜像，省心程度远超 Docker Desktop。
  - **Colima**：如果用 Colima 跑容器，可在启动时传入环境变量或在 `~/.colima/default/colima.yaml` 的 `env:` 字段里写入 `HTTP_PROXY` / `HTTPS_PROXY` 指向宿主机网桥 IP（或直接开启宿主机 TUN 模式透明接管）。

---

## 七、苹果生态共存指南：AirDrop、iCloud 与 Fake-IP 冲突拆解

很多 Mac 用户在开启 TUN（增强模式）后，上网倒是丝滑了，但苹果全家桶的招牌体验却开始陆续掉链子：隔空投送（AirDrop）半天搜不到旁边的 iPhone、通用控制（Universal Control）鼠标拖不过去、iPhone 镜像和连续互通相机连接超时、甚至连 iMessage 和局域网里的 Apple TV 隔空播放（AirPlay）都开始抽风。

这些故障几乎全部指向同一个幕后推手：**Fake-IP DNS 劫持与局域网/组播路由误接管**。

### 1. 必须关闭 iCloud 专用代理（Private Relay）

如果你订阅了 iCloud+，系统默认可能会打开「专用代理（Private Relay）」。它的本质是苹果在 Safari 和系统级 DNS 查询外层再套一层双跳中继加密。当你同时开启第三方机场客户端时，会出现极其荒诞的「代理套代理」：Safari 先把流量包给苹果中继，机场客户端抓不到真实目标域名，分流规则全部失效，结果国内网站绕去海外转一圈，海外网站又因为多跳加密延迟翻倍。

**处理方法**：打开「系统设置 -> 点击顶部你的 Apple 账户 -> iCloud -> 专用代理」，将其**彻底关闭**；同时在「系统设置 -> 网络 -> Wi-Fi -> 详细信息」中，建议按需检查「限制 IP 地址跟踪」是否影响特定内网或规则分流。

### 2. 给 AirDrop、Handoff、Bonjour 与苹果服务写好 `fake-ip-filter`

AirDrop、AirPlay、HomeKit、局域网打印机以及 Finder 里的 SMB 共享，全靠 **mDNS / Bonjour（`*.local` 域名与 `224.0.0.251` 组播）** 和苹果专属的本地发现机制完成握手。一旦你的 Mihomo / Stash 配置把 `*.local` 或者苹果推送/时间同步域名丢进了 Fake-IP 池（返回 `198.18.x.x` 假 IP），设备之间根本找不到对方。

在 Clash Verge Rev 的「订阅 -> 全局扩展配置（Merge）」或自定义覆写中，建议确保 `dns.fake-ip-filter` 至少包含以下关键豁免项：

```yaml
dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.localdomain"
    - "localhost.ptlogin2.qq.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "time.*.com"
    - "time.*.gov"
    - "time.*.apple.com"
    - "time-ios.apple.com"
    - "ntp.*.com"
    - "+.ntp.org.cn"
    - "lens.l.google.com"
    - "swscan.apple.com"
    - "mesu.apple.com"
    - "swquery.apple.com"
    - "swdownload.apple.com"
    - "swcdn.apple.com"
    - "swdist.apple.com"
    - "push.apple.com"
    - "*.push.apple.com"
```

同时检查 TUN 配置里的路由排除项（`route-exclude-address`），确保以下私有与组播网段绝对不进虚拟网卡：
- `10.0.0.0/8`
- `172.16.0.0/12`
- `192.168.0.0/16`
- `169.254.0.0/16`（链路本地地址，AirDrop / Continuity 关键网段）
- `224.0.0.0/4`（组播地址，Bonjour / mDNS 关键网段）
- `fe80::/10`（IPv6 链路本地地址）

加上这批豁免后重启核心，你会发现 AirDrop、隔空播放、iPhone 镜像、HomePod 投屏和海外高速代理终于可以彻底相安无事。

---

## 八、企业 VPN 共存、休眠唤醒与 macOS 高频故障速查

把日常坑踩完之后，剩下最容易让 Mac 办公族抓狂的，基本都集中在「连公司 VPN」「合盖休眠唤醒」和「误删软件残留代理」这三个场景。

### 1. 与公司 VPN（Cisco AnyConnect / GlobalProtect / Tailscale / WireGuard）共存

企业 VPN 和机场客户端的 TUN 模式在底层干的是同一件事——抢占 `utun` 接口、改写默认路由和接管系统 DNS。两者同时开 TUN，大概率会出现两种惨状：要么公司内网域名被 Fake-IP 劫持解析成 `198.18.x.x` 导致 OA/Jira/内网 Git 全部失联，要么机场流量被强行塞进公司 VPN 隧道导致全部超时。

最稳妥的办公共存策略：
1. **需要连公司 VPN 时，关闭机场客户端的 TUN / 增强模式**，只保留「系统代理」。
2. 在机场客户端的系统代理绕过列表（Bypass）中，把公司内网域名后缀（例如 `*.corp.example.com`）和公司内网网段（例如 `10.0.0.0/8`、`172.16.0.0/12`）加进去。
3. 如果你只需要浏览器访问外网查资料、其余一切走公司 VPN，甚至可以关掉系统代理，只在 Chrome 里装一个 **ZeroOmega（SwitchyOmega 续作）** 插件，专门把海外网站指向 `127.0.0.1:7897`，实现物理级隔离，绝对不会污染公司 VPN 的任何路由。
4. 如果用的是 **Tailscale** 这类组网工具，想和机场 TUN 共存，务必把 `100.64.0.0/10`（CGNAT / Tailscale 网段）和 `*.ts.net` 加入机场客户端的 TUN 排除路由与 `fake-ip-filter` 中。

### 2. MacBook 合盖休眠唤醒后短暂断网的处理

Mac 休眠期间网卡下电，你在休眠前打开的网页长连接、WebSocket（如 ChatGPT 对话窗、Slack、Telegram）和机场中转节点之间的 TCP 隧道会被运营商 NAT 网关回收。开盖唤醒的那几秒钟，旧连接其实已经死了，但客户端和浏览器还以为它活着，于是页面转圈卡死十几秒。

改善方法：
- 在 Clash Verge Rev 或 Stash 设置中，确认开启了类似「网络变化 / 休眠唤醒时自动断开旧连接」的选项。
- 选用支持快速重连、晚高峰稳定性好的优质专线节点（可结合 [机场推荐榜单](/airport/ranking/) 与 [品牌对比库](/brands/) 评估光年梯、极连云、快狸、速界、边缘节点、可信云等不同线路在自己宽带下的表现）。
- 遇到唤醒后某标签页死活刷不出来，直接点开客户端的「连接（Connections）」页面点击 **关闭全部连接（Close All）**，立刻满血复活，不需要重启整个客户端。

### 3. macOS 高频故障速查表

| 故障现象 | 常见根因 | 排查与修复命令/步骤 |
| :--- | :--- | :--- |
| **直接把客户端拖进废纸篓卸载后，Safari 和系统全部断网** | 系统代理依然残留在 `Wi-Fi` 网络服务里，指向已停止监听的 `127.0.0.1` | 终端运行一键清理：`networksetup -setwebproxystate Wi-Fi off && networksetup -setsecurewebproxystate Wi-Fi off && networksetup -setsocksfirewallproxystate Wi-Fi off`（有线网把 `Wi-Fi` 换成 `networksetup -listallnetworkservices` 查到的实际名称） |
| **开启 TUN 后，系统自带「天气 / 地图 / App Store」加载极慢** | 苹果部分 CDN 域名被错分流到海外远距离节点，或 QUIC 被干扰 | 在「连接」页搜索 `apple.com` 与 `icloud.com`，确认国内可直连的苹果 CDN 走 `DIRECT`；更新订阅与规则集 |
| **Chrome 能上外网，但 Safari 打不开或提示安全连接失败** | 开启了 iCloud 专用代理，或 Safari 缓存了旧的 Fake-IP 解析记录 | 关闭「iCloud 专用代理」；在终端执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` 刷新 macOS 系统 DNS 缓存 |
| **终端开了 `proxy_on` 但 `ping google.com` 依然不通** | 概念误区：`ping` 走的是三层 ICMP 协议，根本不走 HTTP/SOCKS5 代理 | 用 `curl -I https://www.google.com` 或 `curl -v https://api.github.com` 验证代理连通性，不要用 `ping` 测应用层代理 |
| **MacBook 后台风扇起转、电量掉得比平时快** | M 系列芯片错装了 Intel x64 版本经 Rosetta 2 转译；或订阅里高频 URL-Test 测速组不断轮询几十个节点 | 在活动监视器核对进程「种类」是否为 `Apple`；把高频自动测速组改为手动选定稳定节点 |
| **升级 macOS 大版本后，Clash Verge Rev 无法开启服务模式** | 大版本升级重置了部分系统扩展或 LaunchDaemon 权限 | 在客户端内先点击卸载 Service Mode，重启 Mac 后重新点击安装并输入密码授权；确保「系统设置 -> 通用 -> 登录项与扩展」中允许该后台项运行 |

把上面这些架构边界、终端函数和苹果生态豁免规则理顺之后，一台 Mac 无论是日常写作、全栈开发还是多设备协同，基本都能做到「开机无感运行，切网从不掉链子」。如果你还同时使用 iPhone 或 Android 手机，想让全套设备在规则与订阅上保持一致，可以接着参考 [订阅链接导入与多端同步指南](/guides/subscription-and-import/) 或对应移动端的系统教程。

---

## 九、高阶定制：全局覆写（Merge）与 sing-box (SFM) 精简部署要点

随着你在 macOS 上跑的工具越来越多，仅靠机场自带的默认订阅往往会遇到一些「个性需求」：比如想让公司内部域名永远直连、让特定开发工具强制走美国节点、或者在切换不同机场订阅时保留自己的 `fake-ip-filter` 与局域网豁免清单。直接修改订阅源文件会在下次自动更新时被冲掉，正确的工程做法是使用覆写（Merge / Override）。

### 1. Clash Verge Rev 的 macOS 专属全局覆写模板

打开 Clash Verge Rev 的「订阅（Profiles）」页，编辑全局扩展配置（Merge），可以把下面这套针对 macOS 调优过的片段加进去：

```yaml
dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.localdomain"
    - "time.*.apple.com"
    - "time-ios.apple.com"
    - "push.apple.com"
    - "*.push.apple.com"
    - "swscan.apple.com"
    - "mesu.apple.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "localhost.ptlogin2.qq.com"

tun:
  route-exclude-address:
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 192.168.0.0/16
    - 169.254.0.0/16
    - 224.0.0.0/4
    - fe80::/10
    - 100.64.0.0/10

prepend-rules:
  # 本地开发与容器网段强制直连
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  # 苹果本地服务与国内高速 CDN 优先直连
  - DOMAIN-SUFFIX,ls.apple.com,DIRECT
  - DOMAIN-SUFFIX,mzstatic.com,DIRECT
```

这样配置之后，即便你同时订阅了两三家不同的机场（比如主力跑 **光年梯** 或 **极连云**，备用备着 **快狸**、**速界**、**边缘节点** 或 **可信云** 的按量套餐，随时按 [机场推荐榜单](/airport/ranking/) 切换），切来切去都不需要重新配一遍 AirDrop、Tailscale 和公司内网豁免。

### 2. sing-box (SFM) 的 App Store 版与 Standalone 版差异

很多 macOS 开发者在选 sing-box 官方客户端 SFM 时，会在 App Store 版和 GitHub Standalone 版之间犹豫。两者的核心区别在于苹果沙盒机制：

- **App Store 版**：安装和自动更新最省心，走的是标准 App Extension 沙盒，日常作为个人桌面代理、搭配远程 sing-box JSON 订阅完全够用；但它受限于苹果沙盒对内存上限的严格管控（在规则集极其庞大、上万条正则或超大 GeoSite 载入时可能触发内存紧张）。
- **GitHub Standalone 版（`.pkg` 安装）**：使用 macOS System Extension（系统扩展），不受 iOS 风格严苛的扩展内存墙限制，同时支持更完整的系统级特性（例如更自由的本地监听与调试）。安装 Standalone 版时，首次启用需要去「系统设置 -> 隐私与安全性」里手动点击允许「sing-box 系统扩展」加载，授权一次即可长期稳定运行。

---

## 十、多设备协同、局域网共享与 BSD 底层排障工具箱

macOS 的另一大魅力在于它自带完整的 BSD Unix 网络工具链，同时又常作为家庭或工作室里的「核心主机」给周边设备共享网络。掌握下面这几招，排障和协同效率会高一个量级。

### 1. 苹果全家桶配置同步思路

- **Stash 用户**：开启内置的 iCloud 同步后，你在 Mac 上写好的规则覆写、策略组排序和节点分组会自动同步到 iPhone 和 iPad 上，外出用手机切节点和在公司用 Mac 保持完全一致。
- **Clash Verge Rev 用户**：虽然它本身不内置 iCloud 同步，但它的配置目录非常干净（位于 `~/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev/`）。建议把你自己维护的 Merge 覆写 YAML 和 JavaScript 扩展脚本放进一个私有的 Git 仓库或 iCloud Drive 文件夹，重装系统或换新 MacBook 时几秒就能恢复。

### 2. 把 Mac 变成局域网代理网关（给 Apple TV / Switch / PS5 加速）

家里没有折腾软路由，但偶尔想让客厅的 Apple TV 看海外流媒体，或者让 Nintendo Switch / PS5 更新游戏补丁，直接用常开的 Mac Mini 或 MacBook 当临时网关非常方便：

1. 在客户端设置中打开 **允许局域网连接（Allow LAN）**，记下混合端口（例如 `7897`）。
2. 在终端运行 `ipconfig getifaddr en0`（有线网通常是 `en1` 或用 `ifconfig` 查）获取这台 Mac 的局域网 IP（例如 `192.168.31.108`），建议顺手在家庭路由器里给 Mac 绑一个静态 DHCP 地址，避免重启后 IP 变动。
3. 检查「系统设置 -> 网络 -> 防火墙」：如果开启了 macOS 应用防火墙，确保客户端核心在防火墙列表里处于「允许传入连接」状态。
4. 在 Switch、PS5 或手机的 Wi-Fi 设置里，将 HTTP 代理设为「手动」，服务器填 `192.168.31.108`，端口填 `7897` 即可立刻生效。
5. **安全提醒**：如果你是带着 MacBook 出门连咖啡馆、酒店或机场的公共 Wi-Fi，**出门前务必把 Allow LAN 关掉**，或者在配置文件中设置 `authentication: ["user:strongpass"]`，防止同网段陌生人扫到你的无鉴权代理端口。

### 3. 老工程师压箱底的 5 条 macOS 网络诊断命令

当图形界面看不出所以然时，打开终端跑下面这 5 条命令，几乎能把 99% 的 macOS 网络代理疑难杂症现场破案：

```bash
# 1. 检查本地代理端口（以 7897 为例）到底是不是代理内核在监听，有没有被别的进程抢占
lsof -nP -iTCP:7897 -sTCP:LISTEN

# 2. 查看 macOS 当前真正的系统代理快照（比点开系统设置看更全面）
scutil --proxy

# 3. 测试某个域名当前被 macOS 系统解析成了什么 IP（看是不是 198.18.x.x Fake-IP 或被污染 IP）
dscacheutil -q host -a name github.com

# 4. 查看到达目标 IP 的实际出口网卡（验证 TUN 模式有没有接管默认路由）
route -n get 8.8.8.8

# 5. 直连 vs 走代理的耗时与 TLS 握手全过程对比
curl -o /dev/null -s -w "DNS:%{time_namelookup}s Connect:%{time_connect}s TLS:%{time_appconnect}s Total:%{time_total}s\n" -x http://127.0.0.1:7897 https://www.google.com/generate_204
```

仔细看第 5 条命令的输出：`DNS` 时间飙高说明本地 DNS 或 Fake-IP 卡住了；`Connect` 慢说明中转入口延迟高或丢包；`TLS` 握手时间长往往是远端落地机房拥堵或协议特征被干扰。学会看这四个时间切片，你不仅能秒定位本机问题，还能在对比不同机场线路（可结合 [品牌评测库](/brands/) 与 [客户端指南](/clients/)）时拿出硬核数据，彻底告别盲猜。

---

## 十一、macOS 进阶实战：Sequoia 本地网络权限、IDE 与语言包管理器排坑

在 macOS 上长期做研发和日常办公，除了前面提到的终端基础环境变量之外，还有三类非常具体、在最新系统版本里高频出现的实战坑，提前避开能省掉大把排查时间。

### 1. macOS Sequoia（15.x）新增的「本地网络」权限拦截

从 macOS 15 Sequoia 开始，苹果把 iOS 上那套严格的 **本地网络访问控制（Local Network Privacy）** 搬到了桌面端。不少用户升级系统后，发现原本好好的局域网 NAS 连不上了、手机连 Mac 共享代理超时、或者某个 IDE 和浏览器死活连不上本地的代理监听端口。

排查路径非常简单：
1. 打开 **系统设置 -> 隐私与安全性 -> 本地网络（Local Network）**。
2. 在列表里找到你的代理客户端（如 `Clash Verge`、`Stash`、`SFM`）、常用浏览器（`Google Chrome`、`Arc`、`Firefox`）以及终端应用（`Terminal`、`iTerm2`、`Ghostty`、`Warp`），确认它们的开关全部处于**打开**状态。
3. 如果某应用开关本来就是开的但依然被拦截（Sequoia 早期小版本确实存在权限状态不同步的 Bug），把它关掉再重新打开一次，然后完全退出（`Cmd + Q`）重启该应用即可恢复。

### 2. IDE、AI 编程助手与各语言包管理器的代理细节

很多开发者在 Mac 上装了 VS Code、Cursor 或 JetBrains 全家桶（IntelliJ IDEA、GoLand、PyCharm），明明浏览器开了系统代理，编辑器里的插件市场、Copilot 补全或内置终端却经常报 `ETIMEDOUT` 或 `certificate verify failed`。

- **VS Code / Cursor**：
  - 在设置里搜索 `http.proxy`，日常如果开着系统代理且运行正常，保持为空让它自动继承系统设置即可；如果遇到 AI 补全插件抽风，显式填入 `http://127.0.0.1:7897`，同时把 `http.proxySupport` 设为 `on` 或 `override`。
  - 如果你开启了 **增强模式 / TUN**，反而建议把编辑器里的 `http.proxy` 清空，避免编辑器强行走 HTTP 代理、而插件子进程走 TUN 造成双链路混乱。
- **JetBrains 全家桶**：
  - 打开 `Settings -> Appearance & Behavior -> System Settings -> HTTP Proxy`，如果只用系统代理，勾选 `Auto-detect proxy settings`；如果要手动指定，填 `127.0.0.1` 和混合端口，务必顺手点一下 `Check connection` 测试 `https://plugins.jetbrains.com`。
- **iOS / macOS 开发专属（Xcode、SwiftPM、CocoaPods）**：
  - `pod install` 和 `swift package resolve` 底层大量调用 `git` 和 `curl`。终端先敲一遍前面配好的 `proxy_on`，同时确认 `~/.gitconfig` 里已经配好 `github.com` 定向代理，拉取大型第三方依赖仓库的速度会直接从几十 KB/s 跳到满速。
  - 如果你的网络环境里 Xcode 下载模拟器运行时（iOS Simulator Runtime）特别慢，把客户端切到延迟最低的香港或日本高速节点，再配合 TUN 模式，通常几分钟就能拖完几个 GB 的镜像。
- **Python (`uv` / `pip`)、Go 与 Rust (`cargo`)**：
  - `uv` 和现代 `pip` 完整识别 `HTTPS_PROXY` 与 `ALL_PROXY`。注意一点：如果你在 `proxy_on` 里设了 `all_proxy=socks5://...`，部分老旧 Python 库会报错提示缺少 `PySocks` 依赖（`Missing dependencies for SOCKS support`）。最省心的规避方式是在 `~/.zshrc` 的 `proxy_on` 里把 `all_proxy` 注释掉，或者在当前环境 `pip install pysocks`，日常只留 `http_proxy` 与 `https_proxy` 已经足够覆盖绝大多数 CLI 工具。
  - Go 开发者如果同时配了 `GOPROXY=https://goproxy.cn,direct`，走国内镜像时不需要开代理；需要拉取私有仓或官方直连校验和数据库（`sum.golang.org`）时，再按需切回 `https://proxy.golang.org,direct` 并配合代理。

### 3. 彻底清理旧客户端（ClashX Pro / CFW Mac）残留与安全边界

如果你是从老旧的 ClashX Pro 或停更的 Clash for Windows macOS 版迁移过来的，光把主程序拖进废纸篓往往删不干净——它们当年为了开增强模式安装的特权助手还会安静地躺在系统目录里随开机自启。

可以用下面这条只读命令检查是否还有历史遗留的守护进程：

```bash
ls -la /Library/LaunchDaemons /Library/PrivilegedHelperTools | grep -iE "clash|verge|stash|mihomo"
```

如果里面还躺着早已卸载掉的旧软件 Helper（例如 `com.west2online.ClashXPro.ProxyConfigHelper`），先用 `sudo launchctl unload -w /Library/LaunchDaemons/<对应plist文件名>` 停掉它，再删除对应文件并重启 Mac，系统网络栈就会彻底恢复清爽。

最后守住一条最朴素的安全底线：macOS 的 `sudo` 权限极高，任何时候都不要随手复制来路不明的「一键安装脚本」直接 `curl ... | sudo sh` 执行。坚持从官方 GitHub Releases 或 App Store 获取客户端，配合前面整理的订阅校验、Apple Silicon 原生包、终端函数与苹果生态豁免清单，你的 Mac 就能在开发、影音与多设备协同之间长期保持极高的稳定度。

### 4. 新买 Mac 开荒时的「鸡生蛋」顺序：先装客户端，再装 Homebrew 与开发环境

很多刚拿到新 MacBook 的工程师习惯第一时间打开终端敲官方脚本安装 Homebrew 和 Xcode Command Line Tools，结果在直连宽带下卡在 `Cloning into '/opt/homebrew'...` 动弹不得，最后折腾半天又去换各种第三方镜像脚本，埋下一堆日后升级冲突的隐患。

最丝滑的开荒顺序其实非常简单：
1. **第一步先装代理客户端**：从官方渠道装好 Clash Verge Rev、Stash 或 SFM，导入你的机场订阅（比如光年梯、极连云、快狸、速界、边缘节点或可信云提供的订阅地址），把规则模式跑通。
2. **第二步配置 `~/.zshrc` 的 `proxy_on` 或直接开 TUN 模式**：在终端执行 `proxy_on` 后，再运行 Homebrew 官方安装命令，整套 Command Line Tools、Homebrew 核心库、Oh My Zsh、Node/nvm、uv/Python 全部走官方源满速拉取，干干净净不留任何第三方魔改镜像痕迹。
3. **第三步配置开机自启（Login Items）**：在客户端设置里勾选「开机自启（Launch at Login）」，同时去「系统设置 -> 通用 -> 登录项与扩展」里确认它已正常列出。如果你是和家人共用一台 Mac（存在多个 macOS 系统账号），记得只在你自己的用户目录下保存私人订阅配置，不要把包含个人订阅 Token 的配置文件放到全局共享目录 `/Users/Shared` 下。

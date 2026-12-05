---
title: "Clash Verge Rev 深度实战指南（2026 桌面端首选）：Tauri 架构、覆写脚本、TUN 服务模式与 DNS 调优"
description: "全面解析 2026 年桌面端主力开源代理客户端 Clash Verge Rev：Tauri + Rust 轻量架构、内置 Mihomo 双内核管理、Merge 与 JavaScript 扩展覆写实战、TUN 虚拟网卡与 Service Mode 配置、WebDAV 多端同步、DNS/Fake-IP 深度调优以及高频排障手册。"
routePath: "/clients/clash-verge/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "Clash Verge Rev 是原版 Clash Verge 归档后由开源社区接力维护的桌面端主力代理客户端，截至 2026 年保持高频活跃迭代。它基于 Tauri + Rust 构建，直接复用操作系统原生 WebView，彻底甩掉了传统 Electron 客户端高内存占用的包袱；内置活跃的 Mihomo（原 Clash.Meta）稳定版与 Alpha 双内核，完整支持 VLESS Reality、Hysteria2、TUIC v5、SS-2022、AnyTLS 与 .mrs 二进制规则集，并提供 Merge/Script 非侵入式覆写、Windows Service Mode 服务模式和 WebDAV 云同步，是 Windows、macOS 与 Linux 桌面端综合体验最均衡的首选方案。"
keyTakeaways:
  - "Tauri + Rust 架构让常驻后台内存占用大幅低于旧版 Electron 客户端，冷启动快、跨平台交互统一且全程 GPL-3.0 开源可审计。"
  - "原生内置 Mihomo 稳定版与 Alpha 测试版双内核一键切换，无缝解析现代机场的 VLESS Reality、Hysteria2 与 .mrs 规则集。"
  - "善用全局扩展覆写配置（Merge YAML）与全局扩展脚本（JavaScript），可以让个人直连规则、DNS 调优与链式代理在远程订阅自动更新后依然持久生效。"
  - "Windows 上开启 TUN 虚拟网卡模式前务必先安装 Service Mode（服务模式），避免每次右键管理员运行带来的权限繁琐与拖拽失效问题。"
  - "配置 WebDAV 云同步可将订阅列表、自定义覆写脚本与客户端偏好实时备份，多台电脑协作或重装系统时可一键还原环境。"
keywords:
  - "Clash Verge Rev"
  - "Clash Verge"
  - "Mihomo 桌面客户端"
  - "Clash Verge Rev 教程"
  - "Clash Verge 覆写脚本"
  - "TUN 模式服务模式"
  - "Fake-IP DNS 调优"
  - "WebDAV 配置同步"
updatedAt: "2026-12-05"
readingMinutes: 28
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "Clash Verge 和 Clash Verge Rev 是同一个软件吗？"
    answer: "Clash Verge Rev（Revolution）是原版 zzzgydi/clash-verge 于 2023 年底归档后，由社区核心维护组接力延续的官方继任分支。截至 2026 年，原版早已停更，所有 Tauri v2 升级、Mihomo 新内核适配、WebDAV 同步、安全补丁和新功能均只在 clash-verge-rev/clash-verge-rev 仓库持续发布，新老用户都应直接安装 Rev 版。"
  - question: "系统代理（System Proxy）和虚拟网卡（TUN 模式）到底该开哪一个？"
    answer: "如果只是日常刷网页、看视频、用支持系统代理的常规办公软件，开启“系统代理”就足够了，系统开销最低，也不容易干扰局域网设备或公司内网 VPN；当你需要让终端命令行（Git、Docker、npm、pip、curl）、WSL2、大型桌面游戏或不遵循系统代理的客户端走代理时，再先安装服务模式（Service Mode）并开启 TUN 虚拟网卡模式。"
  - question: "为什么在 Windows 上点击 TUN 模式开关时提示失败或者按钮灰显？"
    answer: "TUN 模式需要在操作系统底层创建虚拟网卡并接管路由表，普通用户权限无法完成。在 Windows 上，最规范的做法是在 Clash Verge Rev 的“设置 -> 虚拟网卡模式”旁点击小盾牌图标安装“服务模式（Service Mode）”，由后台高权限系统服务代管内核，而不是每次手动右键以管理员身份启动主程序。"
  - question: "远程订阅一更新，我自己手加的直连或分流规则就会被覆盖掉怎么办？"
    answer: "千万不要直接去编辑远程订阅的源文件。正确做法是将个人规则写入“订阅 -> 全局扩展覆写配置（Merge）”的 prepend-rules 中，或者编写“全局扩展脚本（Script）”动态修改配置对象。覆写层独立于远程订阅保存，无论机场订阅每天更新多少次，你的自定义规则都会自动叠加生效。"
  - question: "macOS 安装 Clash Verge Rev 后提示“已损坏，无法打开”是不是下载到病毒了？"
    answer: "只要确认是从官方 GitHub Releases 页面下载的安装包，出现该提示并非中毒，而是因为开源免费软件未向苹果缴纳年度开发者公证费用，触发了 macOS Gatekeeper 的隔离机制。在终端执行 sudo xattr -rd com.apple.quarantine /Applications/Clash\ Verge.app 移除隔离属性即可正常打开。"
references:
  - label: "Clash Verge Rev 官方 GitHub 仓库"
    note: "唯一官方开源源码与 Windows / macOS / Linux 全平台 Release 发布源（GPL-3.0）。"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "Clash Verge Rev 官方文档站"
    note: "官方维护的覆写配置示例、JavaScript 脚本 API 说明、服务模式排障与 FAQ。"
    url: "https://www.clashverge.dev/"
  - label: "Mihomo 内核官方文档（MetaCubeX Wiki）"
    note: "Clash Verge Rev 内置代理内核的完整 YAML 语法、DNS 架构与 TUN 参数参考。"
    url: "https://wiki.metacubex.one/"
relatedPaths:
  - "/clients/clash-meta/"
  - "/clients/clash/"
  - "/clients/clash-for-windows/"
  - "/clients/v2rayn/"
  - "/clients/stash/"
  - "/airport/ranking/"
featuredOnHome: true
homeOrder: 1
---

## 一、后 CFW 时代的桌面端主力：Clash Verge Rev 的身世与架构优势

2023 年底 Clash for Windows（CFW）与原版 Clash 内核相继删库之后，桌面端代理客户端经历了一段短暂的混战期。有人怀念 CFW 的顺手，跑去网盘翻历史存档；有人转向极客向的命令行加 Web 面板；也有不少人尝试过各种小众闭源衍生壳。经过两年多的真实用户检验与代码沉淀，截至 2026 年，**Clash Verge Rev** 已经坐稳了 Windows、Linux 以及免费开源 macOS 场景下的头号桌面端主力位置。

先理清它的名字由来，免得新手搜教程时被绕晕。最早的 `clash-verge` 是由开发者 `zzzgydi` 用 Tauri 框架发起的开源项目，在 2023 年 11 月的行业变动中选择归档停更。随后社区活跃贡献者迅速接手代码库，以 **Clash Verge Rev（Revolution）** 之名在 GitHub 独立仓库（`clash-verge-rev/clash-verge-rev`）延续开发，完成了向 Tauri v2 的全面迁移、深度整合 Mihomo 新特性、重构 Windows Service Mode、加入 WebDAV 同步与可视化连接监控，形成了今天这套极其成熟的工程体系。

为什么同为图形客户端，Clash Verge Rev 能在性能和口碑上把当年的 CFW 甩开一个身位？核心分水岭在于底层技术栈的代际差异：**Tauri + Rust 对阵 Electron + Node.js**。

当年 CFW 基于 Electron 构建，本质上是在你的电脑里塞进了一整套独立的 Chromium 浏览器内核和 Node.js 运行时。哪怕你把窗口最小化到托盘里什么都不干，它常驻后台也动辄吃掉 **250MB 到 400MB 以上的内存**，安装包体积轻松突破 100MB，在 8GB 或 16GB 内存的轻薄本上开着 IDE、浏览器和会议软件时，后台代理客户端竟然成了内存消耗大户。

Clash Verge Rev 选择了完全不同的工程路线：

1. **复用系统原生 WebView，极度轻量化**：前端界面用 React + TypeScript 编写，但打包时不捆绑沉重的 Chromium，而是直接调用 Windows 10/11 自带的 WebView2、macOS 原生的 WKWebView 以及 Linux 下的 WebKitGTK。安装包体积被压到十几兆级别，日常最小化到托盘后台运行时，GUI 进程加上 Mihomo 内核的总内存占用通常稳定在 **40MB 至 80MB** 左右，对笔记本续航非常友好。
2. **Rust 后端驱动，系统交互更稳健**：代理客户端涉及大量操作系统底层操作——修改注册表系统代理、启停后台高权限服务、读写本地配置与覆写文件、监听全局快捷键、托管子进程生命周期。用 Rust 编写这些后端逻辑，不仅冷启动速度极快、零垃圾回收卡顿，内存安全性和并发稳定性也远高于传统脚本语言胶水层。
3. **完全开源可审计，彻底摆脱闭源黑盒**：整套代码遵循 **GPL-3.0** 协议公开在 GitHub，每一次 Release 安装包都由 GitHub Actions 公开流水线自动编译构建。没有内置广告、没有加密混淆壳、没有莫名其妙的“解锁会员”暗门，安全底线拉得很满。

| 架构对比维度 | Clash Verge Rev (2026 主力) | 旧版 Clash for Windows (已停更) |
| :--- | :--- | :--- |
| **底层开发框架** | Tauri v2 + Rust + 系统原生 WebView | Electron + Node.js + 内置 Chromium |
| **常驻后台内存占用** | 约 40MB–80MB（含内置内核） | 常年 250MB–400MB+ |
| **安装包体积** | 约 15MB–25MB | 约 80MB–120MB |
| **内置代理核心** | 活跃 Mihomo（Stable / Alpha 双核切换） | 停更于 2023 年的原版 Clash Premium |
| **语言与本地化** | 原生简体中文等多语言，开箱即用 | 原生英文，早期需第三方汉化补丁 |
| **开源透明度** | GPL-3.0 完全开源，CI 公开构建 | 长期闭源二进制分发，现已删库 |

## 二、核心能力全景：双核切换、全协议栈与订阅生态适配

图形界面再漂亮，代理客户端的硬实力终归取决于它肚子里装着什么内核，以及外壳能不能把内核的能力毫无损耗地暴露给用户。Clash Verge Rev 在这方面的完成度非常高。

### 1. 内置 Mihomo 稳定版与 Alpha 双内核一键切换

Clash Verge Rev 原生集成了当前 Clash 生态的事实标准核心——[Mihomo（原 Clash.Meta）](/clients/clash-meta/)。在“设置 -> Clash 内核”页面里，你可以看到两个内置选项：**Mihomo（稳定版）** 和 **Mihomo Alpha（预览版）**，旁边直接配有在线更新按钮。

- 日常办公、影音娱乐与开发，无脑锁死 **Mihomo 稳定版**，稳定性和内存控制经过了大规模验证。
- 如果你使用的服务商抢先上线了极其前沿的传输协议（比如新版 AnyTLS 参数、特定实验性传输层），或者上游刚修复了某个边缘 Bug 还没打正式 Tag，点一下就能无缝切到 **Mihomo Alpha**，不满意再一键切回，全程不需要用户去 GitHub 手动找二进制包替换。

依托 Mihomo 内核，Clash Verge Rev 开箱就能完整解析 2026 年所有主流及前沿代理协议：**Shadowsocks（含抗重放的 SS-2022）**、**VMess**、**Trojan**、**VLESS（完整支持 XTLS-Vision 与无证书伪装 Reality）**、**Hysteria2（含端口跳跃）**、**TUIC v5**、**WireGuard** 以及 **AnyTLS**。同时原生支持 `.mrs` 二进制规则集，加载数万条国内外域名与 IP 分流规则几乎感受不到卡顿。

### 2. 订阅生态兼容性与机场搭配实践

在 2026 年的机场行业里，Clash/Mihomo YAML 依然是覆盖面最广的“第一公民”订阅格式。几乎所有正规服务商的用户面板里，“一键导入 Clash”按钮触发的 `clash://install-config?url=...` 协议，都会被 Clash Verge Rev 原生接管。

- **完整的流量与周期展示**：导入订阅后，Clash Verge Rev 会自动解析服务端返回的 `Subscription-Userinfo` HTTP 响应头，在订阅卡片上直接画出已用流量进度条、总流量配额和套餐到期日期，不需要每次都登网页后台查余额。
- **自动更新与定时拉取**：右键任意订阅卡片进入“编辑信息”，可以设置 `更新间隔（分钟）`（例如设为 `720` 或 `1440`，即每半天或每天静默更新一次节点列表），这样机场后台一旦调整了入口 IP、新增了地区节点或替换了端口，你的桌面端会自动保持最新状态。
- **多品牌订阅并存隔离**：很多重度用户会采用“主力专线 + 备用线路”的双机场策略。在节点学院 [机场综合排行榜](/airport/ranking/) 与 [品牌评测中心](/brands/) 收录的 1 至 6 名主流品牌（光年梯、极连云、快狸、速界、边缘节点、可信云）中，各家均支持标准的 Clash/Mihomo 订阅格式并覆盖 Shadowsocks、Trojan、VLESS 等现代协议。你可以在 Clash Verge Rev 的订阅列表里同时导入两到三个不同品牌的订阅卡片，一键点击切换当前激活配置，互不污染；进阶玩家甚至可以用本地配置配合 `proxy-providers` 把多个品牌的节点聚合到同一个面板里统一测速调度。
- **兼容边界说明**：Clash Verge Rev 只原生识别 **Clash / Mihomo YAML** 格式。如果某些极小众服务商只提供纯 Base64 节点列表（v2rayN 通用格式）或 sing-box JSON 订阅，直接粘贴导入会报错。遇到这种情况，要么在自建的开源 Sub-Store 里转换成 Mihomo 格式再导入，要么直接改用原生通吃 Base64 与多内核的 [v2rayN](/clients/v2rayn/)。

## 三、全平台安全下载、安装与首次初始化流程

### 1. 认准唯一官方源，避开仿冒站

再次强调：**千万不要在搜索引擎里随便点所谓“Clash Verge 中文官网”下载安装包**。Clash Verge Rev 的唯一官方开源发布源是 GitHub 仓库：
- 官方仓库与 Release：`https://github.com/clash-verge-rev/clash-verge-rev/releases`
- 官方文档站：`https://www.clashverge.dev/`

进入 Releases 页面展开 `Assets`，按自己的操作系统和 CPU 架构挑选对应安装包：

- **Windows 10 / 11**：
  - 99% 的普通台式机和笔记本（Intel / AMD 64 位处理器）下载 `Clash.Verge_x.x.x_x64-setup.exe`（标准安装版）；
  - 使用高通 Snapdragon X 等 ARM 笔记本的用户选择 `arm64-setup.exe`；
  - 需要放在 U 盘里随身带走的极客可选对应架构的 `portable.zip` 便携版。
  - **避坑提示**：安装路径尽量保持默认或纯英文路径，避免装在带有中文、空格或奇怪符号的深层目录下，防止部分系统脚本或内核路径解析异常。老旧精简版 Windows 如果缺少 WebView2 运行时，去微软官网补装一份 `Microsoft Edge WebView2 Runtime` 即可。
- **macOS**：
  - Apple Silicon（M1 / M2 / M3 / M4 全系芯片）务必下载 `Clash.Verge_x.x.x_aarch64.dmg`；
  - 老款 Intel Mac 下载 `Clash.Verge_x.x.x_x64.dmg`。
  - **Gatekeeper 放行实操**：把应用拖进 `Applications` 文件夹后，首次双击如果系统弹窗提示“Clash Verge 已损坏，无法打开，你应该将它移到废纸篓”，不要慌，这是 macOS 拦截未公证开源应用的标准提示。打开“终端（Terminal）”，输入以下命令并输入开机密码（输入时屏幕不显示星号，输完直接回车）：
    ```bash
    sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
    ```
    执行完毕后重新双击即可顺畅启动。
- **Linux**：
  - Ubuntu / Debian / Mint 系优先下载 `.deb` 包，执行 `sudo apt install ./Clash.Verge_*.deb`；
  - Fedora / RHEL / openSUSE 系下载 `.rpm` 包；
  - Arch Linux / Manjaro 用户可直接通过 AUR 安装 `clash-verge-rev-bin`；
  - 其他发行版可选 `.AppImage`。如果桌面环境（如 GNOME）看不到右上角托盘图标，记得安装对应的 AppIndicator 扩展插件。

### 2. 首次初始化五步闭环

装好打开软件后，跟着下面五个步骤走，三分钟内就能跑通稳定代理：

1. **切换界面语言与主题**：默认会自动跟随系统语言（简体中文），如需调整可在左侧“设置 -> Clash Verge 设置”里切换深色/浅色主题和托盘行为。
2. **导入机场订阅**：切到左侧“订阅（Profiles）”标签页，在顶部输入框粘贴机场后台复制的 Clash/Mihomo 订阅链接，点击右侧“导入”。如果当前网络直连拉取订阅超时，可以先点导入按钮旁边的齿轮或稍后在已建空白配置里开启“使用系统代理”再重试，或者联系服务商获取备用免墙订阅域名。
3. **激活配置并确认代理模式**：点击刚导入的订阅卡片使其高亮选中（激活状态）。然后切到左侧“代理（Proxies）”页面，看右上角的模式切换栏，**确保停留在“规则（Rule）”模式**。日常千万不要无脑开“全局（Global）”，否则淘宝、微信、网银、国内视频和公司内网全都会绕去海外节点，不仅慢得离谱，还白白浪费流量、容易触发国内账号异地风控。
4. **节点测速与选择**：在主策略组（通常叫 `节点选择`、`Proxy` 或机场自定义名称）右侧点击闪电/测速图标，等待一两秒看到每个节点的延迟数值后，挑选一个延迟低、所在地区符合当前需求的节点（如日常浏览选香港/新加坡/日本，用特定 AI 服务选对应支持地区）。
5. **开启系统代理并验证**：切到“设置（Settings）”页面，打开 **系统代理（System Proxy）** 开关，此时桌面托盘图标会变色提示已接管。打开浏览器分别访问国内网站（确认秒开且归属地显示本地）和目标海外网站（确认可正常打开），同时切回 Clash Verge Rev 的“连接（Connections）”页面，观察流量是否正确命中预期规则与节点。

## 四、核心进阶武器：Merge 全局覆写与 JavaScript 扩展脚本实战

很多老用户刚从 CFW 换到 Clash Verge Rev 时，最关心的就是当年 CFW 里超级好用的 `Mixin` 和 `Parsers` 去哪了。Clash Verge Rev 不仅把这套能力完整保留了下来，还做得更加直观安全——它把非侵入式扩展拆成了两层：**全局扩展覆写配置（Merge YAML）** 和 **全局扩展脚本（JavaScript）**，同时也支持针对单个订阅卡片挂载独立的“局部覆写”。

这两层机制的最大价值在于**彻底解耦了“机场下发的节点订阅”与“用户自己的规则调教”**。你可以放心开启机场订阅的每日自动更新，不管上游怎么增删节点、调整订阅结构，每次内核重载配置时，Clash Verge Rev 都会自动把你的 Merge 配置和 Script 脚本按顺序叠加进去，个人规则永远不会被冲掉。

### 1. 全局扩展覆写配置（Merge YAML）：90% 用户的最佳选择

进入左侧“订阅”页面，点击右上角的 **“全局扩展覆写配置”**（或右键单个订阅选择编辑覆写），即可打开内置的 YAML 编辑器。在 Clash Verge Rev 里，针对数组型字段（如 `rules`、`proxies`、`proxy-groups`），官方专门扩展了 `prepend-`（置顶插入）和 `append-`（末尾追加）语法，省去了手写合并逻辑的麻烦。

下面是一份经过长期实战验证的通用 Merge 覆写模板，直接复制并根据你的实际策略组名称微调即可投入生产：

```yaml
# 开启统一延迟测速与 TCP 并发，提升多节点选路准确度与首屏速度
unified-delay: true
tcp-concurrent: true
find-process-mode: strict

# 启用现代域名嗅探，防止 TUN 模式下纯 IP 连接或应用内置 DoH 绕过规则
sniffer:
  enable: true
  parse-pure-ip: true
  force-dns-mapping: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443]
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"
    - "+.lan"
    - "+.local"

# 置顶个人自定义规则（优先级高于机场下发的所有规则）
prepend-rules:
  # 1. 局域网与公司内网强制直连，防止办公系统与 NAS 断联
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - DOMAIN-SUFFIX,corp.example.com,DIRECT
  # 2. 强制特定开发/下载进程直连（Windows 写 .exe，macOS 写进程名）
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,WeChat.exe,DIRECT
  # 3. 将特定域名精准绑定到你的目标地区策略组（名称需与订阅内一致）
  - DOMAIN-SUFFIX,openai.com,🚀 节点选择
  - DOMAIN-SUFFIX,anthropic.com,🚀 节点选择
  - DOMAIN-SUFFIX,claude.ai,🚀 节点选择
```

使用 Merge 时要留意一个小细节：`prepend-rules` 里指定的策略组名称（比如上面的 `🚀 节点选择`）必须与你当前激活的机场订阅里真实存在的策略组名称**一字不差**（包含 Emoji 和空格）。如果写了一个不存在的策略组名，Mihomo 重载配置时会报错提示 `rule proxy group not found`。

### 2. 全局扩展脚本（JavaScript）：极客用户的动态编排利器

如果你的需求超越了静态合并——比如你同时订阅了某家大流量池机场，想把节点列表里名字包含“剩余流量”、“官网”、“高倍率 3x/5x”或“维护中”的无效条目自动过滤掉，或者想自动给所有节点加上统一的分组、动态注入链式代理（`dialer-proxy`），这时就该请出 **全局扩展脚本（Script）**。

Clash Verge Rev 会在每次加载配置时调用你脚本里导出的 `main(config, profileName)` 函数，把解析后的完整配置对象作为 `config` 参数传进来，你用标准 JavaScript 修改完毕后再 `return config` 即可。下面是一个高频实用的工程脚本示例，演示如何自动清洗无效信息节点、按需覆盖 DNS 策略并避免误伤原始结构：

```javascript
function main(config, profileName) {
  if (!config || !Array.isArray(config.proxies)) {
    return config;
  }

  // 1. 过滤掉订阅里常见的广告/公告/高倍率节点（按需调整正则）
  const excludeRegex = /剩余流量|套餐到期|官网|失联|维护|测试|3x|5x/i;
  const filteredProxies = config.proxies.filter(
    (proxy) => proxy && proxy.name && !excludeRegex.test(proxy.name)
  );

  // 防止正则误杀导致节点为空，仅在有剩余节点时生效
  if (filteredProxies.length > 0) {
    const validNames = new Set(filteredProxies.map((p) => p.name));
    config.proxies = filteredProxies;

    // 同步清理策略组中已被过滤掉的节点引用，避免内核启动报错
    if (Array.isArray(config["proxy-groups"])) {
      config["proxy-groups"] = config["proxy-groups"].map((group) => {
        if (Array.isArray(group.proxies)) {
          const cleaned = group.proxies.filter(
            (name) =>
              validNames.has(name) ||
              name === "DIRECT" ||
              name === "REJECT" ||
              config["proxy-groups"].some((g) => g.name === name)
          );
          if (cleaned.length > 0) {
            group.proxies = cleaned;
          }
        }
        return group;
      });
    }
  }

  // 2. 针对特定域名强制指定国内加密 DNS，防止公司内网或国内开发镜像解析绕路
  config.dns = config.dns || {};
  config.dns["respect-rules"] = true;
  config.dns["nameserver-policy"] = Object.assign(
    {},
    config.dns["nameserver-policy"] || {},
    {
      "+.cn": ["https://223.5.5.5/dns-query", "https://doh.pub/dns-query"],
      "+.corp.example.com": ["192.168.1.1"],
    }
  );

  return config;
}
```

写完脚本保存后，Clash Verge Rev 界面右上角自带脚本语法检查与执行日志，如果出现报错，在左侧“日志（Logs）”面板里能直接看到精准的堆栈行号，排查非常直观。

## 五、TUN 虚拟网卡、Service Mode 服务模式与系统代理深度指南

新手使用桌面代理软件时，被问到最多的问题永远是：“设置页里的 **系统代理** 和 **虚拟网卡模式（TUN）** 到底有什么区别？我是不是两个都要打开？”

把底层网络路径理顺，以后遇到任何软件不走代理你都能一眼看穿：

- **系统代理（System Proxy）工作在应用层（L7）**：开启后，Clash Verge Rev 只是修改了操作系统的“代理注册表/网络偏好设置”，告诉系统“请把 HTTP/HTTPS/SOCKS 请求发给 `127.0.0.1:7897`（默认混合端口，也可自定义为 7890）”。Chrome、Edge、Safari 等浏览器和遵循系统设置的软件会乖乖听话，但**终端命令行（PowerShell、Git、Docker、npm、pip、curl、Go mod）、WSL2 虚拟机、绝大多数 PC 游戏以及部分 Electron/Java 客户端压根不读系统代理设置**，它们会直接走本地网卡直连，导致拉代码或更新依赖一直超时。
- **虚拟网卡模式（TUN Mode）工作在网络层（L3）**：开启后，Mihomo 内核会在你的操作系统里创建一块名为 `Meta` 或 `Clash` 的虚拟网卡，并通过修改系统路由表（`auto-route`）把本机绝大部分 TCP/UDP 数据包直接引流到这块虚拟网卡里。无论上层软件支不支持系统代理，只要它对外发 IP 包，就会被 Mihomo 透明接管、嗅探域名并送进规则分流引擎。

### 什么时候开哪一个？

- **日常轻度上网与办公**：只开 **系统代理** 即可。优点是零虚拟网卡驱动开销、不改动系统路由表，绝对不会与公司强制安装的 Sangfor/AnyConnect/WireGuard 等企业 VPN 发生路由抢占。
- **开发者终端、WSL2、游戏加速、全应用接管**：开启 **TUN 模式**。开启 TUN 后，通常可以把“系统代理”关掉（或者同时保持开启，部分只认代理环境变量的特殊工具会继续走本地端口，而其余流量走 TUN，两者在默认配置下并不冲突，但单开 TUN 路由更干净）。

### Windows 上正确启用 TUN 的唯一规范姿势：Service Mode

在 Windows 系统中，创建 Wintun 虚拟网卡和改写系统路由表属于高危特权操作，普通权限启动的软件绝对干不了。很多老教程教用户“每次右键 Clash Verge Rev -> 以管理员身份运行”，但这种土办法隐患很大：不仅开机自启经常被 UAC 弹窗拦死，而且高权限运行的程序无法响应低权限资源管理器的文件拖放，还拉大了整个 GUI 进程的安全攻击面。

Clash Verge Rev 给出的标准工程解法是 **Service Mode（服务模式）**：

1. 进入左侧“设置”，找到 **虚拟网卡模式（TUN Mode）** 这一行，点击右侧的 **小盾牌图标（服务模式）**。
2. 在弹窗中点击 **“安装（Install）”**，在 Windows 弹出的 UAC 权限确认框中点“是”。
3. 此时软件会在 Windows 系统服务里注册一个名为 `Clash Verge Service` 的后台守护进程。当盾牌图标变成绿色激活状态后，再回头打开 **虚拟网卡模式** 开关，TUN 网卡就会在几秒内顺利拉起。
4. 以后每天开机，主界面依然以安全的普通用户权限运行，只有底层内核由后台系统服务按需托管，既无 UAC 弹窗打扰，又能随时一键开关 TUN。

在 TUN 参数调优方面，点击虚拟网卡模式旁的齿轮图标，推荐保持以下黄金组合：
- **堆栈（Stack）**：优先选择 **`mixed`**（TCP 走操作系统原生栈以获得最高吞吐与最低 CPU 占用，UDP 走 gVisor 用户态栈以规避系统兼容性问题）。若在极个别精简版 Windows 上出现异常，可退回 `gvisor`。
- **自动设置全局路由（Auto Route）**：开启。
- **严格路由（Strict Route）**：开启，可防止部分应用通过其他物理网卡漏流（若你需要局域网其他设备通过你的电脑共享代理，或遇到 WSL2 局域网互访异常，可尝试关闭此项排查）。
- **DNS 劫持（DNS Hijack）**：保持默认 `any:53`，确保强制写死 `8.8.8.8:53` 等外部 DNS 的软件也被安全收编进内置 DNS 引擎。

至于 macOS 和 Linux 用户，系统本身没有 Windows 的 UAC 服务模式概念：在 macOS 上首次开启 TUN 时，软件会弹出原生系统密码框申请内核提权（授权一次后写入 `setuid` 权限，后续无需反复输密码）；Linux 下同理，通过 `pkexec` 或 `setcap` 赋予内核 `cap_net_admin` 权限即可免密启停 TUN。

## 六、DNS 与 Fake-IP 实战调优，以及 WebDAV 多端配置同步

### 1. Fake-IP 与 DNS 防泄漏调优

打开 Clash Verge Rev 的“设置 -> Clash 设置 -> DNS 设置”，或者在全局 Merge 覆写中，你可以精细掌控 Mihomo 的 DNS 行为。对于 2026 年的真实上网环境，做好三件事就能解决 95% 的“国内网站变慢”和“海外 AI 平台风控”问题：

1. **优先保留 `enhanced-mode: fake-ip`**：在桌面端，Fake-IP 带来的首包延迟优势非常明显，而且只要配合完善的 `fake-ip-filter`，几乎没有副作用。如果因为工作需要频繁在局域网里使用复杂的内网域名、mDNS 发现或者某些强校验真实 IP 的网游反作弊系统，再把这些特定域名后缀补进 `fake-ip-filter` 白名单（例如 `+.lan`、`+.local`、`+.msftconnecttest.com`、`+.msftncsi.com`、`time.*.com`、`ntp.*.com`、`+.stun.*.*`）。
2. **明确分离“国内解析”、“节点域名解析”与“海外解析”**：
   - `proxy-server-nameserver`：专门用来解析机场节点域名本身，填入国内稳定加密 DNS（如阿里 DoH `https://223.5.5.5/dns-query` 和腾讯 DoH `https://doh.pub/dns-query`），保证节点域名绝不被污染，也不会因为还没连上代理而陷入死锁。
   - `default-nameserver`：填入纯 IP 的国内 DNS（如 `223.5.5.5`、`119.29.29.29`），仅用于引导解析上面 DoH 域名。
   - `nameserver` 与 `respect-rules: true`：搭配国内/国外分流策略，确保直连国内域名拿到的是离你最近的国内 CDN 节点（看 B 站、下载网盘、拉国内镜像满速），而代理域名则走加密海外解析或交由远端代理出口解析，彻底杜绝 DNS 泄露。
3. **测试验证**：配置生效后，在浏览器访问 `browserleaks.com/dns` 或 `ipleak.net`，确认暴露出来的 DNS 出口地区与你当前选中的海外节点地区一致，没有夹杂本地运营商的宽带 DNS，即说明调优达标。

### 2. WebDAV 云同步：多台电脑与重装系统的救星

如果你同时在公司台式机、家里笔记本和 MacBook 上使用 Clash Verge Rev，或者经常重装系统折腾环境，每次重新粘贴订阅链接、重新写一遍 Merge 覆写和 JS 脚本会极其繁琐。

Clash Verge Rev 内置了原生 **WebDAV 备份与恢复** 功能（位于“设置 -> 备份设置”）：
- 国内用户最省心的做法是直接用 **坚果云（Jianguoyun）** 免费账号，在坚果云网页端“账户信息 -> 安全选项 -> 第三方应用管理”里生成一个独立的“应用密码”，然后把服务器地址 `https://dav.jianguoyun.com/dav/`、注册邮箱和应用密码填入 Clash Verge Rev 的 WebDAV 设置中。
- 有自建 NAS（群晖、威联通、飞牛 OS）或私有 Nextcloud/Alist 的极客，直接填自己的私有 WebDAV 地址，数据完全掌握在自己手里。
- 点击“备份”后，你的全部订阅配置、Merge 全局覆写、JavaScript 扩展脚本以及软件界面设置都会打包加密上传。换新电脑装完 Clash Verge Rev，填入同一个 WebDAV 账号点一下“恢复”，十秒钟之内所有环境和自定义规则原样复活。

### 3. 连接监控、规则诊断与局域网共享实战

装好 Clash Verge Rev 后，绝大多数用户平时只盯着“代理”页点点节点，很少打开左侧的 **连接（Connections）**、**规则（Rules）** 和 **日志（Logs）** 这三个面板。实际上，这三个面板才是排查疑难杂症的显微镜：

- **用连接表瞬间看穿流量走向**：当你发现某个网页打不开、或者下载速度不符合预期时，切到“连接”页并在顶部搜索框输入目标域名（例如 `github.com` 或 `openai.com`）。列表里会实时展示该连接命中的具体规则（`Rule`）、实际走的出口链路（`Chains`）、以及经过 Sniffer 嗅探后还原出的真实目标主机名。如果发现某条本该走代理的域名赫然显示 `DIRECT`，说明它被前置直连规则误伤，或者没有被正确嗅探；如果已经切换了新节点但网页依然卡死，记得点一下连接页右上角的“关闭全部连接（Close All）”，强制断开旧的 TCP 长连接，浏览器立刻就会按新节点重新握手。
- **用内置规则面板核对规则集更新状态**：在“规则”页可以直接查看当前生效的所有静态规则和外部 `rule-providers`（包括 `.mrs` 二进制规则集）的条目数量与最后更新时间。如果发现某组规则数量为 `0`，说明远程规则集拉取失败，点击对应条目右侧的刷新按钮即可手动触发重载。
- **局域网共享代理与 UWP 回环豁免**：在“设置 -> Clash 设置”中开启 **允许局域网连接（Allow LAN）** 后，同局域网下的手机、Switch、PlayStation 或另一台电脑就可以直接把 HTTP/SOCKS 代理指向你这台电脑的局域网 IP 和混合端口（如 `192.168.1.100:7897`），实现一台电脑带动多台设备上网。不过在公共 Wi-Fi、咖啡厅或公司大内网里，务必保持“允许局域网连接”处于关闭状态，或者在覆写中配置 `authentication` 鉴权密码，避免被同网段陌生人蹭流量。Windows 用户如果遇到微软商店（Microsoft Store）、自带邮件、OneDrive 或其他 UWP 商店应用无法联网，只需在“设置 -> Clash Verge 设置”里找到 **UWP 工具（Open UWP Tool）**，勾选对应应用并保存豁免回环限制即可解决。

### 4. 进阶玩法：用覆写机制组合“专线中转 + 住宅落地”链式代理

对于需要长期稳定使用高风控海外服务（比如跨境电商店铺后台、海外银行卡管理、或者对机房 IP 极其敏感的 AI 与流媒体账号）的用户，单纯切节点往往不够稳妥。Clash Verge Rev 依托 Mihomo 原生的 `dialer-proxy` 特性，让你用几行 Merge 覆写配置就能搭出非常优雅的 **链式代理（前置机场中转 + 后端纯净落地）**。

具体思路很直接：你日常已经在用节点学院 [机场综合排行榜](/airport/ranking/) 或 [品牌评测中心](/brands/) 里 1 至 6 名主流品牌（光年梯、极连云、快狸、速界、边缘节点、可信云）的订阅作为稳定高速的前置通道，同时自己手里还有一个独立的住宅 IP 或原生小鸡落地节点。你只需要在全局 Merge 覆写里，用 `append-proxies` 把这个落地节点追加进去，并在该节点的参数里加上一行 `dialer-proxy: 🚀 节点选择`（指向你的前置机场策略组名称）。

配置重载后，所有发往这个落地节点的流量都会先通过你选好的高速机场线路稳定穿越跨境瓶颈，再由落地节点以干净的原生 IP 访问目标网站。这种双跳架构既保留了优质机场在晚高峰的稳定吞吐，又把出口 IP 的纯净度完全握在自己手里，而且整个过程全部写在 Merge 覆写层里，远程机场订阅怎么自动更新都不会破坏这条链式隧道。

## 七、高频故障排查手册与主流桌面客户端横向选型

### 高频故障速查（工程师实操版）

1. **导入订阅提示 `EOF`、`connection reset by peer` 或 `timeout`**
   - **原因**：机场主订阅域名遭到本地 DNS 污染或 SNI 阻断，或者本地网络波动。
   - **解法**：先去机场官网确认是否有最新的免墙备用订阅域名；如果手里已经有一条能用的备用线路，先在 Clash Verge Rev 里启用备用线路并开启代理，再进入目标订阅的“编辑信息”勾选 **“使用系统代理（或通过代理更新）”** 重新拉取。
2. **浏览器能上外网，但 PowerShell / Git / Python pip / npm 全都连不上**
   - **原因**：命令行工具默认忽略 Windows/macOS 的系统代理设置。
   - **解法**：两种方案任选其一。最彻底的是开启 **TUN 虚拟网卡模式**，一劳永逸接管全部终端流量；如果当前不想开 TUN，可以进入 Clash Verge Rev 的“设置 -> 系统代理”右侧，点击 **“复制环境变量”** 图标，直接粘贴到当前终端窗口回车，临时为该终端注入 `HTTP_PROXY` 和 `HTTPS_PROXY`。
3. **Windows 安装 Service Mode 失败，或开启 TUN 后无网且网卡反复闪断**
   - **原因**：常见元凶有两个——一是火绒、360、Windows Defender 等安全软件误拦截了 `wintun.dll` 驱动或后台服务进程；二是电脑上此前装过旧版 CFW 或其他 VPN 软件，残留了同名冲突服务或损坏的虚拟网卡。
   - **解法**：确认安装包来自官方 GitHub 后，将 Clash Verge Rev 安装目录加入杀毒软件白名单；打开 Windows 服务管理器（`services.msc`），检查是否残留旧的 `Clash Core Service` 并卸载清理；在软件里先点“卸载服务模式”，重启一次电脑再重新安装。
4. **开启 TUN 模式后，WSL2 无法联网或局域网 NAS/打印机访问失败**
   - **原因**：WSL2 默认使用 NAT 虚拟交换机，与 Windows 宿主机的严格 TUN 路由容易产生转发冲突；局域网设备则常因缺少直连规则或 Fake-IP 过滤而走错出口。
   - **解法**：Windows 11（22H2 及以上）用户强烈建议在 `%USERPROFILE%\.wslconfig` 中开启镜像网络模式（`networkingMode=mirrored`、`autoProxy=true`），WSL2 会直接共享宿主机网络栈，与 Clash Verge Rev 的兼容度几乎达到 100%；同时按前文第四节的 Merge 模板，把局域网 IP 段和 `.lan`/`.local` 域名加入直连与 `fake-ip-filter`。
5. **切换节点后网页依然打不开，或者连接列表全是 `DIRECT`**
   - **原因**：先检查左侧“代理”页顶部是不是误切到了 **直连（Direct）** 模式；其次检查操作系统时间是否与标准网络时间偏差超过 60 秒（VMess、VLESS、Trojan、SS-2022 等现代加密协议对本地系统时钟校验极其严格，时间差超过一分钟握手必失败）。同步一次系统时间即可立刻恢复。

### 安全运维、内核升级与日常维护习惯

把桌面代理客户端当成系统级网络基础设施来维护，能省掉大量莫名其妙的断网和重装时间。日常运行 Clash Verge Rev 时，建议养成四个简单的工程习惯：

1. **客户端与内核分开看版本，切忌盲目追新**：Clash Verge Rev 的界面外壳和内置 Mihomo 内核是两套独立升级节奏的组件。每次看到软件推送新版本时，先瞄一眼更新日志：如果当前版本用着稳如泰山，只是日常小补丁，可以隔一两周等社区反馈稳定后再在“设置 -> Clash Verge 设置 -> 检查更新”里一键增量升级；如果是修复了关键安全漏洞、新系统网卡兼容问题或支持了机场刚上线的新传输协议，则第一时间更新。同理，Mihomo 内核平时老老实实停留在 **Stable（稳定版）**，除非遇到特定协议报错，否则不必常驻 Alpha 测试版。
2. **定期清理过期订阅与僵尸规则集缓存**：如果你经常试用不同机场或者频繁切换配置，Clash Verge Rev 的本地配置目录（在“设置 -> 打开配置目录”可直接定位）里会残留不少历史订阅文件和旧的外部规则集缓存。每隔几个月清理一次不再使用的旧订阅卡片和废弃覆写脚本，既能防止误切到失效配置，也能保持配置文件目录清爽，方便 WebDAV 打包备份时控制体积。
3. **升级或卸载前先关代理、再停服务**：和当年维护 CFW 一样，如果你准备重装系统、卸载客户端或者手动覆盖大版本，务必先在软件里关闭“系统代理”和“TUN 虚拟网卡模式”；如果是彻底卸载，还要顺手点击服务模式里的“卸载服务（Uninstall）”，避免系统里留下孤儿后台服务或无效的 `127.0.0.1` 代理注册表项导致卸载后浏览器断网。
4. **严格保护订阅链接与本地配置目录**：机场订阅 URL 本质上等同于你的节点认证密钥，任何拿到完整订阅链接的人都能直接消费你的流量配额。在向他人求助排障、贴日志截图或分享 Merge/Script 覆写模板时，务必把订阅链接中的 `token`、服务器真实域名和节点密码打码剔除；使用 WebDAV 同步时，也务必开启独立应用密码，绝不要把主账号登录密码明文填进任何第三方客户端。

### 2026 主流桌面代理客户端横向对比

| 评估维度 | Clash Verge Rev | v2rayN | sing-box (GUI / SFM) | Stash (macOS) | FlClash |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **定位与上手门槛** | 极低，界面现代，新手极客通吃 | 中等，传统工具风，参数极细 | 中高，面向 JSON 配置玩家 | 极低，苹果生态原生质感 | 极低，跨平台极简风格 |
| **桌面平台覆盖** | Win / macOS / Linux | Win（主力）/ Linux / macOS | Win / macOS / Linux | 仅 macOS（联动 iOS） | Win / macOS / Linux（兼 Android） |
| **核心引擎** | Mihomo（双核切换） | Xray / sing-box / Mihomo 多核 | sing-box | 自研 Clash 兼容内核 | Mihomo |
| **配置覆写能力** | 极强（Merge YAML + JS 脚本） | 良好（路由规则编辑器） | 依赖 JSON 模板 | 极强（覆写 + MitM + 脚本） | 中等（基础覆写与同步） |
| **订阅格式支持** | Clash / Mihomo YAML | Base64 / 裸节点 / YAML / JSON | sing-box JSON | Clash / Mihomo YAML | Clash / Mihomo YAML |
| **价格与开源性** | 完全免费开源（GPL-3.0） | 完全免费开源（GPL-3.0） | 完全免费开源（GPL-3.0） | App Store 付费买断（闭源） | 完全免费开源（GPL-3.0） |

### 选型落地建议

- **Windows 与 Linux 桌面用户**：**Clash Verge Rev 是 2026 年的绝对默认首选**。无论你是刚接触代理的新手，还是每天依赖 Git、Docker、SSH 与 AI 编程工具的资深工程师，它在轻量内存、Merge/Script 覆写、Service Mode TUN 以及 WebDAV 同步上的综合完成度都很难挑出短板。配合节点学院 [机场综合排行榜](/airport/ranking/) 里的主流品牌订阅使用，基本能做到“配好一次、稳定用一年”。
- **macOS 用户**：如果追求完全免费开源且功能拉满，选 **Clash Verge Rev** 准没错；如果你已经买了 iPhone 上的 [Stash](/clients/stash/)，并且非常看重 iCloud 自动跨设备同步规则与苹果原生 UI 交互，那么 macOS 端搭配 Stash 会更顺手。
- **重度裸节点/自建 Xray 玩家**：如果你日常管理大量手工自建的单一节点链接，或者经常需要在 Xray-core、sing-box 与 Mihomo 之间来回切换测试传输协议，[v2rayN](/clients/v2rayn/) 会比 Clash Verge Rev 更贴合你的工作流。

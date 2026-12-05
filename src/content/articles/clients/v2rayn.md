---
title: "v2rayN 2026 完全实战指南：Avalonia 跨平台架构、Xray/sing-box 多核调度、路由集与 TUN 排障"
description: "深度解析经典且持续活跃的开源多核代理客户端 v2rayN：.NET + Avalonia 跨平台演进、Xray-core / sing-box / Mihomo 多核自动调度、With-Core 与 SelfContained 安装避坑、路由规则集精调、TUN 虚拟网卡排障及高频故障排查手册。"
routePath: "/clients/v2rayn/"
section: "clients"
sectionLabel: "客户端中心"
articleType: "TechArticle"
answerFirst: "v2rayN 是由开源作者 2dust 持续维护的跨平台多核代理 GUI 客户端，截至 2026 年依然保持高频更新。完成向 .NET 与 Avalonia UI 框架的全面重构后，它已从早年的纯 Windows 工具演进为覆盖 Windows、Linux 与 macOS 的原生跨平台客户端。其核心竞争力在于“节点列表 + 多内核调度”架构：软件底层同时托管 Xray-core、sing-box 与 Mihomo 自定义配置，能按协议自动分配最匹配的代理内核，原生通吃 Base64 通用订阅、单节点分享链接与自建 VPS 参数调试，是 Windows 进阶用户、程序员与自建节点玩家的长期主力。"
keyTakeaways:
  - "完全开源免费（GPL-3.0），由 2dust 官方仓库持续高频迭代，已完成 Avalonia 跨平台重构，原生支持 Windows（主力）、Linux 与 macOS。"
  - "独创实用的多内核调度机制：VLESS Reality / XTLS-Vision / XHTTP 默认交由 Xray-core，Hysteria2 / TUIC / WireGuard / AnyTLS 自动交由 sing-box，一套界面通吃全协议。"
  - "Windows 下载务必认准文件名包含 `With-Core` 的完整包（缺少 .NET 运行时则选 `SelfContained` 版），并解压至纯英文独立目录，避开权限与缺核坑。"
  - "内置可视化路由规则集管理器，支持 `geosite`、`geoip`、`.srs` 规则一键在线更新以及域名策略（`IPIfNonMatch` / `AsIs`）和进程分流精细控制。"
  - "TUN 虚拟网卡模式底层调用 sing-box 接管全系统流量，开启前需以管理员身份运行或配置提权策略，并按需调整 `gvisor`/`system`/`mixed` 协议栈。"
keywords:
  - "v2rayN"
  - "v2rayN 下载"
  - "v2rayN 教程"
  - "v2rayN With-Core"
  - "v2rayN TUN 模式"
  - "v2rayN 路由规则"
  - "Windows 代理客户端"
  - "Xray sing-box 多核客户端"
updatedAt: "2026-12-05"
readingMinutes: 27
wordCountTarget: "10000+"
showClientSwitcher: true
faq:
  - question: "v2rayN 和 Clash Verge Rev 到底该选哪一个？"
    answer: "取决于你的节点来源和使用习惯。如果你主要使用机场下发的 Clash YAML 订阅，重度依赖机场编排好的多级策略组（例如流媒体自动测速组、AI 专用组），选 Clash Verge Rev 更省心；如果你手里混杂着自建 VPS 的 VLESS Reality / Hysteria2 单节点、多个机场的 Base64 通用订阅，或者需要经常手动微调传输层、uTLS 指纹与底层路由规则，v2rayN 的操作效率高得多。"
  - question: "下载 v2rayN 时，Release 里的 With-Core、SelfContained 和普通包有什么区别？"
    answer: "v2rayN 主程序本身只是图形前端，必须配合底层代理内核（Xray-core、sing-box）才能工作。不带 With-Core 的普通包只有前端界面，适合老用户覆盖升级；带 `With-Core` 的包内置了常用内核和 Geo 规则库，解压即用；带 `SelfContained` 的包还额外打包了 .NET 运行时，适合不想手动去微软官网装 .NET Desktop Runtime 的 Windows 用户。"
  - question: "为什么 v2rayN 开启底部“启用 Tun”后失败、报错或者完全没效果？"
    answer: "v2rayN 的 TUN 模式底层依赖 sing-box 创建虚拟网卡并修改系统路由表，普通用户权限无法写入网卡配置。请完全退出 v2rayN 后，右键 `v2rayN.exe` 选择“以管理员身份运行”，再勾选“启用 Tun”。如果仍无流量，检查是否与电脑里同时运行的另一个 VPN/代理软件的虚拟网卡冲突，或将 TUN 协议栈切换为 `gvisor` 或 `mixed`。"
  - question: "v2rayN 测速全部显示 -1，但同样的节点在手机上能连，怎么排查？"
    answer: "先看最容易被忽略的两项：第一，Windows 系统时间是否准确，误差超过 60 秒会直接导致 VMess 与 Reality 鉴权失败，立刻在系统时间设置里点一次“立即同步”；第二，打开 v2rayN 底部日志面板看内核原始报错，确认是不是本地端口 10808 被其他软件占用、Windows Defender 误删了 `xray.exe`/`sing-box.exe`，或是开启了错误的代理前置配置。"
  - question: "v2rayN 能直接导入机场的 Clash YAML 订阅吗？"
    answer: "较新版本的 v2rayN 支持通过自定义配置或内置转换能力加载部分 Mihomo/Clash 节点，但它在界面交互上并非为 Clash 多层策略组而生。若你的机场同时提供“通用订阅（Base64 / V2Ray）”和“Clash 订阅”，在 v2rayN 里优先导入通用订阅；若机场只给 Clash 订阅且你很看重策略组界面，直接用 Clash Verge Rev 体验更好。"
references:
  - label: "2dust / v2rayN 官方 GitHub 仓库"
    note: "唯一官方源码、Windows/Linux/macOS 全平台安装包与 Release 更新日志发布源（GPL-3.0）。"
    url: "https://github.com/2dust/v2rayN"
  - label: "Xray-core 官方文档站"
    note: "v2rayN 默认核心之一，涵盖 VLESS、XTLS-Vision、Reality、XHTTP 与路由规则规范。"
    url: "https://xtls.github.io/"
  - label: "sing-box 官方文档站"
    note: "v2rayN 另一大内置核心，负责 Hysteria2、TUIC、WireGuard 与 TUN 虚拟网卡底层驱动。"
    url: "https://sing-box.sagernet.org/"
relatedPaths:
  - "/clients/v2rayng/"
  - "/clients/clash-verge/"
  - "/clients/sing-box/"
  - "/clients/clash-meta/"
  - "/platform/windows/"
  - "/guides/subscription-and-import/"
  - "/airport/ranking/"
featuredOnHome: false
homeOrder: 7
---

## 一、经久不衰的桌面常青树：v2rayN 的工程哲学与 Avalonia 跨平台演进

在桌面代理软件这十年的迭代史里，不少一度风光无两的客户端都成了过去式：Shadowsocks-Windows 停留在旧协议时代，V2RayW 早已不再更新，Clash for Windows 在 2023 年底宣告退场。唯有 **v2rayN**，从早年简陋的 WinForms 小窗口一路稳健迭代到 2026 年的多核跨平台形态，不仅没有掉队，反而在开发者、自建节点玩家和 [Windows 平台](/platform/windows/) 资深用户群里越用越顺手。

想用好 v2rayN，先得看懂它跟 Clash 系客户端最本质的架构分歧。

以 [Clash Verge Rev](/clients/clash-verge/) 为代表的 Clash 系客户端，核心哲学是**“以远程配置文件为中心”**：机场把节点列表、分流规则、策略组、DNS 逻辑全部写进一个 YAML 文件里，客户端负责解析并把策略组渲染成卡片，用户平时只需要点选“香港自动”“流媒体解锁”之类的分组。这种模式对纯机场用户非常省心，但一旦你想往里面塞两条自己 VPS 搭的 VLESS Reality 单节点，或者把三家不同服务商的节点混在一起做真连接对比，就得折腾 Merge 覆写或手改 YAML，反而显得笨重。

v2rayN 走的是另一条路：**“以节点池和本地内核调度为中心”**。在它的世界观里，节点就是一条条独立的结构化记录，不论它来自机场的 Base64 订阅、朋友发来的一串 `vless://` 链接、还是你自己敲出来的 `hysteria2://` 配置，统统可以放进分组列表里统一管理、批量测速、双击微调底层参数。而分流规则（Routing）和 DNS 策略则由客户端本地统一托管，与节点来源解耦。这意味着哪怕你同时订阅了两三家不同的服务商，再加上几台自建海外 VPS，切换节点时完全不需要跟着换一套分流规则。

### 从纯 Windows 工具到 Avalonia 跨平台架构

老玩家对 v2rayN 的印象可能还停留在早期那个略显粗糙的 Windows 表格界面。其实在近两年的大版本重构中，作者 2dust 完成了一次含金量极高的底层换血——彻底告别了绑定在 Windows 桌面 API 上的旧版 WPF/WinForms 局限，全面转向 **.NET + Avalonia UI** 跨平台架构。

这次技术栈升级带来了三个肉眼可见的工程红利：

1. **真正的一套代码覆盖三大桌面系统**：截至 2026 年，v2rayN 的官方 Release 已经常规化提供 Windows（x64 / ARM64）、Linux（x64 / ARM64，含 `.deb`、`.rpm` 与压缩包）以及 macOS（Apple Silicon `arm64` 与 Intel `x64`）的原生构建。如果你平时主力用 Windows 台式机，出门带一台 MacBook 或在公司用 Ubuntu 工作站，现在完全可以三端沿用同一套操作逻辑和快捷键肌肉记忆。
2. **甩掉 Electron 的内存包袱**：Avalonia 直接调用底层图形渲染管线，不需要像 Electron 软件那样在后台塞进一个完整的 Chromium 浏览器。日常把 v2rayN 最小化到系统托盘后，主程序加单个活跃内核的内存占用通常控制在 **40MB 到 90MB** 之间，对 8GB/16GB 内存的办公本非常克制。
3. **高分屏与深色模式适配彻底改善**：早年 Windows 4K 显示器上常见的字体发虚、按钮错位问题在新版 Avalonia 架构下基本绝迹，同时原生支持跟随系统深浅色主题、自定义字号以及更清晰的日志高亮着色。

| 维度 | v2rayN 2026 详细档案 |
| :--- | :--- |
| **当前维护状态** | **高度活跃维护**（2dust 主导，第一时间跟进 Xray-core 与 sing-box 上游变更） |
| **支持操作系统** | Windows 10/11（绝对主力，x64 / ARM64）、Linux（x64 / ARM64）、macOS（Apple Silicon / Intel） |
| **底层 UI 框架** | .NET + Avalonia UI（原生跨平台、低内存开销、无浏览器内核冗余） |
| **托管代理内核** | Xray-core、sing-box、Mihomo（支持按协议自动调度或自定义配置加载） |
| **授权协议与源码** | GPL-3.0 完全开源免费，所有发行包通过 GitHub Actions 公开构建 |

## 二、多内核调度引擎深度拆解：Xray-core、sing-box 与 Mihomo 如何协同

如果只能用一个词概括 v2rayN 在 2026 年最硬核的竞争力，那就是**多内核路由调度（Multi-Core Dispatch）**。

熟悉代理协议演进的朋友都知道，如今市面上已经没有哪一个单一内核能在所有协议上做到绝对统治：
- **Xray-core** 在 VLESS、XTLS-Vision、Reality 以及新一代 XHTTP（SplitHTTP）传输层上是绝对的制定者，新特性永远是 Xray 服务端和客户端最先对齐；
- **[sing-box](/protocol/sing-box/)** 则在 Hysteria2、TUIC v5、WireGuard、ShadowTLS v3、AnyTLS 以及跨平台 TUN 虚拟网卡实现上极具优势，代码现代化且性能彪悍；
- **Mihomo（Clash.Meta）** 则是机场 YAML 策略组生态的事实标准。

换成别的客户端，遇到协议不兼容你只能再装一个软件来回切换。但在 v2rayN 里，你只需要打开顶部菜单的 **“设置 -> 核心类型设置”**，就能像配置路由器转发表一样，把不同协议精准指派给最擅长它的底层内核：

- **默认归属 Xray-core 的协议**：`VMess`、`VLESS`（含 XTLS-Vision、Reality、XHTTP）、`Trojan`、`Shadowsocks`、`SOCKS`、`HTTP`。只要你的节点属于这一类，按回车启动时 v2rayN 会自动生成标准的 Xray JSON 配置并拉起 `xray.exe` 运行。
- **默认归属 sing-box 的协议**：`Hysteria2`、`TUIC`、`WireGuard`、`AnyTLS`（以及部分需要 sing-box 特性的 ShadowTLS 组合）。选中这类节点回车，软件会瞬间无缝切换为 `sing-box.exe` 接管流量，底层的本地入站端口（默认 `10808`）和系统代理设置保持完全不变，整个过程无需人工干预。
- **开启 TUN 模式时的内核接管**：当你勾选主界面底部的“启用 Tun”时，无论当前选中的是 Xray 节点还是 Hysteria2 节点，v2rayN 都会在底层用 **sing-box 接管虚拟网卡**（部分组合下采用 sing-box TUN 前置转发给 Xray 内核的协同模式），既保住了 Xray 对 Reality/XHTTP 的原汁原味支持，又吃到了 sing-box 稳定的 TUN 协议栈红利。
- **自定义配置服务器（Custom Config）**：对于手里直接拿着完整 `config.json`（Xray 或 sing-box 原生配置）甚至 Mihomo YAML 的进阶玩家，可以通过“服务器 -> 添加自定义配置服务器”直接导入并指定对应核心运行，v2rayN 充当可靠的守护进程与日志控制台。

这套设计的精妙之处在于，它把不同内核的生态红利全部收编进了一个统一的入口。哪怕明天社区又冒出一个新传输协议，只要上游 Xray 或 sing-box 发布了新内核，你在 v2rayN 里点一下“检查更新”换上新核就能立刻跑起来，完全不用重头迁移整套使用习惯。

## 三、下载安装与初始化避坑指南：`With-Core`、`SelfContained` 与目录权限

在排查过上百例新手的 v2rayN 报错后，我发现超过一半的问题根本不是节点挂了，而是**第一步下错了安装包，或者解压到了权限受限的目录**。

### 1. 看懂 GitHub Releases 里五花八门的文件名

前往唯一官方仓库的发布页：`https://github.com/2dust/v2rayN/releases`，点开最新正式版的 Assets，Windows 用户通常会看到好几个名字很像的压缩包，它们的区别如下：

| 文件名特征（以 Windows 64 位为例） | 内含组件 | 适用人群与建议 |
| :--- | :--- | :--- |
| **`v2rayN-windows-64-SelfContained.zip`** | 主程序 + .NET 运行时 + 常用内核 + Geo 规则（视具体版本可能需确认是否含 Core，或选带 With-Core 字样） | **纯新手最省心**：电脑没装过 .NET 8/9 Desktop Runtime 时，解压直接能双击运行 |
| **`v2rayN-windows-64-With-Core.zip`** | 主程序 + Xray-core + sing-box + Geo 规则库 | **主力推荐**：已安装 .NET 运行时的常规 64 位 Windows 电脑，体积比 SelfContained 小 |
| **`v2rayN-windows-64.zip`** | **仅主程序 GUI（无内核）** | 仅适合老用户覆盖升级主程序；新手下载这个启动后会提示找不到内核 |
| **`v2rayN-windows-arm64-With-Core.zip`** | ARM64 架构主程序 + 对应内核 | 搭载高通骁龙 X Elite / Surface Pro ARM 版笔记本用户 |

> **实操铁律**：如果你是第一次在 Windows 上装 v2rayN，认准文件名里同时覆盖了内核的版本（如 `v2rayN-windows-64-With-Core.zip`）。如果双击 `v2rayN.exe` 弹窗提示缺少 `.NET Desktop Runtime`，按照弹窗链接去微软官网装一个对应版本的运行时（约 50MB，一劳永逸），或者直接换下 `SelfContained` 独立版压缩包。

### 2. 解压路径与安全软件的三个常见坑

下载完压缩包后，千万别犯以下三个低级错误：

1. **直接在压缩包预览窗口里双击运行**：很多人用 7-Zip 或 Bandizip 打开 `.zip` 后直接双击里面的 `v2rayN.exe`，程序虽然能弹出来，但它在临时目录里根本找不到旁边的 `bin` 内核文件夹，也无法保存配置，关掉就丢数据。务必先完整解压到一个独立文件夹。
2. **解压到 `C:\Program Files` 或带中文/空格的深层桌面路径**：`C:\Program Files` 受 Windows UAC 严格保护，普通权限下 v2rayN 无法往目录里写入 `guiNConfig.json` 或自动更新内核文件；部分老旧核心组件在遇到复杂中文路径或特殊符号时也可能抽风。最稳妥的路径是类似 `D:\Tools\v2rayN\` 或 `C:\Apps\v2rayN\` 这样简短的纯英文目录。
3. **被 Windows Defender 或国产杀软悄悄删掉内核**：由于部分恶意软件会滥用开源代理工具，极少数情况下安全软件会把 `bin\xray\xray.exe` 或 `bin\sing_box\sing-box.exe` 误判隔离。如果你确定安装包来自 `github.com/2dust/v2rayN` 官方仓库，建议在 Windows 安全中心的“病毒和威胁防护 -> 排除项”里把整个 `D:\Tools\v2rayN` 文件夹加白名单，能省去后续无数莫名其妙的“启动内核失败”。

### 3. Linux 与 macOS 用户的安装要点

- **macOS（Apple Silicon / Intel）**：下载对应的 `v2rayN-macos-arm64.dmg` 或 `x64.dmg`，拖入“应用程序”文件夹。由于开源软件未经过苹果付费公证，首次打开若提示“已损坏，无法打开”，打开终端执行 `sudo xattr -rd com.apple.quarantine /Applications/v2rayN.app` 清除隔离标记即可正常启动。
- **Linux（Ubuntu / Debian / Arch / Fedora）**：优先选择对应发行版的 `.deb` / `.rpm` 包，或下载 `v2rayN-linux-64.zip` 解压后为可执行文件赋予权限（`chmod +x v2rayN`）。在 Wayland 环境下若遇到托盘图标不显示，检查桌面环境是否安装了 `AppIndicator` 扩展。

## 四、订阅导入、节点管理与高效测速工作流

装好软件后，下一步就是把节点喂进去并筛出真正好用的线路。关于各种订阅格式的底层差异，也可以结合本站的 [订阅导入与转换实战指南](/guides/subscription-and-import/) 一起对照阅读。

### 1. 机场 Base64 通用订阅的规范导入

v2rayN 最原生的订阅格式是 **Base64 通用订阅**（机场用户后台通常标注为“通用订阅”“V2Ray 订阅”或“Shadowrocket/v2rayN 订阅”）。如果你正在挑选对多协议和通用订阅支持规范的服务商，可以参考 [机场综合推荐榜](/airport/ranking/) 以及 [品牌实测档案](/brands/)——像 **光年梯**、**极连云**、**速界**、**边缘节点**、**快狸**、**可信云** 等主流服务商通常都会在面板提供独立的通用订阅或单节点协议入口，复制对应链接即可直接喂给 v2rayN。

标准导入步骤如下：
1. 点击主界面顶部菜单 **“订阅分组 -> 订阅分组设置”**，点 **“添加”**。
2. **别名（Remarks）** 随便填一个好辨认的名字（比如机场名），**可选地址（Url）** 粘贴刚才复制的 Base64 订阅链接。
3. 往下看几个实用选项：
   - **自动更新间隔（分钟）**：建议填 `720`（12 小时）或 `1440`（24 小时），避免节点 IP 更换后失效；
   - **过滤关键字（Filter）**：支持正则表达式，比如你想把订阅里那些“剩余流量”“官网地址”之类的信息节点自动藏起来，可以填排除正则，让列表干干净净；
   - **User-Agent**：如果某家机场根据 UA 下发不同协议，可按需填写，留空则使用默认 UA。
4. 点击确定保存后，回到主界面，点击顶部 **“订阅分组 -> 更新当前订阅（不通过代理）”**。如果本地网络拉取订阅链接被干扰，且你手里已有其他可用节点，则先连上备用节点再点 **“更新当前订阅（通过代理）”**。

### 2. 自建 VPS 单节点导入与批量管理

对于自己买海外 VPS 搭建了 Xray Reality 或 Hysteria2 的玩家，v2rayN 简直是天堂：
- **剪贴板秒导入**：复制一条甚至一次性复制几十条 `vless://`、`vmess://`、`trojan://`、`ss://`、`hysteria2://`、`tuic://` 链接，切回 v2rayN 主界面直接按 **`Ctrl + V`**，所有节点瞬间解析进当前分组。
- **屏幕扫码识别**：如果服务端面板（如 3x-ui、s-ui）直接在浏览器里弹出了节点二维码，甚至不用拿手机拍，直接在 v2rayN 里点“服务器 -> 扫描屏幕上的二维码”，软件会自动截屏识别并导入，连复制粘贴都省了。
- **多分组隔离**：强烈建议把“主力机场 A”“备用机场 B”“自建 VPS 节点”分别建在不同的订阅分组标签页里。顶部标签栏一键切换，测速互不干扰，排障时一眼就能看出是某家线路炸了还是本机网络出了问题。

### 3. 测速的正确姿势：千万别被 `Tcping` 骗了

刚导入几十上百个节点，很多人习惯右键点“测试服务器 Tcping”然后挑延迟最低的连，结果连上去网页根本打不开。这是因为 **Tcping 只测了本地到节点入口 IP 的 TCP 三次握手延迟**，既不验证协议密码对不对，也不验证落地服务器能不能连上外网——在专线/中转机场里，入口 IP 就在国内，Tcping 只有 15ms，哪怕后台早就断了或者落地死了，Tcping 照样显示 15ms。

真正有参考价值的测速顺序应该是：

1. **第一步：全选节点（`Ctrl + A`），按 `Ctrl + R` 执行“测试服务器真连接延迟（RealPing）”**。
   - 它的原理是通过真实代理通道去请求一个海外轻量测试 URL（默认如 `https://www.gstatic.com/generate_204`，可在参数设置里自定义），返回的数字代表**完整的握手 + 代理链路连通性**。
   - 凡是返回 `-1` 的节点，直接说明当前配置不通；返回正数（如 `120ms`、`280ms`）才代表真正可用。测完后点击“测试结果”列标题按升序排列，死节点立刻沉底。
2. **第二步：对延迟排名前 5–10 的节点，按 `Ctrl + T` 做“测试服务器速度”**。
   - 这会通过节点拉取一段测速文件，直接给出实际吞吐带宽（MB/s）。注意下载测速会消耗机场流量，**不要对着 100 个节点全选按 `Ctrl + T`**，只挑真连接延迟低、你准备拿来当主力的几个节点测一下就够了。
3. **第三步：一键清理无效与重复节点**。
   - 右键菜单里的“移除重复服务器”和“移除无效服务器（测速 `-1` 的）”非常适合整理免费池或大杂烩分组；不过对机场订阅分组意义不大，因为下次更新订阅还是会重新拉下来。

## 五、路由规则集（Routing）与本地分流进阶实战

节点连上只是第一步，真正决定日常上网爽不爽的，是**分流规则**。如果路由没配好，刷国内 B 站、下网盘、登网银全绕去海外节点兜一圈，不仅白白烧机场流量，延迟高得离谱，还极易触发国内银行和支付 App 的异地风控。

v2rayN 在顶部菜单 **“设置 -> 路由设置”** 里提供了一套非常清晰的可视化路由规则集管理器，平时也可以在主窗口底部状态栏一键切换当前生效的规则集。

### 1. 内置四大基础规则集怎么选

安装 `With-Core` 版本后，路由列表里通常预置了几个开箱即用的基础规则集：

- **绕过大陆（V4 / Bypass CN）—— 95% 场景的日常首选**：匹配 `geosite:cn`、`geoip:cn` 与 `geoip:private`（局域网地址）的流量全部走 `direct`（物理直连），广告域名可走 `block`（拦截），其余未命中的海外流量默认走 `proxy`（代理）。既保证国内网站满速直连，又不会漏掉冷门海外新站点。
- **黑名单（Blacklist）**：默认所有流量直连，只有命中 `geosite:geolocation-!cn` 等明确被列入代理清单的海外域名才走代理。适合极端看重国内直连零误杀、且只访问主流海外大站（Google/YouTube/GitHub/X）的用户；缺点是遇到冷门海外小站或新上线 AI 工具时，需要手动往规则里加域名。
- **全局（Global）**：除局域网私有 IP 外，所有流量一律走代理。仅建议在临时排查“是不是分流规则误判导致某个网站打不开”时切换使用，日常切勿常开。

### 2. 搞懂 `DomainStrategy`（域名策略）的关键差异

在路由设置顶部，有一个新手经常看不懂却极其影响分流准确率的下拉框——**域名策略（DomainStrategy）**。它决定了内核拿到一个域名请求时，要不要在本地做 DNS 解析去比对 IP 规则：

- **`IPIfNonMatch`（最推荐的默认项）**：先拿域名去匹配所有域名规则（比如 `geosite:cn`、`domain:openai.com`）；如果没命中任何域名规则，内核就会把这个域名解析成 IP 地址，再拿 IP 去匹配 `geoip:cn` 等 IP 规则。兼顾了速度与国内冷门小站的直连准确率。
- **`AsIs`**：只按域名规则匹配，绝不主动解析 IP。速度最快、完全避免本地 DNS 污染，但缺点是如果某个国内小网站没被收录进 `geosite:cn`，因为不查 `geoip:cn`，它就会被误送到海外代理。
- **`IPOnDemand`**：只要规则列表里存在 IP 规则，就立刻先解析成 IP 再按顺序匹配。由于会大幅增加 DNS 查询开销且容易在 DNS 污染环境下出错，除非有明确需求，一般不建议开启。

### 3. 编写个人专属分流规则（含进程分流与广告拦截）

与其每次都手改底层的 JSON，不如直接基于“绕过大陆”复制一份规则集，双击进去添加自己的定制条目。注意：**规则是自上而下按顺序匹配的，谁排在上面谁优先级高**。

几个在真实工作流里高频用到的实战写法：
1. **强制指定某域名直连（比如公司内网域名、PT 站、国内冷门网盘）**：
   - 动作选 `direct`，在 Domain 框里填入 `domain:example-corp.cn`（匹配该域名及所有子域名）或 `full:login.example.com`（精确匹配），拖到规则列表最顶部。
2. **强制指定 AI 服务或开发镜像走代理（防止被误判直连）**：
   - 动作选 `proxy`，Domain 填入 `geosite:openai`、`geosite:anthropic`、`domain:cursor.sh`、`domain:github.com`，同样放在 `geosite:cn` 之前。
3. **按 Windows 进程名分流（`process` 规则）**：
   - 当你开启了 TUN 模式，有时希望某些特定软件（比如迅雷、百度网盘、Steam 下载或本地大型网游）彻底绕过代理直连，或者强制某个命令行工具走代理。在 sing-box 内核或 TUN 模式下，可以在规则的 `Process` 字段填入进程可执行文件名（如 `Thunder.exe`、`baidunetdisk.exe`、`WeChat.exe`），动作设为 `direct`，精准度比纯域名分流高得多。
4. **保持 Geo 与 `.srs` 规则库常新**：
   - 互联网 IP 段和域名归属每天都在变，规则库半年不更新就会出现国内新站绕路、海外新站打不开的情况。每个月点一次顶部 **“检查更新 -> 更新 Geo 文件”**，v2rayN 会自动同步最新的 `geosite.dat`、`geoip.dat` 以及 sing-box 所需的 `.srs` 规则文件。

### 4. 前置代理与链式代理（落地 IP 净化）

如果你手里有一条速度极快的机场中转节点（比如入口在深圳/上海的专线），同时又买了一台原生住宅 IP 的海外 VPS 想用来稳定访问对 IP 纯净度要求极高的服务，v2rayN 的 **“代理链（Chain Proxy）”** 功能非常实用。你可以把机场节点设为前置跳板，把自建干净 IP 的 VPS 设为落地节点，流量先经高速中转出境，再由落地 VPS 发出，既解决了直连 VPS 晚高峰丢包卡顿的问题，又保留了独享干净出口 IP。

## 六、系统代理、PAC 与 TUN 虚拟网卡深度排障

v2rayN 主窗口最底部的状态栏里，放着两个决定流量怎么进入内核的总开关：**系统代理** 与 **启用 Tun**。把这两者的工作原理搞透，能解决日常 80% 的“浏览器能上但某某软件连不上”的困惑。

### 1. 系统代理（System Proxy）的三种状态

系统代理的本质是修改 Windows 注册表里的 `Internet Settings`（即 IE/系统代理设置），把本机的 HTTP/SOCKS 代理指向 `127.0.0.1:10808`（默认混合端口，可在参数设置里改）：

- **清除系统代理**：清空系统代理设置，托盘图标为蓝色/默认色，所有流量直连。
- **自动配置系统代理**：写入 `127.0.0.1:10808` 以及局域网/国内常用绕过地址，托盘图标变为红色。Chrome、Edge、微信、Telegram 等绝大多数常规桌面应用都会自动遵循系统代理，**开销最低、最不干扰局域网与公司内网，是日常办公和浏览网页的首选**。
- **不改变系统代理**：v2rayN 依然在后台监听 `10808` 端口，但不去动 Windows 系统代理。这个模式极受程序员和极客欢迎——配合浏览器的 **ZeroOmega（SwitchyOmega 继任扩展）** 插件，可以只让某几个浏览器标签页或特定软件手动指向 `127.0.0.1:10808`，系统里其他所有程序纹丝不动，哪怕同时开着公司内网 VPN 也互不打架。

### 2. 什么时候必须开 TUN 模式？

Windows 下的命令行工具（`git`、`curl`、`npm`、`pip`、`go get`）、Docker Desktop、WSL2 子系统、UWP 商店应用，以及绝大多数 PC 联机游戏，**默认完全无视 Windows 系统代理**。这时你有两个选择：
- 如果只是偶尔用一下终端，在 PowerShell 里临时设置环境变量即可（`$env:HTTPS_PROXY="http://127.0.0.1:10808"`），无需动网卡；
- 如果需要全系统无死角接管（玩外服游戏、拉 Docker 镜像、用不支持代理的桌面客户端），就必须打开底部状态栏的 **“启用 Tun”**。

### 3. TUN 模式深度调优与排障清单

v2rayN 的 TUN 模式底层是调用 **sing-box** 在系统里创建一块名为 `singbox_tun` 的虚拟网卡（基于 Wintun 驱动），接管系统路由表里的三层 IP 数据包。开 TUN 踩坑最多，逐条对照下面四个关键项就能定位绝大部分问题：

1. **权限不足导致创建网卡失败**：
   - 现象：勾选“启用 Tun”后立刻弹回未勾选，或日志提示 `Access is denied` / `create tun interface failed`。
   - 解决：彻底退出托盘里的 v2rayN，右键 `v2rayN.exe` 选择 **“以管理员身份运行”**；如果不想每次开机手动点右键，可以在“设置 -> 参数设置 -> v2rayN 设置”里检查并配置提权启动选项，或通过 Windows 任务计划程序设置以最高权限自启。
2. **协议栈（Stack）选择：`gvisor` vs `system` vs `mixed`**：
   - 在 **“设置 -> 参数设置 -> Tun 模式设置”** 中可以切换协议栈：
     - **`gvisor`**：纯用户态协议栈，兼容性极佳，极少与 Windows 防火墙或杀软冲突，但极限吞吐带宽略低于 `system`；遇到开了 TUN 上不了网、网页转圈时，**第一反应就是切到 `gvisor` 测试**。
     - **`system`**：复用操作系统原生 TCP/IP 协议栈，性能最好、CPU 占用低，但在部分开启了严格防火墙规则或安装了第三方安全卫士的 Windows 机器上容易丢包。
     - **`mixed`**：折中方案，TCP 走 `system` 保证高吞吐，UDP 走 `gvisor` 保证兼容性和稳定度，适合 2026 年绝大多数宽带与游戏场景。
3. **开启 TUN 后局域网打印机、NAS 或路由器管理页进不去**：
   - 检查 Tun 设置里的 **StrictRoute（严格路由）** 与路由规则里的 `geoip:private` 直连项。确保 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 处于直连放行状态；若在 WSL2 环境下出现断网，可尝试开启 WSL2 的 `networkingMode=mirrored`（镜像网络模式），完美解决宿主机 TUN 与 WSL2 之间的路由隔离问题。
4. **不要同时打开“系统代理”和“TUN”形成双重折腾**：
   - 开启 TUN 模式后，全系统流量已经由虚拟网卡接管，建议顺手把底部的“系统代理”切为 **“清除系统代理”**，避免部分软件先走 HTTP 代理再进虚拟网卡造成多余的本地回环开销。

## 七、精细化节点参数调优与自建 VPS 调试技巧

很多老玩家就算日常用 Clash Verge Rev，电脑里也雷打不动常备一个 v2rayN，核心原因就是**双击任意节点弹出的可视化编辑面板太好用了**。你不用对着缩进稍有差池就报错的 YAML 抓狂，所有协议参数都在表单里清清楚楚地列着。

以下是调试自建节点或排查机场特定线路时最常用的几个参数位：

- **传输协议（Network）与路径**：
  - 2026 年自建 Xray 节点的主流组合是 **VLESS + TCP + XTLS-Vision + Reality**（抗封锁与性能综合最强），或者在套 CDN/复杂网络环境下使用 **XHTTP（SplitHTTP）**、**gRPC** 或 **WebSocket**。双击节点即可核对 `flow` 字段是否准确填为 `xtls-rprx-vision`（只要开了 Reality 裸 TCP，漏填这个流控会直接导致性能下降或被识别）。
- **uTLS 指纹（Fingerprint）与 Reality 校验参数**：
  - 现代节点几乎都需要模拟真实浏览器的 TLS 握手特征。在 `Fingerprint` 下拉框里通常选 `chrome`、`firefox` 或 `randomized`；Reality 节点务必仔细核对 `SNI`、`PublicKey`、`ShortId` 三个字段，多一个空格或少一个字符都会直接表现为真连接超时 `-1`。
- **Mux 多路复用（别乱开！）**：
  - 很多新手在“参数设置 -> Core 基础设置”里看到“开启 Mux 多路复用”觉得听起来很高级就勾上了。**大坑警告**：如果你用的是 **VLESS + XTLS-Vision** 或 **Hysteria2 / TUIC**，开启全局 Mux 不仅不会提速，反而会直接破坏 XTLS 流控或造成严重的 TCP-over-TCP 队头阻塞与断流！除非服务端明确要求开启特定 Mux 协议，日常一律保持**关闭**。
- **Sniffing（流量探测）**：
  - 建议保持开启，并勾选 `http`、`tls`、`quic`（按需勾选 `fakedns`）。它的作用是当某个软件只发出了目标 IP 而没带域名（比如某些直连 IP 的客户端或开启 TUN 后的部分流量）时，内核自动从 TLS SNI 或 HTTP Host 头部嗅探出真实域名，从而让你的 `geosite` 分流规则依然精准生效。
- **允许来自局域网的连接（给手机、Switch、PS5 共享代理）**：
  - 在“设置 -> 参数设置 -> v2rayN 设置”里勾选 **“允许来自局域网的连接”**。开启后，同一 Wi-Fi 下的手机、iPad、Nintendo Switch 或 PlayStation 只需要在 Wi-Fi 设置里把手动代理指向你这台 Windows 电脑的局域网 IP（如 `192.168.1.100`）和对应端口（默认 `10808`），就能直接蹭电脑的节点上网，连路由器刷机都省了。

## 八、高频故障全景排查手册

遇到连不上网时，千万别盲目重装软件或反复切换节点。打开 v2rayN 底部的信息日志区（如果没有展开，把底部的分割线往上拉，或确认参数设置里开启了日志显示），对照下面这张排障表，95% 的问题三分钟内就能定位根因：

| 故障现象 | 最高概率根因 | 一步到位的排查与修复方法 |
| :--- | :--- | :--- |
| **双击 `v2rayN.exe` 无反应或秒退** | 缺少 .NET Desktop Runtime，或直接在压缩包内运行 | 完整解压至纯英文目录（如 `D:\Tools\v2rayN\`）；下载 `SelfContained` 版本，或安装微软官方 .NET Desktop Runtime |
| **日志报错 `cannot find core` / 找不到内核** | 下载了不含核心的裸包，或被杀软删了 `xray.exe` | 换下 `With-Core` 完整包，并将整个程序目录加入 Windows Defender 排除项 |
| **所有节点真连接测速全为 `-1`** | 系统时间偏差 >60 秒，或本地代理端口冲突 | Windows 右下角时间 -> 调整日期和时间 -> 点击“立即同步”；检查是否同时开了 Clash/加速器占用了网络 |
| **日志提示 `bind: Only one usage of each socket address...` / `address already in use`** | 本地默认端口 `10808` 被残留进程或其他代理软件占用 | 任务管理器结束残留的 `xray.exe` / `sing-box.exe`；或在“参数设置”里把本地监听端口改为 `20808` 等空闲端口 |
| **浏览器正常，但 Git / curl / Python / 游戏连不上** | 命令行与游戏默认不走 Windows 系统代理 | 以管理员身份运行 v2rayN 并打开底部 **“启用 Tun”**；或在终端临时配置 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量 |
| **开了代理后外网能上，但国内网站打不开或极慢** | 误选了“全局”路由，或 Geo 规则库陈旧/损坏 | 底部状态栏路由切回 **“绕过大陆”**；点击顶部“检查更新 -> 更新 Geo 文件”后重启服务 |
| **部分网站报 SSL 证书错误或微信图片加载不出** | 节点配置异常或被本地安全软件/代理插件劫持 | 检查“参数设置”中是否残留了错误的系统代理例外列表；核对节点是否被误开了不匹配的 TLS/AllowInsecure 参数 |

### 内置组件一键更新习惯

代理软件最怕“万年不更新导致协议脱节”。v2rayN 的维护体验非常省心：点击顶部菜单 **“检查更新”**，你可以像按开关一样分别独立更新：
- **v2rayN 主程序**
- **Xray-core 内核**
- **sing-box 内核**
- **Geo 规则文件（`geosite`/`geoip`/`.srs`）**

养成每隔一两个月顺手点一下更新内核与 Geo 文件的习惯，既能及时修补底层安全漏洞，也能确保机场新上线的协议特性（如最新版本的 XHTTP 或 AnyTLS）第一时间就能跑通。

## 九、2026 桌面客户端横向选型对比与迁移建议

到了 2026 年，桌面端开源代理软件已经形成了非常清晰的“三足鼎立”格局。下表把 **v2rayN**、**[Clash Verge Rev](/clients/clash-verge/)** 与 **[sing-box（SFM / CLI）](/clients/sing-box/)** 放在同一套工程维度下做一次直白对比：

| 对比维度 | v2rayN | Clash Verge Rev | sing-box (SFM / CLI) |
| :--- | :--- | :--- | :--- |
| **核心管理哲学** | 节点列表 + 多核按协议调度 | 远程 YAML 配置 + 策略组卡片 | 全平台统一 JSON 配置 |
| **底层代理内核** | Xray-core + sing-box + Mihomo | Mihomo（稳定版 + Alpha） | sing-box |
| **原生最佳订阅格式** | Base64 通用订阅 / 单节点 URI | Clash / Mihomo YAML 订阅 | sing-box JSON 远程配置 |
| **自建 VPS 调试友好度** | **★★★★★（可视化表单极快）** | ★★★☆☆（需手写 YAML 片段） | ★★★★☆（需懂 JSON 结构） |
| **机场多级策略组体验** | ★★★☆☆（偏基础分组） | **★★★★★（最省心直观）** | ★★★★☆（支持 Groups 切换） |
| **Windows / Linux / macOS 覆盖** | Windows 绝对主力，三端原生 Avalonia | 三端原生 Tauri，体验极均衡 | macOS 官方 SFM，Windows 偏 CLI |
| **上手学习曲线** | 中等（熟悉快捷键后极快） | **低（纯机场用户开箱即用）** | 中高（需关注版本语法迁移） |

### 明确选型落点

- **优先选 v2rayN 的人群**：你在 [Windows 平台](/platform/windows/) 上主力办公或开发，手里同时握着自建 VPS（VLESS Reality / XHTTP / Hysteria2）和多家机场的 Base64 通用订阅；你需要高频批量做真连接测速、可视化调整传输层与 uTLS 指纹、精细控制本地路由与代理链，或者在 Android 上本来就习惯用同门师弟 **[v2rayNG](/clients/v2rayng/)**，希望桌面与手机保持完全一致的节点管理逻辑。
- **优先选 Clash Verge Rev 的人群**：你完全不折腾自建服务器，只买一两家成熟机场（可参考 [机场推荐榜](/airport/ranking/)）的 Clash 订阅，希望软件装好后自动出现“香港自动”“Netflix 解锁”“AI 专用”等精美策略组卡片，日常点一下就完事。
- **进阶组合玩法**：其实这两款软件完全可以共存（只要不同时开启系统代理或占用同一个本地监听端口）。不少老玩家的真实桌面配置就是——主力日常挂着 Clash Verge Rev 走机场自动分流，电脑里常备一个解压即用的绿色版 v2rayN 用来随时测试新节点、调试自建 VPS 或一键拉起局域网共享，各取所长，互不耽误。

## 十、开发者与高阶玩家实战场景：WSL2、Docker、Git/SSH 与绿色便携迁移

v2rayN 之所以能在程序员圈子里拥有极高的黏性，不只是因为它能看网页，更在于它对开发工具链的底层控制足够透明、足够听话。下面整理四个在日常写代码和跨机协作中最常碰到的硬核场景。

### 1. WSL2 与 Docker Desktop 代理打通

很多 Windows 开发者在 WSL2（Ubuntu）里跑 `apt update`、`pip install`、`cargo build` 或者拉取 GitHub 仓库时，明明 Windows 浏览器已经能丝滑访问外网，WSL2 终端却一直卡在 `Connecting...` 超时。原因在于默认 NAT 模式下，WSL2 运行在独立的虚拟交换机网段里，无法直接访问宿主机的 `127.0.0.1`。

目前最省心的两种打通方式：
- **方案 A：开启 Windows 11 的 WSL2 镜像网络模式（强烈推荐）**：在 Windows 用户目录 `C:\Users\<你的用户名>\.wslconfig` 中写入：
  ```ini
  [wsl2]
  networkingMode=mirrored
  autoProxy=true
  ```
  保存后在 PowerShell 执行 `wsl --shutdown` 重启 WSL2。开启镜像模式后，WSL2 与 Windows 共享同一套网络回环和路由栈，**无论你在 v2rayN 里开的是“自动配置系统代理”还是“启用 Tun”，WSL2 都会自动无感继承**，彻底告别手动查宿主机 IP 改环境变量的痛苦。
- **方案 B：老版本 Windows 10 走局域网监听端口**：在 v2rayN“参数设置”中勾选“允许来自局域网的连接”，并放行 Windows 防火墙对 `10808` 端口的入站规则，随后在 WSL2 中通过 `ip route show | grep -i default | awk '{ print $3}'` 获取宿主机网关 IP 并写入 `HTTPS_PROXY`。
- **Docker Desktop 拉取镜像**：Docker 引擎默认遵循 Docker Desktop 设置页里的 `Resources -> Proxies` 配置。把 HTTP/HTTPS Proxy 填为 `http://127.0.0.1:10808`（若已开 v2rayN TUN 模式则可直接直连穿透），点击 `Apply & Restart` 即可满速拉取海外镜像，无需到处找随时失效的第三方镜像加速站。

### 2. Git 与 SSH 走本地 SOCKS5 通道（解决 22 端口阻断与慢速 Clone）

就算开了系统代理，走 `git@github.com:...` 的 SSH 协议依然不会理会 HTTP 系统代理。你可以在 `~/.ssh/config` 中为 GitHub 单独指定经由 v2rayN 本地端口转发（Windows 自带 Git Bash 的 `connect.exe` 工具）：
```sshconfig
Host github.com
  HostName ssh.github.com
  Port 443
  User git
  ProxyCommand connect -S 127.0.0.1:10808 %h %p
```
这样配置后，哪怕你完全不开 TUN 模式、甚至把系统代理切为“不改变系统代理”，执行 `git push` / `git pull` 照样能稳定走代理高速传输，完全不干扰公司内网 GitLab 的直连提交。

### 3. 纯绿色便携迁移与配置安全备份

v2rayN 的另一大工程美德是**极度克制的绿色化目录结构**——它几乎不往系统 `AppData` 或注册表里乱塞核心数据，你的所有订阅链接、自建节点参数、自定义路由规则集、分流白名单全部集中在程序根目录下的 `guiConfigs/` 文件夹里（核心数据库为 `guiNDB.db`）。

这意味着换新电脑或重装系统时，迁移成本几乎为零：
- 直接把整个 `D:\Tools\v2rayN` 文件夹打包拷走，或者只备份其中的 `guiConfigs` 目录，在新机器上放进最新版 `With-Core` 解压目录，打开即 100% 还原所有分组、路由与偏好设置。
- **安全红线提醒**：`guiNDB.db` 中明文或本地编码保存了你的机场订阅 Token 与自建 VPS 密钥（UUID / Reality PrivateKey 或 PublicKey）。如果你习惯用网盘或 Git 同步工具跨电脑同步配置，**千万不要把 `guiConfigs` 目录误推到公开的 GitHub 仓库**，使用云盘备份时也建议先压缩加密，避免节点凭据泄露造成流量被盗刷。

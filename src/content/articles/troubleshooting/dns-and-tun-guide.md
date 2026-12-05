---
title: "故障排查手册：System Proxy 与 TUN 虚拟网卡、Fake-IP 原理、DNS 泄露机制与全栈排障指南"
description: "面向桌面端与开发者的网络代理底层排障手册，深度解析 System Proxy 与 TUN 虚拟网卡（wintun/utun 与 system/gvisor/mixed 协议栈）、Fake-IP 与 Redir-Host 机制差异、三大隐蔽 DNS 泄露元凶（Windows SMHNR、浏览器 DoH 绕过、遗漏 no-resolve），并附可直接落地的 Mihomo 与 sing-box 防泄露配置及分步诊断命令。"
routePath: "/troubleshooting/dns-and-tun-guide/"
section: "troubleshooting"
sectionLabel: "故障排查"
articleType: "TechArticle"
answerFirst: "绝大多数「节点测速全绿但网页打不开」「分流失效」「国内网站变慢」「DNS 泄露」或「开启 TUN 后公司内网/虚拟机断连」故障，本质上都集中在流量接管层（System Proxy vs TUN 路由表）与域名解析层（Fake-IP、SMHNR、浏览器 DoH 与 no-resolve）。遵循「本地基线 -> 端口直测 -> 流量接管日志 -> DNS/路由冲突」四步自下而上排障法，三分钟即可精准定位根因。"
keyTakeaways:
  - "System Proxy 只是应用层软约定，终端命令行、多数游戏与 UDP 流量会直接无视它；TUN 模式通过虚拟网卡（Windows wintun / macOS utun）在三层接管整机流量，但会直接改写系统路由表。"
  - "TUN 协议栈中，mixed（TCP 走系统内核栈 + UDP 走 gVisor 用户态栈）是桌面端兼顾性能与兼容性的默认优选；遇到防火墙拦截或特殊容器环境可切 gvisor。"
  - "Fake-IP 通过返回 198.18.0.0/15 虚拟地址彻底消除海外域名的本地解析等待与 DNS 污染，但必须配齐 fake-ip-filter 放行局域网、NTP 与企业内网域名。"
  - "三大最隐蔽的 DNS 泄露来源：Windows 智能多宿主名称解析（SMHNR）向所有网卡并发查询、浏览器内置安全 DNS（DoH）绕过代理嗅探，以及 IP-CIDR/GEOIP 规则遗漏 no-resolve 迫使内核在本地提前解析海外域名。"
  - "同时开启两个以上 TUN/VPN 工具（如代理 TUN + 公司 VPN + 游戏加速器）必然引发默认路由争抢，办公共存首选「系统代理 + 浏览器分流」或严格配置 route-exclude-address。"
keywords:
  - "System Proxy 与 TUN 区别"
  - "wintun 与 utun"
  - "Fake-IP 与 Redir-Host"
  - "DNS 泄露排查"
  - "Windows SMHNR 禁用"
  - "no-resolve 规则原理"
  - "Mihomo sing-box 防泄露配置"
updatedAt: "2026-12-05"
readingMinutes: 26
wordCountTarget: "10000+"
faq:
  - question: "为什么节点延迟测速全绿，但浏览器打开任何海外网站都一直转圈或提示无法访问？"
    answer: "按优先级排查四项：① 检查操作系统时间是否准确（误差超过 90 秒会导致 VMess/TLS 证书与时间戳校验失败）；② 用 curl 直接测试本地代理端口（如 127.0.0.1:7897），确认隧道本身是通的；③ 检查客户端连接日志（Connections）看流量是否进入内核，排除未开系统代理、浏览器旧扩展端口冲突或安全 DNS（DoH）绕过；④ 清理系统 DNS 缓存并核对是否误开了 IPv6 半通导致首包超时。"
  - question: "TUN 模式里的 system、gvisor 和 mixed 三种协议栈到底怎么选？"
    answer: "桌面端日常推荐 mixed：它让大流量的 TCP 连接走操作系统原生内核栈以获得低 CPU 占用与高吞吐，让 UDP 流量走 gVisor 用户态协议栈以规避系统防火墙对虚拟网卡 UDP 回包的拦截。如果 Windows 第三方杀软或复杂防火墙导致 mixed 偶发断流，切换为纯 gvisor；Linux 软路由追求极限转发性能时可优先测试 system。"
  - question: "我已经开了代理和 Fake-IP，为什么去 ipleak.net 检测还是能看到国内宽带运营商的 DNS？"
    answer: "Windows 平台上头号元凶是 SMHNR（智能多宿主名称解析），Windows 会同时向物理网卡的本地运营商 DNS 和代理虚拟网卡的 DNS 并发查询，谁回得快用谁；第二个常见元凶是规则表里位于海外域名规则之前的 IP-CIDR 或 GEOIP 规则忘记加 no-resolve，迫使内核在匹配规则时提前用本地 DNS 解析了海外域名；第三个元凶是浏览器内置 DoH 绕过了代理接管。"
  - question: "什么是 Fake-IP？连接日志里全是 198.18.x.x 的 IP 地址正常吗？"
    answer: "完全正常。198.18.0.0/15 是 IETF RFC 2544 与 RFC 6890 保留的基准测试网段，不会与任何公网真实地址冲突。Fake-IP 模式下，客户端拦截本机 DNS 查询后立即返回该网段的临时虚拟地址，等应用发起实际 TCP/UDP 连接时，内核再把映射表里的原始域名交给远程节点解析，从而做到零本地等待、零污染。"
  - question: "开启 TUN 模式后，公司内网 VPN、WSL2 或本地虚拟机进不去了怎么办？"
    answer: "这是默认路由表劫持与 Fake-IP 映射冲突。常规办公场景最省心的做法是：连公司 VPN 时关闭个人代理的 TUN 模式，改用「系统代理 + 浏览器 SwitchyOmega/ZeroOmega 插件」；若必须双开，则需将企业内网网段与虚拟机网段加入 TUN 的 route-exclude-address，并将公司内网域名加入 fake-ip-filter 与 DIRECT 规则。"
references:
  - label: "Mihomo (Clash Meta) 官方 DNS 与 TUN 文档"
    note: "完整定义 fake-ip、respect-rules、sniffer、wintun/utun 与 mixed/gvisor 协议栈参数。"
    url: "https://wiki.metacubex.one/config/dns/"
  - label: "sing-box 官方 TUN Inbound 与 DNS 配置规范"
    note: "涵盖 sing-box v1.10+ 的 hijack-dns、fakeip、auto_route 与 strict_route 标准写法。"
    url: "https://sing-box.sagernet.org/configuration/inbound/tun/"
  - label: "IETF RFC 6890 — Special-Purpose IP Address Registries"
    note: "明确 198.18.0.0/15 保留地址块用途（现代代理内核 Fake-IP 地址池的规范来源）。"
    url: "https://datatracker.ietf.org/doc/html/rfc6890"
relatedPaths:
  - "/platform/windows/"
  - "/platform/mac/"
  - "/platform/linux/"
  - "/guides/subscription-and-import/"
  - "/lab/packet-loss/"
featuredOnHome: true
homeOrder: 10
---

## 一、四步自下而上排障定位法：告别盲目重启与重装

网络代理出了问题，新手最常做的动作是「重启客户端 -> 切 20 个节点 -> 重装软件 -> 重启电脑」。这套碰运气式操作不仅耗时间，而且往往把原本只有一个配置项错位的简单故障越改越乱。

网络通信是严格分层的。无论你用的是 Windows、macOS、Linux 还是移动端，遇到「连不上、打开慢、分流乱、内网断」，只要严格按下面四步**自下而上**排查，几乎所有故障都能在三分钟内把问题切到唯一的责任层：

```text
第 1 层 [本地基线] ── 系统时间误差是否超过 60 秒？关闭代理后国内宽带是否正常？
       │
第 2 层 [隧道真通] ── 绕过系统代理和 TUN，直接用 curl 调本地代理端口（如 127.0.0.1:7897）能否通外网？
       │
第 3 层 [流量接管] ── 打开客户端「实时连接（Connections）」面板：故障网站的请求到底进没进代理内核？
       │
第 4 层 [DNS 与路由] ─ 进内核了却打不开或走错路：是 DNS 被污染/泄露、浏览器 DoH 绕过，还是 TUN 路由冲突？
```

这套排查逻辑里，**第 2 层的端口直测**和**第 3 层的实时连接日志**是最锋利的手术刀：
- 如果 `curl -x http://127.0.0.1:7897 https://cp.cloudflare.com/generate_204` 返回 `204`，说明**你的订阅、协议加密、远程节点与跨境链路 100% 健康**，不要再浪费时间去换节点或怀疑机场跑路了，问题百分百出在本机的接管模式、浏览器设置、DNS 或虚拟网卡路由表。
- 反之，如果连直接走本地代理端口都报超时或 `TLS handshake timeout`，那就不用去折腾浏览器和 DNS，直接先查本机系统时间同步、更新订阅或检查节点是否宕机。

---

## 二、System Proxy 与 TUN 虚拟网卡底层架构全解

很多人用了好几年代理，只知道客户端里有两个开关：「系统代理（System Proxy）」和「TUN 模式」，却一直说不清两者在操作系统底层到底干了什么。一旦遇到「浏览器能上、终端 `git clone` 却超时」「开了 TUN 公司内网就断」这类问题，立刻束手无策。

### 1. System Proxy（系统代理）：应用层的「君子协定」

开启系统代理时，客户端其实没有动操作系统的任何网卡和路由表，它只是往操作系统配置里写入了一条提示信息（例如 Windows 注册表 `Internet Settings` 中的 `ProxyServer = 127.0.0.1:7897`，或 macOS 网络偏好里的 HTTP/SOCKS 代理地址）。

这就像在公司前台贴了一张告示：「需要寄国际快递的同事，请先交给 7897 号工位」。
- **会主动看告示的软件**：Chrome、Edge、Safari、系统商店以及部分遵循系统设置的桌面软件，它们在发起 HTTP/HTTPS 请求时，会主动把目标**域名原文**封装进 `HTTP CONNECT` 或 `SOCKS5` 握手请求发给代理客户端。因为域名是明文交给客户端的，所以系统代理模式**几乎不依赖复杂的本地 DNS 劫持**，对本机网络侵入性最小。
- **根本不看告示的软件**：绝大多数命令行工具（`git`、`curl`、`ssh`、`docker`、`npm`、`pip`、Go/Rust 编译拉包）、UWP 应用、部分 Electron 客户端、PC 游戏以及几乎所有 **UDP 流量**，它们压根不读系统代理配置，直接走物理网卡发包出去。

因此，System Proxy 的本质定位非常明确：**轻量、零路由冲突、适合纯浏览器办公或需要与公司 VPN 共存的环境；但无法接管不认系统代理的终端与 UDP 流量。**

### 2. TUN 虚拟网卡：三层网络栈的「强制拦截」

为了接管那些不听系统代理招呼的终端、App 和 UDP 程序，现代客户端（Clash Verge Rev、Mihomo、sing-box、Stash、v2rayN）引入了 **TUN（Network Tunnel）模式**。

开启 TUN 时，客户端需要管理员/Root 权限在操作系统内核里注册一张**纯软件实现的虚拟三层网卡**：
- **Windows**：默认使用 WireGuard 团队开源的 **Wintun** 驱动（高性能零拷贝用户态虚拟网卡驱动）；
- **macOS / iOS**：调用系统原生的 **`utun`** 虚拟网络接口（移动端通过 `NEPacketTunnelProvider`）；
- **Linux / Android**：打开内核字符设备 **`/dev/net/tun`**（Android 通过 `VpnService`）。

虚拟网卡建好后，客户端会做两件极具侵入性的事：
1. **接管默认路由（`auto-route`）**：向操作系统路由表写入优先级更高的路由条目（常见做法是写入两条比默认 `0.0.0.0/0` 更精确的路由 `0.0.0.0/1` 与 `128.0.0.0/1`，或在 Windows 上通过更低的网卡跃点数 Metric 压过物理网卡），强迫本机所有发往外部的 IP 数据包先流进 TUN 虚拟网卡，再由代理内核读取、分流并加密转发。
2. **接管系统 DNS（`dns-hijack`）**：将虚拟网卡的 DNS 设为内核内置监听地址（如 `198.18.0.2`），并拦截发往任意目标 `UDP/TCP 53` 端口的明文 DNS 查询包。

正因为 TUN 工作在 OSI 第三层（IP 层），哪怕某个软件彻底无视系统代理、甚至自己硬编码了 IP 建连，数据包依然逃不出操作系统路由表的掌心。但硬币的另一面是：**因为改写了系统路由表与 DNS，TUN 一旦遇到其他同样改路由表的软件（公司 VPN、游戏加速器、虚拟机网桥），就会直接爆发路由冲突。**

### 3. TUN 的三种网络协议栈：`system` vs `gvisor` vs `mixed`

在 Mihomo 和 sing-box 的 TUN 配置里，你一定会看到 `stack` 选项，它决定代理内核如何把 TUN 网卡收上来的原始三层 IP 数据包重新组装成四层的 TCP 流和 UDP 数据报。三者的底层实现与适用场景差异极大：

| 协议栈 (`stack`) | 底层实现机制 | 性能与资源占用 | 兼容性与典型坑点 | 推荐适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| **`system`** | 直接借用操作系统自带的 TCP/IP 内核协议栈处理数据包重组与拥塞控制 | **吞吐最高、CPU 与内存占用最低** | 在 Windows 上极易受 Defender 防火墙、第三方杀软（火绒/360/卡巴斯基）或 WSL/Hyper-V 虚拟交换机干扰，偶发 UDP 不通或连接重置 | Linux 软路由、树莓派/OpenWrt 透明网关、无第三方安全软件干扰的纯净环境 |
| **`gvisor`** | 在代理进程内部运行完整的 Google gVisor 用户态网络协议栈（Netstack），完全绕开宿主机内核传输层处理 | CPU 与内存占用最高，千兆满载时软中断与用户态拷贝开销明显 | **环境隔离度最高、兼容性最稳**，几乎不受宿主机防火墙规则与异常驱动干扰，UDP 转发最干净 | 复杂企业电脑、装有严格防火墙/杀软的 Windows 机器、容器与受限权限环境 |
| **`mixed`** | **混合架构**：TCP 流量走 `system` 系统原生栈，UDP 流量走 `gvisor` 用户态栈 | **性能接近 `system`，资源开销均衡** | 避开了 Windows 防火墙对虚拟网卡 UDP 回包最容易出的毛病，同时保住了 TCP 大流量下载的高速与低 CPU 占用 | **绝大多数 Windows / macOS 桌面用户的默认首选** |

**工程排错经验**：如果你在 Windows 上用 `mixed` 栈时，发现下载大文件或打游戏偶尔出现不明原因的 TCP 断流、且后台装了安全软件或企业终端管控，第一反应就是把 `stack` 从 `mixed` 切到 `gvisor` 重试——这一步经常能直接药到病除。

---

## 三、Fake-IP 与 Redir-Host 机制深度剖析

在 System Proxy 模式下，浏览器直接把域名发给客户端，客户端不需要操心本地 DNS 解析。但在 **TUN 模式**下，应用程序拿到的是一个操作系统三层网卡接口：在发起 TCP 连接之前，应用程序**必须**先向操作系统查询域名对应的 IP 地址，才能构造出目标 IP 包发进 TUN 网卡。

这时候就引出了代理工程领域最经典的分叉路口：**内核拦截到应用的 DNS 查询后，到底该给应用返回一个真 IP（Redir-Host），还是返回一个假 IP（Fake-IP）？**

### 1. Redir-Host（传统真实解析模式）的工作流程与痛点

在 `enhanced-mode: redir-host` 下：
1. 应用查询 `www.google.com`；
2. 代理内核拦截该 DNS 请求，**真正地**向上游配置好的国内/海外 DNS 服务器发起查询；
3. 内核必须干等上游返回真实的公网 IP（例如 `142.250.199.68`），然后把这个真 IP 交给应用，同时在内存里短暂记住 `142.250.199.68 <-> www.google.com` 的对应关系；
4. 应用向该真 IP 发包进 TUN 网卡，内核查表还原域名后按规则转发。

**Redir-Host 的三大工程硬伤**：
- **额外增加一次完整 RTT 延迟**：每次打开新海外网站，本地必须先等一次跨国 DoH/DoT 解析回来，应用才能开始发起 TCP 握手，首包打开明显慢一拍。
- **极度依赖复杂的防污染 DNS 配置**：如果 `nameserver` 与 `fallback` 没配严密，一旦国内 DNS 抢先吐出一个被污染的假公网 IP，整个后续连接和分流规则立刻全盘错乱。
- **CDN 多域名共享 IP 导致反向查表错位**：Cloudflare 或大型云厂商的同一个边缘 IP 上往往托管着几千个不同域名，如果多个域名解析到同一个 IP，纯靠 IP 反向映射回域名很容易张冠李戴（必须额外开启 TLS SNI/HTTP Host 流量嗅探 `sniffer` 补救）。

### 2. Fake-IP（虚拟地址映射模式）的降维打击

在 `enhanced-mode: fake-ip` 下，整个链路被大幅简化：
1. 应用查询 `www.google.com`；
2. 代理内核拦截查询后，**根本不向任何外部 DNS 发请求**，而是毫秒级（< 1 ms）从 RFC 2544/6890 保留地址池 `198.18.0.0/15` 里分配一个未使用的虚拟地址（例如 `198.18.0.42`），立刻返回给应用，并在内存哈希表记录 `198.18.0.42 -> www.google.com`；
3. 应用立刻向 `198.18.0.42` 发起 TCP/UDP 连接，数据包进入 TUN 网卡；
4. 内核查表瞬间还原出原始域名 `www.google.com`：
   - 如果命中 **代理规则**：内核直接把域名原文通过加密隧道交给**远程落地节点**去当地就近解析——既**零本地 DNS 污染**、**零 DNS 泄露**，又能让远程落地拿到离目标机房最近的 CDN 边缘节点！
   - 如果命中 **直连规则（`DIRECT`）**：此时内核才调用国内直连 DNS 解析真实国内 IP 并直连发包，保证国内网站依然享受精准的本地 CDN 调度。

### 3. Fake-IP 的副作用与 `fake-ip-filter` 必保清单

Fake-IP 几乎在速度、防污染和防泄露上全面碾压 Redir-Host，但它有一个无法回避的边界：**只要某个程序在应用层强依赖「拿到真实公网或局域网 IP」才能正常工作，给它返回 `198.18.x.x` 就会当场翻车。**

典型翻车场景包括：
- **局域网发现与 mDNS/内网服务**：访问 `nas.local`、路由器后台、公司内网域名，或者 Chromecast/AirPlay 局域网投屏；
- **系统连通性检测与时间同步（NTP）**：Windows 的 `msftconnecttest.com`、Apple 的 `captive.apple.com`、各类 `ntp.*.com`，如果被分配了 Fake-IP，系统托盘可能误报「无 Internet 访问」或导致自动校时失败；
- **部分游戏联机（STUN/TURN NAT 穿透）与反作弊内核**：如 Xbox Live、任天堂 Switch、PSN、Steam P2P 联机与部分网银/税务 U 盾安全控件，它们会校验真实地址或直接阻断 `198.18.0.0/15` 段通信；
- **开启了系统级分流但未走 TUN 接管的旧版抓包/监控工具**。

解决方法非常简单：**维护一份干净的 `fake-ip-filter` 白名单**。命中白名单的域名，内核会自动回退为真实解析（返回真 IP），其余海外与普通域名继续享受 Fake-IP 的极速与防泄露红利。在后文第五节的完整生产配置中，我们会给出直接可抄的 `fake-ip-filter` 清单。

| 核心对比项 | Fake-IP 模式（现代默认推荐） | Redir-Host 模式 |
| :--- | :--- | :--- |
| **本地海外 DNS 耗时** | **< 1 ms（本地秒回虚拟 IP）** | 需等待真实 DoH/DoT 往返（通常 50–300 ms） |
| **抗污染与防泄露能力** | **极强（海外域名压根不在本地解析）** | 高度依赖复杂的防污染与分流 DNS 策略 |
| **海外 CDN 调度精准度** | **极佳（由落地节点在当地直接解析）** | 若通过第三方公共 DoH 解析，可能调度到次优 CDN |
| **内网/特殊软件兼容性** | 需配合 `fake-ip-filter` 排除内网/NTP/游戏 | 原生返回真实 IP，兼容性最好 |
| **客户端重启后旧连接恢复** | 客户端重启会清空内存映射表，浏览器残留旧连接需刷新 | 真实 IP 有效期内可直接复用 |

---

## 四、DNS 泄露的三大隐蔽元凶（90% 的泄露都出在这里）

很多用户在客户端里明明开了 TUN、开了 Fake-IP、节点也连得稳稳的，结果一打开 `ipleak.net` 或 `browserleaks.com/dns`，检测列表里赫然躺着两台中国电信或中国联通的本地省网 DNS 服务器。这种「以为自己全走代理，实际域名查询全在裸奔」的现象，就是典型的 **DNS 泄露（DNS Leak）**。

排查过成百上千份配置后，你会发现真正导致 DNS 泄露的从来不是什么玄学，90% 以上都出自以下三个极其隐蔽的工程元凶：

### 元凶 1：Windows SMHNR（智能多宿主名称解析）的「赛跑抢答」机制

从 Windows 8 延续至今（包括 Windows 10 与 Windows 11），微软为了加快多网卡环境下的网页打开速度，在系统 DNS 客户端服务里默认开启了一项特性：**SMHNR（Smart Multi-Homed Name Resolution，智能多宿主名称解析）**。

当你开启代理客户端的 TUN 模式时，你的 Windows 电脑瞬间变成了「多宿主设备」——同时拥有物理以太网/Wi-Fi 网卡（配置了本地电信/联通/移动 DNS）和 Wintun 虚拟网卡（配置了代理内核 DNS）。在 SMHNR 机制下，每当系统发起一次域名解析，Windows **不会乖乖只问跃点数最低的 TUN 网卡**，而是把同一个 DNS 查询包**同时群发给所有活动网卡的 DNS 服务器，谁先回包就采纳谁的结果！**

哪怕代理内核本身一滴水都没漏，Windows 操作系统自己已经悄悄把你的海外域名明文发给了本地宽带运营商的 53 端口：
- 只要运营商的 DNS 抢先回包（尤其是被污染的伪造抢答包往往只要 3–8 ms），不仅触发了实打实的 **DNS 泄露**，甚至直接把污染 IP 塞进系统缓存！

**根治 Windows SMHNR 的两种标准做法**：
1. **在代理内核启用严格路由（`strict-route: true`）与 WFP 阻断**：现代 Mihomo 与 sing-box 在开启 `strict-route` 后，会在 Windows 上调整路由与接口策略，大幅压制跨网卡泄露；
2. **从操作系统层面直接关闭 SMHNR（最彻底）**：以管理员身份运行 PowerShell，写入标准组策略注册表项关闭多宿主并发解析，随后重启 DNS 客户端或重启系统生效：

```powershell
# 禁用 Windows SMHNR（防止向物理网卡 ISP DNS 并发泄露查询）
New-Item -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient" -Force | Out-Null
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient" -Name "DisableSmartNameResolution" -Type DWord -Value 1
ipconfig /flushdns
```

（若日后需要恢复系统默认行为，将 `DisableSmartNameResolution` 改为 `0` 或删除该键即可。）

### 元凶 2：浏览器内置「安全 DNS（DoH）」绕过操作系统与 Fake-IP

Chrome、Edge、Firefox 等现代桌面浏览器默认或引导用户开启了「使用安全 DNS（DNS over HTTPS / DoH）」。开启后，浏览器在解析域名时**完全跳过操作系统 DNS 栈**，直接用加密 HTTPS（TCP/UDP 443）把域名发给浏览器内置的公共 DoH 服务器（例如国内版 Edge 默认可能指向国内公共 DoH，或指向 Cloudflare/Google DoH）。

这会引发一连串极具迷惑性的故障：
- **Fake-IP 彻底失效**：代理内核压根收不到浏览器发出的 DNS 53 端口请求，当然无法分配 `198.18.x.x` 虚拟地址。
- **精细域名规则失效，退化为纯 IP 瞎猜**：浏览器自己通过 DoH 拿到了目标网站的真实 IP 后，直接拿着 IP 往 TUN 网卡里发包。如果你的客户端没有开启 **流量嗅探（`sniffer`）** 从 TLS ClientHello 的 SNI 里把域名抠出来，内核就只能看到一串冷冰冰的 IP 地址——于是你精心配置的 `DOMAIN-SUFFIX,claude.ai,AI-Fixed`、`DOMAIN-SUFFIX,netflix.com,Streaming` 全部匹配不到，直接跌落到末尾的 `MATCH` 甚至走错节点！
- **如果浏览器 DoH 指向国内公共 DoH**：海外域名查询直接发给了国内服务器，不仅泄露，还可能拿到被污染或调度极差的 IP。

**标准修复方案**：
- 进入 Chrome / Edge 的 `设置 -> 隐私和安全 -> 安全 -> 高级`，将 **「使用安全 DNS」关闭**（或设为「跟随系统」且确保不启用内置加密直连），把域名解析权完整交还给代理内核统一接管；
- 同时在代理内核配置中**务必开启 `sniffer`（域名嗅探）**作为双保险，即便有第三方 App 硬编码了自有 DoH 或 IP 直连，内核依然能通过 TLS SNI 和 HTTP Host 还原出真实域名执行精准分流。

### 元凶 3：IP-CIDR 与 GEOIP 规则遗漏 `no-resolve` 引发的「提前本地解析」

这是进阶玩家自己手写分流规则时**最容易踩、也最难肉眼察觉的逻辑漏洞**。

假设你的规则列表顺序是这样写的（注意看顺序！）：

```yaml
rules:
  - DOMAIN-SUFFIX,openai.com,AI-Fixed
  - GEOIP,CN,DIRECT                # <--- 致命隐患：没有加 no-resolve！
  - IP-CIDR,192.168.0.0/16,DIRECT  # <--- 同样没有加 no-resolve！
  - DOMAIN-SUFFIX,github.com,Proxy
  - MATCH,Proxy
```

设想此时你访问 `github.com`（它在 `GEOIP,CN` 规则之后）：
1. 内核从上往下逐条匹配规则。第 1 条 `openai.com` 不匹配。
2. 来到第 2 条 `GEOIP,CN,DIRECT`。这是一条 **基于 IP 地址的规则**，但内核手里现在只有一个域名 `github.com`！
3. 因为你没有写 `no-resolve`，内核为了判断 `github.com` 到底是不是中国大陆 IP，**被迫停下来，立刻调用本地 DNS 去解析 `github.com` 的真实 IP！**
4. 于是，哪怕 `github.com` 最终还是会走代理，你的本机却在匹配规则的中途，结结实实地把海外域名发给本地 DNS 查了一遍——不仅瞬间造成 **DNS 泄露**、让 Fake-IP 的零延迟优势荡然无存，如果国内 DNS 返回了一个污染 IP，还可能直接把它误判进 `DIRECT`！

**铁律**：
- 只要规则文件里出现 **`IP-CIDR`、`IP-CIDR6`、`GEOIP`、`SRC-IP-CIDR` 以外的目标 IP 类规则**，除非你明确希望在此处强制触发本地 DNS 解析，否则**无脑在末尾加上 `,no-resolve`**（例如 `GEOIP,CN,DIRECT,no-resolve`、`IP-CIDR,192.168.0.0/16,DIRECT,no-resolve`）。
- 同时养成好习惯：把**所有域名类规则（`DOMAIN` / `DOMAIN-SUFFIX` / `GEOSITE`）尽量排在所有 IP 类规则之上**，只在规则表最底部收口处放置 `GEOIP,CN,DIRECT,no-resolve` 与 `MATCH,Proxy`。

---

## 五、经验证的防泄露 DNS 与 TUN 生产级配置模板

光讲原理不够，下面给出两套经过长期工程验证、可直接作为基础骨架套用的 **Mihomo（Clash Meta）** 与 **sing-box（v1.10+）** 防泄露核心配置。

### 1. Mihomo（Clash Verge Rev / Stash / Clash Meta）生产级防泄露模板

核心设计逻辑：
- `proxy-server-nameserver` 专门用来解析你订阅里机场节点的域名（避免鸡生蛋死锁）；
- `respect-rules: true` 让内核的 DNS 自身也严格遵循你的路由分流规则（国内域名走直连加密 DNS，海外域名不走国内 DNS）；
- 启用 `fake-ip` + 完整 `fake-ip-filter` + `sniffer` 域名嗅探；
- TUN 使用 `mixed` 栈 + `strict-route: true` + 内网/虚拟机网段排除。

```yaml
ipv6: false # 若所用机场未明确全链路支持 IPv6，保持 false 可彻底避免首包卡顿

dns:
  enable: true
  ipv6: false
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: true # 关键：让 DNS 查询遵循分流规则，彻底阻断海外域名走国内 DNS

  # 仅用于解析加密 DNS 域名本身（纯 IP 引导）
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29

  # 专门用于解析代理节点服务器域名（直连解析，防止节点域名无法解析导致死锁）
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 命中 DIRECT 规则的国内域名使用国内 DoH 解析，保证国内 CDN 精准就近调度
  direct-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 默认海外/兜底加密 DNS（在 respect-rules: true 下通过代理出站解析，绝不泄露给本地 ISP）
  nameserver:
    - https://cloudflare-dns.com/dns-query
    - https://dns.google/dns-query

  # 必须返回真实 IP 的白名单，防止内网、NTP、系统检测与游戏联机异常
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.home.arpa"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "captive.apple.com"
    - "time.*.com"
    - "time.*.gov"
    - "time.*.apple.com"
    - "ntp.*.com"
    - "*.ntp.org.cn"
    - "+.pool.ntp.org"
    - "stun.*.*"
    - "stun.*.*.*"
    - "+.stun.*.*"
    - "+.battlenet.com.cn"
    - "+.xboxlive.com"
    - "proxy.golang.org"

# 域名嗅探双保险：即便有程序绕过 Fake-IP 拿 IP 直连，仍能还原域名精准分流
sniffer:
  enable: true
  parse-pure-ip: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"

tun:
  enable: true
  stack: mixed # 桌面端首选：TCP 走系统内核栈，UDP 走 gVisor 用户态栈
  auto-route: true
  auto-detect-interface: true
  strict-route: true # 压制 Windows 多网卡路由/DNS 泄露
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  # 排除局域网、Docker 与常见企业内网私网段，避免开启 TUN 后内网失联
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - fc00::/7
```

### 2. sing-box（v1.10+）对应防泄露核心配置片段

在 sing-box 体系中，DNS 分流与 TUN 劫持高度显式化，必须确保 `route.rules` 最顶部拦截 `protocol: "dns"` 交给 `hijack-dns`，并把 `fakeip` 仅用于非国内域名查询：

```json
{
  "dns": {
    "servers": [
      {
        "tag": "dns-remote",
        "address": "https://1.1.1.1/dns-query",
        "detour": "Proxy"
      },
      {
        "tag": "dns-local",
        "address": "https://223.5.5.5/dns-query",
        "detour": "direct"
      },
      {
        "tag": "dns-fakeip",
        "address": "fakeip"
      }
    ],
    "rules": [
      {
        "outbound": "any",
        "server": "dns-local"
      },
      {
        "rule_set": "geosite-cn",
        "server": "dns-local"
      },
      {
        "query_type": ["A", "AAAA"],
        "server": "dns-fakeip"
      }
    ],
    "fakeip": {
      "enabled": true,
      "inet4_range": "198.18.0.0/15"
    },
    "independent_cache": true,
    "strategy": "ipv4_only"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed",
      "sniff": true,
      "sniff_override_destination": true,
      "route_exclude_address": [
        "192.168.0.0/16",
        "10.0.0.0/8",
        "172.16.0.0/12"
      ]
    }
  ],
  "route": {
    "rules": [
      {
        "protocol": "dns",
        "action": "hijack-dns"
      }
    ]
  }
}
```

---

## 六、高频环境冲突专项解药（五大重灾区）

日常开发与办公环境远比单机测试复杂。开启 TUN 后最常遇到的五类环境冲突，其底层根因与标准解药整理如下：

### 冲突 1：公司内网 VPN（Cisco AnyConnect / GlobalProtect / WireGuard / Tailscale）双开断网

- **现象**：连上公司 VPN 后海外网站全断，或者开了个人代理 TUN 后公司 OA、内部 GitLab、内网数据库全部超时。
- **根因**：两套软件各自创建了一张虚拟网卡，同时往系统路由表里硬塞默认路由与主 DNS，彼此覆盖抢权。
- **标准解法**：
  - **最稳妥的日常方案（零心智负担）**：上班连公司 VPN 期间，**关闭个人代理的 TUN 模式**，只保留「系统代理」配合浏览器扩展（SwitchyOmega / ZeroOmega）仅将海外开发文档和 AI 域名交给本地代理端口。公司 VPN 管全机内网三层流量，浏览器扩展管网页七层流量，两者井水不犯河水。
  - **必须双开 TUN 的进阶方案**：关闭代理客户端的 `strict-route`；查出公司内网所有网段（如 `10.x.0.0/16`）与公司私有 DNS 地址，将其写入 `route-exclude-address`；把公司内部域名后缀（如 `*.corp.example.com`）同时加入 `fake-ip-filter` 与 `DIRECT` 规则，且在 `nameserver-policy` 中指定公司内部域名走公司内网 DNS。

### 冲突 2：Windows WSL2 内部断网或 `apt / git / curl` 无法走宿主机代理

- **现象**：宿主机 Windows 开了 TUN 后，WSL2 Ubuntu 里彻底断网，或提示 `Temporary failure in name resolution`。
- **根因**：旧版 WSL2 默认使用 NAT 虚拟交换机模式（独立子网 `172.x.x.x`），宿主机 Wintun 开启 `strict-route` 后拦截了宿主机与 WSL2 虚拟交换机之间的回包与 DNS 转发。
- **标准解法（Windows 11 推荐）**：直接启用微软官方的 **WSL2 镜像网络模式（Mirrored Networking）**，让 WSL2 与 Windows 共享同一套网络接口和回环地址。在 `C:\Users\<你的用户名>\.wslconfig` 中写入：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

保存后在 PowerShell 执行 `wsl --shutdown` 重启 WSL2，不仅彻底消除 TUN 断网问题，连 WSL2 内部程序也能无缝复用宿主机的代理和 DNS 隧道。

### 冲突 3：VMware / VirtualBox / Docker Desktop 局域网与容器网络冲突

- **现象**：开启 TUN 后，宿主机连不上本地 VMware 虚拟机 SSH，或 Docker 容器拉镜像/宿主机访问容器端口超时。
- **标准解法**：
  - 确保 `10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16` 既写在 `route-exclude-address` 中，也作为带 `no-resolve` 的 `DIRECT` 规则排在规则表前列；
  - Windows 上若使用 Clash Verge Rev 等客户端，避免让 Wintun 与 VMware NAT 网卡互相抢占 DNS，必要时在客户端服务模式（Service Mode）下检查防火墙是否放行了内核进程。

### 冲突 4：游戏加速器（UU / 雷神 / 奇游）与代理软件互斥

- **现象**：开加速器后网页代理全部失效，或开代理 TUN 后游戏提示「网络初始化失败 / 反作弊拦截」。
- **根因**：绝大多数国内游戏加速器底层同样依赖 WFP 驱动、LSP 钩子或虚拟网卡劫持路由，两个虚拟网卡/驱动级接管软件同时抢同一台机器的网络栈必然互相打架。
- **标准解法**：**严禁同时开启代理 TUN 与游戏加速器**。打联机游戏需要开专业加速器时，先关掉代理的 TUN 模式（如果游戏期间还想顺手查网页攻略，可以只开代理的「系统代理」模式）。

### 冲突 5：IPv6 半通导致的「打开网页前先白屏卡顿 5–10 秒」

- **现象**：节点测速延迟只有 30 ms，但每次打开海外网站，浏览器左下角都要死死卡在「正在建立连接」或「等待响应」长达 5 到 10 秒，随后页面突然瞬间刷完。
- **根因**：你的家庭宽带分配了公网 IPv6 地址，浏览器遵循 RFC 8305（Happy Eyeballs）优先尝试 IPv6 建连；但你的代理节点、落地机或上游路由并不支持 IPv6（或者 IPv6 路径丢包极高），导致客户端干等 IPv6 连接超时后，才被迫回落到健康的 IPv4 路径。
- **标准解法**：除非你明确核实当前机场提供全链路原生 IPv6 转发，否则在代理客户端的核心配置与 DNS 配置中统一设为 **`ipv6: false`**（sing-box 中 DNS 设 `"strategy": "ipv4_only"`），这种诡异的 5 秒首包停顿通常会立刻消失。

---

## 七、全平台 CLI 诊断与排错命令速查表

遇到疑难杂症时，别再靠肉眼猜。打开终端，把下面五组命令按顺序敲一遍，每一行输出都会直接告诉你问题出在哪一层。

### 1. 绕过系统代理与 TUN，直测代理端口是否健康（最关键的一步）

```bash
# macOS / Linux（将 7897 替换为你客户端实际的 HTTP/Mixed 监听端口）
curl -v -x http://127.0.0.1:7897 --connect-timeout 5 https://cp.cloudflare.com/generate_204

# Windows PowerShell（务必使用 curl.exe，不要用 PowerShell 内置别名 curl）
curl.exe -v -x http://127.0.0.1:7897 --connect-timeout 5 https://cp.cloudflare.com/generate_204
```

**判读树**：
- 返回 `HTTP/1.1 204 No Content` 或 `HTTP/2 204` -> **节点与代理内核完全正常！** 立刻转向排查系统代理、浏览器 DoH、DNS 缓存或 TUN 路由表。
- 返回 `Connection refused` -> 本地监听端口填错，或代理内核根本没启动成功。
- 卡死在 `TLS handshake` 或返回 `Operation timed out` -> 查系统时钟同步、更新订阅、更换节点，无需折腾浏览器。

### 2. 检查当前域名解析是否命中 Fake-IP 与是否存在污染

```bash
# 全平台通用：观察返回的 Address 是 198.18.x.x（Fake-IP）还是公网真实 IP
nslookup www.google.com

# macOS / Linux 若装有 dig，可直接查看响应耗时与上游 DNS 服务器地址
dig www.google.com
```

**判读树**：
- 开启 TUN + Fake-IP 时，正常应瞬间（`0–2 ms`）返回 `198.18.x.x`；如果返回了奇怪的国外冷门 IP 或 Facebook/Twitter 错位 IP，说明流量绕过了 TUN DNS 劫持并遭遇了本地 DNS 污染（立刻检查 Windows SMHNR 或网卡 DNS 设置）。

### 3. 检查操作系统路由表（排查 TUN 是否真正接管或与 VPN 撞车）

```bash
# Windows（检查 0.0.0.0 或 0.0.0.0/1 路由的接口与跃点数 Metric）
route print -4

# macOS（查看 utun 接口是否接管默认路由）
netstat -rn -f inet | head -n 30

# Linux（查看策略路由与 tun 接口）
ip route show table all | head -n 40
```

如果你在路由表里同时看到了两张不同的虚拟网卡（例如 `utun3` 和 `utun4`，或者 `Meta` Wintun 和 `Cisco AnyConnect`）都在抢 `0.0.0.0/1` 或默认路由，冲突根源就已经水落石出。

### 4. 一键清理操作系统与浏览器 DNS 缓存

修改完 DNS 配置、关闭浏览器安全 DNS 或切换 Fake-IP / Redir-Host 模式后，**必须清理缓存**，否则操作系统和浏览器还会抱着旧的污染 IP 或失效 Fake-IP 死磕好几分钟：

```bash
# Windows（PowerShell / CMD）
ipconfig /flushdns

# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder

# Linux (systemd-resolved)
sudo resolvectl flush-caches
```

浏览器端额外一步：在 Chrome / Edge 地址栏输入 `chrome://net-internals/#dns`（或 `edge://net-internals/#dns`），点击 **Clear host cache**，再切到左侧 `Sockets` 点击 **Flush socket pools** 断开残留长连接。

### 5. 完整 DNS 泄露在线复核方法

完成上述配置与清缓存后，打开无痕窗口访问 `https://ipleak.net` 或 `https://browserleaks.com/dns`，重点核对两处：
1. **Your IP addresses**：显示为你所选代理节点的出口 IP（若开启了规则分流，测试站本身需命中代理组）；
2. **DNS Address detection**：列表中出现的 DNS 服务器应当全部归属于海外出口地区、Cloudflare / Google 等你在配置里指定的海外加密解析器，**不应出现任何中国大陆本地宽带运营商（电信/联通/移动）的 DNS 节点**。

遇到网络故障时，保持「先测端口通不通 -> 再看日志进没进 -> 最后查 DNS 和路由表」的工程节奏，不仅能省下反复重装软件的冤枉时间，也能让你在 Windows、macOS、Linux 与移动端之间游刃有余地掌控整条通信链路。

---

## 八、深度排障剧本：六种高频「诡异症状」的逐层定位与根治

掌握了底层原理和诊断命令后，在实际排障中你会反复遇到六类看似玄学、实则规律极强的「诡异症状」。下面直接按「现象 -> 底层机理 -> 标准根治」拆解成六份排障剧本，遇到类似情况可直接对号入座。

### 剧本 1：海外网站飞快，但国内电商、网银、微信图片或视频突然变得奇慢

- **典型现象**：开启代理规则模式后，刷海外技术文档行云流水，但打开国内购物网站图片裂开、刷国内视频起播转圈、连国内游戏延迟暴涨。
- **底层机理**：绝大多数情况并不是国内宽带坏了，而是**国内域名的 DNS 解析走偏了**。在规则模式下，如果配置文件没有单独设置 `direct-nameserver`（或 `nameserver-policy`）让国内域名走本地加密 DNS（阿里 `223.5.5.5` / 腾讯 `119.29.29.29`），而是把所有域名一股脑丢给了海外 `1.1.1.1` 或 `8.8.8.8`（甚至通过海外落地节点去解析国内域名），国内大型 CDN 看到发起查询的 DNS 出口位于美国或新加坡，就会把你调度到海外边缘节点甚至跨网绕路节点——你人在国内，数据却先绕道太平洋再回国内，速度自然断崖暴跌。另一种常见原因是国内常用域名被漏出直连规则集，误命中了末尾 `MATCH,Proxy` 兜底规则。
- **标准根治**：
  1. 在客户端连接日志里搜索变慢的国内域名，先确认它走的是 `DIRECT` 还是误走了代理；
  2. 如果确认走的是 `DIRECT` 却依然慢，立即核对 DNS 配置是否已按前文第五节开启 `respect-rules: true` 并正确配置 `direct-nameserver`（国内 DoH）；
  3. 清理系统与浏览器 DNS 缓存后重新访问验证。

### 剧本 2：开启 TUN 后系统托盘显示「无 Internet 访问」（小地球图标），但浏览器明明能上网

- **典型现象**：Windows 右下角网络图标突然变成断网小地球，部分微软商店应用、Office 365 同步或 OneDrive 直接罢工提示离线，但 Chrome 刷网页却完全正常。
- **底层机理**：Windows 依赖 **NCSI（Network Connectivity Status Indicator）** 机制定期向 `www.msftconnecttest.com` 与 `dns.msftncsi.com` 发起明文探测，判断当前电脑是否连上了互联网。如果这两个域名没有被放进 `fake-ip-filter`，系统拿到的是 `198.18.x.x` 虚拟地址，或者探测请求被代理规则异常拦截、超时，Windows 就会判定网络处于受限/离线状态，进而导致所有强依赖系统网络状态 API 的微软系应用主动停止联网。macOS 上对应的是 `captive.apple.com` 门户探测。
- **标准根治**：
  1. 检查 `fake-ip-filter` 是否已完整包含 `+.msftconnecttest.com`、`+.msftncsi.com` 与 `captive.apple.com`；
  2. 在路由规则中将这些系统连通性探测域名明确设为 `DIRECT`；
  3. 断开并重连一次网络或重启客户端 TUN 服务，小地球图标即会恢复正常。

### 剧本 3：电脑休眠唤醒或重启代理客户端后，旧标签页全死，开无痕窗口却秒开

- **典型现象**：笔记本合盖休眠再打开，或者刚刚点了一下「重启核心 / 更新订阅」，原来开着的网页全部报 `ERR_CONNECTION_RESET` 或一直转圈，但新开一个无痕窗口访问同一个网站却丝滑如常。
- **底层机理**：这是 **Fake-IP 内存映射表生命周期** 与 **浏览器连接池复用** 撞车导致的经典现象。代理内核重启时，内存里原有的 `198.18.0.x -> 域名` 映射表会被清空并从头重新分配；但浏览器里已经打开的页面不仅缓存了旧的 `198.18.0.42` DNS 记录，还试图复用挂在旧虚拟地址上的 HTTP/2 或 HTTP/3（QUIC）长连接。内核收到发往过期映射或错误映射地址的数据包时，只能直接丢弃或重置连接。
- **标准根治**：
  1. 开启内核自带的 Fake-IP 持久化选项（Mihomo 中的 `profile: { store-fake-ip: true }`，sing-box 中的 `experimental.cache_file.store_fakeip: true`），让内核重启后能从本地缓存文件无缝恢复之前的映射关系；
  2. 遇到旧页面卡死时，直接在浏览器地址栏访问 `chrome://net-internals/#sockets` 点击 **Flush socket pools**，或在客户端里清理一次连接即可瞬间恢复。

### 剧本 4：网页和视频一切正常，但语音通话、远程桌面或联机游戏单向无声/频繁掉线

- **典型现象**：网页浏览丝滑，但一开 Telegram 语音、Discord 语音频道、Zoom/Teams 会议或 P2P 联机游戏，要么对方听不到声音，要么连接几秒钟就自动断开。
- **底层机理**：语音、实时视频与绝大多数联机游戏走的是 **UDP 协议** 并且强依赖 **STUN/TURN NAT 穿透**。故障通常卡在三个环节之一：
  1. 订阅里的节点配置没有开启 `udp: true`，或者中转入口对 UDP 流量施加了严苛丢包限制；
  2. 在 System Proxy 模式下运行，UDP 流量压根没进代理通道，直接走本地高丢包直连出去了；
  3. 开启了 TUN 模式，但 `stun.*` 域名没有放进 `fake-ip-filter`，或者落地节点本身的 NAT 类型过于严格（Symmetric NAT），导致 P2P 打洞失败。
- **标准根治**：
  1. 需要代理 UDP 业务时，必须使用 **TUN 模式**（且推荐 `mixed` 或 `gvisor` 栈）；
  2. 在客户端节点列表确认该节点启用了 UDP 转发，并用实时连接日志过滤 `UDP` 流量，确认语音数据包确实走了健康节点；
  3. 确保 `fake-ip-filter` 包含常见 `stun.*` 域名。

### 剧本 5：macOS 异常退出客户端或系统崩溃后，彻底断网且关掉软件也恢复不了

- **典型现象**：代理客户端闪退或强制杀进程后，整个电脑连国内百度和路由器后台都打不开了，Wi-Fi 图标明明显示已连接，却任何网页都提示无法连接代理服务器。
- **底层机理**：客户端在正常退出时会自动执行清理钩子——把系统代理改回「关闭」、把网卡 DNS 还原为 DHCP 自动获取、并销毁 `utun` 路由。如果进程被 `kill -9` 强杀或异常崩溃，清理钩子没机会运行，操作系统就会永久卡死在「指向一个已经不存在的 `127.0.0.1:7897` 系统代理」或「指向失效的 `198.18.0.2` 虚拟 DNS」的残局里。Windows 上同理会出现浏览器提示 `ERR_PROXY_CONNECTION_FAILED`。
- **标准根治**：
  - **最快解法**：重新正常启动一次代理客户端，再通过菜单栏点击正常的「退出（Quit）」，让它把系统代理和 DNS 干净还原；
  - **手动兜底清理**：
    - Windows：打开「设置 -> 网络和 Internet -> 代理 -> 手动设置代理」，把「使用代理服务器」开关手动关掉，并检查网卡 IPv4 属性里的 DNS 是否恢复为自动获取；
    - macOS：打开「系统设置 -> 网络 -> 当前 Wi-Fi/以太网 -> 详细信息」，在「代理」标签关闭所有勾选，在「DNS」标签清空残留的 `198.18.0.2` 或 `127.0.0.1` 地址即可瞬间恢复全网连通。

### 剧本 6：浏览器扩展（SwitchyOmega / ZeroOmega）与系统代理、TUN 三重叠加引发的隐形冲突

- **典型现象**：明明已经把客户端切到了「直连模式」或者关了系统代理，Chrome 里依然顽固地走旧规则甚至报代理连接失败；或者开了 TUN 模式后，Chrome 的请求在连接日志里反复绕圈、延迟莫名翻倍。
- **底层机理**：很多用户早期装过 SwitchyOmega / ZeroOmega，后来换用带 TUN 模式的现代客户端时忘了把扩展切回「系统代理」或停用。当浏览器扩展硬指定把流量发给某个旧端口（比如以前用的 `7890`，而新客户端开在 `7897`）时，浏览器就会彻底无视系统的真实配置；如果扩展和 TUN 同时接管，还会造成额外的本地环回解析与规则二次判定混乱。
- **标准根治**：记住一条简洁的排他原则——**在同一台电脑上，只保留唯一一个流量接管指挥官**：
  - 开了 **TUN 模式**：停用浏览器代理扩展，且在客户端里通常无需再同时勾选系统代理；
  - 办公连公司 VPN 只用 **System Proxy + 浏览器扩展**：确保彻底关闭 TUN 模式，并核对扩展里配置的代理端口与当前运行客户端的监听端口完全一致。

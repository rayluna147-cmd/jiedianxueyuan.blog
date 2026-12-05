---
title: "Linux 机场与代理完全指南：systemd 守护进程、TUN 与 nftables/TProxy 透明网关、CLI/Docker 代理与 DNS 排障"
description: "面向 Ubuntu、Debian、Arch、Fedora 桌面与无头服务器的 Linux 代理工程实践，详解 Clash Verge Rev 桌面部署、Mihomo 与 sing-box 的最小权限 systemd 守护服务、TUN 与 nftables/TProxy 透明网关架构、CLI/APT/Docker/Git 代理配置及 systemd-resolved DNS 避坑。"
routePath: "/platform/linux/"
section: "platform"
sectionLabel: "系统教程"
articleType: "TechArticle"
answerFirst: "Linux 桌面发行版（Ubuntu/Arch/Fedora）直接安装 Clash Verge Rev 即可兼顾桌面系统代理与一键 TUN；无头服务器、WSL2 与开发工作站则应部署 Mihomo 或 sing-box 原生二进制，通过 systemd 配合 CAP_NET_ADMIN 最小权限托管，并用 SSH 端口转发安全访问 Metacubexd 面板。远程服务器优先使用环境变量、APT/Docker/Git 局部代理防 SSH 失联，局域网透明网关则在 TUN 与 nftables TProxy 之间按性能与维护成本做取舍。"
keyTakeaways:
  - "无头 Linux 服务器不要在 tmux/screen 里裸跑代理二进制，应编写标准 systemd 服务单元，启用 `Restart=on-failure`、`LimitNOFILE=1048576` 与 `AmbientCapabilities=CAP_NET_ADMIN` 最小提权，并在自动更新订阅脚本里加入 `-t` 语法预检与失败回滚。"
  - "远程 VPS 或内网开发机开启 TUN（尤其 `auto-route` / `strict-route`）前，必须把 SSH 管理来源网段写进 `route-exclude-address` 或策略路由表，否则非对称路由回包进虚拟网卡会瞬间踢断 SSH。"
  - "Shell 环境变量（`http_proxy`/`https_proxy`/`ALL_PROXY`）、`sudo apt`、`dockerd` 拉镜像、容器内部构建以及 `git` SSH 协议各自读取完全不同的代理配置，不能指望一个 `export` 通吃全局。"
  - "Ubuntu/Debian 默认由 `systemd-resolved` 占用 `127.0.0.53:53`，代理核心内置 DNS 监听必须避开 53 端口（如改用 `127.0.0.1:1053`），靠 TUN `dns-hijack` 或清晰的 upstream 链路接管，严防本地解析死循环。"
  - "搭建局域网透明网关（旁路由）时，TUN 胜在跨发行版配置统一、维护省心，而 `nftables` + TProxy 省去一次用户态/内核态拷贝、吞吐上限更高且保留原始源 IP，适合高并发千兆/万兆环境。"
keywords:
  - "Linux 机场教程"
  - "Linux 代理配置"
  - "Mihomo systemd"
  - "sing-box Linux"
  - "Linux TUN 模式"
  - "nftables TProxy 透明代理"
  - "Docker 代理配置"
  - "systemd-resolved DNS 冲突"
updatedAt: "2026-12-05"
readingMinutes: 35
wordCountTarget: "10000+"
faq:
  - question: "无头 Linux 服务器没有浏览器，怎么安全拉取、校验并定时更新机场订阅？"
    answer: "用 `curl -fsSL -A 'clash.meta'` 将订阅下载到临时文件（如 `/etc/mihomo/config.yaml.new`），先运行 `/usr/local/bin/mihomo -t -f /etc/mihomo/config.yaml.new -d /etc/mihomo` 做完整语法与规则校验；只有校验返回 0 时才原子替换正式配置并执行 `systemctl reload mihomo`，失败则保留旧配置不中断服务。配合 `systemd.timer` 每 24 小时执行一次即可。"
  - question: "为什么我在终端 `export https_proxy` 之后，`sudo apt update`、`docker pull` 和 `git clone git@github.com:...` 依然走直连或超时？"
    answer: "因为三者压根不读当前 Shell 的环境变量：`sudo` 默认出于安全策略会清空环境（除非用 `sudo -E` 或写入 `/etc/apt/apt.conf.d/99proxy.conf`）；`docker pull` 由后台 `dockerd` 守护进程执行，必须通过 `/etc/systemd/system/docker.service.d/http-proxy.conf` 注入环境；而 `git@github.com` 走的是 SSH 22 端口而非 HTTPS，需要在 `~/.ssh/config` 中配置 `ProxyCommand` 经由 `nc` 或 `socat` 走本地 SOCKS5/HTTP 代理。"
  - question: "在远程 Linux 服务器上开启 TUN 模式后，SSH 突然卡死再也连不上了，原因是什么？"
    answer: "这是典型的非对称路由（Asymmetric Routing）导致的管理失联。客户端发起 SSH 连接时数据包从物理网卡 `eth0` 进入服务器，但服务器开启 TUN 的 `auto-route` 后，默认路由表把所有出站流量（包括 SSH 的回包）都塞进了虚拟网卡 `tun0` 并送往远端代理节点，结果客户端永远收不到来自原始服务器 IP 的回包。修复原则是：在开启 TUN 前通过 `route-exclude-address` 排除管理网段，或用 `ip rule` 为入站物理接口绑定独立回包路由表；生产级远程主机通常更建议保留局部应用代理而非全局 TUN。"
  - question: "Ubuntu 上运行 Mihomo 或 sing-box 时报 `bind: address already in use`（53 端口冲突）怎么处理？"
    answer: "Ubuntu 与较新 Debian 默认启用了 `systemd-resolved` 的存根解析器，它固定监听在 `127.0.0.53:53`。不要粗暴卸载或盲目干掉 `systemd-resolved`，更稳妥的做法是让 Mihomo/sing-box 的内置 DNS 监听在高位端口（例如 `127.0.0.1:1053` 或 `0.0.0.0:1053`），启用 TUN 后由 `dns-hijack: ['any:53']` 自动拦截并转发外部 DNS 请求，或者在 `resolved.conf` 中关闭存根监听后再交由代理核心独占 53 端口。"
  - question: "TUN 模式和 nftables TProxy 透明代理在 Linux 旁路由上应该怎么选？"
    answer: "如果你是单机开发机、WSL2 或普通家庭千兆宽带旁路由，优先用 TUN 模式——Mihomo 和 sing-box 已经把路由表和 DNS 劫持封装得很完善，排查门槛低；如果你在软路由上追求极低 CPU 占用、跑满 2.5G/万兆局域网吞吐，或者不想因为虚拟网卡 MTU 与内核协议栈二次封装影响 UDP/游戏转发，那么直接写 `nftables` + TProxy（基于 `fwmark` 与 `socket transparent 1`）是更硬核、也更高效的方案。"
references:
  - label: "Mihomo (Clash.Meta) 官方文档"
    note: "Linux 二进制部署、TUN 路由栈、DNS 分流与外部控制 API 规范。"
    url: "https://wiki.metacubex.one/"
  - label: "sing-box Linux 官方包管理与守护部署文档"
    note: "包含 Debian/Ubuntu/Arch 官方仓库安装、systemd 单元模板与 TUN/TProxy 路由说明。"
    url: "https://sing-box.sagernet.org/installation/package-manager/"
  - label: "Docker 官方文档 - 配置守护进程 HTTP/HTTPS 代理"
    note: "说明 systemd drop-in 为 dockerd 配置代理及与容器运行态代理的区别。"
    url: "https://docs.docker.com/engine/daemon/proxy/"
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/sing-box/"
  - "/guides/subscription-and-import/"
  - "/troubleshooting/dns-and-tun-guide/"
  - "/airport/ranking/"
  - "/platform/ios/"
featuredOnHome: false
homeOrder: 99
---

Linux 世界里的代理配置，和 Windows、macOS 完全不是一回事。在消费级桌面系统里，操作系统会帮你兜底系统代理面板、GUI 弹窗授权和基础路由切换；到了 Linux，无论是 Ubuntu Desktop、Arch Linux 工作站，还是机房里一台没有显示器的 Debian 无头服务器，底层网络栈全部赤裸裸地摆在你面前——环境变量大小写不统一、`sudo` 清空环境、`dockerd` 自成体系、`systemd-resolved` 占着 53 端口、开启 TUN 一不小心就把自己关在 SSH 门外。

但反过来说，一旦摸清了 Linux 网络栈的边界，Linux 也是所有操作系统里代理运行最稳定、资源开销最低、自动化能力最强的平台。一台 512MB 内存的小主机跑着 `systemd` 托管的 Mihomo 或 sing-box，挂上一年不重启、内存纹丝不动，是家常便饭。

这篇指南按实际工程场景把 Linux 代理拆成两条主线——**桌面发行版**与**无头服务器/透明网关**，把守护进程最小权限部署、TUN 与 `nftables` TProxy 的底层差异、CLI/APT/Docker/Git 全家桶代理配置，以及 `systemd-resolved` DNS 排障一次讲透。

---

## 一、先定路线：Linux 桌面端 vs 无头服务器的部署选型

在敲第一条命令之前，先明确你手里这台 Linux 机器的角色，不同角色对应完全不同的架构选型：

| 使用场景 | 推荐核心 / 客户端 | 流量接管方式 | 管理方式 | 核心注意事项 |
| :--- | :--- | :--- | :--- | :--- |
| **Ubuntu / Fedora / Arch 个人桌面机** | [Clash Verge Rev](/clients/clash-verge/) 或原生 sing-box | 桌面系统代理 + 按需开启 TUN | 图形界面（GUI） | 关注 Wayland 渲染兼容与系统服务模式提权 |
| **无头开发机 / WSL2 / 远程 VPS** | Mihomo 或 [sing-box](/clients/sing-box/) 二进制 + `systemd` | **优先局部代理**（Shell / Docker / Git / APT） | SSH 端口转发 + Web 面板 | 切忌裸开无保护的 TUN 导致 SSH 失联；控制端口严禁绑定 `0.0.0.0` |
| **家庭/办公局域网透明网关（旁路由）** | Mihomo 或 sing-box + `systemd` | **TUN 模式** 或 **nftables + TProxy** | 内网 Web 面板（Metacubexd） | 必须开启 `ip_forward`、处理防火墙放行与 DHCP 网关下发 |

### 1. Linux 桌面发行版的省心方案（Ubuntu / Debian / Arch）

如果你在日常办公笔记本或台式机上跑 Ubuntu Desktop（GNOME）、Kubuntu/Fedora（KDE Plasma）或者 Arch Linux，完全没必要纯手写命令行脚本。直接安装开源的 **Clash Verge Rev** 是目前综合体验最顺手的方案：

- **Ubuntu / Debian**：从官方 GitHub Releases 下载对应的 `.deb` 安装包，执行 `sudo apt install ./Clash.Verge_*.deb` 自动补齐依赖（`libwebkit2gtk`、`libayatana-appindicator3` 等）。
- **Arch Linux / Manjaro**：直接通过 AUR 助手安装二进制预编译包，例如 `yay -S clash-verge-rev-bin` 或 `paru -S clash-verge-rev-bin`，省去本地编译 Rust/Tauri 的漫长等待。
- **桌面环境系统代理联动**：Clash Verge Rev 开启「系统代理」时，底层会自动调用 GNOME 的 `gsettings set org.gnome.system.proxy` 或 KDE 的 `kwriteconfig5`/`kwriteconfig6` 写入桌面代理设置，Chrome、Firefox、VS Code 等图形软件立刻生效。
- **桌面端开启 TUN 的服务模式**：点击界面里的「服务模式（Service Mode）」安装后台提权服务后，就能一键切换 TUN 虚拟网卡，让终端里的 `curl`、`git`、Python 脚本自动走分流。如果你平时使用 Wayland 会话遇到托盘图标丢失，确保系统已安装对应桌面的 AppIndicator 扩展（GNOME 下安装 `gnome-shell-extension-appindicator`）。

### 2. 为什么无头服务器一定要用原生二进制 + systemd

在无显示器、无桌面环境的服务器或构建机上，装图形客户端既浪费内存又多出一堆 GUI 依赖。直接拉取 **Mihomo（原 Clash.Meta）** 或 **sing-box** 静态编译的单个二进制文件，配合 Linux 原生的 `systemd` 做进程守护，具备四个不可替代的工程优势：

1. **零额外依赖**：单文件直接运行，不污染系统 Python/Node/GTK 环境。
2. **故障自愈与日志归档**：进程异常退出后由 `systemd` 自动拉起，所有运行日志统一接入 `journald`，随时用 `journalctl` 按时间窗口回溯。
3. **细粒度权限收敛**：不必给整个代理进程完整 `root` 权限，仅下发 `CAP_NET_ADMIN` 等必要内核能力（Linux Capabilities）。
4. **自动化运维友好**：配合 `systemd.timer` 可以实现「定时拉取订阅 -> 语法预检 -> 原子替换 -> 热重载 -> 失败自动回滚」的闭环，彻底告别半夜配置更新挂掉导致全机断网。

---

## 二、无头 Linux 工程部署：Mihomo 与 sing-box 的 systemd 守护实战

下面以目前最主流的 **Mihomo** 和 **sing-box** 为例，给出可以直接上生产的最小权限部署方案。

### 1. Mihomo 二进制与最小权限 systemd 单元

首先创建专用的无登录权限系统用户（避免以 root 身份跑网络监听服务）和配置目录：

```bash
sudo useradd --system --no-create-home --shell /usr/sbin/nologin mihomo
sudo mkdir -p /etc/mihomo /var/lib/mihomo
sudo chown -R mihomo:mihomo /etc/mihomo /var/lib/mihomo
```

从 Mihomo 官方 Releases 下载对应架构的压缩包（老旧 CPU 或虚拟化宿主选 `linux-amd64-compatible`，较新 x86_64 CPU 可选 `v3`，树莓派/ARM 服务器选 `linux-arm64`），解压并安装到 `/usr/local/bin/mihomo`：

```bash
gunzip mihomo-linux-amd64-compatible-*.gz
sudo install -m 755 mihomo-linux-amd64-compatible-* /usr/local/bin/mihomo
/usr/local/bin/mihomo -v
```

接着拉取机场提供的 Clash/Mihomo YAML 订阅（关于 User-Agent 识别与格式差异，可参考[订阅链接原理与格式指南](/guides/subscription-and-import/)；若需挑选稳定支持 Mihomo YAML 与现代协议的线路，可对照[机场榜单](/airport/ranking/)或[品牌档案](/brands/)中的光年梯、极连云、速界、快狸等服务商特性）：

```bash
sudo -u mihomo curl -fsSL -A "clash.meta" \
  -o /etc/mihomo/config.yaml \
  "https://your-provider-domain/api/v1/client/subscribe?token=YOUR_TOKEN"

# 关键一步：启动前务必做完整配置预检
sudo -u mihomo /usr/local/bin/mihomo -t -d /etc/mihomo
```

如果终端输出 `configuration file /etc/mihomo/config.yaml test is successful`，就可以编写 `/etc/systemd/system/mihomo.service`：

```ini
[Unit]
Description=Mihomo (Clash.Meta) Proxy Daemon
Documentation=https://wiki.metacubex.one/
After=network-online.target nss-lookup.target
Wants=network-online.target

[Service]
Type=simple
User=mihomo
Group=mihomo
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
LimitNOFILE=1048576

# 仅授予创建 TUN 网卡、绑定低位端口及原始套接字所需能力
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW

# 基础沙盒加固
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=/etc/mihomo /var/lib/mihomo
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

重载并启动服务：

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mihomo
sudo systemctl status mihomo --no-pager
```

### 2. sing-box 官方源安装与 systemd 托管

如果你更偏好统一现代内核与极低内存占用，**sing-box** 官方直接维护了 Debian/Ubuntu（APT）与 Arch（AUR / 官方仓库）的软件包，免去了手动追踪二进制更新的麻烦。在 Debian/Ubuntu 上，只需添加官方签名密钥与软件源后执行 `sudo apt install sing-box`；在 Arch Linux 上直接 `sudo pacman -S sing-box`。

官方包会自动创建 `/etc/systemd/system/sing-box.service` 与 `/etc/sing-box/config.json`。部署完配置后，同样先跑一次语法校验再启动：

```bash
sudo sing-box check -c /etc/sing-box/config.json
sudo systemctl enable --now sing-box
```

需要注意的是，如果你要让 sing-box 配合 TUN 或 TProxy 运行，可以通过 `sudo systemctl edit sing-box` 写入 drop-in 覆盖文件，补充 `LimitNOFILE=1048576` 与 `AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW`，不要直接修改 `/usr/lib/systemd/system/sing-box.service`，防止下次 `apt upgrade` 覆盖你的定制项。

### 3. 安全远程管理：用 SSH 端口转发接管 Web 面板

无头服务器跑起来之后，怎么切节点、看实时连接和测速？**绝对不要把 `external-controller` 绑定到 `0.0.0.0:9090` 暴露在公网上**——哪怕设了 `secret`，明文 HTTP API 暴露在公网扫描器面前也是极大的安全隐患。

正确做法是在 `config.yaml` 中严格限定本机回环监听并设置高强度密钥：

```yaml
external-controller: 127.0.0.1:9090
secret: "ReplaceWithALongRandomString32Chars+"
```

需要切换节点或看日志时，在你的本地电脑（Windows/macOS/Linux）开一条 SSH 本地端口转发隧道：

```bash
ssh -N -L 19090:127.0.0.1:9090 user@your-linux-server
```

然后在本地浏览器打开 Metacubexd（或本地静态托管的面板页面），把后端地址填成 `http://127.0.0.1:19090`，填上 `secret`，所有管理流量全程走 SSH 加密通道，服务器端防火墙一个多余端口都不用开。

### 4. 带预检与回滚的原子订阅更新脚本（systemd.timer）

机场中转 IP 和端口会不定期调整，但直接用 `cron` 跑一条 `curl -o /etc/mihomo/config.yaml && systemctl restart mihomo` 是非常危险的——一旦某次机场订阅域名临时返回了 Cloudflare 502 错误页面，这条命令会把 HTML 报错页直接覆盖掉你的正式配置，随后重启失败，整台机器彻底失联。

下面是一段生产级的安全更新脚本 `/usr/local/bin/update-mihomo-sub.sh`：

```bash
#!/usr/bin/env bash
set -euo pipefail

SUB_URL="https://your-provider-domain/sub-link"
CONF_DIR="/etc/mihomo"
CONF_FILE="${CONF_DIR}/config.yaml"
TMP_FILE="${CONF_DIR}/config.yaml.tmp"
BAK_FILE="${CONF_DIR}/config.yaml.bak"

# 1. 拉取到临时文件（如默认域名受限，可加 -x http://127.0.0.1:7890 经由当前代理更新）
curl -fsSL --connect-timeout 15 --max-time 30 \
  -A "clash.meta" \
  -o "${TMP_FILE}" \
  "${SUB_URL}"

# 2. 强制覆盖本地控制端口与密钥，防止订阅覆写导致面板失联
# 若需要注入自定义覆写规则，可在此处用 yq 合并本地 patch.yaml

# 3. 语法与规则完整预检，不通过直接退出并清理临时文件
if ! /usr/local/bin/mihomo -t -f "${TMP_FILE}" -d "${CONF_DIR}"; then
  echo "[ERROR] Subscription config validation failed, keeping current config." >&2
  rm -f "${TMP_FILE}"
  exit 1
fi

# 4. 备份旧配置并原子替换，触发热重载
cp -f "${CONF_FILE}" "${BAK_FILE}" 2>/dev/null || true
chown mihomo:mihomo "${TMP_FILE}"
mv -f "${TMP_FILE}" "${CONF_FILE}"
systemctl reload mihomo
echo "[OK] Mihomo subscription updated and reloaded."
```

把它配合 `systemd.timer` 设为每天凌晨执行一次，既能保持节点常新，又绝不会因为一次网络抖动把正在运行的服务干趴。

---

## 三、CLI 环境变量与高频开发工具代理全解（APT / Docker / Git）

在远程 Linux 服务器上，**90% 的场景其实不需要开全局 TUN**。只要把常用命令行和守护进程的局部代理配清楚，既能让 `curl`、`git`、`docker pull`、`pip`、`go get` 丝滑拉取海外资源，又完全不会干扰 SSH 入口、Web 业务端口和宿主机防火墙。

### 1. Shell 环境变量的坑：大小写敏感与 `sudo` 清洗

Linux 下的命令行工具对代理环境变量的大小写并没有统一标准：`curl` 和 `git` 优先读小写 `http_proxy` / `https_proxy`，而某些 Go/Python 库或老版本 `wget` 只认大写 `HTTP_PROXY` / `HTTPS_PROXY`；至于 `no_proxy`，不同客户端对通配符和 CIDR 网段的支持也五花八门。

最稳妥的做法是在 `~/.bashrc` 或 `~/.zshrc` 里写入一对大小写全覆盖的开关函数：

```bash
proxy_on() {
  local host="127.0.0.1"
  local port="7890"
  export http_proxy="http://${host}:${port}"
  export https_proxy="http://${host}:${port}"
  export all_proxy="socks5h://${host}:${port}"
  export HTTP_PROXY="${http_proxy}"
  export HTTPS_PROXY="${https_proxy}"
  export ALL_PROXY="${all_proxy}"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
  export NO_PROXY="${no_proxy}"
  echo "Proxy enabled -> ${http_proxy}"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Proxy disabled"
}
```

这里有两个老手才知道的细节：
- `all_proxy` 使用 `socks5h://` 而不是 `socks5://`：多出来的那个 **`h`** 代表「由代理端解析域名（Remote DNS）」，避免本地 DNS 污染导致 `curl` 在连接前就把海外域名解析成错误 IP。
- 执行 `sudo` 命令时，`sudoers` 默认开启 `env_reset` 会清掉你刚 `export` 的代理变量。临时让 `sudo` 继承当前代理，可以加 `-E` 参数（如 `sudo -E apt update`）；或者在 `/etc/sudoers.d/proxy` 中使用 `Defaults env_keep += "http_proxy https_proxy all_proxy no_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY NO_PROXY"`。

### 2. APT / DNF / Pacman 包管理器代理

Debian/Ubuntu 系统平时换国内镜像源（清华、中科大、阿里云）直连速度其实最快，但遇到拉取 Docker 官方源、NVIDIA CUDA 源或海外 PPA 仓库时经常超时。给 APT 单独配代理，只需写入 `/etc/apt/apt.conf.d/99proxy.conf`：

```text
Acquire::http::Proxy "http://127.0.0.1:7890/";
Acquire::https::Proxy "http://127.0.0.1:7890/";
```

如果你只想让特定海外仓库走代理、国内镜像继续直连，APT 还支持按域名精细指定：

```text
Acquire::http::Proxy::mirrors.tuna.tsinghua.edu.cn "DIRECT";
Acquire::https::Proxy::mirrors.tuna.tsinghua.edu.cn "DIRECT";
```

RHEL / Fedora 的 `dnf` 则直接在 `/etc/dnf/dnf.conf` 的 `[main]` 段追加 `proxy=http://127.0.0.1:7890` 即可。

### 3. Docker 代理的三层隔离：拉镜像、容器运行与镜像构建

Docker 是 Linux 开发者最容易被代理折磨的地方，因为它实际上有**三套相互独立的网络上下文**：

**第一层：`docker pull`（由后台 `dockerd` 守护进程发起）**
`dockerd` 根本看不到你终端里的 `export`。必须通过 systemd drop-in 为它注入环境变量：

```bash
sudo mkdir -p /etc/systemd/system/docker.service.d
sudo tee /etc/systemd/system/docker.service.d/http-proxy.conf > /dev/null <<'EOF'
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,docker.mirrors.ustc.edu.cn"
EOF

sudo systemctl daemon-reload
sudo systemctl restart docker
# 验证环境变量是否已被守护进程加载
sudo systemctl show --property=Environment docker
```

**第二层：容器内部访问外网与 `docker build` 构建阶段**
给 `dockerd` 配完代理后，`docker pull` 飞快了，但你在 `Dockerfile` 里跑 `apt-get update` 或 `npm install` 时却发现依然连不上网。这是因为容器内部有自己的网络命名空间——在容器里访问 `127.0.0.1:7890` 访问的是容器自己，而不是宿主机！

要让 `docker build` 和新建容器自动吃上宿主机的代理，需要两步配合：
1. 在宿主机代理配置里开启 `allow-lan: true`（或让代理监听在 `docker0` 网桥地址 `172.17.0.1:7890`，同时宿主机防火墙放行来自 `172.17.0.0/16` 到 `7890` 端口的入站，避免暴露到公网）。
2. 在用户目录 `~/.docker/config.json` 中写入客户端自动注入配置（或构建时显式传 `--network=host --build-arg http_proxy=http://127.0.0.1:7890`）：

```json
{
  "proxies": {
    "default": {
      "httpProxy": "http://172.17.0.1:7890",
      "httpsProxy": "http://172.17.0.1:7890",
      "noProxy": "localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
    }
  }
}
```

### 4. Git（HTTPS 与 SSH 双协议）及语言生态包管理

很多人给 `git` 配了 `http.proxy`，拉取 `https://github.com/...` 很顺畅，一碰到 `git@github.com:org/repo.git` 就直接卡死。原因很简单：`git@github.com` 走的是 SSH 22 端口，完全不走 Git 的 HTTP 代理配置。

**HTTPS 协议按域名定向代理（推荐，不影响公司内网 GitLab）：**

```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7890
```

**SSH 协议走本地 SOCKS5 代理（编辑 `~/.ssh/config`）：**

```sshconfig
Host github.com
    HostName github.com
    User git
    # Ubuntu/Debian 使用 netcat-openbsd (nc -X 5 -x ...)，若无 nc 可换用 socat
    ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p
```

如果你的网络环境连 GitHub 的 22 端口都受限，还可以顺手把 `HostName` 改成 `ssh.github.com`、`Port 443`，配合本地代理几乎百发百中。至于 `pip`、`npm`、`cargo`、`go` 等工具，现代版本全部原生支持 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量，在终端执行完 `proxy_on` 后直接运行即可。

---

## 四、透明流量接管：TUN 模式 vs nftables / TProxy 透明网关

当你不满足于给一个个命令行工具单独配代理，或者打算把一台闲置的迷你主机、树莓派、N100 软路由部署成**局域网透明网关（旁路由）**，让家里或办公室所有设备（包括无法装客户端的 Apple TV、PS5、智能音箱，以及免去双重代理的 [iOS 设备](/platform/ios/)）自动分流上网时，Linux 提供了两条核心技术路径：**TUN 虚拟网卡** 与 **nftables + TProxy**。

### 1. TUN 与 nftables/TProxy 的底层架构对比

| 对比维度 | TUN 虚拟网卡（Mihomo / sing-box） | nftables + TProxy（Linux 内核透明代理） |
| :--- | :--- | :--- |
| **工作层级** | L3 网络层（虚拟三层网卡，内核交出原始 IP 包） | L4 传输层（内核直接通过 Socket 透明重定向 TCP/UDP） |
| **数据拷贝与 CPU 开销** | 较高（需经过用户态 gVisor/System 协议栈二次重组 TCP/UDP） | **极低**（无虚拟网卡与用户态协议栈开销，原生内核协议栈处理） |
| **配置与维护复杂度** | **低**（开启 `auto-route` 由核心自动下发 `ip rule` 与路由表） | **高**（需手工维护 `nftables` 表、`fwmark` 防回环与策略路由） |
| **吞吐性能上限** | 千兆宽带轻松跑满；低端 ARM 芯片高并发略吃力 | 轻松跑满 2.5G / 万兆内网转发，低端芯片也能保持极低负载 |
| **UDP 与游戏联机支持** | 完整支持 Full-Cone NAT（需配合对应节点协议） | 原生支持透明 UDP 转发且保留原始目标/源地址信息 |
| **适用场景** | 个人 Linux 桌面机、WSL2、普通家庭千兆旁路由 | 极客软路由、企业/工作室透明网关、对 CPU 占用敏感的嵌入式设备 |

### 2. Linux 开启 TUN 的核心配置与「SSH 防失联」红线

在 Mihomo 中启用 TUN，核心配置段如下（以 `system` 栈为例，性能通常优于纯用户态 `gvisor` 栈）：

```yaml
tun:
  enable: true
  stack: system
  device: utun0
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
    - tcp://any:53
  # 极其关键：排除局域网与你的 SSH 管理来源网段，防止回包误入 TUN 导致断连
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - fc00::/7
```

**为什么在远程 Linux 服务器上直接开 `auto-route: true` 会把你自己踢掉线？**
假设你的服务器公网 IP 是 `203.0.113.10`，你在家通过 SSH 连上去。开启 TUN 后，代理核心会在 Linux 策略路由表（`ip rule`）里插一条极高优先级的规则，把默认出口全部指向 `utun0`。此时你敲的每一个按键都从物理网卡 `eth0` 进来，但服务器返回给你的 SSH 应答包，查路由表时却被拐进了 `utun0`，经过远端香港/日本代理节点发回给你——你本地电脑的 SSH 客户端只认 `203.0.113.10` 的回包，收到陌生出口 IP 的包直接丢弃，SSH 终端当场卡死。

在远程机器上调试 TUN 前，务必做足两道保险：
1. **先开个定时自杀回退任务**：测试前执行 `nohup bash -c 'sleep 180 && systemctl stop mihomo' >/dev/null 2>&1 &`，万一路由写挂了把自己踢出去，等三分钟服务自动停掉，SSH 自己就恢复了。确认一切正常后再 `kill` 掉这个保险进程。
2. **用 `route-exclude-address` 或独立策略路由保护管理链路**：如果是内网机器，把内网网段写进 `route-exclude-address`；如果是公网机器且你确实必须开 TUN，提前用 `ip rule add from <服务器公网IP> table main pref 100` 保证发往本机公网 IP 的入站连接回包依然走 `main` 主路由表的物理网卡。

### 3. 把 Linux 配置为局域网透明网关（旁路由）：转发与防火墙

如果这台 Linux 主机要接管局域网里其他设备（手机、电视、游戏机）的流量，光在单机跑通 TUN 还不够，必须打通内核转发与防火墙三道关：

**第一关：开启内核 IPv4/IPv6 转发**
写入 `/etc/sysctl.d/99-proxy-forward.conf` 并立即生效：

```bash
sudo tee /etc/sysctl.d/99-proxy-forward.conf > /dev/null <<'EOF'
net.ipv4.ip_forward = 1
net.ipv6.conf.all.forwarding = 1
EOF
sudo sysctl --system
```

**第二关：放行防火墙 Forward 转发链**
Ubuntu 默认启用 `ufw`（或者生产环境使用 `nftables` / `firewalld`），默认策略通常是 `DROP` 转发流量。很多新手把旁路由配完，发现本机能翻墙，但局域网手机把网关指过来之后完全断网，十有八九是卡在了防火墙转发策略上。
- 如果使用 `ufw`，需要放行来自局域网网段到虚拟网卡（如 `utun0`）的路由转发：`sudo ufw route allow in on eth0 out on utun0` 与 `sudo ufw route allow in on utun0 out on eth0`。
- 如果使用原生 `nftables`，确保 `forward` 链允许 `iifname "utun0"` 与 `oifname "utun0"` 的双向转发，并对从物理网卡出站的直连流量按需做 `masquerade`（NAT 伪装）。

**第三关：客户端网关指向**
在主路由器的 DHCP 设置中，将默认网关和 DNS 服务器指向这台 Linux 旁路由的静态内网 IP（例如 `192.168.1.2`），或者仅在需要科学上网的设备上手动修改网关与 DNS，避免影响全家其他设备的日常基础网络。

### 4. 进阶方案：nftables + TProxy 透明代理的核心机制

对于追求极限吞吐、想省去 TUN 虚拟网卡开销的进阶玩家，现代 Linux 发行版（Debian 11+/Ubuntu 22.04+/Arch）已经全面转向 `nftables` 替代老旧的 `iptables`。用 `nftables` 配合 Mihomo 或 sing-box 的 `tproxy-port`（例如 `7893`），核心逻辑其实非常清晰，只有三件事要做对：

1. **防回环标记（Routing Mark）**：代理核心自身发往机场节点的出站流量，必须打上特定的 `routing-mark`（例如 `255` 或 `0x1`），或者由专用用户（如 `mihomo` / `sing-box`）发起。`nftables` 在 `output` 链遇到该标记（`meta mark 0xff return`）或该 UID（`meta skuid mihomo return`）时直接放行，绝不再重定向回自己，防止死循环。
2. **绕过局域网与保留地址段**：目的地址属于 `127.0.0.0/8`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`224.0.0.0/4` 等保留网段的包直接 `return` 放行，既保证内网 SMB/NAS 高速传输不绕代理，也避免广播/组播风暴。
3. **策略路由与 TProxy 拦截**：在 `prerouting` 链将需要接管的 TCP/UDP 流量用 `tproxy to :7893 meta mark set 1` 交给代理核心，并配合两条内核策略路由，把带有 `fwmark 1` 的数据包送进本地回环供 TProxy Socket 接收：

```bash
ip rule add fwmark 1 table 100
ip route add local 0.0.0.0/0 dev lo table 100
```

这套 `nftables + TProxy` 架构一旦调通，CPU 占用率极低，配合支持现代传输协议的高速线路（例如[品牌档案](/brands/)中主打低延迟中转或边缘接入的边缘节点、可信云、光年梯等），在一台入门级 ARM 单板机上跑满千兆带宽也毫不费力。

---

## 五、systemd-resolved DNS 深坑与防回环实战

在 Linux 上折腾代理，如果说「SSH 失联」是第一大坑，那么 **`systemd-resolved` 引起的 DNS 冲突与解析死循环** 绝对排第二。关于 Fake-IP 与 DNS 泄漏的通用底层机制，可以同步参阅 [DNS 泄漏与 TUN 排障全指南](/troubleshooting/dns-and-tun-guide/)；这里重点拆解 Linux 特有的系统解析器交互问题。

### 1. 摸清 Ubuntu / Debian 的 `/etc/resolv.conf` 真相

在现代 Ubuntu（18.04 及以后）与部分 Debian/Arch 系统上，执行 `ls -l /etc/resolv.conf`，你会发现它并不是一个普通文本文件，而是指向 `/run/systemd/resolve/stub-resolv.conf` 的软链接，里面的内容只有孤零零的一行：

```text
nameserver 127.0.0.53
options edns0 trust-ad
```

这意味着本机所有应用程序发出的 DNS 请求，默认全部发给监听在 `127.0.0.53:53` 的 `systemd-resolved` 存根服务，再由它转发给路由器或上游 DNS。

### 2. 三个最常见的 Linux DNS 踩坑现场

**坑一：代理核心监听 `0.0.0.0:53` 直接启动失败**
很多教程让人把 Mihomo 的 `dns.listen` 写成 `0.0.0.0:53`，结果 `systemd` 启动直接报错 `listen udp4 0.0.0.0:53: bind: address already in use`。
- **正确解法（推荐）**：不要强行去抢 53 端口，把代理核心的 `dns.listen` 改为 `127.0.0.1:1053`（单机）或 `0.0.0.0:1053`（旁路由）。如果开启了 TUN 模式，只需在 `tun` 段保留 `dns-hijack: ['any:53', 'tcp://any:53']`，TUN 会自动劫持所有发往外部 53 端口的 DNS 报文交给内置 DNS 处理，完全不与 `systemd-resolved` 抢端口。
- **旁路由独占 53 端口解法**：如果你确实需要这台 Linux 机器直接对外（局域网其他设备）提供 53 端口 DNS 服务，可以编辑 `/etc/systemd/resolved.conf`，取消注释并设置 `DNSStubListener=no`，然后重启 `systemd-resolved` 并将 `/etc/resolv.conf` 软链接改指 `/run/systemd/resolve/resolv.conf`（或固定写入上游），腾出 53 端口给代理核心或 `mosdns`。

**坑二：DNS 死循环（DNS Loop）导致 CPU 飙升与解析超时**
如果你把 `systemd-resolved` 的上游 DNS 指向了 Mihomo（`127.0.0.1:1053`），同时在 Mihomo 的 `nameserver` 里又写成了 `system` 或者让 Mihomo 的请求被系统路由重新送回 `127.0.0.53`，就会形成经典的「你问我、我问你」死循环，一秒钟内产生上万条本地 UDP 报文。
- **防回环铁律**：在 Mihomo / sing-box 的配置文件中，**`default-nameserver`（用于解析加密 DNS 域名和机场节点域名的引导 DNS）必须写成明确的纯 IP 地址**（例如 `223.5.5.5`、`119.29.29.29`），绝对不要指向 `127.0.0.53` 或 `localhost`。同时确保代理核心自身的 DNS 出站流量按 `routing-mark` 或 `auto-detect-interface` 直接从物理网卡发出。

**坑三：Fake-IP 模式下的内网域名与 Docker 宿主机解析异常**
开启 `enhanced-mode: fake-ip` 后，所有未豁免的域名都会被返回 `198.18.0.1/16` 段的假 IP。这在单机浏览网页时响应极快、能彻底杜绝 DNS 泄漏，但如果你在公司内网访问 `*.corp.internal`、本地 Kubernetes 集群域名，或者跑着依赖真实 IP 做连接校验的数据库/Redis 集群，Fake-IP 很容易造成连接异常。
- **稳妥配置**：把公司内网后缀、局域网本地域名（`*.lan`、`*.local`）、NTP 时间同步域名（`time.*.com`、`ntp.*.com`）以及国内直连服务加入 `fake-ip-filter`。对于纯服务器场景（不需要防浏览器 WebRTC/DNS 泄漏，只跑 CLI/Docker/构建任务），直接采用 `redir-host` 模式往往更省心、兼容性更好。

---

## 六、Linux 代理排障工具箱：从端口到路由的 6 条硬核诊断命令

在 Linux 上排障，切忌靠「重启试试」盲猜。按从本机进程 -> 监听端口 -> DNS 解析 -> 策略路由 -> 真实抓包的顺序敲下面这几条命令，99% 的疑难杂症都能在两分钟内精准定位：

```bash
# 1. 查看代理核心是否存活，并追踪最近 50 行启动/报错日志
sudo systemctl status mihomo --no-pager
sudo journalctl -u mihomo -n 50 --no-pager

# 2. 确认混合代理端口（如 7890）、控制端口（9090）与内置 DNS 端口（1053）是否正常绑定
sudo ss -tulpn | grep -E 'mihomo|sing-box|7890|9090|1053'

# 3. 绕过环境变量干扰，直接测试本地代理端口本身的连通性与响应头
curl -x http://127.0.0.1:7890 -I --connect-timeout 5 https://www.google.com
curl --socks5-hostname 127.0.0.1:7890 -s https://api.ipify.org; echo

# 4. 检查 systemd-resolved 当前状态、真实上游 DNS 与单域名解析链路
resolvectl status
resolvectl query github.com

# 5. 开启 TUN 或 TProxy 后，核对策略路由优先级与实际路由去向（定位断网或 SSH 失联）
ip rule show
ip route get 8.8.8.8
ip route get 192.168.1.1

# 6. 验证某条流量到底有没有进虚拟网卡 utun0，或者有没有卡在防火墙（Ctrl+C 停止）
sudo tcpdump -i utun0 -nn 'port 443 or port 53' -c 20
```

最后给所有把 Linux 当主力开发环境的朋友留一条经验：不要把生产服务器和个人开发机的代理配置混为一谈。个人桌面和家里旁路由可以放心用 TUN 或 `nftables` 追求全家桶透明体验；而远程服务器、构建机和云端 VPS，坚持「原生二进制 + `systemd` 最小权限 + 仅监听 `127.0.0.1` + 局部工具代理 + 定时预检更新」这套克制打法，才能真正做到既享受海外软件源的高速拉取，又绝不给宿主机安全和管理链路埋雷。

---

## 七、WSL2、远程构建机与多发行版专属避坑指南

在实际工作流里，很多工程师并不是在物理机上裸装 Ubuntu，而是在 Windows 上跑 **WSL2**、在 Fedora/RHEL 上面对 **SELinux**、或者在 Arch Linux 滚动更新后突然发现代理服务起不来。这些看似琐碎的环境差异，往往比核心配置本身更耗时间。

### 1. WSL2 代理的两种模式：传统 NAT 模式 vs 镜像网络模式（Mirrored）

如果你在 Windows 11 上使用 WSL2（Ubuntu / Debian 子系统），并且 Windows 宿主机已经跑着 [Clash Verge Rev](/clients/clash-verge/)，最容易踩的坑就是「在 WSL2 里照抄 `127.0.0.1:7890`，结果死活连不上」。

原因在于传统 WSL2 默认采用 **NAT 虚拟交换机架构**，WSL2 和 Windows 宿主机拥有各自独立的虚拟网卡和回环地址。WSL2 里的 `127.0.0.1` 指的是子系统自己，而不是 Windows。在这种架构下，你需要先在 Windows 端 Clash Verge Rev 里开启 **「允许局域网连接（Allow LAN）」**，并在 Windows Defender 防火墙中放行来自 `vEthernet (WSL)` 虚拟网卡到 `7890` 端口的入站流量；接着在 WSL2 内部通过读取默认网关（`ip route show | awk '/default/ {print $3}'`）动态获取宿主机的虚拟 IP，再导出给 `http_proxy` 与 `https_proxy`。

不过，从 Windows 11 22H2/23H2 及更新版本的 WSL 开始，微软引入了极其省心的 **镜像网络模式（`networkingMode=mirrored`）**。只要在 Windows 用户目录 `%UserProfile%\.wslconfig` 中写入：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

然后执行 `wsl --shutdown` 重启子系统，WSL2 就会与 Windows 宿主机共享同一套网络接口和回环地址。此时你既不需要折腾宿主机防火墙放行虚拟网桥，也不需要手写脚本动态抓网关 IP——Windows 端开启系统代理或 TUN 后，WSL2 里的 `curl`、`git`、`apt` 可以直接无缝复用宿主机代理，甚至直接访问 `127.0.0.1:7890`。如果发现镜像模式下某些旧版 Docker Desktop 或局域网服务有轻微冲突，再切回手动指定宿主机 IP 的方式即可。

### 2. Arch Linux、Fedora 与 Ubuntu 的发行版特性差异

同样是跑 `systemd` + Mihomo / sing-box，三大主流发行版体系各自有几个独有的「脾气」：

- **Arch Linux（滚动更新体系）**：Arch 的内核、glibc 和 `nftables` 版本永远走在最前沿。如果你在 Arch 上通过官方仓库安装了 `sing-box` 或通过 AUR 安装了 `mihomo`，每次系统大升级（`pacman -Syu`）之后，偶尔会遇到内核升级导致 `tun` 模块尚未重载（重启前当前运行的旧内核模块目录被新内核覆盖）的情况。表现是升级后立刻 `systemctl restart mihomo` 报错无法创建 `/dev/net/tun` 设备。这并不是代理核心坏了，而是 Arch 升级内核后必须重启系统，让新内核与新模块目录重新对齐。另外，Arch 默认并不启用 `systemd-resolved`（很多桌面用户用 `NetworkManager` 直接管理 `/etc/resolv.conf`），配置 DNS 时先用 `ls -l /etc/resolv.conf` 看清是谁在接管解析文件，切忌照搬 Ubuntu 的 `resolved.conf` 步骤。
- **Fedora / Rocky Linux / AlmaLinux（SELinux 与 firewalld 体系）**：红帽系发行版默认开启 **SELinux Enforcing 模式** 和 **firewalld**。如果你把手动下载的 `mihomo` 二进制放在 `/usr/local/bin/` 或 `/opt/` 下，然后直接用 `systemd` 启动，有时会莫名其妙遇到 `Permission denied`（即使文件权限已经是 `755` 且用户配置完全正确）。这通常是 SELinux 上下文标签不对引起的：执行 `sudo restorecon -Rv /usr/local/bin/mihomo /etc/mihomo` 恢复标准上下文即可解决。防火墙层面，用 `firewalld` 做旁路由转发时，别忘了把虚拟网卡接口加入 `trusted` 区域（`sudo firewall-cmd --permanent --zone=trusted --add-interface=utun0`）并开启对应区域的 masquerade，最后 `sudo firewall-cmd --reload`。
- **Ubuntu / Debian（AppArmor 与 Netplan 体系）**：Ubuntu 的部分系统软件包自带 AppArmor 配置，原生二进制一般不受影响，但如果你把 Debian/Ubuntu 当作固定内网旁路由，强烈建议在 `/etc/netplan/` 中为物理网卡配置静态 IPv4 地址、关闭 DHCP 自动覆写 DNS，并显式指定上游网关，避免路由器重启或 DHCP 租约到期后旁路由自己换了内网 IP，导致全屋设备集体断网。

### 3. 共享构建机与多用户 Linux 服务器的安全隔离规范

在团队共用的编译服务器、AI 训练机或者 CI/CD 构建节点上部署代理，除了保证能连上 GitHub、Hugging Face 和 Docker Hub，还有两条经常被忽视的安全红线：

1. **绝不把个人机场订阅放在全局可读的 `/etc/mihomo/config.yaml` 里**：默认创建的文件权限往往是 `644`（所有本机登录用户可读）。如果服务器上有其他同事的账号，对方只需一句 `cat /etc/mihomo/config.yaml` 就能把你的机场所有节点密码、UUID 甚至控制面板 `secret` 看得一干二净。务必把配置目录和核心配置文件权限收紧为 `chmod 700 /etc/mihomo` 和 `chmod 600 /etc/mihomo/config.yaml`，并确保属主是专用系统用户 `mihomo`。至于定时更新脚本里的订阅 URL（内含你的个人 Token），同样要设为 `chmod 700` 且仅 `root` 可读，同时遵循[订阅安全与防泄漏指南](/guides/subscription-and-import/)的保管规范。
2. **明确区分「个人流量」与「团队构建流量」**：在多人共用的构建机上，如果全员都用你的个人按量机场跑几十 GB 的大模型权重下载或镜像拉取，一个月套餐流量半小时就能被掏空。要么只在自己的用户级进程（User-level systemd service：`systemctl --user`）里监听一个私有端口并仅限自己会话使用，要么在代理配置里针对大体积公共源做好国内镜像分流，或者选用[机场榜单](/airport/ranking/)中流量充裕、支持合理并发的专线服务商（如光年梯、极连云、速界、快狸等按自身预算匹配）来承担团队高频拉取任务。

---

## 八、内核参数与长期运行稳定性调优（旁路由与高频拉取场景）

当一台 Linux 机器准备作为 7×24 小时在线的透明网关或高频开发下载机时，默认发行版参数通常偏向保守，稍微做三处轻量级的系统级调优，就能把吞吐稳定性和高并发抗压能力拉高一个台阶：

1. **开启 TCP BBR 拥塞控制算法**：如果你的 Linux 机器同时承担中转、高延迟海外大文件下载或局域网旁路由转发，开启 Linux 内核自带的 BBR 拥塞控制（配合 `fq` 队列调度）能显著改善弱网和跨洋链路下的单线程吞吐。在 `/etc/sysctl.d/99-proxy-forward.conf` 中追加 `net.core.default_qdisc = fq` 与 `net.ipv4.tcp_congestion_control = bbr`，执行 `sudo sysctl --system` 后用 `sysctl net.ipv4.tcp_congestion_control` 验证输出为 `bbr` 即可。
2. **抬高文件描述符（FD）与连接追踪表上限**：Linux 默认单进程最大文件描述符限制往往只有 `1024` 或 `4096`，在高并发拉取代码仓库、运行爬虫或承载几十台局域网设备同时上网时，很容易触发 `too many open files` 导致新连接被拒。前文 systemd 单元里的 `LimitNOFILE=1048576` 正是为了彻底解除进程侧瓶颈；如果同时开启了 `nftables` NAT 转发，建议顺手检查 `net.netfilter.nf_conntrack_max`，确保连接追踪表容量足够（如 `262144`），防止局域网 BT 下载把网关连接表打满。
3. **控制日志体积与磁盘磨损**：对于跑在树莓派 SD 卡或低容量 eMMC 小主机上的透明网关，代理核心的 `log-level` 日常稳定后务必设为 `warning` 或 `error`，切忌长期挂着 `debug` 或 `info` 级别狂写磁盘。同时检查 `/etc/systemd/journald.conf`，将 `SystemMaxUse=100M` 设好上限，避免运行半年后日志把根分区塞满导致系统服务全面异常。

Linux 代理配置看似门道繁多，其实归根结底就抓三条主线：**进程托管交给 `systemd` 与最小权限，流量路径想清楚局部代理、TUN 还是 `nftables` TProxy，域名解析理顺和 `systemd-resolved` 的分工边界**。把这三件事按步骤落地，不管是桌面的 Ubuntu/Arch，还是机房里一台常年不见天日的 Debian 服务器，都能跑出教科书级别的稳健表现。

---

## 九、真实故障复盘：Linux 代理最常卡死人的五个现场

理论和命令背得再熟，真正上手部署时还是会撞上各种意料之外的边界情况。下面五个案例全部来自 Linux 日常运维和开发机的高频工单，按现象对照排查，能帮你省下大把翻日志的时间。

### 现场一：`curl` 测海外网站秒开，但 `docker build` 或 Kubernetes 拉镜像依然超时

很多人遇到这个问题第一反应是怀疑节点限速，其实根因出在**容器网络命名空间隔离**。你在终端里执行 `curl` 用的是宿主机的 `127.0.0.1:7890`，但 `docker build` 运行 `RUN apt-get update` 时，构建容器内部处于独立的虚拟网桥（`docker0` 或 `buildkit` 命名空间），容器里的 `127.0.0.1` 是容器自己。

排查时只需三步确认：第一，检查宿主机 Mihomo/sing-box 是否开启了 `allow-lan: true`（或显式绑定了 `172.17.0.1:7890`）；第二，检查宿主机 `ufw` 或 `nftables` 是否拦截了来自 `docker0` 网桥到 `7890` 端口的流量；第三，确认你是在 `docker build` 时通过 `--network=host` 复用了宿主机网络，还是把 `HTTP_PROXY` 指向了 `http://172.17.0.1:7890`。如果使用 `containerd`（K3s / Kubernetes 节点），别忘了 `containerd` 同样不读终端环境变量，必须像 `dockerd` 一样在 `/etc/systemd/system/containerd.service.d/http-proxy.conf` 中单独配置并重启服务。

### 现场二：开启 TUN 后，Tailscale / WireGuard / 公司内网 VPN 全部失联

不少远程办公的开发者会在 Ubuntu 或 Arch 笔记本上同时运行代理客户端的 TUN 模式和 Tailscale / WireGuard 组网软件。两者一叠加，经常出现「代理正常，但公司的 `100.64.0.0/10`（CGNAT 段）内网机器全部 ping 不通，或者 WireGuard 握手包发不出去」。

根因在于两个软件都在抢夺 Linux 的策略路由表优先级。代理核心的 `auto-route` 把所有未知路由全吸进了 `utun0`，结果原本该走 `tailscale0` 或 `wg0` 的数据包被送去了海外代理节点。解决方法很干脆：把 Tailscale 的 `100.64.0.0/10` 网段、公司内网私有网段（如 `10.x.x.x/16`）以及 WireGuard 对端公网 IP 全部写进 Mihomo / sing-box 的 `route-exclude-address` 排除列表，同时把公司内网域名放进 `fake-ip-filter`，让两条虚拟网卡井水不犯河水。

### 现场三：双栈服务器开启代理后，首包卡顿五秒甚至偶发连接重置

国内不少宽带和云主机默认开启了 IPv4/IPv6 双栈，但运营商的 IPv6 国际出口质量参差不齐，部分中转节点也并未完整配置 IPv6 监听。Linux 的 `glibc` 解析器默认优先返回 AAAA（IPv6）记录，如果代理核心开启了 `ipv6: true` 且试图通过 IPv6 去连机场入口或目标站点，客户端就会先在不通的 IPv6 链路上死等超时，几秒后才回退到 IPv4，体感就是每次敲命令都要发呆好几秒。

排查方法是用 `curl -4` 和 `curl -6` 分别对比延迟。如果确认 IPv6 链路拖后腿，直接在代理配置中将 `ipv6: false` 关闭，并在 DNS 模块屏蔽不必要的海外 AAAA 返回（Mihomo 支持 `dns.ipv6: false`），整个终端的响应速度会立刻变得干脆利落。

### 现场四：节点明明没挂，但所有 VLESS Reality / VMess / TLS 连接集体握手失败

在一台刚装好系统、或者刚从休眠/快照恢复过来的 Linux 虚拟机上，经常会出现订阅拉取报错 `x509: certificate has expired or is not yet valid`，或者导入订阅后全部节点延迟显示超时。

这往往和网络线路毫无关系，而是 **Linux 系统时钟漂移** 导致的。现代加密代理协议（VMess、TLS 1.3、Reality、Hysteria2）对客户端与服务端的时间差非常敏感，超过几十秒到几分钟就会被对端直接拒绝握手。执行 `timedatectl status` 检查 `System clock synchronized` 是否为 `yes`，如果未同步，立刻启用 `systemd-timesyncd` 或 `chrony` 校准时间，并确保 NTP 服务器域名（如 `ntp.aliyun.com`、`pool.ntp.org`）在分流规则里走直连，避免「代理依赖准确时间、时间同步又依赖代理」的死锁。

### 现场五：定时自动更新订阅后，次日清晨发现整台服务器代理进程反复崩溃重启

翻看 `journalctl -u mihomo` 满屏都是 `yaml: unmarshal errors` 或 `invalid config`。罪魁祸首通常是定时任务里直接用了 `curl -o /etc/mihomo/config.yaml` 覆盖正式文件，没有做预检。只要某天凌晨机场面板维护、CDN 触发人机验证或者订阅域名临时波动，拉回来的是一段 HTML 网页而不是 YAML 配置，服务重启就会陷入无限崩溃循环。

坚持使用前文提供的**「临时文件下载 -> `-t` 语法与规则预检 -> 校验通过后原子 `mv` 替换 -> 失败自动保留旧配置」**四步更新脚本，就能把这类半夜炸服的风险彻底归零。

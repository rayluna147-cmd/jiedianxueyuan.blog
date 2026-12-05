export interface IpTopic {
  slug: string;
  name: string;
  enName: string;
  href: string;
  summary: string;
  technicalDefinition: string;
  commonMisconception: string;
  typicalUseCases: string[];
}

export const IP_TOPICS: IpTopic[] = [
  {
    slug: 'native-ip',
    name: '原生 IP',
    enName: 'Native IP',
    href: '/ip/native-ip/',
    summary: 'IP 地址在区域互联网注册管理机构（RIR）登记的归属地与服务器实际物理机房所在地区一致。',
    technicalDefinition: 'ARIN / APNIC / RIPE 等 WHOIS 注册国家代码与 BGP 实际广播机房国家一致，而非跨区广播 IP。',
    commonMisconception: '常被误解为“原生 IP 一定等于住宅 IP”；实际上绝大多数原生 IP 依然属于数据中心机房（Hosting）段。',
    typicalUseCases: ['区域限定流媒体（如 Netflix/Disney+）', '减少跨区定位漂移', '部分地区化 Web 服务访问'],
  },
  {
    slug: 'home-broadband',
    name: '家宽 IP',
    enName: 'Home Broadband IP',
    href: '/ip/home-broadband/',
    summary: '由本地固网宽带运营商（ISP）分配给真实家庭宽带接入线路的 IP 段，在 ASN 分类中归属 ISP 而非数据中心。',
    technicalDefinition: 'IP 所属自治系统（ASN）类型标记为 ISP / Residential，通常由当地民用宽带线路直接出口。',
    commonMisconception: '市场上不少所谓“家宽节点”实际是双 ISP 商业机房段或多人共享出口，需区分数据库分类与真实独享属性。',
    typicalUseCases: ['高风控账号注册与维护', '本地化内容运营', '严格反代理网站访问'],
  },
  {
    slug: 'residential',
    name: '住宅 IP',
    enName: 'Residential IP',
    href: '/ip/residential/',
    summary: '在第三方 IP 情报库（如 MaxMind、IPinfo、IP2Location）中归类为住宅/消费者网络属性的 IP 地址。',
    technicalDefinition: '消费级宽带网络出口地址，具备较低的代理/托管机房风险分，但带宽上限与稳定性通常弱于商业机房。',
    commonMisconception: '多人共享的机场“住宅节点”依然会因为高并发登录同一目标网站而触发账号关联或风控。',
    typicalUseCases: ['跨境电商与社媒防风控', '高敏 AI 服务合规测试', '数据采集与本地搜索校验'],
  },
  {
    slug: 'static-ip',
    name: '静态 IP',
    enName: 'Static IP',
    href: '/ip/static-ip/',
    summary: '在较长周期内保持固定不变的公网出口地址，区别于拨号重连或按请求轮换的动态 IP。',
    technicalDefinition: '长期绑定且不随会话或重连发生漂移的固定公网出口地址，便于白名单与登录环境一致性管理。',
    commonMisconception: '静态 IP 本身不代表“纯净”或“独享”；共享静态机房 IP 如果滥用严重，风控风险反而高于干净动态段。',
    typicalUseCases: ['企业 API / 服务器 IP 白名单', '固定地区远程办公', '跨境店铺固定环境登录'],
  },
];

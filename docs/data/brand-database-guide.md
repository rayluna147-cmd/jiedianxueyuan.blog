# 节点学院品牌数据库维护指南

## 数据源位置

- Schema 定义：`src/data/brands/schema.ts`
- 动态加载器：`src/data/brands/index.ts`
- 品牌 JSON 记录目录：`src/data/brands/records/*.json`
- 校验脚本：`scripts/audit/validate-brands.mjs`

## 六级数据来源规范

| `sourceType` 枚举值 | 中文含义 | 使用边界 |
| :--- | :--- | :--- |
| `user_provided` | 用户提供资料 | 站长/用户口头或文档提供，尚未独立核验 |
| `official_claim` | 品牌官方宣传 | 来自服务商官网或频道宣传，不可当作实测结论 |
| `historical_record` | 历史记录 | 过往套餐、价格或运营变更留痕 |
| `verified_current` | 当前已核验资料 | 已通过官网或公开页面核对的基础事实 |
| `independent_test` | 本站独立测试 | 按实验室 11 项必填参数采样的实测记录 |
| `unverified` | 尚未核实 | 缺省待核验状态，禁止臆测或填空 |

## 新增品牌操作步骤

1. 在 `src/data/brands/records/` 新建 `<slug>.json`。
2. 确保 `brandId` 与 `slug` 全库唯一。
3. 未获得真实推广链接前，`affiliateUrl` 必须为 `null`。
4. 运行 `npm run validate:brands` 验证通过后执行 `npm run build`。

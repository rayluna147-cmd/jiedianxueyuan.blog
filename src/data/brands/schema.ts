export type DataSourceType =
  | 'user_provided'
  | 'official_claim'
  | 'historical_record'
  | 'verified_current'
  | 'independent_test'
  | 'unverified';

export const DATA_SOURCE_LABELS: Record<DataSourceType, string> = {
  user_provided: '用户提供资料',
  official_claim: '品牌官方宣传',
  historical_record: '历史记录',
  verified_current: '当前已核验资料',
  independent_test: '本站独立测试',
  unverified: '尚未核实',
};

export type VerificationStatus =
  | 'unverified'
  | 'draft_pending_info'
  | 'partially_verified'
  | 'verified_current'
  | 'independently_tested';

export const VERIFICATION_STATUS_LABELS: Record<VerificationStatus, string> = {
  unverified: '待核验',
  draft_pending_info: '草稿档案 · 待补充实测与官方资料',
  partially_verified: '部分字段已核验',
  verified_current: '基础资料已核验',
  independently_tested: '已完成本站独立测试',
};

export interface BrandPlan {
  name: string;
  priceCny: number | null;
  billingCycle: string;
  trafficGb: number | null;
  deviceLimit: string;
  routeTier: string;
  notes: string;
  sourceType: DataSourceType;
}

export interface BrandSourceRecord {
  field: string;
  sourceType: DataSourceType;
  reference: string;
  recordedAt: string;
  note?: string;
}

export interface BrandTestRecord {
  testDate: string;
  region: string;
  isp: string;
  device: string;
  client: string;
  node: string;
  method: string;
  latencyMs: number | null;
  packetLossPct: number | null;
  downloadMbps: number | null;
  uploadMbps: number | null;
  sourceType: DataSourceType;
  note: string;
}

export interface BrandHistoryEntry {
  date: string;
  summary: string;
  sourceType: DataSourceType;
}

export interface BrandRecord {
  brandId: string;
  brandName: string;
  slug: string;
  aliases: string[];
  description: string;
  operationHistory: string;
  plans: BrandPlan[];
  pricing: {
    startingMonthlyCny: number | null;
    currency: 'CNY';
    priceRangeLabel: string;
    hasPayAsYouGo: boolean | null;
    sourceType: DataSourceType;
  };
  traffic: {
    monthlyMinGb: number | null;
    monthlyMaxGb: number | null;
    summary: string;
    multiplierNote: string;
    sourceType: DataSourceType;
  };
  trafficCycle: string;
  protocols: string[];
  routes: string[];
  nodeRegions: string[];
  platforms: string[];
  streamingSupport: {
    status: string;
    details: string;
    sourceType: DataSourceType;
  };
  aiCompatibility: {
    status: string;
    details: string;
    sourceType: DataSourceType;
  };
  concurrentDevices: string;
  customerService: string;
  affiliateUrl: string | null;
  officialWebsite: string | null;
  couponCode?: string | null;
  recommendedPlanNote?: string;
  rankingReason?: string;
  reviewPath?: string;
  sourceRecords: BrandSourceRecord[];
  verificationStatus: VerificationStatus;
  lastUpdated: string;
  // Editorial separation fields
  featured: boolean;
  commercialSlot: number | null;
  isSponsored: boolean;
  disclosureLabel: string;
  categoryTags: string[];
  intendedPositioning: string;
  testRecords: BrandTestRecord[];
  changeLog: BrandHistoryEntry[];
}

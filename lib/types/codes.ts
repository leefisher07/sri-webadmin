/**
 * 验证码相关类型定义
 */

// 数据库表结构
export type AccessCode = {
  id: string;
  code_hash: string;
  plain_code: string | null;
  expires_at: string;
  max_uses: number;
  used_count: number;
  description: string | null;
  created_at: string;
};

// 验证码状态
export type CodeStatus = 'active' | 'inactive';

// UI展示用的验证码
export type UiCode = {
  id: string;
  displayCode: string;
  status: CodeStatus;
  expiresAt: string;
  usage: string;
  description: string | null;
};

// 创建验证码输入
export type CreateCodeInput = {
  mode: 'random' | 'custom';
  plainCode?: string;
  expiresAt: string;
  maxUses: number;
  quantity?: number;
  description?: string;
};

// 创建验证码结果
export type CreateCodeResult = {
  ids: string[];
  plainCodes: string[];
  batchCreatedAt: string;
};

// 验证码过滤器
export type CodeFilters = {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: 'all' | 'active' | 'inactive';
  expiresFrom?: string;
  expiresTo?: string;
};

// 验证码列表响应
export type CodeListResponse = {
  items: UiCode[];
  total: number;
};

// 更新验证码输入
export type UpdateCodeInput = Partial<Pick<AccessCode, 'expires_at' | 'max_uses' | 'description'>>;

// 批次摘要
export type CodeBatchSummary = {
  createdAt: string;
  count: number;
};

// 验证结果
export type VerifyCodeResponse = {
  success: boolean;
  error?: string;
  verifiedUntil?: number;
  codeId?: string;
  remainingUses?: number;
};

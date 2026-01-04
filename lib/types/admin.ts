/**
 * 管理员认证和订单相关类型定义
 */

// 管理员会话
export type AdminSession = {
  token: string;
  expiresAt: number;
};

// 订单状态
export type OrderStatus = 'pending' | 'paid' | 'failed' | 'refunded';

// 订单类型
export type Order = {
  id: string;
  order_number: string;
  user_email?: string;
  user_phone?: string;
  amount: number;
  status: OrderStatus;
  payment_method?: string;
  code_id?: string;
  created_at: string;
  updated_at: string;
  paid_at?: string;
};

// 创建订单输入
export type CreateOrderInput = {
  userEmail?: string;
  userPhone?: string;
  amount: number;
  paymentMethod: string;
};

// 订单列表过滤器
export type OrderFilters = {
  page?: number;
  pageSize?: number;
  status?: 'all' | OrderStatus;
  dateFrom?: string;
  dateTo?: string;
};

// 订单列表响应
export type OrderListResponse = {
  items: Order[];
  total: number;
};

// 验证码类型（从 access_codes 表）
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

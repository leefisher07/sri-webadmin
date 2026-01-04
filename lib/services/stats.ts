import { createServerClient } from '@/lib/supabase/client';
import type { Order, AccessCode } from '@/lib/types/admin';
import { deriveCodeStatus } from '@/lib/utils/codes';

/**
 * 订单统计数据
 */
export interface OrderStats {
  total: number;
  pending: number;
  paid: number;
  failed: number;
  refunded: number;
  totalRevenue: number; // 总收入（分）
  paidRevenue: number; // 已支付收入（分）
}

/**
 * 验证码统计数据
 */
export interface CodeStats {
  total: number;
  active: number;
  inactive: number;
  totalUsage: number; // 总使用次数
  averageUsage: number; // 平均使用次数
}

/**
 * 趋势数据点
 */
export interface TrendDataPoint {
  date: string; // YYYY-MM-DD
  count: number;
  revenue: number; // 分
}

/**
 * 仪表盘统计数据
 */
export interface DashboardStats {
  orders: OrderStats;
  codes: CodeStats;
  recentOrders: Order[];
  revenueTrend: TrendDataPoint[]; // 最近7天的收入趋势
}

/**
 * 获取订单统计
 */
export async function getOrderStats(): Promise<OrderStats> {
  const supabase = createServerClient();

  const { data: orders, error } = await supabase
    .from('orders')
    .select('status, amount');

  if (error) throw error;

  const allOrders = (orders as Order[]) || [];

  const stats: OrderStats = {
    total: allOrders.length,
    pending: allOrders.filter((o) => o.status === 'pending').length,
    paid: allOrders.filter((o) => o.status === 'paid').length,
    failed: allOrders.filter((o) => o.status === 'failed').length,
    refunded: allOrders.filter((o) => o.status === 'refunded').length,
    totalRevenue: allOrders.reduce((sum, o) => sum + o.amount, 0),
    paidRevenue: allOrders
      .filter((o) => o.status === 'paid')
      .reduce((sum, o) => sum + o.amount, 0),
  };

  return stats;
}

/**
 * 获取验证码统计
 */
export async function getCodeStats(): Promise<CodeStats> {
  const supabase = createServerClient();

  const { data: codes, error } = await supabase
    .from('access_codes')
    .select('*');

  if (error) throw error;

  const allCodes = (codes as AccessCode[]) || [];

  const activeCount = allCodes.filter(
    (code) => deriveCodeStatus(code) === 'active'
  ).length;

  const totalUsage = allCodes.reduce((sum, code) => sum + (code.used_count || 0), 0);

  const stats: CodeStats = {
    total: allCodes.length,
    active: activeCount,
    inactive: allCodes.length - activeCount,
    totalUsage,
    averageUsage: allCodes.length > 0 ? totalUsage / allCodes.length : 0,
  };

  return stats;
}

/**
 * 获取最近订单
 */
export async function getRecentOrders(limit: number = 10): Promise<Order[]> {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;

  return (data as Order[]) || [];
}

/**
 * 获取收入趋势（最近N天）
 */
export async function getRevenueTrend(days: number = 7): Promise<TrendDataPoint[]> {
  const supabase = createServerClient();

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days + 1);
  startDate.setHours(0, 0, 0, 0);

  const { data: orders, error } = await supabase
    .from('orders')
    .select('created_at, amount, status')
    .gte('created_at', startDate.toISOString());

  if (error) throw error;

  const allOrders = (orders as Order[]) || [];

  // 按日期分组
  const trendMap = new Map<string, { count: number; revenue: number }>();

  // 初始化所有日期
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    trendMap.set(dateStr, { count: 0, revenue: 0 });
  }

  // 填充实际数据
  allOrders.forEach((order) => {
    const dateStr = order.created_at.split('T')[0];
    const existing = trendMap.get(dateStr) || { count: 0, revenue: 0 };
    existing.count++;
    if (order.status === 'paid') {
      existing.revenue += order.amount;
    }
    trendMap.set(dateStr, existing);
  });

  // 转换为数组
  const trend: TrendDataPoint[] = Array.from(trendMap.entries())
    .map(([date, data]) => ({
      date,
      count: data.count,
      revenue: data.revenue,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return trend;
}

/**
 * 获取仪表盘统计数据
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  const [orders, codes, recentOrders, revenueTrend] = await Promise.all([
    getOrderStats(),
    getCodeStats(),
    getRecentOrders(10),
    getRevenueTrend(7),
  ]);

  return {
    orders,
    codes,
    recentOrders,
    revenueTrend,
  };
}

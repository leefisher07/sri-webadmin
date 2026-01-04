import { createServerClient } from '@/lib/supabase/client';
import type { Order, OrderFilters, OrderListResponse, CreateOrderInput } from '@/lib/types/admin';

/**
 * 生成订单号
 */
export function generateOrderNumber(): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `SRI${timestamp}${random}`;
}

/**
 * 获取订单列表
 */
export async function listOrders(filters: OrderFilters = {}): Promise<OrderListResponse> {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(50, filters.pageSize ?? 20);
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const supabase = createServerClient();

  let query = supabase
    .from('orders')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  // 状态过滤
  if (filters.status && filters.status !== 'all') {
    query = query.eq('status', filters.status);
  }

  // 日期范围过滤
  if (filters.dateFrom) {
    query = query.gte('created_at', filters.dateFrom);
  }
  if (filters.dateTo) {
    query = query.lte('created_at', filters.dateTo);
  }

  const { data, error, count } = await query.range(from, to);

  if (error) throw error;

  return {
    items: (data as Order[]) || [],
    total: count || 0,
  };
}

/**
 * 创建订单
 */
export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const supabase = createServerClient();

  const orderNumber = generateOrderNumber();

  const { data, error } = await supabase
    .from('orders')
    .insert({
      order_number: orderNumber,
      user_email: input.userEmail || null,
      user_phone: input.userPhone || null,
      amount: input.amount,
      status: 'pending',
      payment_method: input.paymentMethod,
    })
    .select('*')
    .single();

  if (error) throw error;

  return data as Order;
}

/**
 * 更新订单状态
 */
export async function updateOrderStatus(
  id: string,
  status: 'pending' | 'paid' | 'failed' | 'refunded',
  codeId?: string
): Promise<Order> {
  const supabase = createServerClient();

  const updateData: any = {
    status,
    updated_at: new Date().toISOString(),
  };

  if (status === 'paid') {
    updateData.paid_at = new Date().toISOString();
    if (codeId) {
      updateData.code_id = codeId;
    }
  }

  const { data, error } = await supabase
    .from('orders')
    .update(updateData)
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw error;

  return data as Order;
}

/**
 * 删除订单
 */
export async function deleteOrder(id: string): Promise<void> {
  const supabase = createServerClient();

  const { error } = await supabase.from('orders').delete().eq('id', id);

  if (error) throw error;
}

/**
 * 获取订单详情
 */
export async function getOrderById(id: string): Promise<Order | null> {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return null;

  return data as Order;
}

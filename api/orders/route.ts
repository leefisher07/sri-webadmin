import { NextRequest, NextResponse } from 'next/server';
import { listOrders, createOrder } from '@/lib/services/orders';
import type { OrderFilters, CreateOrderInput } from '@/lib/types/admin';

/**
 * GET /api/admin/orders - 获取订单列表
 */
export async function GET(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const { searchParams } = new URL(request.url);

    const statusParam = searchParams.get('status') || 'all';

    const filters: OrderFilters = {
      page: parseInt(searchParams.get('page') || '1'),
      pageSize: parseInt(searchParams.get('pageSize') || '20'),
      status: statusParam as OrderFilters['status'],
      dateFrom: searchParams.get('dateFrom') || undefined,
      dateTo: searchParams.get('dateTo') || undefined,
    };

    const response = await listOrders(filters);
    return NextResponse.json(response);
  } catch (error) {
    console.error('[admin/orders][GET]', error);
    return NextResponse.json(
      { message: '获取订单列表失败', details: String(error) },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/orders - 创建订单
 */
export async function POST(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const body = (await request.json()) as CreateOrderInput;

    // 验证必填字段
    if (!body.amount || body.amount <= 0) {
      return NextResponse.json(
        { message: '订单金额必须大于0' },
        { status: 400 }
      );
    }

    if (!body.paymentMethod) {
      return NextResponse.json(
        { message: '请选择支付方式' },
        { status: 400 }
      );
    }

    // 验证联系方式至少提供一个
    if (!body.userEmail && !body.userPhone) {
      return NextResponse.json(
        { message: '请至少提供邮箱或手机号' },
        { status: 400 }
      );
    }

    const order = await createOrder(body);
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('[admin/orders][POST]', error);
    return NextResponse.json(
      { message: '创建订单失败', details: String(error) },
      { status: 400 }
    );
  }
}

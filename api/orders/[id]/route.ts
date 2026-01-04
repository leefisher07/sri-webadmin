import { NextRequest, NextResponse } from 'next/server';
import { updateOrderStatus, deleteOrder, getOrderById } from '@/lib/services/orders';

/**
 * GET /api/admin/orders/[id] - 获取订单详情
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // TODO: 添加管理员认证检查
    const order = await getOrderById(params.id);

    if (!order) {
      return NextResponse.json(
        { message: '订单不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error('[admin/orders/[id]][GET]', error);
    return NextResponse.json(
      { message: '获取订单详情失败', details: String(error) },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/admin/orders/[id] - 更新订单状态
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // TODO: 添加管理员认证检查
    const body = await request.json();
    const { status, codeId } = body;

    // 验证状态值
    const validStatuses = ['pending', 'paid', 'failed', 'refunded'];
    if (!status || !validStatuses.includes(status)) {
      return NextResponse.json(
        { message: '无效的订单状态' },
        { status: 400 }
      );
    }

    const order = await updateOrderStatus(params.id, status, codeId);
    return NextResponse.json(order);
  } catch (error) {
    console.error('[admin/orders/[id]][PATCH]', error);
    return NextResponse.json(
      { message: '更新订单状态失败', details: String(error) },
      { status: 400 }
    );
  }
}

/**
 * DELETE /api/admin/orders/[id] - 删除订单
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // TODO: 添加管理员认证检查
    await deleteOrder(params.id);
    return NextResponse.json({ message: '订单已删除' });
  } catch (error) {
    console.error('[admin/orders/[id]][DELETE]', error);
    return NextResponse.json(
      { message: '删除订单失败', details: String(error) },
      { status: 500 }
    );
  }
}

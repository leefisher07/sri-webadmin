import { NextRequest, NextResponse } from 'next/server';
import { getDashboardStats } from '@/lib/services/stats';

/**
 * GET /api/admin/stats - 获取统计数据
 */
export async function GET(request: NextRequest) {
  try {
    // TODO: 添加管理员认证检查
    const stats = await getDashboardStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('[admin/stats][GET]', error);
    return NextResponse.json(
      { message: '获取统计数据失败', details: String(error) },
      { status: 500 }
    );
  }
}

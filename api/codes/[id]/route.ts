import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/client';

/**
 * DELETE /api/admin/codes/[id] - 删除验证码
 */
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // TODO: 添加管理员认证检查
    const { id } = params;
    const supabase = createServerClient();

    const { error } = await supabase.from('access_codes').delete().eq('id', id);

    if (error) throw error;

    return NextResponse.json({ message: '删除成功' });
  } catch (error) {
    console.error('[admin/codes/[id]][DELETE]', error);
    return NextResponse.json({ message: '删除失败', details: String(error) }, { status: 500 });
  }
}

/**
 * PATCH /api/admin/codes/[id] - 更新验证码
 */
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // TODO: 添加管理员认证检查
    const { id } = params;
    const body = await request.json();
    const supabase = createServerClient();

    const updateData: any = {};

    if (body.expires_at) {
      updateData.expires_at = new Date(body.expires_at).toISOString();
    }
    if (typeof body.max_uses === 'number') {
      updateData.max_uses = body.max_uses;
    }
    if (body.description !== undefined) {
      updateData.description = body.description;
    }

    const { data, error } = await supabase.from('access_codes').update(updateData).eq('id', id).select('*').single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    console.error('[admin/codes/[id]][PATCH]', error);
    return NextResponse.json({ message: '更新失败', details: String(error) }, { status: 500 });
  }
}

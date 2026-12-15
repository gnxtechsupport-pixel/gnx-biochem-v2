import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbDeleteCoupon } from '@/lib/pg';

export async function DELETE(req: Request, ctx: { params: Promise<{ code: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { code } = await ctx.params;
  const ok = await dbDeleteCoupon(code);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}

import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbUpdateEnquiry } from '@/lib/pg';

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json();
  const ok = await dbUpdateEnquiry(id, body);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}

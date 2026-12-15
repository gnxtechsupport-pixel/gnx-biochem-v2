import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbDeleteReview, dbUpdateReview } from '@/lib/pg';

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json();
  const ok = await dbUpdateReview(id, body);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const ok = await dbDeleteReview(id);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}

import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbUpdateProduct } from '@/lib/pg';

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json();
  const product = await dbUpdateProduct(id, body);
  if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  return NextResponse.json({ product });
}

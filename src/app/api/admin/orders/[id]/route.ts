import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { statusToEventKey } from '@/lib/notifications';
import { triggerOrderNotification } from '@/lib/notify-dispatch';
import { dbGetOrderById, dbUpdateOrder } from '@/lib/pg';

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json();
  const prev = await dbGetOrderById(id);
  const order = await dbUpdateOrder(id, body);
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

  if (prev && body.status && body.status !== prev.status) {
    const evt = statusToEventKey(body.status);
    if (evt) await triggerOrderNotification(order, evt);
  }
  return NextResponse.json({ order });
}

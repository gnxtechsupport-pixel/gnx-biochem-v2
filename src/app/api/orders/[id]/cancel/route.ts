import { NextResponse } from 'next/server';
import { dbGetOrderById, dbUpdateOrder } from '@/lib/pg';

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const order = await dbGetOrderById(id);
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  const phone = String(body.phone || '').replace(/\D/g, '').slice(-10);
  if (phone !== order.customer.phone) {
    return NextResponse.json({ error: 'Phone number does not match this order.' }, { status: 403 });
  }
  if (!['Pending Payment', 'Placed', 'Confirmed'].includes(order.status)) {
    return NextResponse.json({ error: `Order is already "${order.status}" and cannot be cancelled online.` }, { status: 400 });
  }
  const updated = await dbUpdateOrder(order.id, { status: 'Cancelled', note: 'Cancelled by customer online' });
  return NextResponse.json({ order: updated });
}

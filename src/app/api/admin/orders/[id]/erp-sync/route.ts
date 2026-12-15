import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { pushInvoiceToGnxOneErp } from '@/lib/erp';
import { dbGetOrderById, dbGetSettings, dbUpdateOrderErpSync } from '@/lib/pg';

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const [order, settings] = await Promise.all([dbGetOrderById(id), dbGetSettings()]);
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

  const result = await pushInvoiceToGnxOneErp(order, settings);
  const updated = await dbUpdateOrderErpSync(order.id, {
    status: result.status,
    voucherNo: result.voucherNo,
    error: result.error || '',
  });

  return NextResponse.json({
    ok: result.ok,
    status: result.status,
    voucherNo: result.voucherNo || '',
    error: result.error || '',
    order: updated,
    payload: result.payload,
  });
}

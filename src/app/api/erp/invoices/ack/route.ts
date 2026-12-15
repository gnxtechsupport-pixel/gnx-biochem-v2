import { NextResponse } from 'next/server';
import { dbGetSettings, dbUpdateOrderErpSync } from '@/lib/pg';

/**
 * GNX One ERP Acknowledgment Endpoint:
 * POST /api/erp/invoices/ack
 * Header: X-GNX-ERP-API-Key
 * Body: { invoiceNo: "GNX-ECM/26-27/0001", erpVoucherNo: "ERP-VCH-9001", status?: "Synced" | "Failed", error?: "" }
 */
export async function POST(req: Request) {
  const settings = await dbGetSettings();
  const expectedKey = (settings.erpApiKey || process.env.GNX_ERP_API_KEY || '').trim();
  const providedKey = (req.headers.get('x-gnx-erp-api-key') || '').trim();
  if (expectedKey && providedKey !== expectedKey) {
    return NextResponse.json({ error: 'Unauthorized: Invalid X-GNX-ERP-API-Key header.' }, { status: 401 });
  }

  const body = await req.json();
  const ref = String(body.invoiceNo || body.orderId || '').trim();
  if (!ref) return NextResponse.json({ error: 'invoiceNo or orderId is required.' }, { status: 400 });

  const nextStatus = body.status === 'Failed' ? 'Failed' : 'Synced';
  const updated = await dbUpdateOrderErpSync(ref, {
    status: nextStatus,
    voucherNo: String(body.erpVoucherNo || body.voucherNo || ''),
    error: String(body.error || ''),
  });
  if (!updated) return NextResponse.json({ error: `Invoice/Order "${ref}" not found.` }, { status: 404 });

  return NextResponse.json({
    ok: true,
    invoiceNo: updated.invoiceNo,
    orderId: updated.id,
    erpSyncStatus: updated.erpSyncStatus,
    erpVoucherNo: updated.erpVoucherNo,
    erpSyncedAt: updated.erpSyncedAt,
  });
}

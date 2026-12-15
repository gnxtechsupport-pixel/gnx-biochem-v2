import { NextResponse } from 'next/server';
import { buildErpInvoicePayload } from '@/lib/erp';
import { dbGetOrders, dbGetSettings } from '@/lib/pg';

/**
 * GNX One ERP Pull Endpoint:
 * GET /api/erp/invoices?status=pending|all
 * Header: X-GNX-ERP-API-Key: <configured ERP API Key>
 */
export async function GET(req: Request) {
  const settings = await dbGetSettings();
  const expectedKey = (settings.erpApiKey || process.env.GNX_ERP_API_KEY || '').trim();
  const providedKey = (req.headers.get('x-gnx-erp-api-key') || new URL(req.url).searchParams.get('apiKey') || '').trim();

  if (expectedKey && providedKey !== expectedKey) {
    return NextResponse.json({ error: 'Unauthorized: Invalid X-GNX-ERP-API-Key header.' }, { status: 401 });
  }

  const statusFilter = (new URL(req.url).searchParams.get('status') || 'pending').toLowerCase();
  const orders = await dbGetOrders();
  const eligible = orders.filter(o => {
    if (o.status === 'Pending Payment') return false;
    if (statusFilter === 'pending') return o.erpSyncStatus !== 'Synced';
    return true;
  });

  return NextResponse.json({
    ok: true,
    erpTarget: 'GNX_ONE_ERP',
    invoiceSeries: settings.invoiceSeries || 'GNX-ECM/26-27/',
    count: eligible.length,
    invoices: eligible.map(o => ({
      erpSyncStatus: o.erpSyncStatus,
      erpVoucherNo: o.erpVoucherNo,
      ...buildErpInvoicePayload(o, settings),
    })),
  });
}

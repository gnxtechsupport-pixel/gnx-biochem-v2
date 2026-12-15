import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { buildAnalytics, customersToCsv, hsnToCsv, inventoryToCsv, ordersToCsv } from '@/lib/commerce';
import { buildErpInvoicePayload } from '@/lib/erp';
import { dbGetCoupons, dbGetCustomers, dbGetEnquiries, dbGetOrders, dbGetProducts, dbGetSettings, dbListAllReviews } from '@/lib/pg';

export async function GET(req: Request, ctx: { params: Promise<{ type: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { type } = await ctx.params;
  const today = new Date().toISOString().slice(0, 10);

  if (type === 'orders') {
    const csv = ordersToCsv(await dbGetOrders());
    return new NextResponse(csv, {
      headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="gnx-orders-gstr1-${today}.csv"` },
    });
  }
  if (type === 'hsn') {
    const [orders, products] = await Promise.all([dbGetOrders(), dbGetProducts(true)]);
    const csv = hsnToCsv(buildAnalytics(orders, products).hsnSummary);
    return new NextResponse(csv, {
      headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="gnx-hsn-gst-${today}.csv"` },
    });
  }
  if (type === 'inventory') {
    const csv = inventoryToCsv(await dbGetProducts(true));
    return new NextResponse(csv, {
      headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="gnx-inventory-${today}.csv"` },
    });
  }
  if (type === 'customers') {
    const csv = customersToCsv(await dbGetCustomers());
    return new NextResponse(csv, {
      headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="gnx-customers-${today}.csv"` },
    });
  }
  if (type === 'erp-json') {
    const [orders, settings] = await Promise.all([dbGetOrders(), dbGetSettings()]);
    const payloads = orders.filter(o => o.status !== 'Pending Payment').map(o => buildErpInvoicePayload(o, settings));
    return new NextResponse(JSON.stringify({ erpTarget: 'GNX_ONE_ERP', invoiceSeries: settings.invoiceSeries, count: payloads.length, invoices: payloads }, null, 2), {
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': `attachment; filename="gnx-one-erp-invoices-${today}.json"` },
    });
  }
  if (type === 'backup') {
    const [orders, products, enquiries, reviews, coupons, settings] = await Promise.all([
      dbGetOrders(), dbGetProducts(true), dbGetEnquiries(), dbListAllReviews(), dbGetCoupons(), dbGetSettings(),
    ]);
    return new NextResponse(JSON.stringify({ exportedAt: new Date().toISOString(), settings, coupons, products, orders, enquiries, reviews }, null, 2), {
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': `attachment; filename="gnx-pg-backup-${today}.json"` },
    });
  }
  return NextResponse.json({ error: 'Unknown export type' }, { status: 404 });
}

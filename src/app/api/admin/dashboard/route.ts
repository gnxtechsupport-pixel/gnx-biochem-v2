import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { buildAnalytics, getRazorpayConfig } from '@/lib/commerce';
import {
  dbGetCoupons,
  dbGetCustomers,
  dbGetEnquiries,
  dbGetNotificationLogs,
  dbGetNotificationTemplates,
  dbGetOrders,
  dbGetProducts,
  dbGetSettings,
  dbListAllReviews,
  getPg,
} from '@/lib/pg';

export async function GET(req: Request) {
  const sess = verifyAdminToken(req.headers.get('authorization'));
  if (!sess) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const [pg, settings, orders, products, enquiries, reviews, coupons, notificationTemplates, notificationLogs] = await Promise.all([
    getPg(),
    dbGetSettings(),
    dbGetOrders(),
    dbGetProducts(true),
    dbGetEnquiries(),
    dbListAllReviews(),
    dbGetCoupons(),
    dbGetNotificationTemplates(),
    dbGetNotificationLogs(60),
  ]);
  const customers = await dbGetCustomers(orders);
  const activeOrders = orders.filter(o => o.status !== 'Cancelled' && o.status !== 'Returned');
  const revenue = activeOrders.reduce((s, o) => s + o.pricing.grandTotal, 0);
  const taxableTotal = activeOrders.reduce((s, o) => s + o.pricing.taxableValue, 0);
  const gstCollected = activeOrders.reduce((s, o) => s + o.pricing.gstTotal, 0);
  const cgstTotal = activeOrders.reduce((s, o) => s + o.pricing.cgst, 0);
  const sgstTotal = activeOrders.reduce((s, o) => s + o.pricing.sgst, 0);
  const igstTotal = activeOrders.reduce((s, o) => s + o.pricing.igst, 0);

  const thresh = settings.lowStockThreshold || 15;
  let totalSkus = 0, outOfStockCount = 0, inventoryValue = 0;
  const lowStock: { id: string; name: string; size: string; stock: number; price: number }[] = [];
  products.forEach(p => p.packs.forEach(pk => {
    totalSkus++;
    if (pk.price > 0) {
      inventoryValue += pk.price * pk.stock;
      if (pk.stock === 0) outOfStockCount++;
      if (pk.stock <= thresh) lowStock.push({ id: p.id, name: p.name, size: pk.size, stock: pk.stock, price: pk.price });
    }
  }));

  return NextResponse.json({
    databaseDriver: pg.mode,
    razorpayLive: getRazorpayConfig().liveReady,
    stats: {
      totalOrders: orders.length,
      activeOrders: activeOrders.length,
      pendingDispatch: activeOrders.filter(o => ['Placed', 'Confirmed', 'Packed'].includes(o.status)).length,
      deliveredCount: activeOrders.filter(o => o.status === 'Delivered').length,
      codOrders: activeOrders.filter(o => o.paymentMethod === 'COD').length,
      onlineOrders: activeOrders.filter(o => o.paymentMethod === 'ONLINE').length,
      codRevenue: Math.round(activeOrders.filter(o => o.paymentMethod === 'COD').reduce((s, o) => s + o.pricing.grandTotal, 0)),
      onlineRevenue: Math.round(activeOrders.filter(o => o.paymentMethod === 'ONLINE').reduce((s, o) => s + o.pricing.grandTotal, 0)),
      revenue: Math.round(revenue),
      aov: activeOrders.length ? Math.round(revenue / activeOrders.length) : 0,
      taxableTotal: +taxableTotal.toFixed(2),
      gstCollected: +gstCollected.toFixed(2),
      cgstTotal: +cgstTotal.toFixed(2),
      sgstTotal: +sgstTotal.toFixed(2),
      igstTotal: +igstTotal.toFixed(2),
      newEnquiries: enquiries.filter(e => e.status === 'New').length,
      totalProducts: products.length,
      totalSkus,
      lowStockCount: lowStock.length,
      outOfStockCount,
      inventoryValue: Math.round(inventoryValue),
      totalCustomers: customers.length,
      repeatCustomers: customers.filter(c => c.orderCount > 1).length,
      totalReviews: reviews.length,
    },
    analytics: buildAnalytics(orders, products),
    lowStock,
    orders,
    products,
    customers,
    enquiries,
    reviews,
    coupons,
    settings,
    notificationTemplates,
    notificationLogs,
  });
}

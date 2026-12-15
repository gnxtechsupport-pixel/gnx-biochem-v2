import { NextResponse } from 'next/server';
import { verifyCustomerToken } from '@/lib/auth';
import {
  dbFindOrdersByQuery,
  dbGetCustomerProfile,
  dbGetProducts,
  dbGetReturnRequests,
  dbListAllReviews,
} from '@/lib/pg';

export async function GET(req: Request) {
  const sess = verifyCustomerToken(req.headers.get('authorization'));
  if (!sess) return NextResponse.json({ error: 'Please sign in to view your account.' }, { status: 401 });

  const [profile, orders, allProducts, returns, allReviews] = await Promise.all([
    dbGetCustomerProfile(sess.phone),
    dbFindOrdersByQuery(sess.phone),
    dbGetProducts(false),
    dbGetReturnRequests(sess.phone),
    dbListAllReviews(),
  ]);

  const activeOrders = orders.filter(o => !['Delivered', 'Cancelled', 'Returned'].includes(o.status));
  const totalSpent = orders
    .filter(o => o.status !== 'Cancelled' && o.status !== 'Returned')
    .reduce((s, o) => s + o.pricing.grandTotal, 0);

  const wishSet = new Set(profile.wishlist || []);
  const wishlistProducts = allProducts.filter(p => wishSet.has(p.id));
  const myReviews = profile.name
    ? allReviews.filter(r => r.name.toLowerCase() === profile.name.toLowerCase())
    : [];

  return NextResponse.json({
    profile,
    orders,
    wishlistProducts,
    returns,
    myReviews,
    stats: {
      totalOrders: orders.length,
      activeShipments: activeOrders.length,
      deliveredOrders: orders.filter(o => o.status === 'Delivered').length,
      totalSpent: Math.round(totalSpent),
      savedCount: wishlistProducts.length,
    },
  });
}

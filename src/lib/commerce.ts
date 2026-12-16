import crypto from 'crypto';
import Razorpay from 'razorpay';
import type {
  CheckoutQuote,
  CustomerSummary,
  Order,
  OrderItem,
  PincodeInfo,
  Product,
  StoreSettings,
} from '@/types';
import { dbGetCoupons, dbGetProductById, dbGetSettings } from './pg';

const PIN_PREFIX_STATE: Record<string, [string, string]> = {
  '11': ['Delhi', 'North'], '12': ['Haryana', 'North'], '13': ['Haryana', 'North'],
  '14': ['Punjab', 'North'], '15': ['Punjab', 'North'], '16': ['Chandigarh', 'North'],
  '17': ['Himachal Pradesh', 'North'], '18': ['Jammu & Kashmir', 'North'], '19': ['Jammu & Kashmir', 'North'],
  '20': ['Uttar Pradesh', 'North'], '21': ['Uttar Pradesh', 'North'], '22': ['Uttar Pradesh', 'North'],
  '23': ['Uttar Pradesh', 'North'], '24': ['Uttar Pradesh', 'North'], '25': ['Uttar Pradesh', 'North'],
  '26': ['Uttarakhand', 'North'], '27': ['Uttar Pradesh', 'North'], '28': ['Uttar Pradesh', 'North'],
  '30': ['Rajasthan', 'West'], '31': ['Rajasthan', 'West'], '32': ['Rajasthan', 'West'],
  '33': ['Rajasthan', 'West'], '34': ['Rajasthan', 'West'],
  '36': ['Gujarat', 'West'], '37': ['Gujarat', 'West'], '38': ['Gujarat', 'West'], '39': ['Gujarat', 'West'],
  '40': ['Maharashtra', 'Local'], '41': ['Maharashtra', 'Local'], '42': ['Maharashtra', 'Local'],
  '43': ['Maharashtra', 'Local'], '44': ['Maharashtra', 'Local'],
  '45': ['Madhya Pradesh', 'Central'], '46': ['Madhya Pradesh', 'Central'], '47': ['Madhya Pradesh', 'Central'],
  '48': ['Madhya Pradesh', 'Central'], '49': ['Chhattisgarh', 'Central'],
  '50': ['Telangana', 'South'], '51': ['Andhra Pradesh', 'South'], '52': ['Andhra Pradesh', 'South'], '53': ['Andhra Pradesh', 'South'],
  '56': ['Karnataka', 'South'], '57': ['Karnataka', 'South'], '58': ['Karnataka', 'South'], '59': ['Karnataka', 'South'],
  '60': ['Tamil Nadu', 'South'], '61': ['Tamil Nadu', 'South'], '62': ['Tamil Nadu', 'South'],
  '63': ['Tamil Nadu', 'South'], '64': ['Tamil Nadu', 'South'],
  '67': ['Kerala', 'South'], '68': ['Kerala', 'South'], '69': ['Kerala', 'South'],
  '70': ['West Bengal', 'East'], '71': ['West Bengal', 'East'], '72': ['West Bengal', 'East'],
  '73': ['West Bengal', 'East'], '74': ['West Bengal', 'East'],
  '75': ['Odisha', 'East'], '76': ['Odisha', 'East'], '77': ['Odisha', 'East'],
  '78': ['Assam', 'NorthEast'], '79': ['North East', 'NorthEast'],
  '80': ['Bihar', 'East'], '81': ['Bihar', 'East'], '82': ['Jharkhand', 'East'],
  '83': ['Jharkhand', 'East'], '84': ['Bihar', 'East'], '85': ['Bihar', 'East'],
};

const ZONE_CONFIG: Record<string, { etaDays: string; base: number; perKg: number; cod: boolean }> = {
  Local:     { etaDays: '2–4 days', base: 60,  perKg: 18, cod: true },
  West:      { etaDays: '3–5 days', base: 80,  perKg: 24, cod: true },
  Central:   { etaDays: '3–5 days', base: 90,  perKg: 26, cod: true },
  South:     { etaDays: '4–6 days', base: 95,  perKg: 28, cod: true },
  North:     { etaDays: '4–7 days', base: 105, perKg: 30, cod: true },
  East:      { etaDays: '5–7 days', base: 110, perKg: 32, cod: true },
  NorthEast: { etaDays: '6–9 days', base: 140, perKg: 42, cod: false },
};

export const STATE_CODES: Record<string, string> = {
  Maharashtra: '27', Gujarat: '24', 'Madhya Pradesh': '23', Karnataka: '29',
  Rajasthan: '08', 'Tamil Nadu': '33', 'Andhra Pradesh': '37', Telangana: '36',
  'Uttar Pradesh': '09', Punjab: '03', Haryana: '06', Delhi: '07',
  Bihar: '10', 'West Bengal': '19', Kerala: '32', Odisha: '21',
  Chhattisgarh: '22', Jharkhand: '20', Assam: '18', Uttarakhand: '05',
  'Himachal Pradesh': '02', 'Jammu & Kashmir': '01',
};

export function inrInWords(num: number): string {
  const n = Math.round(Number(num) || 0);
  if (n === 0) return 'INR Zero Only';
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const two = (x: number) => (x < 20 ? ones[x] : tens[Math.floor(x / 10)] + (x % 10 ? ' ' + ones[x % 10] : ''));
  const three = (x: number) => (x >= 100 ? ones[Math.floor(x / 100)] + ' Hundred' + (x % 100 ? ' ' : '') : '') + two(x % 100);
  let rem = n;
  const parts: string[] = [];
  const cr = Math.floor(rem / 10000000); rem %= 10000000;
  const lk = Math.floor(rem / 100000);   rem %= 100000;
  const th = Math.floor(rem / 1000);     rem %= 1000;
  if (cr) parts.push(three(cr) + ' Crore');
  if (lk) parts.push(two(lk) + ' Lakh');
  if (th) parts.push(two(th) + ' Thousand');
  if (rem) parts.push(three(rem));
  return 'INR ' + parts.join(' ').trim() + ' Only';
}

export function lookupPincode(rawPin: string, settings?: StoreSettings): PincodeInfo {
  const s = settings || { freeShippingAbove: 1499, codEnabled: true } as StoreSettings;
  const pin = String(rawPin || '').replace(/\D/g, '');
  if (!/^[1-9]\d{5}$/.test(pin)) {
    return { valid: false, serviceable: false, message: 'Please enter a valid 6-digit Indian pincode.' };
  }
  const info = PIN_PREFIX_STATE[pin.slice(0, 2)] || ['India', 'North'];
  const [state, zone] = info;
  const zc = ZONE_CONFIG[zone] || ZONE_CONFIG.North;
  return {
    valid: true,
    serviceable: true,
    pincode: pin,
    state,
    zone,
    isMaharashtra: state === 'Maharashtra',
    etaDays: zc.etaDays,
    codAvailable: !!(s.codEnabled && zc.cod),
    freeShippingAbove: s.freeShippingAbove || 1499,
  };
}

export async function buildCheckoutQuote(payload: {
  items: { id: string; size: string; qty: number }[];
  pincode?: string;
  state?: string;
  couponCode?: string;
  paymentMethod?: string;
}): Promise<CheckoutQuote> {
  const settings = await dbGetSettings();
  const freeThresh = settings.freeShippingAbove || 1499;
  const rawItems = Array.isArray(payload.items) ? payload.items : [];
  if (!rawItems.length) {
    return { error: 'Your cart is empty.' } as CheckoutQuote;
  }

  const pinInfo: PincodeInfo = payload.pincode
    ? lookupPincode(payload.pincode, settings)
    : {
        valid: false, serviceable: true, state: payload.state || 'Maharashtra', zone: 'Local',
        isMaharashtra: (payload.state || 'Maharashtra').toLowerCase().includes('maharashtra'),
        etaDays: '3–5 days', codAvailable: !!settings.codEnabled, freeShippingAbove: freeThresh,
      };

  const validatedItems: OrderItem[] = [];
  let subtotal = 0, totalWeightKg = 0, totalGst = 0, totalTaxable = 0;

  for (const it of rawItems) {
    const prod = await dbGetProductById(it.id);
    if (!prod || !prod.active) return { error: `Product not available: ${it.id}` } as CheckoutQuote;
    const pk = prod.packs.find(x => x.size === it.size);
    if (!pk) return { error: `Pack "${it.size}" not found for ${prod.name}` } as CheckoutQuote;
    if (!pk.price || pk.price <= 0) {
      return { error: `${prod.name} (${pk.size}) is available via bulk enquiry only — please enquire on WhatsApp.` } as CheckoutQuote;
    }
    const qty = Math.max(1, Math.min(50, parseInt(String(it.qty), 10) || 1));
    if (pk.stock < qty) {
      return { error: `Only ${pk.stock} unit(s) of ${prod.name} (${pk.size}) left in stock.` } as CheckoutQuote;
    }

    const lineTotal = +(pk.price * qty).toFixed(2);
    const gstRate = prod.gstRate || 5;
    const taxableValue = +(lineTotal / (1 + gstRate / 100)).toFixed(2);
    const gstAmount = +(lineTotal - taxableValue).toFixed(2);
    const lineWeight = +(pk.weightKg * qty).toFixed(2);

    subtotal += lineTotal;
    totalTaxable += taxableValue;
    totalGst += gstAmount;
    totalWeightKg += lineWeight;

    validatedItems.push({
      id: prod.id, sku: pk.sku, name: prod.name, cat: prod.cat, img: prod.img,
      size: pk.size, qty, unitPrice: pk.price, lineTotal, weightKg: lineWeight,
      hsn: prod.hsn || '31010099', gstRate, taxableValue, gstAmount,
    });
  }

  let couponApplied: { code: string; desc: string } | null = null;
  let couponError: string | null = null;
  let discount = 0;
  let freeShipByCoupon = false;

  if (payload.couponCode && payload.couponCode.trim()) {
    const code = payload.couponCode.trim().toUpperCase();
    const coupons = await dbGetCoupons();
    const c = coupons.find(x => x.code === code && x.active);
    if (!c) couponError = `Coupon "${code}" is not valid.`;
    else if (subtotal < c.minOrder) couponError = `Minimum order of Rs. ${c.minOrder} required for ${code}.`;
    else {
      couponApplied = { code: c.code, desc: c.desc };
      if (c.type === 'percent') discount = Math.min(c.maxDiscount, Math.round((subtotal * c.value) / 100));
      else if (c.type === 'flat') discount = Math.min(c.maxDiscount, c.value);
      else if (c.type === 'freeship') freeShipByCoupon = true;
    }
  }

  const zc = ZONE_CONFIG[pinInfo.zone || 'Local'] || ZONE_CONFIG.Local;
  let shipping = 0;
  const isHeavyBulk = totalWeightKg > 15;
  if (freeShipByCoupon && !isHeavyBulk) shipping = 0;
  else if (subtotal >= freeThresh && !isHeavyBulk) shipping = 0;
  else {
    const billableKg = Math.max(1, Math.ceil(totalWeightKg));
    shipping = Math.round(zc.base + Math.max(0, billableKg - 1) * zc.perKg);
    if (isHeavyBulk) shipping = Math.round(billableKg * (pinInfo.zone === 'Local' ? 12 : 18));
  }

  const paymentMethod = payload.paymentMethod === 'COD' ? 'COD' : 'ONLINE';
  let codFee = 0;
  let codWarning: string | null = null;
  if (paymentMethod === 'COD') {
    if (!settings.codEnabled) codWarning = 'Cash on Delivery is currently disabled by store settings.';
    else if (!pinInfo.codAvailable) codWarning = 'Cash on Delivery is not available for this pincode — please pay online via UPI/Card.';
    else if (subtotal > (settings.codMaxOrder || 10000)) codWarning = `Cash on Delivery is available up to Rs. ${settings.codMaxOrder}.`;
    else codFee = subtotal >= freeThresh ? 0 : (settings.codFee || 40);
  }

  const grandTotal = Math.max(1, Math.round(subtotal - discount + shipping + codFee));
  const isMH = !!pinInfo.isMaharashtra || (payload.state || '').toLowerCase().includes('maharashtra');
  const gstRounded = +totalGst.toFixed(2);
  const cgst = isMH ? +(gstRounded / 2).toFixed(2) : 0;
  const sgst = isMH ? +(gstRounded - cgst).toFixed(2) : 0;
  const igst = isMH ? 0 : gstRounded;

  return {
    items: validatedItems,
    shippingMeta: pinInfo,
    pricing: {
      subtotal: +subtotal.toFixed(2),
      discount,
      shipping,
      codFee,
      totalWeightKg: +totalWeightKg.toFixed(2),
      taxableValue: +totalTaxable.toFixed(2),
      gstTotal: gstRounded,
      cgst, sgst, igst,
      taxType: isMH ? 'CGST + SGST (Maharashtra)' : 'IGST (Inter-state)',
      grandTotal,
      freeShippingUnlocked: shipping === 0,
      freeShippingRemaining: isHeavyBulk ? 0 : Math.max(0, freeThresh - subtotal),
    },
    couponApplied,
    couponError,
    codWarning,
  };
}

export class RazorpayGatewayError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = 'RazorpayGatewayError';
    this.statusCode = statusCode;
  }
}

export function getRazorpayConfig() {
  const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  const webhookSecret = (process.env.RAZORPAY_WEBHOOK_SECRET || '').trim();
  const liveReady = keyId.startsWith('rzp_') && !keyId.includes('xxxx') && keySecret.length >= 10;
  return { keyId, keySecret, webhookSecret, liveReady };
}

export async function createRazorpayOrder(amountInr: number, receiptId: string, notes?: Record<string, string>) {
  const amountPaise = Math.round(amountInr * 100);
  if (!Number.isFinite(amountPaise) || amountPaise < 100) {
    throw new RazorpayGatewayError('Order amount must be at least 100 paise (₹1).', 400);
  }

  const cfg = getRazorpayConfig();
  if (!cfg.liveReady) {
    const sandboxId = 'order_test_' + crypto.randomBytes(6).toString('hex');
    return {
      mode: 'sandbox' as const,
      razorpayOrderId: sandboxId,
      order_id: sandboxId,
      keyId: null as string | null,
      amountPaise,
      amount: amountPaise,
      currency: 'INR',
    };
  }

  try {
    const rzp = new Razorpay({ key_id: cfg.keyId, key_secret: cfg.keySecret });
    const created = await rzp.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: receiptId.slice(0, 40),
      notes: notes || {},
    });
    const orderAmount = Number(created.amount) || amountPaise;
    const currency = created.currency || 'INR';
    return {
      mode: 'razorpay' as const,
      razorpayOrderId: created.id,
      order_id: created.id,
      keyId: cfg.keyId,
      amountPaise: orderAmount,
      amount: orderAmount,
      currency,
    };
  } catch (err: unknown) {
    const e = err as { statusCode?: number; error?: { description?: string; code?: string }; message?: string };
    const status = e?.statusCode === 401 ? 401 : 500;
    const rawDesc = e?.error?.description || e?.message || 'Unknown Razorpay error';
    console.error('[Razorpay] Order creation failed:', { status, code: e?.error?.code, rawDesc });
    const friendlyMessage =
      status === 401
        ? 'Online payment gateway is temporarily unavailable due to gateway authentication. Please choose Cash on Delivery (COD) or try again shortly.'
        : 'Unable to initialize online payment right now. Please try again or choose Cash on Delivery (COD).';
    throw new RazorpayGatewayError(friendlyMessage, status);
  }
}

export function verifyRazorpaySignature(orderId: string, paymentId: string, signature: string): boolean {
  const cfg = getRazorpayConfig();
  if (!cfg.liveReady) return true;
  if (!orderId || !paymentId || !signature) return false;
  const expected = crypto.createHmac('sha256', cfg.keySecret).update(`${orderId}|${paymentId}`).digest('hex');
  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(signature, 'utf8');
  if (expectedBuf.length !== receivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

export function verifyRazorpayWebhookSignature(rawBody: string, signature: string): boolean {
  const cfg = getRazorpayConfig();
  if (!cfg.webhookSecret) return true;
  if (!signature) return false;
  const expected = crypto.createHmac('sha256', cfg.webhookSecret).update(rawBody).digest('hex');
  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(signature, 'utf8');
  if (expectedBuf.length !== receivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

export function buildAnalytics(orders: Order[], products: Product[]) {
  const active = orders.filter(o => o.status !== 'Cancelled' && o.status !== 'Returned');
  const prodCatMap = new Map(products.map(p => [p.id, p.cat]));

  const days: { date: string; label: string; revenue: number; orders: number }[] = [];
  const dayMap = new Map<string, { date: string; label: string; revenue: number; orders: number }>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const key = d.toISOString().slice(0, 10);
    const entry = { date: key, label: key.slice(5), revenue: 0, orders: 0 };
    days.push(entry);
    dayMap.set(key, entry);
  }

  const byCat: Record<string, number> = {};
  const byProd: Record<string, { name: string; qty: number; revenue: number }> = {};
  const byCrop: Record<string, number> = {};
  const hsnMap: Record<string, { hsn: string; gstRate: number; qty: number; taxable: number; cgst: number; sgst: number; igst: number; total: number }> = {};

  for (const o of active) {
    const dKey = o.createdAt.slice(0, 10);
    const dm = dayMap.get(dKey);
    if (dm) { dm.revenue += o.pricing.grandTotal; dm.orders += 1; }
    if (o.customer.crop?.trim()) {
      const cp = o.customer.crop.trim();
      byCrop[cp] = (byCrop[cp] || 0) + 1;
    }
    const isMH = o.pricing.igst === 0;
    for (const it of o.items) {
      const cat = it.cat || prodCatMap.get(it.id) || 'other';
      byCat[cat] = (byCat[cat] || 0) + it.lineTotal;
      byProd[it.name] = byProd[it.name] || { name: it.name, qty: 0, revenue: 0 };
      byProd[it.name].qty += it.qty;
      byProd[it.name].revenue += it.lineTotal;

      const hKey = `${it.hsn}|${it.gstRate}`;
      if (!hsnMap[hKey]) {
        hsnMap[hKey] = { hsn: it.hsn, gstRate: it.gstRate, qty: 0, taxable: 0, cgst: 0, sgst: 0, igst: 0, total: 0 };
      }
      const h = hsnMap[hKey];
      h.qty += it.qty;
      h.taxable += it.taxableValue;
      h.total += it.lineTotal;
      if (isMH) {
        const half = +(it.gstAmount / 2).toFixed(2);
        h.cgst += half;
        h.sgst += +(it.gstAmount - half).toFixed(2);
      } else {
        h.igst += it.gstAmount;
      }
    }
  }

  return {
    last7Days: days,
    byCategory: Object.entries(byCat).map(([cat, revenue]) => ({ cat, revenue: Math.round(revenue) })).sort((a, b) => b.revenue - a.revenue),
    topProducts: Object.values(byProd).sort((a, b) => b.revenue - a.revenue).slice(0, 6),
    topCrops: Object.entries(byCrop).map(([crop, count]) => ({ crop, count })).sort((a, b) => b.count - a.count).slice(0, 6),
    hsnSummary: Object.values(hsnMap).map(h => ({
      ...h, taxable: +h.taxable.toFixed(2), cgst: +h.cgst.toFixed(2), sgst: +h.sgst.toFixed(2), igst: +h.igst.toFixed(2), total: +h.total.toFixed(2),
    })),
  };
}

const escCsv = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;

export function ordersToCsv(orders: Order[]): string {
  const headers = [
    'Order ID', 'Invoice No', 'Date', 'Source', 'Status', 'Payment Method', 'Payment Status',
    'Customer Name', 'Phone', 'Village/City', 'State', 'Pincode', 'Customer GSTIN', 'Crop',
    'Items Summary', 'Subtotal', 'Discount', 'Shipping', 'COD Fee', 'Taxable Value', 'CGST', 'SGST', 'IGST', 'Grand Total', 'Courier', 'AWB',
  ];
  const lines = [headers.map(escCsv).join(',')];
  for (const o of orders) {
    const p = o.pricing;
    const c = o.customer;
    lines.push([
      o.id, o.invoiceNo, o.createdAt.slice(0, 10), o.source, o.status, o.paymentMethod, o.paymentStatus,
      c.name, c.phone, c.city, c.state, c.pincode, c.gstin, c.crop,
      o.items.map(i => `${i.name} (${i.size}) x${i.qty}`).join('; '),
      p.subtotal, p.discount, p.shipping, p.codFee, p.taxableValue, p.cgst, p.sgst, p.igst, p.grandTotal, o.courier, o.awb,
    ].map(escCsv).join(','));
  }
  return '\uFEFF' + lines.join('\r\n');
}

export function hsnToCsv(hsnRows: ReturnType<typeof buildAnalytics>['hsnSummary']): string {
  const headers = ['HSN Code', 'GST Rate (%)', 'Total Qty', 'Taxable Value', 'CGST', 'SGST', 'IGST', 'Total Invoice Value'];
  return '\uFEFF' + [headers.map(escCsv).join(','), ...hsnRows.map(h => [h.hsn, h.gstRate, h.qty, h.taxable, h.cgst, h.sgst, h.igst, h.total].map(escCsv).join(','))].join('\r\n');
}

export function inventoryToCsv(products: Product[]): string {
  const headers = ['Product ID', 'Product Name', 'Category', 'Active', 'SKU', 'Pack Size', 'HSN', 'GST %', 'MRP', 'Selling Price', 'Stock Qty', 'Stock Value'];
  const lines = [headers.map(escCsv).join(',')];
  for (const p of products) {
    for (const pk of p.packs) {
      lines.push([p.id, p.name, p.cat, p.active ? 'Yes' : 'No', pk.sku, pk.size, p.hsn, p.gstRate, pk.mrp ?? '', pk.price, pk.stock, Math.round(pk.price * pk.stock)].map(escCsv).join(','));
    }
  }
  return '\uFEFF' + lines.join('\r\n');
}

export function customersToCsv(customers: CustomerSummary[]): string {
  const headers = ['Farmer / Customer Name', 'Mobile', 'Email', 'Village/City', 'State', 'Pincode', 'Primary Crop', 'Acres', 'GSTIN', 'Total Orders', 'Total Spent (INR)', 'Last Order Date'];
  return '\uFEFF' + [headers.map(escCsv).join(','), ...customers.map(c => [c.name, c.phone, c.email, c.city, c.state, c.pincode, c.crop, c.acres, c.gstin, c.orderCount, Math.round(c.totalSpent), c.lastOrderAt.slice(0, 10)].map(escCsv).join(','))].join('\r\n');
}

import type { Order, StoreSettings } from '@/types';
import { inrInWords, STATE_CODES } from './format';

export interface GnxOneErpInvoicePayload {
  integrationSource: 'GNX_ECOMMERCE_WEBSITE';
  erpTarget: 'GNX_ONE_ERP';
  invoiceSeries: string;
  invoiceNo: string;
  invoiceDate: string;
  orderId: string;
  orderSource: string;
  orderStatus: string;
  seller: {
    legalName: string;
    brandName: string;
    gstin: string;
    state: string;
    stateCode: string;
    fcoLicence: string;
    dispatchWarehouse: string;
  };
  buyer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    state: string;
    stateCode: string;
    pincode: string;
    gstin: string;
    crop: string;
    acres: string;
  };
  taxSummary: {
    supplyType: 'INTRA_STATE' | 'INTER_STATE';
    placeOfSupply: string;
    taxableValue: number;
    cgst: number;
    sgst: number;
    igst: number;
    gstTotal: number;
    subtotal: number;
    discount: number;
    couponCode: string;
    shipping: number;
    codFee: number;
    grandTotal: number;
    amountInWords: string;
  };
  payment: {
    method: 'ONLINE' | 'COD';
    status: string;
    razorpayOrderId: string | null;
    razorpayPaymentId: string | null;
  };
  logistics: {
    courier: string;
    awb: string;
    totalWeightKg: number;
  };
  lineItems: {
    srNo: number;
    sku: string;
    productId: string;
    name: string;
    packSize: string;
    hsn: string;
    qty: number;
    unitPriceInclGst: number;
    taxableValue: number;
    gstRate: number;
    cgstRate: number;
    cgstAmount: number;
    sgstRate: number;
    sgstAmount: number;
    igstRate: number;
    igstAmount: number;
    lineTotal: number;
  }[];
}

export function buildErpInvoicePayload(order: Order, settings: StoreSettings): GnxOneErpInvoicePayload {
  const isInterState = order.pricing.igst > 0;
  const buyerStateCode = STATE_CODES[order.customer.state] || '';

  return {
    integrationSource: 'GNX_ECOMMERCE_WEBSITE',
    erpTarget: 'GNX_ONE_ERP',
    invoiceSeries: settings.invoiceSeries || 'GNX-ECM/26-27/',
    invoiceNo: order.invoiceNo,
    invoiceDate: order.createdAt.slice(0, 10),
    orderId: order.id,
    orderSource: order.source,
    orderStatus: order.status,
    seller: {
      legalName: settings.legalName || 'GNX Agro Biochem Pvt. Ltd.',
      brandName: settings.storeName || 'GNX Biochem',
      gstin: settings.gstin || '27AAJCG0045R1Z7',
      state: 'Maharashtra',
      stateCode: '27',
      fcoLicence: settings.fcoLicence || 'LCFWD2022100814',
      dispatchWarehouse: settings.dispatchOrigin || 'Taloja MIDC, Navi Mumbai, Maharashtra',
    },
    buyer: {
      name: order.customer.name,
      phone: order.customer.phone,
      email: order.customer.email,
      address: order.customer.address,
      city: order.customer.city,
      state: order.customer.state,
      stateCode: buyerStateCode,
      pincode: order.customer.pincode,
      gstin: order.customer.gstin || '',
      crop: order.customer.crop || '',
      acres: order.customer.acres || '',
    },
    taxSummary: {
      supplyType: isInterState ? 'INTER_STATE' : 'INTRA_STATE',
      placeOfSupply: buyerStateCode ? `${buyerStateCode}-${order.customer.state}` : order.customer.state,
      taxableValue: order.pricing.taxableValue,
      cgst: order.pricing.cgst,
      sgst: order.pricing.sgst,
      igst: order.pricing.igst,
      gstTotal: order.pricing.gstTotal,
      subtotal: order.pricing.subtotal,
      discount: order.pricing.discount,
      couponCode: order.couponCode || '',
      shipping: order.pricing.shipping,
      codFee: order.pricing.codFee,
      grandTotal: order.pricing.grandTotal,
      amountInWords: inrInWords(order.pricing.grandTotal),
    },
    payment: {
      method: order.paymentMethod,
      status: order.paymentStatus,
      razorpayOrderId: order.razorpayOrderId,
      razorpayPaymentId: order.razorpayPaymentId,
    },
    logistics: {
      courier: order.courier || '',
      awb: order.awb || '',
      totalWeightKg: order.pricing.totalWeightKg,
    },
    lineItems: order.items.map((it, idx) => {
      const halfRate = isInterState ? 0 : +(it.gstRate / 2).toFixed(2);
      const cgstAmt = isInterState ? 0 : +(it.gstAmount / 2).toFixed(2);
      const sgstAmt = isInterState ? 0 : +(it.gstAmount - cgstAmt).toFixed(2);
      return {
        srNo: idx + 1,
        sku: it.sku,
        productId: it.id,
        name: it.name,
        packSize: it.size,
        hsn: it.hsn,
        qty: it.qty,
        unitPriceInclGst: it.unitPrice,
        taxableValue: it.taxableValue,
        gstRate: it.gstRate,
        cgstRate: halfRate,
        cgstAmount: cgstAmt,
        sgstRate: halfRate,
        sgstAmount: sgstAmt,
        igstRate: isInterState ? it.gstRate : 0,
        igstAmount: isInterState ? it.gstAmount : 0,
        lineTotal: it.lineTotal,
      };
    }),
  };
}

export async function pushInvoiceToGnxOneErp(
  order: Order,
  settings: StoreSettings
): Promise<{ ok: boolean; status: 'Synced' | 'Failed' | 'Ready for ERP'; voucherNo?: string; error?: string; payload: GnxOneErpInvoicePayload }> {
  const payload = buildErpInvoicePayload(order, settings);
  const endpoint = (settings.erpEndpointUrl || process.env.GNX_ERP_ENDPOINT_URL || '').trim();
  const apiKey = (settings.erpApiKey || process.env.GNX_ERP_API_KEY || '').trim();

  if (!endpoint) {
    return {
      ok: false,
      status: 'Ready for ERP',
      error: 'GNX One ERP Endpoint URL is not configured yet (set in Admin → Store Settings or .env). Invoice is queued and available via GET /api/erp/invoices.',
      payload,
    };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-GNX-Source': 'GNX-ECOM',
    };
    if (apiKey) headers['X-GNX-ERP-API-Key'] = apiKey;

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);

    const text = await resp.text();
    let json: Record<string, unknown> = {};
    try { json = JSON.parse(text); } catch { /* plain text response */ }

    if (!resp.ok) {
      return {
        ok: false,
        status: 'Failed',
        error: `ERP HTTP ${resp.status}: ${String(json.error || json.message || text.slice(0, 160))}`,
        payload,
      };
    }

    const voucherNo = String(json.voucherNo || json.erpVoucherNo || json.invoiceId || json.id || order.invoiceNo);
    return { ok: true, status: 'Synced', voucherNo, payload };
  } catch (err) {
    return {
      ok: false,
      status: 'Failed',
      error: err instanceof Error ? err.message : 'ERP network request failed',
      payload,
    };
  }
}

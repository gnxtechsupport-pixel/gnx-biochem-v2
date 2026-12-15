import type { NotificationEventKey, NotificationTemplate, Order } from '@/types';

export const DEFAULT_NOTIFICATION_TEMPLATES: NotificationTemplate[] = [
  {
    eventKey: 'otp_login',
    label: 'Customer Login OTP',
    enabled: true,
    emailSubject: 'Your GNX Biochem Login OTP: {{otp}}',
    emailBody:
      'Namaste,\n\nYour 6-digit verification OTP to sign in to your GNX Biochem Kisan Account is: {{otp}}\n\nThis OTP is valid for 10 minutes. Please do not share it with anyone.\n\nWarm regards,\nGNX Agro Biochem Pvt. Ltd.',
    whatsappText:
      '🌿 *GNX Biochem — Login OTP*\n\nYour 6-digit OTP is *{{otp}}*.\nValid for 10 minutes. Do not share this code with anyone.\n\nNeed help? Call +91 84228 44244',
    smsText:
      'Your GNX Biochem login OTP is {{otp}}. Valid for 10 mins. Do not share with anyone. - GNX Biochem',
    dltTemplateId: 'DLT-GNX-OTP-01',
  },
  {
    eventKey: 'order_confirmed',
    label: 'Order Confirmed (COD / Online Paid)',
    enabled: true,
    emailSubject: 'Order Confirmed {{order_id}} · Tax Invoice {{invoice_no}} | GNX Biochem',
    emailBody:
      'Namaste {{customer_name}} ji,\n\nThank you for ordering genuine FCO-licensed crop nutrition from GNX Biochem!\n\nOrder ID: {{order_id}}\nTax Invoice No.: {{invoice_no}}\nPayment: {{payment_method}} ({{payment_status}})\nGrand Total: {{amount}} (Incl. GST)\nEstimated Delivery: {{eta}}\n\nItems Ordered:\n{{items_list}}\n\nDelivery Address:\n{{address}}\n\nTrack your order & download GST Tax Invoice anytime:\n{{track_url}}\n\nKisan Helpline: +91 84228 44244 | care@gnxbiochem.com\nGNX Agro Biochem Pvt. Ltd. (Taloja MIDC, Navi Mumbai)',
    whatsappText:
      '🌿 *Namaste {{customer_name}} ji! Order Confirmed ✅*\n\n*Order ID:* {{order_id}}\n*GST Invoice:* {{invoice_no}}\n*Amount:* {{amount}} ({{payment_method}})\n*Delivery ETA:* {{eta}}\n\n*Items:*\n{{items_list}}\n\n📦 *Track & GST Bill:* {{track_url}}\n📞 Kisan Helpline: +91 84228 44244\n\n_GNX Agro Biochem Pvt. Ltd. — Genuine, FCO Licensed_',
    smsText:
      'GNX Biochem: Order {{order_id}} (Inv {{invoice_no}}) for {{amount}} ({{payment_method}}) is Confirmed! ETA {{eta}}. Track: {{track_url}} - GNX Biochem',
    dltTemplateId: 'DLT-GNX-CONF-02',
  },
  {
    eventKey: 'order_packed',
    label: 'Order Packed (Ready for Dispatch)',
    enabled: true,
    emailSubject: 'Order {{order_id}} Packed at Taloja MIDC Plant | GNX Biochem',
    emailBody:
      'Namaste {{customer_name}} ji,\n\nGood news! Your GNX Biochem Order {{order_id}} (Invoice {{invoice_no}}) has been quality-checked and packed safely at our Taloja MIDC, Navi Mumbai facility.\n\nIt will be handed over to our courier partner shortly. You will receive tracking details once dispatched.\n\nTrack status: {{track_url}}\n\nWarm regards,\nGNX Dispatch Team (+91 84228 44244)',
    whatsappText:
      '📦 *Order Packed — Ready to Ship!*\n\nNamaste {{customer_name}} ji,\nYour Order *{{order_id}}* (Invoice {{invoice_no}}) is freshly packed at our Navi Mumbai plant and ready for courier pickup.\n\nTrack live: {{track_url}}',
    smsText:
      'GNX Biochem: Order {{order_id}} is packed at our Navi Mumbai plant & ready for dispatch. Track: {{track_url}} - GNX Biochem',
    dltTemplateId: 'DLT-GNX-PACK-03',
  },
  {
    eventKey: 'order_shipped',
    label: 'Order Shipped / Dispatched (Courier + AWB)',
    enabled: true,
    emailSubject: 'Dispatched! Order {{order_id}} via {{courier}} (AWB {{awb}}) | GNX Biochem',
    emailBody:
      'Namaste {{customer_name}} ji,\n\nYour GNX Biochem Order {{order_id}} (Tax Invoice {{invoice_no}}) has been dispatched!\n\nCourier Partner: {{courier}}\nTracking / AWB No.: {{awb}}\nAmount / Payment: {{amount}} ({{payment_method}})\nDelivery Address: {{address}}\n\nTrack your shipment live:\n{{track_url}}\n\nNote: Living bio-fertilizers should be stored in a cool, dry place away from direct sunlight upon receipt.\n\nKisan Helpline: +91 84228 44244',
    whatsappText:
      '🚚 *Order Dispatched — On the Way!*\n\nNamaste {{customer_name}} ji,\nYour GNX Order *{{order_id}}* has been shipped.\n\n*Courier:* {{courier}}\n*Tracking AWB:* {{awb}}\n*Payable:* {{amount}} ({{payment_method}})\n\n📍 *Track Live:* {{track_url}}\n\n_Tip: Keep bio-fertilizer bottles cool & away from direct sun._',
    smsText:
      'GNX Biochem: Order {{order_id}} shipped via {{courier}} (AWB: {{awb}}). Amt {{amount}} ({{payment_method}}). Track: {{track_url}} - GNX Biochem',
    dltTemplateId: 'DLT-GNX-SHIP-04',
  },
  {
    eventKey: 'order_delivered',
    label: 'Order Delivered (+ Storage Tip & Review)',
    enabled: true,
    emailSubject: 'Delivered! Order {{order_id}} · Download GST Invoice {{invoice_no}}',
    emailBody:
      'Namaste {{customer_name}} ji,\n\nYour GNX Biochem Order {{order_id}} (Tax Invoice {{invoice_no}}) has been delivered!\n\nImportant Usage & Storage Tips:\n• Store bio-fertilizers and mycorrhiza in a cool, dry place away from direct sunlight.\n• Do not mix living bio-fertilizers directly with chemical fungicides or bactericides.\n\nDownload your GST Tax Invoice or reorder anytime from your Kisan Account:\n{{track_url}}\n\nNeed crop dosage advice? Call or WhatsApp our agronomy team at +91 84228 44244.\n\nWishing you a healthy harvest!\nGNX Agro Biochem Pvt. Ltd.',
    whatsappText:
      '🌾 *Order Delivered Successfully!*\n\nNamaste {{customer_name}} ji,\nOrder *{{order_id}}* (Invoice {{invoice_no}}) has been delivered.\n\n✅ *Storage Tip:* Keep bio-fertilizers in a cool, shaded place and avoid mixing directly with chemical fungicides.\n🧾 *GST Invoice & Reorder:* {{track_url}}\n\nFor dosage help, reply here or call +91 84228 44244. Wishing you a great harvest! 🙏',
    smsText:
      'GNX Biochem: Order {{order_id}} delivered! Download GST bill {{invoice_no}} at {{track_url}}. Dosage help: 8422844244. Happy Farming! - GNX Biochem',
    dltTemplateId: 'DLT-GNX-DELV-05',
  },
  {
    eventKey: 'order_cancelled',
    label: 'Order Cancelled / Refund Notice',
    enabled: true,
    emailSubject: 'Order Cancelled — {{order_id}} | GNX Biochem',
    emailBody:
      'Namaste {{customer_name}} ji,\n\nYour GNX Biochem Order {{order_id}} (Invoice {{invoice_no}}) for {{amount}} has been cancelled as requested.\n\nIf you paid online via Razorpay (UPI / Card / Netbanking), your full refund will be credited back to your original payment source within 5–7 business days.\n\nFor any help, contact +91 84228 44244 or care@gnxbiochem.com.\n\nGNX Agro Biochem Pvt. Ltd.',
    whatsappText:
      '❌ *Order Cancelled — {{order_id}}*\n\nNamaste {{customer_name}} ji,\nYour Order *{{order_id}}* ({{amount}}) has been cancelled.\n\nIf prepaid online, your full refund will reflect in 5–7 business days.\nNeed help? Call +91 84228 44244.',
    smsText:
      'GNX Biochem: Order {{order_id}} ({{amount}}) is cancelled. Prepaid refunds process in 5-7 working days. Help: 8422844244 - GNX Biochem',
    dltTemplateId: 'DLT-GNX-CANC-06',
  },
  {
    eventKey: 'dealer_enquiry',
    label: 'Dealer / Bulk Enquiry Confirmation',
    enabled: true,
    emailSubject: 'Dealer Enquiry Received ({{enquiry_id}}) | GNX Agro Biochem',
    emailBody:
      'Namaste {{customer_name}} ji,\n\nThank you for your interest in partnering with GNX Agro Biochem Pvt. Ltd.!\n\nReference ID: {{enquiry_id}}\nDistrict / Area: {{district}}\nPhone: +91 {{phone}}\nDetails: {{message}}\n\nOur regional sales manager will contact you within 24 business hours.\n\nSales Desk: +91 84228 44244 | care@gnxbiochem.com',
    whatsappText:
      '🤝 *GNX Biochem — Dealer Enquiry Received*\n\nNamaste {{customer_name}} ji!\nWe have received your dealership enquiry (*{{enquiry_id}}*) for *{{district}}*.\nOur sales manager will call you on +91 {{phone}} shortly.\n\nDirect Sales Desk: +91 84228 44244',
    smsText:
      'GNX Biochem: Thank you {{customer_name}}! Dealer enquiry {{enquiry_id}} ({{district}}) received. Our sales team will call shortly. - GNX Biochem',
    dltTemplateId: 'DLT-GNX-DLR-07',
  },
];

export function renderTemplateString(template: string, vars: Record<string, string>): string {
  return String(template || '').replace(/\{\{(\w+)\}\}/g, (_, k: string) => (vars[k] !== undefined ? vars[k] : `{{${k}}}`));
}

export function buildOrderVars(order: Order, baseUrl = 'https://www.gnxbiochem.com'): Record<string, string> {
  const itemsList = order.items
    .map(i => `• ${i.name} (${i.size}) × ${i.qty} — ₹${Number(i.lineTotal).toLocaleString('en-IN')}`)
    .join('\n');
  return {
    customer_name: order.customer.name,
    phone: order.customer.phone,
    email: order.customer.email || '',
    order_id: order.id,
    invoice_no: order.invoiceNo,
    amount: `₹${Number(order.pricing.grandTotal).toLocaleString('en-IN')}`,
    payment_method: order.paymentMethod,
    payment_status: order.paymentStatus,
    eta: order.etaDays || '3–5 days',
    courier: order.courier || 'Standard Surface',
    awb: order.awb || 'Updating shortly',
    address: `${order.customer.address}, ${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}`,
    items_list: itemsList,
    track_url: `${baseUrl}/track?q=${encodeURIComponent(order.id)}`,
  };
}

export function buildBrandedHtmlEmail(subject: string, plainBody: string, vars: Record<string, string>): string {
  const esc = (s: string) => s.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]!));
  const paragraphs = plainBody
    .split(/\n\n+/)
    .map(p => `<p style="margin:0 0 14px;line-height:1.65;color:#1c2a1e;font-size:15px">${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

  return `<!doctype html>
<html><body style="margin:0;padding:24px 12px;background:#f4f5f2;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e4decd;border-radius:12px;overflow:hidden">
    <div style="background:#15301E;padding:20px 24px;color:#ffffff">
      <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#e3b07e;font-weight:700">GNX AGRO BIOCHEM PVT. LTD.</div>
      <div style="font-size:20px;font-weight:700;margin-top:4px">${esc(subject)}</div>
    </div>
    <div style="padding:24px">
      ${paragraphs}
      ${vars.track_url ? `<div style="margin:22px 0 8px"><a href="${esc(vars.track_url)}" style="display:inline-block;background:#B9693F;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:30px;font-size:14px">Track Order &amp; Download GST Invoice →</a></div>` : ''}
    </div>
    <div style="background:#f6f2e8;padding:14px 24px;border-top:1px solid #e4decd;font-size:12px;color:#5a6654;line-height:1.5">
      <b>GNX Agro Biochem Pvt. Ltd.</b> · GSTIN: 27AAJCG0045R1Z7 · FCO Licence: LCFWD2022100814 · ISO 9001:2015<br>
      2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai 410208 · Kisan Helpline: +91 90764 17777 · info@gnxbiochem.com
    </div>
  </div>
</body></html>`;
}

export const SAMPLE_PREVIEW_VARS: Record<string, string> = {
  customer_name: 'Ramesh Patil',
  phone: '9876543210',
  email: 'ramesh.patil@example.com',
  order_id: 'GNX2611-1001',
  invoice_no: 'GNX-ECM/26-27/0001',
  amount: '₹2,520',
  payment_method: 'COD',
  payment_status: 'COD - Pay on Delivery',
  eta: '2–4 days',
  courier: 'Shiprocket',
  awb: 'SR2611987654IN',
  address: 'Plot 12, Pimpalgaon, Nashik, Maharashtra - 422001',
  items_list: '• GNX Novel (1 L) × 2 — ₹2,800',
  track_url: 'https://www.gnxbiochem.com/track?q=GNX2611-1001',
  otp: '482910',
  enquiry_id: 'ENQ-482910',
  district: 'Nashik, Maharashtra',
  message: 'Interested in dealership for Grapes & Pomegranate belt',
};

export function statusToEventKey(status: string): NotificationEventKey | null {
  if (status === 'Confirmed') return 'order_confirmed';
  if (status === 'Packed') return 'order_packed';
  if (status === 'Shipped') return 'order_shipped';
  if (status === 'Delivered') return 'order_delivered';
  if (status === 'Cancelled') return 'order_cancelled';
  return null;
}

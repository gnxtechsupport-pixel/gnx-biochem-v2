export type Lang = 'en' | 'hi' | 'mr' | 'gu';

export interface ProductPack {
  sku: string;
  size: string;
  price: number;
  mrp: number | null;
  weightKg: number;
  stock: number;
}

export interface AcreDose {
  qtyPerAcre: number;
  unit: string;
  label: string;
}

export interface FarmerReview {
  id: string;
  productId?: string;
  productName?: string;
  name: string;
  location: string;
  crop: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  approved: boolean;
  reply: string;
}

export interface Product {
  id: string;
  name: string;
  cat: string;
  img: string;
  crops: string[];
  season: string[];
  badge: string;
  rating: number;
  reviews: number;
  enquire: boolean;
  desc: string;
  dose: [string, string, string][];
  bullets: string[];
  hsn: string;
  gstRate: number;
  acreDose: AcreDose;
  formKey: string;
  nameI18n: string[];
  descI18n: Record<string, string>;
  active: boolean;
  packs: ProductPack[];
  verifiedReviews: FarmerReview[];
}

export interface CartItem {
  key: string;
  id: string;
  name: string;
  img: string;
  size: string;
  price: number;
  qty: number;
}

export interface PincodeInfo {
  valid: boolean;
  serviceable: boolean;
  pincode?: string;
  state?: string;
  zone?: string;
  isMaharashtra?: boolean;
  etaDays?: string;
  codAvailable?: boolean;
  freeShippingAbove?: number;
  message?: string;
}

export interface OrderItem {
  id: string;
  sku: string;
  name: string;
  cat: string;
  img: string;
  size: string;
  qty: number;
  unitPrice: number;
  lineTotal: number;
  weightKg: number;
  hsn: string;
  gstRate: number;
  taxableValue: number;
  gstAmount: number;
}

export interface OrderPricing {
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  totalWeightKg: number;
  taxableValue: number;
  gstTotal: number;
  cgst: number;
  sgst: number;
  igst: number;
  taxType: string;
  grandTotal: number;
  freeShippingUnlocked: boolean;
  freeShippingRemaining: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  crop: string;
  acres: string;
  gstin: string;
}

export interface OrderTimelineEntry {
  status: string;
  at: string;
  note: string;
}

export interface Order {
  id: string;
  invoiceNo: string;
  source: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  paymentMethod: 'ONLINE' | 'COD';
  paymentStatus: string;
  couponCode: string;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  courier: string;
  awb: string;
  adminNotes: string;
  etaDays: string;
  erpSyncStatus: 'Ready for ERP' | 'Synced' | 'Failed' | 'Pending';
  erpVoucherNo: string;
  erpSyncedAt: string | null;
  erpError: string;
  items: OrderItem[];
  pricing: OrderPricing;
  customer: CustomerDetails;
  timeline: OrderTimelineEntry[];
}

export interface CheckoutQuote {
  items: OrderItem[];
  shippingMeta: PincodeInfo;
  pricing: OrderPricing;
  couponApplied: { code: string; desc: string } | null;
  couponError: string | null;
  codWarning: string | null;
  error?: string;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'flat' | 'freeship';
  value: number;
  minOrder: number;
  maxDiscount: number;
  active: boolean;
  uses: number;
  desc: string;
}

export interface Enquiry {
  id: string;
  createdAt: string;
  type: string;
  name: string;
  phone: string;
  district: string;
  product: string;
  message: string;
  notes: string;
  status: string;
}

export interface StoreSettings {
  storeName: string;
  legalName: string;
  gstin: string;
  fcoLicence: string;
  helplinePhone: string;
  supportEmail: string;
  freeShippingAbove: number;
  codEnabled: boolean;
  codMaxOrder: number;
  codFee: number;
  lowStockThreshold: number;
  dispatchOrigin: string;
  invoiceSeries: string;
  erpAutoSync: boolean;
  erpEndpointUrl: string;
  erpApiKey: string;
}

export interface CustomerSummary {
  phone: string;
  name: string;
  email: string;
  city: string;
  state: string;
  pincode: string;
  crop: string;
  acres: string;
  gstin: string;
  orderCount: number;
  totalSpent: number;
  lastOrderAt: string;
  orderIds: string[];
}

export interface BlogArticle {
  slug: string;
  topic: string;
  title: string;
  titleI18n: string[];
  excerpt: string;
  excerptI18n: string[];
  img: string;
  date: string;
  readMin: number;
  bodyEn: string;
  faqEn: [string, string][];
  translations: Record<string, { t?: string; b?: string; f?: [string, string][] }>;
}

export interface SavedAddress {
  id: string;
  label: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  phone: string;
  name: string;
  email: string;
  crop: string;
  acres: string;
  gstin: string;
  addresses: SavedAddress[];
  wishlist: string[];
  createdAt: string;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  phone: string;
  reason: string;
  details: string;
  status: string;
  createdAt: string;
}

export type NotificationEventKey =
  | 'otp_login'
  | 'order_confirmed'
  | 'order_packed'
  | 'order_shipped'
  | 'order_delivered'
  | 'order_cancelled'
  | 'dealer_enquiry';

export interface NotificationTemplate {
  eventKey: NotificationEventKey;
  label: string;
  enabled: boolean;
  emailSubject: string;
  emailBody: string;
  whatsappText: string;
  smsText: string;
  dltTemplateId: string;
  updatedAt?: string;
}

export interface NotificationLog {
  id: string;
  eventKey: string;
  channel: 'EMAIL' | 'WHATSAPP' | 'SMS';
  recipient: string;
  orderRef: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

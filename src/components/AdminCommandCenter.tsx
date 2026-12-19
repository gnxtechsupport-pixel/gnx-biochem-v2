'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { Coupon, CustomerSummary, Enquiry, FarmerReview, NotificationLog, NotificationTemplate, Order, Product, StoreSettings } from '@/types';
import { formatINR } from '@/lib/i18n';
import { InvoiceModal } from '@/components/InvoiceModal';
import { ShippingLabelModal } from '@/components/ShippingLabelModal';
import { MessagingStudio } from '@/components/MessagingStudio';
import { useStore } from '@/context/StoreContext';
import './admin.css';

interface DashboardData {
  databaseDriver: string;
  razorpayLive: boolean;
  stats: Record<string, number>;
  analytics: {
    last7Days: { date: string; label: string; revenue: number; orders: number }[];
    byCategory: { cat: string; revenue: number }[];
    topProducts: { name: string; qty: number; revenue: number }[];
    topCrops: { crop: string; count: number }[];
    hsnSummary: { hsn: string; gstRate: number; qty: number; taxable: number; cgst: number; sgst: number; igst: number; total: number }[];
  };
  orders: Order[];
  products: Product[];
  customers: CustomerSummary[];
  enquiries: Enquiry[];
  reviews: FarmerReview[];
  coupons: Coupon[];
  settings: StoreSettings;
  notificationTemplates: NotificationTemplate[];
  notificationLogs: NotificationLog[];
}

type TabKey = 'overview' | 'orders' | 'products' | 'customers' | 'enquiries' | 'reviews' | 'coupons' | 'messaging' | 'reports' | 'settings';

const CAT_LABELS: Record<string, string> = {
  'bio-stimulant': 'Bio-stimulants', mycorrhiza: 'Mycorrhiza', 'water-soluble': 'Water Soluble',
  'bio-fertilizer': 'Bio-fertilizers', kit: 'Crop Kits', sulphate: 'Sulphates', organic: 'Organic',
};

const STATUS_PILL: Record<string, string> = {
  'Pending Payment': 'amber', Placed: 'blue', Confirmed: 'blue',
  Packed: 'purple', Shipped: 'purple', Delivered: 'green', Cancelled: 'red', Returned: 'red',
};

export default function AdminPage() {
  const { confirmAction } = useStore();
  const [token, setToken] = useState('');
  const [loginUser, setLoginUser] = useState('admin');
  const [loginPass, setLoginPass] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [D, setD] = useState<DashboardData | null>(null);
  const [tab, setTab] = useState<TabKey>('overview');
  const [sbOpen, setSbOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Filters
  const [ordQ, setOrdQ] = useState('');
  const [ordStatus, setOrdStatus] = useState('ALL');
  const [ordPay, setOrdPay] = useState('ALL');
  const [prodQ, setProdQ] = useState('');
  const [prodCat, setProdCat] = useState('ALL');
  const [prodStock, setProdStock] = useState('ALL');
  const [custQ, setCustQ] = useState('');
  const [enqStatus, setEnqStatus] = useState('ALL');

  // Modals
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);
  const [labelOrder, setLabelOrder] = useState<Order | null>(null);
  const [showPhoneOrder, setShowPhoneOrder] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editProd, setEditProd] = useState<Product | null>(null);

  const showToast = useCallback((m: string) => {
    setToastMsg(m);
    setTimeout(() => setToastMsg(prev => (prev === m ? '' : prev)), 2500);
  }, []);

  const api = useCallback(async (url: string, opts: RequestInit = {}, overrideTok?: string) => {
    const tk = overrideTok ?? token;
    const headers: Record<string, string> = { 'Content-Type': 'application/json', ...(opts.headers as Record<string, string> || {}) };
    if (tk) headers.Authorization = `Bearer ${tk}`;
    const r = await fetch(url, { ...opts, headers });
    if (r.status === 401) {
      setToken('');
      sessionStorage.removeItem('gnxNextAdminToken');
      setD(null);
      throw new Error('Unauthorized');
    }
    return r;
  }, [token]);

  const loadAll = useCallback(async (overrideTok?: string, silent = false) => {
    const r = await api('/api/admin/dashboard', {}, overrideTok);
    const data = (await r.json()) as DashboardData;
    setD(data);
    if (!silent) showToast('PostgreSQL Dashboard synced');
  }, [api, showToast]);

  useEffect(() => {
    const saved = sessionStorage.getItem('gnxNextAdminToken') || '';
    if (saved) {
      setToken(saved);
      loadAll(saved, true).catch(() => {});
    }
  }, [loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErr('');
    const r = await fetch('/api/admin/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: loginUser, password: loginPass }),
    });
    const d = await r.json();
    if (!r.ok) { setLoginErr(d.error || 'Invalid credentials'); return; }
    sessionStorage.setItem('gnxNextAdminToken', d.token);
    setToken(d.token);
    await loadAll(d.token, false);
  };

  const logout = () => {
    sessionStorage.removeItem('gnxNextAdminToken');
    setToken('');
    setD(null);
  };

  const downloadExport = async (type: string, ext = 'csv') => {
    const r = await api(`/api/admin/export/${type}`, { headers: {} });
    const blob = await r.blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gnx-${type}-${new Date().toISOString().slice(0, 10)}.${ext}`;
    a.click();
    showToast(`Downloaded ${type}.${ext}`);
  };

  if (!D) {
    return (
      <div className="login-screen">
        <div className="login-card">
          <img src="/assets/img/logo.png" alt="GNX Biochem" />
          <h1>Admin Command Center</h1>
          <p>Next.js · React · TypeScript · PostgreSQL — Manage orders, inventory, GST billing &amp; farmer CRM.</p>
          <form onSubmit={handleLogin}>
            <div className="field"><label>Username</label><input value={loginUser} onChange={e => setLoginUser(e.target.value)} required /></div>
            <div className="field"><label>Password</label><input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="Default: GNX@2026" required /></div>
            {loginErr && <p style={{ color: '#b91c1c', fontSize: 13, fontWeight: 600, marginBottom: 10 }}>{loginErr}</p>}
            <button className="abtn" type="submit" style={{ width: '100%', justifyContent: 'center', padding: 12 }}>Sign In to Admin Portal →</button>
          </form>
          <div style={{ marginTop: 16, textAlign: 'center' }}>
            <Link href="/" style={{ fontSize: 13, color: 'var(--g-mut)' }}>← Back to GNX Storefront</Link>
          </div>
        </div>
      </div>
    );
  }

  const s = D.stats;
  const maxDay = Math.max(1, ...D.analytics.last7Days.map(x => x.revenue));
  const maxCat = Math.max(1, ...D.analytics.byCategory.map(x => x.revenue));

  return (
    <div className="app-shell admin-page">
      <aside className={`sidebar${sbOpen ? ' open' : ''}`}>
        <div className="sb-brand">
          <img src="/assets/img/logo_white_mono.png" alt="GNX" />
          <div>
            <strong style={{ color: '#fff', fontSize: 15 }}>GNX Admin</strong>
            <span>Next.js + PostgreSQL</span>
          </div>
        </div>
        <nav className="sb-nav">
          <div className="sb-group">Core</div>
          <button className={`sb-btn${tab === 'overview' ? ' active' : ''}`} onClick={() => { setTab('overview'); setSbOpen(false); }}><span>📊 Overview &amp; Analytics</span></button>
          <button className={`sb-btn${tab === 'orders' ? ' active' : ''}`} onClick={() => { setTab('orders'); setSbOpen(false); }}>
            <span>📦 Orders (OMS)</span>
            {s.pendingDispatch > 0 && <span className="sb-badge">{s.pendingDispatch}</span>}
          </button>
          <button className={`sb-btn${tab === 'products' ? ' active' : ''}`} onClick={() => { setTab('products'); setSbOpen(false); }}>
            <span>🌿 Products &amp; Stock</span>
            {s.lowStockCount > 0 && <span className="sb-badge warn">{s.lowStockCount}</span>}
          </button>
          <button className={`sb-btn${tab === 'customers' ? ' active' : ''}`} onClick={() => { setTab('customers'); setSbOpen(false); }}><span>👨‍🌾 Farmers / Customers</span></button>

          <div className="sb-group">Growth &amp; CRM</div>
          <button className={`sb-btn${tab === 'enquiries' ? ' active' : ''}`} onClick={() => { setTab('enquiries'); setSbOpen(false); }}>
            <span>🤝 Dealer Enquiries</span>
            {s.newEnquiries > 0 && <span className="sb-badge">{s.newEnquiries}</span>}
          </button>
          <button className={`sb-btn${tab === 'reviews' ? ' active' : ''}`} onClick={() => { setTab('reviews'); setSbOpen(false); }}><span>⭐ Farmer Reviews</span></button>
          <button className={`sb-btn${tab === 'coupons' ? ' active' : ''}`} onClick={() => { setTab('coupons'); setSbOpen(false); }}><span>🎟 Coupons &amp; Offers</span></button>
          <button className={`sb-btn${tab === 'messaging' ? ' active' : ''}`} onClick={() => { setTab('messaging'); setSbOpen(false); }}><span>💬 Email / WA / SMS</span></button>

          <div className="sb-group">Finance &amp; System</div>
          <button className={`sb-btn${tab === 'reports' ? ' active' : ''}`} onClick={() => { setTab('reports'); setSbOpen(false); }}><span>🧾 GST &amp; Reports</span></button>
          <button className={`sb-btn${tab === 'settings' ? ' active' : ''}`} onClick={() => { setTab('settings'); setSbOpen(false); }}><span>⚙ Store Settings</span></button>
        </nav>
        <div className="sb-foot">
          <Link href="/" target="_blank">↗ View Live Storefront</Link>
          <Link href="/track" target="_blank">↗ Open Order Tracker</Link>
          <a href="#logout" onClick={e => { e.preventDefault(); logout(); }} style={{ color: '#fca5a5', marginTop: 6 }}>⏻ Sign Out</a>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar no-print">
          <div className="tb-left">
            <button className="mob-menu-btn" onClick={() => setSbOpen(o => !o)}>☰</button>
            <h1 className="tb-title" style={{ textTransform: 'capitalize' }}>{tab}</h1>
          </div>
          <div className="tb-actions">
            <button className="abtn clay" onClick={() => setShowPhoneOrder(true)}>+ Create Phone Order</button>
            <button className="abtn ghost" onClick={() => setShowAddProduct(true)}>+ Add Product</button>
            <button className="abtn ghost" onClick={() => loadAll()}>↻ Refresh</button>
          </div>
        </header>

        <main className="content">
          {/* ===== OVERVIEW ===== */}
          {tab === 'overview' && (
            <>
              <div className={`mode-bar ${D.razorpayLive ? 'live' : 'sand'}`}>
                <span>
                  🐘 DB Engine: <b>{D.databaseDriver}</b> &nbsp;|&nbsp;
                  {D.razorpayLive ? '✓ Razorpay LIVE' : 'ℹ Razorpay Sandbox (COD live now)'}
                </span>
                <button className="abtn sm ghost" onClick={() => setTab('settings')}>Settings</button>
              </div>
              <div className="kpi-grid">
                <div className="kpi-card"><div className="kpi-lbl">Net Revenue</div><div className="kpi-val">{formatINR(s.revenue)}</div><div className="kpi-sub">AOV: <b>{formatINR(s.aov)}</b> · Online {formatINR(s.onlineRevenue)} | COD {formatINR(s.codRevenue)}</div></div>
                <div className="kpi-card"><div className="kpi-lbl">Orders &amp; Dispatch</div><div className="kpi-val">{s.totalOrders}</div><div className="kpi-sub">Pending: <b style={{ color: 'var(--g-clay)' }}>{s.pendingDispatch}</b> · Delivered: <b>{s.deliveredCount}</b></div></div>
                <div className="kpi-card"><div className="kpi-lbl">GST Collected</div><div className="kpi-val">{formatINR(s.gstCollected)}</div><div className="kpi-sub">CGST/SGST: {formatINR(s.cgstTotal + s.sgstTotal)} · IGST: {formatINR(s.igstTotal)}</div></div>
                <div className="kpi-card"><div className="kpi-lbl">Farmers / Repeat</div><div className="kpi-val">{s.totalCustomers}</div><div className="kpi-sub">Repeat Buyers: <b>{s.repeatCustomers}</b> · New Leads: <b>{s.newEnquiries}</b></div></div>
              </div>
              <div className="kpi-grid">
                <div className="kpi-card"><div className="kpi-lbl">Catalogue SKUs</div><div className="kpi-val">{s.totalProducts} <small style={{ fontSize: 14, color: 'var(--g-mut)' }}>({s.totalSkus} packs)</small></div><div className="kpi-sub">Inventory Value: <b>{formatINR(s.inventoryValue)}</b></div></div>
                <div className="kpi-card"><div className="kpi-lbl">Low Stock Alerts</div><div className="kpi-val">{s.lowStockCount}</div><div className="kpi-sub">Out of Stock: <b>{s.outOfStockCount}</b></div></div>
                <div className="kpi-card"><div className="kpi-lbl">Online vs COD</div><div className="kpi-val">{s.onlineOrders} / {s.codOrders}</div><div className="kpi-sub">Prepaid vs Cash on Delivery</div></div>
                <div className="kpi-card"><div className="kpi-lbl">Farmer Reviews</div><div className="kpi-val">{s.totalReviews}</div><div className="kpi-sub">Stored in PostgreSQL</div></div>
              </div>

              <div className="grid-2">
                <div className="panel">
                  <div className="panel-head"><h3>Last 7 Days Sales Trend</h3><span className="pill blue">Daily Revenue</span></div>
                  <div className="bar-chart">
                    {D.analytics.last7Days.map(d => (
                      <div key={d.date} className="bc-col" title={`${d.date}: ${formatINR(d.revenue)}`}>
                        <div className="bc-val">{d.revenue > 0 ? `₹${(d.revenue / 1000).toFixed(1)}k` : '0'}</div>
                        <div className="bc-bar" style={{ height: `${d.revenue > 0 ? Math.max(6, Math.round((d.revenue / maxDay) * 100)) : 4}%`, opacity: d.revenue > 0 ? 1 : 0.2 }} />
                        <div className="bc-lbl">{d.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="panel">
                  <div className="panel-head"><h3>Revenue by Category</h3><span className="pill gray">7 Categories</span></div>
                  {D.analytics.byCategory.length ? D.analytics.byCategory.map(c => (
                    <div key={c.cat} className="hbar-row">
                      <div className="hbar-top"><b>{CAT_LABELS[c.cat] || c.cat}</b><span>{formatINR(c.revenue)}</span></div>
                      <div className="hbar-track"><div className="hbar-fill" style={{ width: `${Math.max(4, Math.round((c.revenue / maxCat) * 100))}%` }} /></div>
                    </div>
                  )) : <p style={{ color: 'var(--g-mut)', padding: '20px 0' }}>Orders will automatically chart revenue by category.</p>}
                </div>
              </div>
            </>
          )}

          {/* ===== ORDERS OMS ===== */}
          {tab === 'orders' && (() => {
            const list = D.orders.filter(o => {
              if (ordStatus !== 'ALL' && o.status !== ordStatus) return false;
              if (ordPay !== 'ALL' && o.paymentMethod !== ordPay) return false;
              if (ordQ.trim()) {
                const hay = `${o.id} ${o.invoiceNo} ${o.customer.name} ${o.customer.phone} ${o.customer.city} ${o.customer.pincode} ${o.awb}`.toLowerCase();
                if (!hay.includes(ordQ.trim().toLowerCase())) return false;
              }
              return true;
            });
            return (
              <>
                <div className="filter-bar">
                  <input type="search" placeholder="Search Order ID, Farmer, Phone, Pincode, AWB…" value={ordQ} onChange={e => setOrdQ(e.target.value)} />
                  <select value={ordStatus} onChange={e => setOrdStatus(e.target.value)}>
                    <option value="ALL">All Statuses ({D.orders.length})</option>
                    {['Pending Payment', 'Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Returned'].map(st => <option key={st}>{st}</option>)}
                  </select>
                  <select value={ordPay} onChange={e => setOrdPay(e.target.value)}>
                    <option value="ALL">All Payments</option>
                    <option value="ONLINE">Online</option>
                    <option value="COD">COD</option>
                  </select>
                  <button className="abtn ghost" onClick={() => downloadExport('orders')}>⬇ Export GSTR-1 CSV</button>
                </div>
                <div className="tbl-wrap">
                  <table className="atbl">
                    <thead><tr><th>Order / Invoice</th><th>Farmer &amp; Location</th><th>Items</th><th>Total &amp; Pay</th><th>Status &amp; Logistics</th><th>Actions</th></tr></thead>
                    <tbody>
                      {list.length ? list.map(o => (
                        <tr key={o.id}>
                          <td><b>{o.id}</b><br /><small style={{ color: 'var(--g-mut)' }}>{o.invoiceNo}<br />{o.createdAt.slice(0, 16).replace('T', ' ')}</small></td>
                          <td><b>{o.customer.name}</b><br />+91 {o.customer.phone}<br /><small style={{ color: 'var(--g-mut)' }}>{o.customer.city}, {o.customer.state} - {o.customer.pincode}</small></td>
                          <td>{o.items.map((i, idx) => <div key={idx}>{i.name} <small>({i.size} × {i.qty})</small></div>)}</td>
                          <td><b>{formatINR(o.pricing.grandTotal)}</b><br /><span className={`pill ${o.paymentMethod === 'COD' ? 'amber' : 'blue'}`}>{o.paymentMethod}</span></td>
                          <td>
                            <span className={`pill ${STATUS_PILL[o.status] || 'gray'}`}>{o.status}</span>{' '}
                            <span className={`pill ${o.erpSyncStatus === 'Synced' ? 'green' : (o.erpSyncStatus === 'Failed' ? 'red' : 'gray')}`} title={o.erpError || 'GNX One ERP'}>
                              ERP: {o.erpSyncStatus === 'Synced' ? (o.erpVoucherNo || 'Synced') : o.erpSyncStatus}
                            </span>
                            {o.courier && <div style={{ fontSize: 12, marginTop: 3 }}>{o.courier}: <b>{o.awb}</b></div>}
                          </td>
                          <td style={{ whiteSpace: 'nowrap' }}>
                            <button className="abtn sm" onClick={() => setActiveOrder(o)}>Manage</button>{' '}
                            <button className="abtn sm ghost" onClick={() => setLabelOrder(o)}>🏷 Label</button>{' '}
                            <button className="abtn sm ghost" onClick={() => setInvoiceOrder(o)}>🧾 GST</button>
                          </td>
                        </tr>
                      )) : <tr><td colSpan={6} style={{ textAlign: 'center', padding: 34, color: 'var(--g-mut)' }}>No orders yet. Click <b>+ Create Phone Order</b> or order from storefront!</td></tr>}
                    </tbody>
                  </table>
                </div>
              </>
            );
          })()}

          {/* ===== PRODUCTS & INVENTORY ===== */}
          {tab === 'products' && (() => {
            const thresh = D.settings.lowStockThreshold || 15;
            const grouped: { p: Product; packs: Product['packs'] }[] = [];
            let totalPackCount = 0;
            D.products.forEach(p => {
              if (prodCat !== 'ALL' && p.cat !== prodCat) return;
              const skuHaystack = p.packs.map(pk => `${pk.sku} ${pk.size}`).join(' ');
              if (prodQ.trim() && !`${p.name} ${p.id} ${p.hsn} ${skuHaystack}`.toLowerCase().includes(prodQ.trim().toLowerCase())) return;
              const matchingPacks = p.packs.filter(pk => {
                if (prodStock === 'LOW') return pk.price > 0 && pk.stock <= thresh;
                if (prodStock === 'OUT') return pk.price > 0 && pk.stock === 0;
                if (prodStock === 'ENQ') return pk.price <= 0;
                return true;
              });
              if (matchingPacks.length > 0) {
                grouped.push({ p, packs: matchingPacks });
                totalPackCount += matchingPacks.length;
              }
            });
            return (
              <>
                <div className="filter-bar">
                  <input type="search" placeholder="Search product, SKU, HSN…" value={prodQ} onChange={e => setProdQ(e.target.value)} />
                  <select value={prodCat} onChange={e => setProdCat(e.target.value)}>
                    <option value="ALL">All Categories</option>
                    {Object.entries(CAT_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                  <select value={prodStock} onChange={e => setProdStock(e.target.value)}>
                    <option value="ALL">All Stock</option>
                    <option value="LOW">Low Stock (≤ {thresh})</option>
                    <option value="OUT">Out of Stock</option>
                    <option value="ENQ">Enquire-Only (₹0)</option>
                  </select>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--g-mut)', marginLeft: 'auto' }}>
                    {grouped.length} products · {totalPackCount} varieties
                  </span>
                  <button className="abtn ghost" onClick={() => downloadExport('inventory')}>⬇ Export Inventory CSV</button>
                </div>
                <div className="tbl-wrap">
                  <table className="atbl">
                    <thead>
                      <tr>
                        <th style={{ width: '24%' }}>Product</th>
                        <th style={{ width: '12%' }}>Status / Tax</th>
                        <th>Varieties · MRP / Selling (₹) · Stock</th>
                        <th style={{ width: '15%' }}>Product Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {grouped.map(({ p, packs }) => (
                        <ProductGroupRow
                          key={p.id}
                          p={p}
                          packs={packs}
                          thresh={thresh}
                          onSavePack={async (pk, mrp, price, stock) => {
                            await api(`/api/admin/products/${encodeURIComponent(p.id)}`, {
                              method: 'PATCH', body: JSON.stringify({ packs: { [pk.size]: { mrp, price, stock } } }),
                            });
                            showToast(`Updated ${p.name} (${pk.size})`);
                            loadAll(undefined, true);
                          }}
                          onDeletePack={async (pk) => {
                            const ok = await confirmAction({
                              title: `Remove ${pk.size} variety?`,
                              message: `Remove only the "${pk.size}" (${pk.sku}) variety from "${p.name}"? Other varieties will remain untouched.`,
                              confirmLabel: 'Remove Variety',
                              cancelLabel: 'Keep Variety',
                              danger: true,
                            });
                            if (!ok) return;
                            const r = await api(`/api/admin/products/${encodeURIComponent(p.id)}?sku=${encodeURIComponent(pk.sku)}`, { method: 'DELETE' });
                            const d = await r.json();
                            if (!r.ok) { showToast(d.error || 'Could not remove variety'); return; }
                            showToast(`Removed ${pk.size} from ${p.name}`);
                            loadAll(undefined, true);
                          }}
                          onEdit={() => setEditProd(p)}
                          onDelete={async () => {
                            const ok = await confirmAction({
                              title: `Delete ${p.name}?`,
                              message: `Permanently delete "${p.name}" and all ${p.packs.length} pack varieties from the catalog?`,
                              confirmLabel: 'Delete Product',
                              cancelLabel: 'Keep Product',
                              danger: true,
                            });
                            if (!ok) return;
                            await api(`/api/admin/products/${encodeURIComponent(p.id)}`, { method: 'DELETE' });
                            showToast(`Deleted ${p.name}`);
                            loadAll(undefined, true);
                          }}
                        />
                      ))}
                      {grouped.length === 0 && (
                        <tr><td colSpan={4} style={{ textAlign: 'center', padding: 34, color: 'var(--g-mut)' }}>No products match your filter.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            );
          })()}

          {/* ===== CUSTOMERS ===== */}
          {tab === 'customers' && (
            <>
              <div className="filter-bar">
                <input type="search" placeholder="Search farmer name, mobile, village, crop…" value={custQ} onChange={e => setCustQ(e.target.value)} />
                <button className="abtn ghost" onClick={() => downloadExport('customers')}>⬇ Export Customers CSV</button>
              </div>
              <div className="tbl-wrap">
                <table className="atbl">
                  <thead><tr><th>Farmer / Buyer</th><th>Location</th><th>Crop</th><th>Orders</th><th>Lifetime Spend</th><th>Actions</th></tr></thead>
                  <tbody>
                    {D.customers.filter(c => !custQ.trim() || `${c.name} ${c.phone} ${c.city} ${c.crop}`.toLowerCase().includes(custQ.trim().toLowerCase())).map(c => (
                      <tr key={c.phone}>
                        <td><b>{c.name}</b> {c.orderCount > 1 && <span className="pill green">Repeat</span>}<br /><small>+91 {c.phone}</small></td>
                        <td>{c.city}, {c.state} ({c.pincode})</td>
                        <td>{c.crop || '—'}</td>
                        <td><b>{c.orderCount}</b></td>
                        <td><b>{formatINR(c.totalSpent)}</b></td>
                        <td>
                          <a className="abtn sm" href={`https://wa.me/91${c.phone}`} target="_blank" rel="noopener noreferrer">💬 WA</a>{' '}
                          <button className="abtn sm ghost" onClick={() => { setOrdQ(c.phone); setTab('orders'); }}>Orders</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ===== DEALER ENQUIRIES ===== */}
          {tab === 'enquiries' && (
            <>
              <div className="filter-bar">
                <select value={enqStatus} onChange={e => setEnqStatus(e.target.value)}>
                  <option value="ALL">All Leads ({D.enquiries.length})</option>
                  {['New', 'Contacted', 'Converted', 'Closed'].map(st => <option key={st}>{st}</option>)}
                </select>
              </div>
              <div className="tbl-wrap">
                <table className="atbl">
                  <thead><tr><th>Ref / Date</th><th>Contact</th><th>District</th><th>Message</th><th>Status &amp; Notes</th></tr></thead>
                  <tbody>
                    {D.enquiries.filter(e => enqStatus === 'ALL' || e.status === enqStatus).map(enq => (
                      <EnquiryRow
                        key={enq.id}
                        enq={enq}
                        onSave={async (status, notes) => {
                          await api(`/api/admin/enquiries/${encodeURIComponent(enq.id)}`, { method: 'PATCH', body: JSON.stringify({ status, notes }) });
                          showToast(`Saved ${enq.id}`);
                          loadAll(undefined, true);
                        }}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ===== REVIEWS MODERATION ===== */}
          {tab === 'reviews' && (
            <div className="tbl-wrap">
              <table className="atbl">
                <thead><tr><th>Product</th><th>Farmer</th><th>Review</th><th>Status</th><th>Reply &amp; Actions</th></tr></thead>
                <tbody>
                  {D.reviews.map(r => (
                    <ReviewRow
                      key={r.id}
                      r={r}
                      onSave={async (approved, reply) => {
                        await api(`/api/admin/reviews/${encodeURIComponent(r.id)}`, { method: 'PATCH', body: JSON.stringify({ approved, reply }) });
                        showToast('Review updated');
                        loadAll(undefined, true);
                      }}
                      onDelete={async () => {
                        const ok = await confirmAction({
                          title: 'Delete Review?',
                          message: 'This farmer review will be permanently removed from the storefront.',
                          confirmLabel: 'Delete Review',
                          cancelLabel: 'Keep Review',
                          danger: true,
                        });
                        if (!ok) return;
                        await api(`/api/admin/reviews/${encodeURIComponent(r.id)}`, { method: 'DELETE' });
                        showToast('Review deleted');
                        loadAll(undefined, true);
                      }}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ===== COUPONS ===== */}
          {tab === 'coupons' && (
            <CouponsPane
              coupons={D.coupons}
              onSave={async c => { await api('/api/admin/coupons', { method: 'POST', body: JSON.stringify(c) }); showToast('Coupon saved'); loadAll(undefined, true); }}
              onDelete={async code => { await api(`/api/admin/coupons/${encodeURIComponent(code)}`, { method: 'DELETE' }); showToast('Coupon deleted'); loadAll(undefined, true); }}
            />
          )}

          {/* ===== EMAIL / WHATSAPP / SMS MESSAGING STUDIO ===== */}
          {tab === 'messaging' && (
            <MessagingStudio
              templates={D.notificationTemplates || []}
              logs={D.notificationLogs || []}
              onSave={async tpl => {
                await api('/api/admin/notifications', { method: 'PUT', body: JSON.stringify(tpl) });
                showToast(`Saved ${tpl.label} format!`);
                loadAll(undefined, true);
              }}
              onReset={async eventKey => {
                await api('/api/admin/notifications', { method: 'PUT', body: JSON.stringify({ eventKey, reset: true }) });
                showToast('Reset to default GNX format');
                loadAll(undefined, true);
              }}
              onSendTest={async (eventKey, phone, email) => {
                await api('/api/admin/notifications', { method: 'POST', body: JSON.stringify({ eventKey, phone, email }) });
                showToast('Test Email + WhatsApp + SMS logged!');
                loadAll(undefined, true);
              }}
            />
          )}

          {/* ===== GST & REPORTS ===== */}
          {tab === 'reports' && (
            <>
              <div className="kpi-grid">
                <div className="kpi-card"><div className="kpi-lbl">Taxable Sales</div><div className="kpi-val">{formatINR(s.taxableTotal)}</div></div>
                <div className="kpi-card"><div className="kpi-lbl">CGST + SGST (MH)</div><div className="kpi-val">{formatINR(s.cgstTotal + s.sgstTotal)}</div></div>
                <div className="kpi-card"><div className="kpi-lbl">IGST (Inter-State)</div><div className="kpi-val">{formatINR(s.igstTotal)}</div></div>
                <div className="kpi-card"><div className="kpi-lbl">Total Invoice Value</div><div className="kpi-val">{formatINR(s.revenue)}</div></div>
              </div>
              <div className="panel">
                <div className="panel-head"><h3>1-Click Accounting &amp; PostgreSQL Exports</h3><span className="pill green">GSTR-1 Ready</span></div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="abtn" onClick={() => downloadExport('orders')}>⬇ Orders &amp; GSTR-1 CSV</button>
                  <button className="abtn clay" onClick={() => downloadExport('hsn')}>⬇ HSN-Wise GST CSV</button>
                  <button className="abtn" style={{ background: '#075985' }} onClick={() => downloadExport('erp-json', 'json')}>🔄 GNX One ERP Invoices JSON</button>
                  <button className="abtn ghost" onClick={() => downloadExport('inventory')}>⬇ Inventory CSV</button>
                  <button className="abtn ghost" onClick={() => downloadExport('customers')}>⬇ Customers CSV</button>
                  <button className="abtn ghost" onClick={() => downloadExport('backup', 'json')}>💾 Full PostgreSQL JSON Backup</button>
                </div>
              </div>
              <div className="panel">
                <div className="panel-head"><h3>HSN-Wise GST Summary</h3></div>
                <table className="atbl">
                  <thead><tr><th>HSN</th><th>GST %</th><th>Qty</th><th>Taxable</th><th>CGST</th><th>SGST</th><th>IGST</th><th>Total</th></tr></thead>
                  <tbody>
                    {D.analytics.hsnSummary.map(h => (
                      <tr key={`${h.hsn}-${h.gstRate}`}><td><b>{h.hsn}</b></td><td>{h.gstRate}%</td><td>{h.qty}</td><td>{formatINR(h.taxable)}</td><td>{formatINR(h.cgst)}</td><td>{formatINR(h.sgst)}</td><td>{formatINR(h.igst)}</td><td><b>{formatINR(h.total)}</b></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ===== SETTINGS ===== */}
          {tab === 'settings' && (
            <SettingsPane
              settings={D.settings}
              databaseDriver={D.databaseDriver}
              razorpayLive={D.razorpayLive}
              onSaveSettings={async patch => { await api('/api/admin/settings', { method: 'PATCH', body: JSON.stringify(patch) }); showToast('Settings saved to PostgreSQL'); loadAll(undefined, true); }}
              onChangePass={async (oldPassword, newPassword) => {
                const r = await api('/api/admin/password', { method: 'POST', body: JSON.stringify({ oldPassword, newPassword }) });
                const res = await r.json();
                if (!r.ok) showToast(res.error || 'Could not update password');
                else showToast('Admin password updated!');
              }}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      {activeOrder && (
        <OrderDetailModal
          order={activeOrder}
          onClose={() => setActiveOrder(null)}
          onSave={async patch => {
            await api(`/api/admin/orders/${encodeURIComponent(activeOrder.id)}`, { method: 'PATCH', body: JSON.stringify(patch) });
            setActiveOrder(null);
            showToast(`Updated ${activeOrder.id}`);
            loadAll(undefined, true);
          }}
          onSyncErp={async () => {
            const r = await api(`/api/admin/orders/${encodeURIComponent(activeOrder.id)}/erp-sync`, { method: 'POST' });
            const res = await r.json();
            showToast(res.ok ? `Synced to GNX One ERP (${res.voucherNo})` : (res.error || 'ERP Sync status updated'));
            await loadAll(undefined, true);
            if (res.order) setActiveOrder(res.order);
          }}
          onPrintInvoice={() => setInvoiceOrder(activeOrder)}
          onPrintLabel={() => setLabelOrder(activeOrder)}
        />
      )}
      {showPhoneOrder && (
        <PhoneOrderModal
          products={D.products}
          onClose={() => setShowPhoneOrder(false)}
          onSubmit={async payload => {
            const r = await api('/api/admin/orders', { method: 'POST', body: JSON.stringify(payload) });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Failed');
            setShowPhoneOrder(false);
            showToast(`Created Order ${d.order.id}`);
            await loadAll(undefined, true);
            setTab('orders');
          }}
        />
      )}
      {showAddProduct && (
        <AddProductModal
          existingProducts={D.products}
          onClose={() => setShowAddProduct(false)}
          onEditExisting={(existing) => {
            setShowAddProduct(false);
            setEditProd(existing);
          }}
          onSubmit={async payload => {
            const r = await api('/api/admin/products', { method: 'POST', body: JSON.stringify(payload) });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Failed');
            setShowAddProduct(false);
            showToast(d.merged ? `Updated varieties inside ${d.product.name}` : `Added ${d.product.name}`);
            loadAll(undefined, true);
          }}
        />
      )}
      {editProd && (
        <EditProductModal
          product={editProd}
          existingProducts={D.products}
          onClose={() => setEditProd(null)}
          onDeletePack={async (sku, size) => {
            const ok = await confirmAction({
              title: `Remove ${size} variety?`,
              message: `Remove only the "${size}" variety from "${editProd.name}"?`,
              confirmLabel: 'Remove Variety',
              cancelLabel: 'Keep Variety',
              danger: true,
            });
            if (!ok) return;
            const r = await api(`/api/admin/products/${encodeURIComponent(editProd.id)}?sku=${encodeURIComponent(sku)}`, { method: 'DELETE' });
            const d = await r.json();
            if (!r.ok) { showToast(d.error || 'Could not remove variety'); return; }
            if (d.product) setEditProd(d.product);
            showToast(`Removed ${size} from ${editProd.name}`);
            loadAll(undefined, true);
          }}
          onDelete={async () => {
            const ok = await confirmAction({
              title: `Delete ${editProd.name}?`,
              message: `Permanently delete "${editProd.name}" and all its pack sizes from the catalog?`,
              confirmLabel: 'Delete Product',
              cancelLabel: 'Keep Product',
              danger: true,
            });
            if (!ok) return;
            await api(`/api/admin/products/${encodeURIComponent(editProd.id)}`, { method: 'DELETE' });
            const deletedName = editProd.name;
            setEditProd(null);
            showToast(`Deleted ${deletedName}`);
            loadAll(undefined, true);
          }}
          onSubmit={async patch => {
            const r = await api(`/api/admin/products/${encodeURIComponent(editProd.id)}`, { method: 'PATCH', body: JSON.stringify(patch) });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Failed to update');
            setEditProd(null);
            showToast(`Updated ${editProd.name}`);
            loadAll(undefined, true);
          }}
        />
      )}
      <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
      <ShippingLabelModal order={labelOrder} onClose={() => setLabelOrder(null)} />

      <div className={`adm-toast${toastMsg ? ' show' : ''}`}>{toastMsg}</div>
    </div>
  );
}

/* ==================== SUB-COMPONENTS ==================== */

function PackMiniRow({
  pk, thresh, canRemove, onSave, onRemove,
}: {
  pk: Product['packs'][0];
  thresh: number;
  canRemove: boolean;
  onSave: (mrp: number, pr: number, sk: number) => void;
  onRemove: () => void;
}) {
  const [mrp, setMrp] = useState(pk.mrp ?? pk.price);
  const [price, setPrice] = useState(pk.price);
  const [stock, setStock] = useState(pk.stock);
  useEffect(() => { setMrp(pk.mrp ?? pk.price); setPrice(pk.price); setStock(pk.stock); }, [pk.mrp, pk.price, pk.stock]);
  const stClass = pk.price === 0 ? 'gray' : (stock === 0 ? 'red' : (stock <= thresh ? 'amber' : 'green'));
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'minmax(115px, 1.1fr) auto auto auto',
      gap: 8,
      alignItems: 'center',
      padding: '5px 8px',
      borderRadius: 8,
      background: '#f8faf8',
      border: '1px solid #e6ebe3',
    }}>
      <div style={{ minWidth: 0 }}>
        <b style={{ fontSize: 13 }}>{pk.size}</b>
        <div style={{ fontSize: 10.5, color: 'var(--g-mut)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{pk.sku}</div>
      </div>
      <div style={{ whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 4 }}>
        <input className="inline-num" type="number" min={0} title="MRP (₹)" value={mrp} onChange={e => setMrp(Number(e.target.value))} style={{ width: 62 }} />
        <span style={{ color: 'var(--g-mut)', fontSize: 12 }}>/</span>
        <input className="inline-num" type="number" min={0} title="Selling Price (₹)" value={price} onChange={e => setPrice(Number(e.target.value))} style={{ width: 62 }} />
      </div>
      <div style={{ whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 5 }}>
        <input className="inline-num" type="number" min={0} title="Stock" value={stock} onChange={e => setStock(Number(e.target.value))} style={{ width: 58 }} />
        <span className={`pill ${stClass}`}>{pk.price === 0 ? 'Enq' : stock === 0 ? 'Out' : stock <= thresh ? 'Low' : 'OK'}</span>
      </div>
      <div style={{ whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
        <button className="abtn sm" onClick={() => onSave(mrp, price, stock)}>Save</button>
        {canRemove && (
          <button
            className="abtn sm ghost"
            onClick={onRemove}
            title={`Remove ${pk.size} variety only`}
            style={{ padding: '4px 7px', color: '#b91c1c', borderColor: '#fecaca' }}
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

function ProductGroupRow({
  p, packs, thresh, onSavePack, onDeletePack, onEdit, onDelete,
}: {
  p: Product;
  packs: Product['packs'];
  thresh: number;
  onSavePack: (pk: Product['packs'][0], mrp: number, pr: number, sk: number) => void;
  onDeletePack: (pk: Product['packs'][0]) => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <tr>
      <td style={{ verticalAlign: 'top' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <img className="thumb" src={`/assets/img/${p.img}`} alt="" />
          <div>
            <b>{p.name}</b>
            <div style={{ fontSize: 12, color: 'var(--g-mut)' }}>{CAT_LABELS[p.cat] || p.cat}</div>
            <span className="pill blue" style={{ marginTop: 4, display: 'inline-block', fontSize: 11 }}>
              {p.packs.length} {p.packs.length === 1 ? 'variety' : 'varieties'}
            </span>
          </div>
        </div>
      </td>
      <td style={{ verticalAlign: 'top' }}>
        <span className={`pill ${p.active ? 'green' : 'red'}`}>{p.active ? 'Live' : 'Hidden'}</span>
        <div style={{ fontSize: 12, color: 'var(--g-mut)', marginTop: 4 }}>HSN {p.hsn} · {p.gstRate}%</div>
      </td>
      <td style={{ verticalAlign: 'top' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {packs.map(pk => (
            <PackMiniRow
              key={pk.sku}
              pk={pk}
              thresh={thresh}
              canRemove={p.packs.length > 1}
              onSave={(mrp, price, stock) => onSavePack(pk, mrp, price, stock)}
              onRemove={() => onDeletePack(pk)}
            />
          ))}
        </div>
      </td>
      <td style={{ verticalAlign: 'top', whiteSpace: 'nowrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button className="abtn sm ghost" onClick={onEdit} style={{ justifyContent: 'center' }}>✏️ Edit / + Variety</button>
          <button className="abtn sm danger" onClick={onDelete} title={`Delete ${p.name}`} style={{ justifyContent: 'center' }}>🗑 Delete Product</button>
        </div>
      </td>
    </tr>
  );
}

function EnquiryRow({ enq, onSave }: { enq: Enquiry; onSave: (st: string, notes: string) => void }) {
  const [st, setSt] = useState(enq.status);
  const [notes, setNotes] = useState(enq.notes || '');
  return (
    <tr>
      <td><b>{enq.id}</b><br /><span className="pill blue">{enq.type}</span><br /><small>{enq.createdAt.slice(0, 10)}</small></td>
      <td><b>{enq.name}</b><br />{enq.phone}</td>
      <td>{enq.district || '—'}</td>
      <td>{enq.message || '—'}</td>
      <td>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <select value={st} onChange={e => setSt(e.target.value)}>{['New', 'Contacted', 'Converted', 'Closed'].map(x => <option key={x}>{x}</option>)}</select>
          <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Notes…" style={{ padding: '5px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }} />
          <button className="abtn sm" onClick={() => onSave(st, notes)}>Save</button>
        </div>
      </td>
    </tr>
  );
}

function ReviewRow({ r, onSave, onDelete }: { r: FarmerReview; onSave: (approved: boolean, reply: string) => void; onDelete: () => void }) {
  const [reply, setReply] = useState(r.reply || '');
  return (
    <tr>
      <td><b>{r.productName}</b><br /><small>{r.date}</small></td>
      <td><b>{r.name}</b><br /><small>{r.location}</small></td>
      <td style={{ maxWidth: 320 }}><span style={{ color: '#c9a24e' }}>{'★'.repeat(r.rating)}</span><br />{r.text}</td>
      <td><span className={`pill ${r.approved ? 'green' : 'red'}`}>{r.approved ? 'Published' : 'Hidden'}</span></td>
      <td>
        <input value={reply} onChange={e => setReply(e.target.value)} placeholder="Official GNX reply…" style={{ width: '100%', padding: '5px 7px', border: '1px solid #d5d9cf', borderRadius: 6, marginBottom: 6 }} />
        <div style={{ display: 'flex', gap: 5 }}>
          <button className="abtn sm" onClick={() => onSave(r.approved, reply)}>Reply</button>
          <button className="abtn sm ghost" onClick={() => onSave(!r.approved, reply)}>{r.approved ? 'Hide' : 'Approve'}</button>
          <button className="abtn sm danger" onClick={onDelete}>Delete</button>
        </div>
      </td>
    </tr>
  );
}

function CouponsPane({ coupons, onSave, onDelete }: { coupons: Coupon[]; onSave: (c: Partial<Coupon>) => void; onDelete: (code: string) => void }) {
  const [code, setCode] = useState('');
  const [type, setType] = useState<Coupon['type']>('percent');
  const [value, setValue] = useState(10);
  const [minOrder, setMinOrder] = useState(500);
  const [maxDiscount, setMaxDiscount] = useState(500);
  const [desc, setDesc] = useState('');
  return (
    <div className="grid-2">
      <div className="tbl-wrap">
        <table className="atbl">
          <thead><tr><th>Code</th><th>Discount</th><th>Min</th><th>Uses</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {coupons.map(c => (
              <tr key={c.code}>
                <td><b>{c.code}</b><br /><small>{c.desc}</small></td>
                <td><b>{c.type === 'percent' ? `${c.value}%` : c.type === 'freeship' ? 'Free Ship' : formatINR(c.value)}</b></td>
                <td>{formatINR(c.minOrder)}</td>
                <td>{c.uses}</td>
                <td><span className={`pill ${c.active ? 'green' : 'gray'}`}>{c.active ? 'Active' : 'Paused'}</span></td>
                <td>
                  <button className="abtn sm ghost" onClick={() => onSave({ ...c, active: !c.active })}>{c.active ? 'Pause' : 'Enable'}</button>{' '}
                  <button className="abtn sm danger" onClick={() => onDelete(c.code)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="panel">
        <div className="panel-head"><h3>Create / Update Coupon</h3></div>
        <form onSubmit={e => { e.preventDefault(); onSave({ code, type, value, minOrder, maxDiscount, desc, active: true }); setCode(''); setDesc(''); }}>
          <div className="field"><label>Code *</label><input value={code} onChange={e => setCode(e.target.value)} required style={{ textTransform: 'uppercase' }} /></div>
          <div className="form-grid">
            <div className="field"><label>Type</label><select value={type} onChange={e => setType(e.target.value as Coupon['type'])}><option value="percent">Percent (%)</option><option value="flat">Flat (₹)</option><option value="freeship">Free Ship</option></select></div>
            <div className="field"><label>Value</label><input type="number" value={value} onChange={e => setValue(Number(e.target.value))} /></div>
            <div className="field"><label>Min Order (₹)</label><input type="number" value={minOrder} onChange={e => setMinOrder(Number(e.target.value))} /></div>
            <div className="field"><label>Max Cap (₹)</label><input type="number" value={maxDiscount} onChange={e => setMaxDiscount(Number(e.target.value))} /></div>
          </div>
          <div className="field"><label>Description *</label><input value={desc} onChange={e => setDesc(e.target.value)} required /></div>
          <button className="abtn clay" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Save Coupon</button>
        </form>
      </div>
    </div>
  );
}

function SettingsPane({ settings, databaseDriver, razorpayLive, onSaveSettings, onChangePass }: { settings: StoreSettings; databaseDriver: string; razorpayLive: boolean; onSaveSettings: (p: Partial<StoreSettings>) => void; onChangePass: (o: string, n: string) => void }) {
  const [f, setF] = useState(settings);
  const [oldP, setOldP] = useState('');
  const [newP, setNewP] = useState('');
  return (
    <div className="grid-2eq">
      <div className="panel">
        <div className="panel-head"><h3>Shipping, COD &amp; GNX One ERP Invoice Series</h3></div>
        <form onSubmit={e => { e.preventDefault(); onSaveSettings(f); }}>
          <div className="form-grid">
            <div className="field"><label>Tax Invoice Series Prefix</label><input value={f.invoiceSeries || 'GNX-ECM/26-27/'} onChange={e => setF({ ...f, invoiceSeries: e.target.value })} placeholder="GNX-ECM/26-27/" /></div>
            <div className="field"><label>Free Shipping Above (₹)</label><input type="number" value={f.freeShippingAbove} onChange={e => setF({ ...f, freeShippingAbove: Number(e.target.value) })} /></div>
            <div className="field"><label>Low-Stock Threshold</label><input type="number" value={f.lowStockThreshold} onChange={e => setF({ ...f, lowStockThreshold: Number(e.target.value) })} /></div>
            <div className="field"><label>COD Max Order (₹)</label><input type="number" value={f.codMaxOrder} onChange={e => setF({ ...f, codMaxOrder: Number(e.target.value) })} /></div>
            <div className="field"><label>COD Fee (₹)</label><input type="number" value={f.codFee} onChange={e => setF({ ...f, codFee: Number(e.target.value) })} /></div>
            <div className="field"><label>GNX One ERP API Key</label><input value={f.erpApiKey || ''} onChange={e => setF({ ...f, erpApiKey: e.target.value })} placeholder="X-GNX-ERP-API-Key" /></div>
          </div>
          <div className="field">
            <label>GNX One ERP Push Webhook URL (Optional — for real-time auto-push)</label>
            <input value={f.erpEndpointUrl || ''} onChange={e => setF({ ...f, erpEndpointUrl: e.target.value })} placeholder="e.g. http://localhost:93/api/ecommerce/invoices" />
          </div>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', margin: '8px 0 14px' }}>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}>
              <input type="checkbox" checked={f.codEnabled} onChange={e => setF({ ...f, codEnabled: e.target.checked })} /> Enable Cash on Delivery (COD)
            </label>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}>
              <input type="checkbox" checked={f.erpAutoSync} onChange={e => setF({ ...f, erpAutoSync: e.target.checked })} /> Auto-Push Confirmed Invoices to GNX One ERP
            </label>
          </div>
          <button className="abtn" type="submit">Save Store &amp; ERP Settings</button>
        </form>
        <div style={{ marginTop: 16, padding: 12, background: '#f8f9f5', border: '1px solid var(--g-line)', borderRadius: 10, fontSize: 12.5 }}>
          <b>GNX One ERP Pull Endpoints (Active Now):</b><br />
          • Fetch pending invoices: <code>GET /api/erp/invoices?status=pending</code><br />
          • Acknowledge synced invoice: <code>POST /api/erp/invoices/ack</code><br />
          • Header: <code>X-GNX-ERP-API-Key: {f.erpApiKey || 'GNX-ONE-ERP-KEY-2026'}</code>
        </div>
      </div>
      <div className="panel">
        <div className="panel-head"><h3>PostgreSQL, Razorpay &amp; Password</h3></div>
        <div className="mode-bar live" style={{ marginBottom: 10 }}>🐘 Database Driver: <b>{databaseDriver}</b></div>
        <div className={`mode-bar ${razorpayLive ? 'live' : 'sand'}`}>Razorpay: <b>{razorpayLive ? 'LIVE' : 'SANDBOX'}</b></div>
        <form onSubmit={e => { e.preventDefault(); onChangePass(oldP, newP); setOldP(''); setNewP(''); }} style={{ marginTop: 14 }}>
          <div className="field"><label>Current Password</label><input type="password" value={oldP} onChange={e => setOldP(e.target.value)} required /></div>
          <div className="field"><label>New Password (min 6 chars)</label><input type="password" value={newP} onChange={e => setNewP(e.target.value)} minLength={6} required /></div>
          <button className="abtn clay" type="submit">Update Admin Password</button>
        </form>
      </div>
    </div>
  );
}

function OrderDetailModal({ order, onClose, onSave, onSyncErp, onPrintInvoice, onPrintLabel }: { order: Order; onClose: () => void; onSave: (p: Record<string, string>) => void; onSyncErp: () => void; onPrintInvoice: () => void; onPrintLabel: () => void }) {
  const [status, setStatus] = useState(order.status);
  const [paymentStatus, setPaymentStatus] = useState(order.paymentStatus);
  const [courier, setCourier] = useState(order.courier || '');
  const [awb, setAwb] = useState(order.awb || '');
  const [adminNotes, setAdminNotes] = useState(order.adminNotes || '');
  return (
    <div className="backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" style={{ maxWidth: 800 }}>
        <div className="modal-head">
          <div>
            <h2>Order {order.id} · {order.invoiceNo}</h2>
            <small style={{ color: 'var(--g-mut)' }}>
              GNX One ERP: <b>{order.erpSyncStatus}</b>{order.erpVoucherNo ? ` (Voucher: ${order.erpVoucherNo})` : ''}
              {order.erpError ? ` — ${order.erpError}` : ''}
            </small>
          </div>
          <button className="abtn sm ghost" onClick={onClose}>✕ Close</button>
        </div>
        <div style={{ marginBottom: 14, fontSize: 13.5 }}>
          <b>{order.customer.name}</b> · +91 {order.customer.phone} · {order.customer.address}, {order.customer.city}, {order.customer.state} - {order.customer.pincode}
        </div>
        <form onSubmit={e => { e.preventDefault(); onSave({ status, paymentStatus, courier, awb, adminNotes }); }}>
          <div className="form-grid">
            <div className="field"><label>Order Status</label><select value={status} onChange={e => setStatus(e.target.value)}>{['Pending Payment', 'Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Returned'].map(s => <option key={s}>{s}</option>)}</select></div>
            <div className="field"><label>Payment Status</label><input value={paymentStatus} onChange={e => setPaymentStatus(e.target.value)} /></div>
            <div className="field"><label>Courier</label><select value={courier} onChange={e => setCourier(e.target.value)}>{['', 'Shiprocket', 'Delhivery', 'BlueDart', 'DTDC', 'India Post', 'Self / Local'].map(c => <option key={c} value={c}>{c || '— Select —'}</option>)}</select></div>
            <div className="field"><label>AWB / Tracking #</label><input value={awb} onChange={e => setAwb(e.target.value)} /></div>
          </div>
          <div className="field"><label>Dispatch Notes</label><textarea rows={2} value={adminNotes} onChange={e => setAdminNotes(e.target.value)} /></div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="abtn" type="submit">💾 Save Update</button>
            <button type="button" className="abtn clay" onClick={onSyncErp}>🔄 Sync to GNX One ERP</button>
            <button type="button" className="abtn ghost" onClick={onPrintLabel}>🏷 Print 4×6 Label</button>
            <button type="button" className="abtn ghost" onClick={onPrintInvoice}>🧾 Print GST Invoice</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function PhoneOrderModal({ products, onClose, onSubmit }: { products: Product[]; onClose: () => void; onSubmit: (p: Record<string, unknown>) => Promise<void> }) {
  const opts: { val: string; label: string }[] = [];
  products.forEach(p => p.packs.forEach(pk => { if (pk.price > 0) opts.push({ val: `${p.id}|${pk.size}`, label: `${p.name} — ${pk.size} (${formatINR(pk.price)})` }); }));
  const [name, setName] = useState(''); const [phone, setPhone] = useState(''); const [pincode, setPincode] = useState('422001');
  const [city, setCity] = useState(''); const [address, setAddress] = useState(''); const [prodPack, setProdPack] = useState(opts[0]?.val || '');
  const [qty, setQty] = useState(1); const [pm, setPm] = useState('COD'); const [err, setErr] = useState('');
  return (
    <div className="backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <div className="modal-head"><h2>+ Create Phone / WhatsApp Order</h2><button className="abtn sm ghost" onClick={onClose}>✕</button></div>
        <form onSubmit={async e => {
          e.preventDefault(); setErr('');
          const [id, size] = prodPack.split('|');
          try { await onSubmit({ customer: { name, phone, pincode, city, address }, items: [{ id, size, qty }], paymentMethod: pm }); }
          catch (ex) { setErr(ex instanceof Error ? ex.message : 'Error'); }
        }}>
          <div className="form-grid">
            <div className="field"><label>Farmer Name *</label><input value={name} onChange={e => setName(e.target.value)} required /></div>
            <div className="field"><label>10-Digit Phone *</label><input maxLength={10} value={phone} onChange={e => setPhone(e.target.value)} required /></div>
            <div className="field"><label>Pincode *</label><input maxLength={6} value={pincode} onChange={e => setPincode(e.target.value)} required /></div>
            <div className="field"><label>Village / City *</label><input value={city} onChange={e => setCity(e.target.value)} required /></div>
          </div>
          <div className="field"><label>Full Address *</label><textarea rows={2} value={address} onChange={e => setAddress(e.target.value)} required /></div>
          <div className="form-grid">
            <div className="field"><label>Product &amp; Pack *</label><select value={prodPack} onChange={e => setProdPack(e.target.value)}>{opts.map(o => <option key={o.val} value={o.val}>{o.label}</option>)}</select></div>
            <div className="field"><label>Qty</label><input type="number" min={1} value={qty} onChange={e => setQty(Number(e.target.value))} /></div>
            <div className="field"><label>Payment</label><select value={pm} onChange={e => setPm(e.target.value)}><option value="COD">COD</option><option value="ONLINE">Paid Online</option></select></div>
          </div>
          {err && <p style={{ color: '#b91c1c', marginBottom: 10 }}>{err}</p>}
          <button className="abtn clay" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Create Order in PostgreSQL</button>
        </form>
      </div>
    </div>
  );
}

function normProdKey(s: string) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const PACK_SIZE_PRESETS = [
  '250 ml', '500 ml', '1 L', '5 L',
  '100 g', '200 g', '1 kg', '4 kg', '5 kg', '10 kg', '25 kg', '50 kg', '1 kit',
];

const LIQUID_QUICK_PACKS = ['250 ml', '500 ml', '1 L', '5 L'];
const SOLID_QUICK_PACKS = ['1 kg', '5 kg', '25 kg'];

const DEFAULT_PACK_PRICES: Record<string, { mrp: number; price: number }> = {
  '250 ml': { mrp: 450, price: 300 },
  '500 ml': { mrp: 650, price: 550 },
  '1 L': { mrp: 850, price: 750 },
  '5 L': { mrp: 3800, price: 3200 },
  '1 kg': { mrp: 600, price: 500 },
  '5 kg': { mrp: 700, price: 400 },
  '25 kg': { mrp: 8750, price: 7500 },
};

function AddProductModal({ existingProducts, onClose, onEditExisting, onSubmit }: { existingProducts: Product[]; onClose: () => void; onEditExisting: (p: Product) => void; onSubmit: (p: Record<string, unknown>) => Promise<void> }) {
  const [name, setName] = useState('');
  const [cat, setCat] = useState('bio-fertilizer');
  const [packs, setPacks] = useState<{ size: string; custom?: boolean; mrp: number; price: number; stock: number }[]>([
    { size: '250 ml', mrp: 450, price: 300, stock: 100 },
    { size: '500 ml', mrp: 650, price: 550, stock: 100 },
    { size: '1 L', mrp: 850, price: 750, stock: 100 },
  ]);
  const [hsn, setHsn] = useState('31010099');
  const [gstRate, setGstRate] = useState(5);
  const [desc, setDesc] = useState('');
  const [imgData, setImgData] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  const trimmedNorm = normProdKey(name);
  const duplicateMatch = trimmedNorm
    ? existingProducts.find(p => normProdKey(p.name) === trimmedNorm || p.id === name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''))
    : undefined;

  const hasPackSize = (sz: string) => packs.some(p => p.size.toLowerCase() === sz.toLowerCase());
  const toggleQuickPack = (sz: string) => {
    if (hasPackSize(sz)) {
      if (packs.length > 1) setPacks(prev => prev.filter(p => p.size.toLowerCase() !== sz.toLowerCase()));
    } else {
      const def = DEFAULT_PACK_PRICES[sz] || { mrp: 0, price: 0 };
      setPacks(prev => [...prev, { size: sz, mrp: def.mrp, price: def.price, stock: 100 }]);
    }
  };

  return (
    <div className="backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" style={{ maxWidth: 700 }}>
        <div className="modal-head"><h2>+ Add New Product</h2><button className="abtn sm ghost" onClick={onClose}>✕</button></div>
        <form onSubmit={async e => {
          e.preventDefault();
          if (submitting) return;
          setErr('');
          setSubmitting(true);
          try {
            const cleanPacks = packs.map(({ size, mrp, price, stock }) => ({ size: size.trim(), mrp, price, stock })).filter(x => x.size);
            await onSubmit({
              name: name.trim(),
              cat,
              hsn,
              gstRate,
              desc,
              imageDataUrl: imgData,
              packs: cleanPacks,
              mergeIfExists: Boolean(duplicateMatch),
            });
          } catch (ex) {
            setErr(ex instanceof Error ? ex.message : 'Failed to add product');
            setSubmitting(false);
          }
        }}>
          <div className="form-grid">
            <div className="field"><label>Product Name *</label><input value={name} onChange={e => { setName(e.target.value); setErr(''); }} placeholder="Enter product name…" required /></div>
            <div className="field"><label>Category</label><select value={cat} onChange={e => setCat(e.target.value)}>{Object.entries(CAT_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
            <div className="field"><label>HSN / GST %</label><div style={{ display: 'flex', gap: 6 }}><input value={hsn} onChange={e => setHsn(e.target.value)} /><input type="number" value={gstRate} onChange={e => setGstRate(Number(e.target.value))} style={{ width: 70 }} /></div></div>
            <div className="field"><label>Product Image</label><input type="file" accept="image/*" onChange={e => { const fl = e.target.files?.[0]; if (!fl) return; const r = new FileReader(); r.onload = () => setImgData(String(r.result || '')); r.readAsDataURL(fl); }} /></div>
          </div>

          {duplicateMatch && (
            <div style={{ background: '#ecfdf5', border: '1px solid #6ee7b7', color: '#065f46', padding: '10px 12px', borderRadius: 10, marginBottom: 12, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <span>
                <b>Existing product matched:</b> &ldquo;{duplicateMatch.name}&rdquo; (Current varieties: {duplicateMatch.packs.map(p => p.size).join(', ')}). Submitting will <b>add/update these varieties inside the same product</b> without creating a duplicate.
              </span>
              <button type="button" className="abtn sm ghost" onClick={() => onEditExisting(duplicateMatch)}>Open Full Edit →</button>
            </div>
          )}

          {imgData && (
            <div style={{ marginBottom: 10 }}>
              <img src={imgData} alt="Preview" style={{ height: 76, borderRadius: 8, border: '1px solid #e2e8f0', objectFit: 'contain', background: '#fff', padding: 4 }} />
            </div>
          )}

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 12, marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
              <label style={{ fontWeight: 700, fontSize: 13 }}>Pack Sizes &amp; Prices *</label>
              <button type="button" className="abtn sm ghost" onClick={() => setPacks(prev => [...prev, { size: '5 L', mrp: 3800, price: 3200, stock: 100 }])}>+ Add Row</button>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10, alignItems: 'center' }}>
              <small style={{ color: 'var(--g-mut)', fontWeight: 700 }}>Quick Select:</small>
              {[...LIQUID_QUICK_PACKS, ...SOLID_QUICK_PACKS].map(sz => {
                const activeSz = hasPackSize(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    className={`abtn sm ${activeSz ? '' : 'ghost'}`}
                    style={{ padding: '4px 10px', fontSize: 12 }}
                    onClick={() => toggleQuickPack(sz)}
                  >
                    {activeSz ? '✓ ' : '+ '}{sz}
                  </button>
                );
              })}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr 1fr 0.85fr 32px', gap: 6, marginBottom: 4, fontSize: 11.5, fontWeight: 700, color: 'var(--g-mut)' }}>
              <span>Pack Size</span><span>MRP (₹)</span><span>Selling (₹)</span><span>Stock</span><span />
            </div>
            {packs.map((pk, idx) => {
              const isPreset = !pk.custom && PACK_SIZE_PRESETS.includes(pk.size);
              return (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr 1fr 0.85fr 32px', gap: 6, marginBottom: 6, alignItems: 'center' }}>
                  {isPreset ? (
                    <select
                      value={pk.size}
                      style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7, background: '#fff' }}
                      onChange={e => {
                        if (e.target.value === '__custom__') {
                          setPacks(prev => prev.map((x, i) => i === idx ? { ...x, size: '', custom: true } : x));
                        } else {
                          const sz = e.target.value;
                          const def = DEFAULT_PACK_PRICES[sz];
                          setPacks(prev => prev.map((x, i) => i === idx ? { ...x, size: sz, custom: false, ...(def && x.price === 0 ? def : {}) } : x));
                        }
                      }}
                    >
                      {PACK_SIZE_PRESETS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      <option value="__custom__">Custom size…</option>
                    </select>
                  ) : (
                    <input
                      placeholder="Custom size…"
                      style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }}
                      value={pk.size}
                      onChange={e => setPacks(prev => prev.map((x, i) => i === idx ? { ...x, size: e.target.value } : x))}
                      required
                    />
                  )}
                  <input type="number" min={0} placeholder="MRP ₹" style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }} value={pk.mrp} onChange={e => setPacks(prev => prev.map((x, i) => i === idx ? { ...x, mrp: Number(e.target.value) } : x))} required />
                  <input type="number" min={0} placeholder="Selling ₹" style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }} value={pk.price} onChange={e => setPacks(prev => prev.map((x, i) => i === idx ? { ...x, price: Number(e.target.value) } : x))} required />
                  <input type="number" min={0} placeholder="Stock" style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }} value={pk.stock} onChange={e => setPacks(prev => prev.map((x, i) => i === idx ? { ...x, stock: Number(e.target.value) } : x))} />
                  {packs.length > 1 ? <button type="button" className="abtn sm danger" style={{ padding: '6px 0', justifyContent: 'center' }} onClick={() => setPacks(prev => prev.filter((_, i) => i !== idx))}>✕</button> : <span />}
                </div>
              );
            })}
          </div>

          <div className="field"><label>Description</label><textarea rows={2} value={desc} onChange={e => setDesc(e.target.value)} /></div>
          {err && <p style={{ color: '#b91c1c', fontSize: 13, fontWeight: 600, marginBottom: 10 }}>{err}</p>}
          <button className="abtn clay" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center', opacity: submitting ? 0.55 : 1 }}>
            {submitting ? 'Saving…' : duplicateMatch ? `Update Varieties in "${duplicateMatch.name}"` : 'Publish New Product'}
          </button>
        </form>
      </div>
    </div>
  );
}

function EditProductModal({ product, existingProducts, onClose, onDeletePack, onDelete, onSubmit }: { product: Product; existingProducts: Product[]; onClose: () => void; onDeletePack: (sku: string, size: string) => Promise<void>; onDelete: () => Promise<void>; onSubmit: (p: Record<string, unknown>) => Promise<void> }) {
  const [name, setName] = useState(product.name);
  const [badge, setBadge] = useState(product.badge);
  const [hsn, setHsn] = useState(product.hsn);
  const [gstRate, setGstRate] = useState(product.gstRate);
  const [desc, setDesc] = useState(product.desc);
  const [active, setActive] = useState(product.active);
  const [imgData, setImgData] = useState('');
  const [newSizeChoice, setNewSizeChoice] = useState('');
  const [newCustomSize, setNewCustomSize] = useState('');
  const [newMrp, setNewMrp] = useState(0);
  const [newPrice, setNewPrice] = useState(0);
  const [newStock, setNewStock] = useState(100);
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  const dupName = existingProducts.find(p => p.id !== product.id && normProdKey(p.name) === normProdKey(name));
  const existingSizesLower = new Set(product.packs.map(pk => pk.size.toLowerCase().trim()));
  const effectiveNewSize = newSizeChoice === '__custom__' ? newCustomSize.trim() : newSizeChoice.trim();

  const pickNewPackPreset = (sz: string) => {
    setNewSizeChoice(sz);
    const def = DEFAULT_PACK_PRICES[sz];
    if (def) { setNewMrp(def.mrp); setNewPrice(def.price); }
  };

  return (
    <div className="backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" style={{ maxWidth: 680 }}>
        <div className="modal-head"><h2>Edit {product.name}</h2><button className="abtn sm ghost" onClick={onClose}>✕</button></div>
        <form onSubmit={async e => {
          e.preventDefault();
          if (saving || dupName) return;
          setErr('');
          setSaving(true);
          try {
            const payload: Record<string, unknown> = { name, badge, hsn, gstRate, desc, active };
            if (imgData) payload.imageDataUrl = imgData;
            if (effectiveNewSize) payload.addPacks = [{ size: effectiveNewSize, mrp: newMrp, price: newPrice, stock: newStock }];
            await onSubmit(payload);
          } catch (ex) {
            setErr(ex instanceof Error ? ex.message : 'Failed to update');
            setSaving(false);
          }
        }}>
          <div className="form-grid">
            <div className="field"><label>Name</label><input value={name} onChange={e => setName(e.target.value)} required /></div>
            <div className="field"><label>Badge</label><input value={badge} onChange={e => setBadge(e.target.value)} /></div>
            <div className="field"><label>HSN</label><input value={hsn} onChange={e => setHsn(e.target.value)} /></div>
            <div className="field"><label>GST %</label><input type="number" value={gstRate} onChange={e => setGstRate(Number(e.target.value))} /></div>
          </div>

          {dupName && (
            <p style={{ color: '#b91c1c', fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
              Duplicate name: &ldquo;{dupName.name}&rdquo; already exists.
            </p>
          )}

          <div className="field" style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 12 }}>
            <img src={imgData || `/assets/img/${product.img}`} alt={product.name} style={{ height: 74, width: 74, objectFit: 'contain', borderRadius: 10, border: '1px solid #e2e8f0', background: '#fff', padding: 4 }} />
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Replace Product Image (optional)</label>
              <input type="file" accept="image/*" onChange={e => { const fl = e.target.files?.[0]; if (!fl) return; const r = new FileReader(); r.onload = () => setImgData(String(r.result || '')); r.readAsDataURL(fl); }} />
            </div>
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 12, marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
              <label style={{ fontWeight: 700, fontSize: 12.5 }}>Current Varieties ({product.packs.length})</label>
              <small style={{ color: 'var(--g-mut)' }}>All varieties belong to this single product</small>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
              {product.packs.map(pk => (
                <span key={pk.sku} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid #d5d9cf', borderRadius: 8, padding: '4px 9px', fontSize: 12 }}>
                  <b>{pk.size}</b>
                  <span style={{ color: 'var(--g-mut)' }}>₹{pk.price}{pk.mrp ? ` (MRP ₹${pk.mrp})` : ''} · {pk.stock} stk</span>
                  {product.packs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeletePack(pk.sku, pk.size)}
                      title={`Remove ${pk.size} variety`}
                      style={{ border: 'none', background: 'transparent', color: '#b91c1c', cursor: 'pointer', fontWeight: 700, padding: '0 2px', lineHeight: 1 }}
                    >
                      ✕
                    </button>
                  )}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 6, paddingTop: 8, borderTop: '1px dashed #cbd5e1' }}>
              <label style={{ fontWeight: 700, fontSize: 12.5 }}>+ Add New Pack Variety (250 ml / 500 ml / 1 L / 5 L / kg)</label>
            </div>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 8 }}>
              {LIQUID_QUICK_PACKS.concat(SOLID_QUICK_PACKS).filter(sz => !existingSizesLower.has(sz.toLowerCase())).map(sz => (
                <button
                  key={sz}
                  type="button"
                  className={`abtn sm ${newSizeChoice === sz ? '' : 'ghost'}`}
                  style={{ padding: '3px 9px', fontSize: 11.5 }}
                  onClick={() => pickNewPackPreset(sz)}
                >
                  + {sz}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr 0.85fr', gap: 6 }}>
              <select
                value={newSizeChoice}
                style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7, background: '#fff' }}
                onChange={e => {
                  const v = e.target.value;
                  setNewSizeChoice(v);
                  if (v && v !== '__custom__' && DEFAULT_PACK_PRICES[v]) {
                    setNewMrp(DEFAULT_PACK_PRICES[v].mrp);
                    setNewPrice(DEFAULT_PACK_PRICES[v].price);
                  }
                }}
              >
                <option value="">— Select Pack Size —</option>
                {PACK_SIZE_PRESETS.filter(sz => !existingSizesLower.has(sz.toLowerCase())).map(sz => (
                  <option key={sz} value={sz}>{sz}</option>
                ))}
                <option value="__custom__">Custom size…</option>
              </select>
              <input type="number" min={0} placeholder="MRP ₹" style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }} value={newMrp || ''} onChange={e => setNewMrp(Number(e.target.value))} />
              <input type="number" min={0} placeholder="Selling ₹" style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }} value={newPrice || ''} onChange={e => setNewPrice(Number(e.target.value))} />
              <input type="number" min={0} placeholder="Stock" style={{ width: '100%', minWidth: 0, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }} value={newStock} onChange={e => setNewStock(Number(e.target.value))} />
            </div>
            {newSizeChoice === '__custom__' && (
              <input
                placeholder="Type custom pack size (e.g. 500 g, 2 L)"
                style={{ width: '100%', marginTop: 6, padding: '7px 8px', border: '1px solid #d5d9cf', borderRadius: 7 }}
                value={newCustomSize}
                onChange={e => setNewCustomSize(e.target.value)}
              />
            )}
          </div>

          <div className="field"><label>Description</label><textarea rows={3} value={desc} onChange={e => setDesc(e.target.value)} /></div>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, marginBottom: 14 }}>
            <input type="checkbox" checked={active} onChange={e => setActive(e.target.checked)} /> Visible on Live Storefront
          </label>
          {err && <p style={{ color: '#b91c1c', fontSize: 13, fontWeight: 600, marginBottom: 10 }}>{err}</p>}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button className="abtn" type="submit" disabled={saving || Boolean(dupName)}>{saving ? 'Saving…' : 'Save Product'}</button>
            <button type="button" className="abtn danger" onClick={onDelete}>🗑 Delete Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}

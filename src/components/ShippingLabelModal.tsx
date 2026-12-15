'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Order } from '@/types';
import { formatINR } from '@/lib/i18n';

function Barcode({ code }: { code: string }) {
  const str = String(code || 'GNX0000').toUpperCase();
  let x = 6;
  const rects: { x: number; w: number }[] = [];
  rects.push({ x, w: 2 }); x += 4;
  rects.push({ x, w: 1 }); x += 3;
  for (let i = 0; i < str.length; i++) {
    const v = str.charCodeAt(i);
    for (let b = 0; b < 4; b++) {
      const w = ((v >> b) & 1) ? 3 : 1.5;
      rects.push({ x, w });
      x += w + (((v >> (b + 2)) & 1) ? 2.2 : 1.4);
    }
  }
  rects.push({ x, w: 1.5 }); x += 3;
  rects.push({ x, w: 2.5 }); x += 8;

  return (
    <svg viewBox={`0 0 ${Math.ceil(x)} 42`} preserveAspectRatio="none">
      {rects.map((r, i) => <rect key={i} x={r.x} y={0} width={r.w} height={42} fill="#000" />)}
    </svg>
  );
}

export function ShippingLabelModal({ order, onClose }: { order: Order | null; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!order || !mounted) return null;
  const c = order.customer;
  const stAbbr = String(c.state || 'IN').slice(0, 2).toUpperCase();
  const trackCode = order.awb || order.id;
  const totalQty = order.items.reduce((s, i) => s + i.qty, 0);

  const handlePrint = () => {
    document.body.classList.remove('printing-invoice');
    document.body.classList.add('printing-label');
    const cleanup = () => {
      document.body.classList.remove('printing-label');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => window.print(), 60);
  };

  return createPortal(
    <div id="modal-backdrop" className="backdrop open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" style={{ maxWidth: 520 }}>
        <div className="modal-head no-print">
          <div>
            <h2>4×6 Shipping Label — {order.id}</h2>
            <small style={{ color: 'var(--g-mut)' }}>Thermal 4×6 in or A4 Ready · Zero Blank Pages</small>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="abtn" onClick={handlePrint}>🖨 Print Label</button>
            <button type="button" className="abtn ghost" onClick={onClose}>✕ Close</button>
          </div>
        </div>

        <div className="label-sheet">
          <div className="lbl-row lbl-head">
            <div>
              <img src="/assets/img/logo.png" alt="GNX Biochem" />
              <div style={{ fontSize: 9, fontWeight: 700, color: '#333', marginTop: 2 }}>SURFACE AGRI PARCEL · FCO LICENSED</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="lbl-route">{stAbbr} · {c.pincode}</div>
              <div style={{ fontSize: 9.5, fontWeight: 700, marginTop: 3 }}>WT: {order.pricing.totalWeightKg} kg · QTY: {totalQty}</div>
            </div>
          </div>

          {order.paymentMethod === 'COD'
            ? <div className="label-cod-banner">CASH ON DELIVERY — COLLECT {formatINR(order.pricing.grandTotal)}</div>
            : <div className="label-prepaid-banner">PREPAID ORDER — DO NOT COLLECT CASH</div>}

          <div className="lbl-barcode-wrap">
            <Barcode code={trackCode} />
            <div className="lbl-barcode-txt">{trackCode}</div>
          </div>

          <div className="lbl-row">
            <div className="lbl-to-tag">SHIP TO (FARMER / RECIPIENT):</div>
            <div className="lbl-to-name">{c.name}</div>
            <div>{c.address}</div>
            <div className="lbl-to-pin">{c.city}, {c.state} — PIN: {c.pincode}</div>
            <div style={{ fontWeight: 800, fontSize: 12.5, marginTop: 4 }}>MOBILE: +91 {c.phone}</div>
          </div>

          <div className="lbl-meta-grid">
            <div className="lbl-meta-cell">
              <span>Order ID</span>
              <b>{order.id}</b><br />
              <small>{order.createdAt.slice(0, 10)}</small>
            </div>
            <div className="lbl-meta-cell">
              <span>Invoice No.</span>
              <b>{order.invoiceNo}</b><br />
              <small>GST Included</small>
            </div>
            <div className="lbl-meta-cell">
              <span>Courier</span>
              <b>{order.courier || 'Surface'}</b><br />
              <small>{order.awb || 'Pending AWB'}</small>
            </div>
          </div>

          <div className="lbl-row" style={{ padding: 0 }}>
            <table className="lbl-items-tbl">
              <thead><tr><th>SKU / Product Name</th><th>Pack</th><th style={{ textAlign: 'center' }}>Qty</th></tr></thead>
              <tbody>
                {order.items.map((i, idx) => (
                  <tr key={idx}>
                    <td><b>{i.name}</b></td>
                    <td>{i.size}</td>
                    <td style={{ textAlign: 'center' }}><b>{i.qty}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lbl-care">
            <span>▲ THIS SIDE UP</span>
            <span>❄ KEEP COOL &amp; DRY</span>
            <span>⚠ HANDLE CAREFULLY</span>
          </div>

          <div className="lbl-row" style={{ fontSize: 10, lineHeight: 1.4 }}>
            <b>RETURN ADDRESS (IF UNDELIVERED):</b><br />
            <b>GNX Agro Biochem Pvt. Ltd.</b> · GSTIN: 27AAJCG0045R1Z7<br />
            2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai 410208<br />
            Customer Care / RTO Desk: <b>+91 90764 17777</b>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

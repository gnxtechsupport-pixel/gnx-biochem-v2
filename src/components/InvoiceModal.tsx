'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Order } from '@/types';
import { formatINR } from '@/lib/i18n';
import { inrInWords, STATE_CODES } from '@/lib/format';

export function InvoiceModal({ order, onClose }: { order: Order | null; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!order || !mounted) return null;
  const p = order.pricing;
  const c = order.customer;
  const stCode = STATE_CODES[c.state] || '';
  const placeSupply = stCode ? `${c.state} (Code ${stCode})` : (c.state || 'India');
  const totalQty = order.items.reduce((s, i) => s + i.qty, 0);

  const handlePrint = () => {
    document.body.classList.remove('printing-label');
    document.body.classList.add('printing-invoice');
    const cleanup = () => {
      document.body.classList.remove('printing-invoice');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => window.print(), 60);
  };

  return createPortal(
    <div id="gnx-inv-modal" className="inv-modal open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="inv-sheet">
        <div className="inv-actions">
          <div style={{ fontSize: 13, color: '#556156', fontWeight: 600 }}>
            A4 GST Tax Invoice · {order.invoiceNo}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn" onClick={handlePrint}>🖨 Print / Save PDF</button>
            <button type="button" className="btn ghost" onClick={onClose}>Close ✕</button>
          </div>
        </div>

        <div className="inv-frame">
          <div className="inv-top">
            <div className="inv-brand">
              <img src="/assets/img/logo.png" alt="GNX Biochem" />
              <div className="co-nm">GNX AGRO BIOCHEM PVT. LTD.</div>
              <div className="co-addr">
                <b>Address:</b> 2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai — 410208, Maharashtra<br />
                <b>GSTIN:</b> 27AAJCG0045R1Z7 &nbsp;|&nbsp; <b>State:</b> Maharashtra (27)<br />
                <b>FCO Licence:</b> LCFWD2022100814 &nbsp;|&nbsp; <b>ISO 9001:2015 Certified</b><br />
                <b>Helpline:</b> +91 90764 17777 &nbsp;|&nbsp; <b>Email:</b> info@gnxbiochem.com
              </div>
            </div>
            <div className="inv-meta">
              <div className="inv-title"><span>TAX INVOICE</span><small>ORIGINAL FOR RECIPIENT</small></div>
              <table className="inv-kv">
                <tbody>
                  <tr><td>Invoice No.:</td><td>{order.invoiceNo}</td></tr>
                  <tr><td>Invoice Date:</td><td>{order.createdAt.slice(0, 10)}</td></tr>
                  <tr><td>Order ID:</td><td>{order.id}</td></tr>
                  <tr><td>Payment Mode:</td><td>{order.paymentMethod}</td></tr>
                  <tr><td>Payment Status:</td><td>{order.paymentStatus}</td></tr>
                  {order.razorpayPaymentId && <tr><td>Txn Ref ID:</td><td>{order.razorpayPaymentId}</td></tr>}
                  <tr><td>ERP Integration:</td><td>{order.erpVoucherNo ? `GNX One (${order.erpVoucherNo})` : 'GNX One ERP'}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="inv-parties">
            <div className="inv-party-box">
              <div className="inv-sec-lbl">Billed &amp; Shipped To (Recipient)</div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#111' }}>{c.name}</div>
              <div>{c.address}</div>
              <div><b>{c.city}, {c.state} — {c.pincode}</b></div>
              <div>Mobile: <b>+91 {c.phone}</b>{c.email ? ` | ${c.email}` : ''}</div>
              {c.gstin && <div><b>Buyer GSTIN:</b> {c.gstin}</div>}
              {c.crop && <div style={{ color: '#556156' }}>Crop: {c.crop}{c.acres ? ` (${c.acres} acres)` : ''}</div>}
            </div>
            <div className="inv-party-box">
              <div className="inv-sec-lbl">Dispatch &amp; Supply Details</div>
              <table className="inv-kv">
                <tbody>
                  <tr><td>Place of Supply:</td><td>{placeSupply}</td></tr>
                  <tr><td>Supply Type:</td><td>{p.igst > 0 ? 'Inter-State (IGST)' : 'Intra-State (CGST+SGST)'}</td></tr>
                  <tr><td>Dispatched From:</td><td>Taloja MIDC, Navi Mumbai</td></tr>
                  <tr><td>Total Weight:</td><td>{p.totalWeightKg || 1} kg ({totalQty} packs)</td></tr>
                  <tr><td>Courier Partner:</td><td>{order.courier || 'Standard Surface'}</td></tr>
                  {order.awb && <tr><td>AWB / Tracking:</td><td>{order.awb}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <div className="inv-items-wrap">
            <table className="inv-table">
              <thead>
                <tr>
                  <th className="ctr" style={{ width: 28 }}>#</th>
                  <th>Product Description &amp; Pack</th>
                  <th className="ctr" style={{ width: 74 }}>HSN/SAC</th>
                  <th className="ctr" style={{ width: 38 }}>Qty</th>
                  <th className="num" style={{ width: 68 }}>Rate (₹)</th>
                  <th className="num" style={{ width: 74 }}>Taxable</th>
                  <th className="ctr" style={{ width: 46 }}>GST</th>
                  <th className="num" style={{ width: 68 }}>GST Amt</th>
                  <th className="num" style={{ width: 78 }}>Total (₹)</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((i, idx) => (
                  <tr key={idx}>
                    <td className="ctr">{idx + 1}</td>
                    <td>
                      <b>{i.name}</b><br />
                      <span style={{ color: '#556156', fontSize: 11 }}>Pack: {i.size}{i.sku ? ` · SKU: ${i.sku}` : ''}</span>
                    </td>
                    <td className="ctr">{i.hsn}</td>
                    <td className="ctr"><b>{i.qty}</b></td>
                    <td className="num">{formatINR(i.unitPrice)}</td>
                    <td className="num">{formatINR(i.taxableValue)}</td>
                    <td className="ctr">{i.gstRate}%</td>
                    <td className="num">{formatINR(i.gstAmount)}</td>
                    <td className="num"><b>{formatINR(i.lineTotal)}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="inv-bottom">
            <div className="inv-words-box">
              <div>
                <div className="inv-sec-lbl">Amount Chargeable (in Words)</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#15301E', marginTop: 2 }}>{inrInWords(p.grandTotal)}</div>
              </div>
              <div style={{ marginTop: 12, fontSize: 11, color: '#4a564b', lineHeight: 1.45 }}>
                <b>GST Tax Split:</b>{' '}
                {p.igst > 0
                  ? <>IGST @ applicable slab: <b>{formatINR(p.igst)}</b></>
                  : <>CGST: <b>{formatINR(p.cgst)}</b> &nbsp;|&nbsp; SGST: <b>{formatINR(p.sgst)}</b></>}
                <br />All product prices are inclusive of applicable GST under Indian MRP rules.
              </div>
            </div>
            <div>
              <table className="inv-totals-tbl">
                <tbody>
                  <tr><td>Taxable Value</td><td>{formatINR(p.taxableValue)}</td></tr>
                  {p.igst > 0
                    ? <tr><td>IGST Included</td><td>{formatINR(p.igst)}</td></tr>
                    : <><tr><td>CGST Included</td><td>{formatINR(p.cgst)}</td></tr><tr><td>SGST Included</td><td>{formatINR(p.sgst)}</td></tr></>}
                  <tr><td>Item Subtotal (Incl. GST)</td><td>{formatINR(p.subtotal)}</td></tr>
                  {p.discount > 0 && <tr style={{ color: '#166534' }}><td>Coupon Discount{order.couponCode ? ` (${order.couponCode})` : ''}</td><td>− {formatINR(p.discount)}</td></tr>}
                  <tr><td>Shipping ({p.totalWeightKg || 1} kg)</td><td>{p.shipping === 0 ? 'FREE' : formatINR(p.shipping)}</td></tr>
                  {p.codFee > 0 && <tr><td>COD Handling Fee</td><td>{formatINR(p.codFee)}</td></tr>}
                  <tr className="grand"><td>GRAND TOTAL</td><td>{formatINR(p.grandTotal)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="inv-sign-row">
            <div className="inv-decl">
              <div className="inv-sec-lbl">Declaration &amp; Storage Instructions</div>
              We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct. Living bio-fertilizers and mycorrhiza must be stored in a cool, dry place away from direct sunlight. Subject to Mumbai jurisdiction.
            </div>
            <div className="inv-sign-box">
              <div style={{ fontSize: 11.5, fontWeight: 800, color: '#15301E' }}>For GNX AGRO BIOCHEM PVT. LTD.</div>
              <div className="inv-stamp">
                <div className="inv-seal">GNX AGRO<br />BIOCHEM<br />MUMBAI</div>
                <svg className="inv-sig-svg" viewBox="0 0 180 54" fill="none" aria-hidden="true">
                  <path d="M10 38 C24 12, 34 12, 36 32 C38 46, 52 18, 62 24 C70 28, 68 38, 80 34 C94 29, 108 16, 118 26 C126 34, 140 28, 168 22" stroke="#15301E" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M22 44 L158 40" stroke="#15301E" strokeWidth="1" strokeDasharray="2 2" opacity=".55" />
                </svg>
              </div>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#3f4a40', borderTop: '1px solid #cbd2c7', paddingTop: 4 }}>
                Authorised Signatory (Digitally Signed)
              </div>
            </div>
          </div>
        </div>
        <p className="inv-foot-note" style={{ fontSize: 10.5, color: '#606d62', textAlign: 'center', marginTop: 8 }}>
          Computer-generated GST Tax Invoice · Track order anytime at www.gnxbiochem.com/track
        </p>
      </div>
    </div>,
    document.body
  );
}

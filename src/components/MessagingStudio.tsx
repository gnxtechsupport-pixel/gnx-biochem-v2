'use client';

import React, { useMemo, useState } from 'react';
import type { NotificationEventKey, NotificationLog, NotificationTemplate } from '@/types';
import { renderTemplateString, SAMPLE_PREVIEW_VARS } from '@/lib/notifications';

const PLACEHOLDERS = [
  '{{customer_name}}', '{{order_id}}', '{{invoice_no}}', '{{amount}}',
  '{{payment_method}}', '{{eta}}', '{{courier}}', '{{awb}}',
  '{{items_list}}', '{{address}}', '{{track_url}}', '{{otp}}',
];

export function MessagingStudio({
  templates,
  logs,
  onSave,
  onReset,
  onSendTest,
}: {
  templates: NotificationTemplate[];
  logs: NotificationLog[];
  onSave: (tpl: NotificationTemplate) => Promise<void>;
  onReset: (eventKey: NotificationEventKey) => Promise<void>;
  onSendTest: (eventKey: NotificationEventKey, phone: string, email: string) => Promise<void>;
}) {
  const [selectedKey, setSelectedKey] = useState<NotificationEventKey>(templates[0]?.eventKey || 'order_confirmed');
  const current = templates.find(t => t.eventKey === selectedKey) || templates[0];

  const [draft, setDraft] = useState<NotificationTemplate>(current);
  const [previewTab, setPreviewTab] = useState<'WHATSAPP' | 'SMS' | 'EMAIL'>('WHATSAPP');
  const [testPhone, setTestPhone] = useState('9876543210');
  const [testEmail, setTestEmail] = useState('care@gnxbiochem.com');
  const [saving, setSaving] = useState(false);

  const selectTemplate = (key: NotificationEventKey) => {
    setSelectedKey(key);
    const found = templates.find(t => t.eventKey === key);
    if (found) setDraft(found);
  };

  const renderedEmailSub = useMemo(() => renderTemplateString(draft?.emailSubject || '', SAMPLE_PREVIEW_VARS), [draft]);
  const renderedEmailBody = useMemo(() => renderTemplateString(draft?.emailBody || '', SAMPLE_PREVIEW_VARS), [draft]);
  const renderedWa = useMemo(() => renderTemplateString(draft?.whatsappText || '', SAMPLE_PREVIEW_VARS), [draft]);
  const renderedSms = useMemo(() => renderTemplateString(draft?.smsText || '', SAMPLE_PREVIEW_VARS), [draft]);

  if (!draft) return <p style={{ color: 'var(--g-mut)' }}>No templates loaded.</p>;

  const smsLen = renderedSms.length;
  const smsCredits = Math.max(1, Math.ceil(smsLen / 160));

  return (
    <div>
      {/* Event Selector Pills */}
      <div className="panel" style={{ marginBottom: 16 }}>
        <div className="panel-head">
          <div>
            <h3>Email, WhatsApp &amp; SMS Message Formats (7 Storefront Events)</h3>
            <small style={{ color: 'var(--g-mut)' }}>
              Automatically triggered on Login OTP, Order Confirmation (<code>GNX-ECM/26-27/0001</code>), Packing, Dispatch, Delivery, Cancellation &amp; Dealer Enquiries.
            </small>
          </div>
          <span className="pill green">PostgreSQL Persisted · DLT Ready</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {templates.map(t => (
            <button
              key={t.eventKey}
              type="button"
              className={`abtn sm ${t.eventKey === selectedKey ? 'clay' : 'ghost'}`}
              onClick={() => selectTemplate(t.eventKey)}
            >
              {t.enabled ? '● ' : '○ '}{t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Editor + Live Preview Grid */}
      <div className="grid-2">
        {/* Left: Template Editor */}
        <div className="panel">
          <div className="panel-head">
            <h3>Edit Format — {draft.label}</h3>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700 }}>
              <input
                type="checkbox"
                checked={draft.enabled}
                onChange={e => setDraft({ ...draft, enabled: e.target.checked })}
              />
              Auto-Send Enabled
            </label>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--g-mut)', marginBottom: 5 }}>
              Available Variables (click to copy):
            </div>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {PLACEHOLDERS.map(ph => (
                <button
                  key={ph}
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(ph)}
                  style={{ fontSize: 11, padding: '2px 7px', borderRadius: 6, border: '1px solid #d5d9cf', background: '#f8f9f5', cursor: 'pointer', fontFamily: 'monospace' }}
                >
                  {ph}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>💬 WhatsApp Message Format (supports *bold*, _italic_, emojis)</label>
            <textarea rows={6} value={draft.whatsappText} onChange={e => setDraft({ ...draft, whatsappText: e.target.value })} />
          </div>

          <div className="form-grid">
            <div className="field">
              <label>📱 SMS / Text Message Format (TRAI DLT)</label>
              <textarea rows={3} value={draft.smsText} onChange={e => setDraft({ ...draft, smsText: e.target.value })} />
              <small style={{ color: smsLen > 160 ? '#b45309' : '#166534', fontWeight: 600 }}>
                Rendered: {smsLen} chars ({smsCredits} SMS credit{smsCredits > 1 ? 's' : ''})
              </small>
            </div>
            <div className="field">
              <label>TRAI DLT Template ID (for Indian SMS)</label>
              <input value={draft.dltTemplateId} onChange={e => setDraft({ ...draft, dltTemplateId: e.target.value })} placeholder="e.g. 1107169XXXXXXXXXXXX" />
              <small style={{ color: 'var(--g-mut)', display: 'block', marginTop: 4 }}>
                Sender ID default: <code>GNXBIO</code> (configure in <code>.env</code>).
              </small>
            </div>
          </div>

          <div className="field">
            <label>✉ Email Subject</label>
            <input value={draft.emailSubject} onChange={e => setDraft({ ...draft, emailSubject: e.target.value })} />
          </div>
          <div className="field">
            <label>✉ Email Body (auto-wrapped in Branded GNX HTML Layout)</label>
            <textarea rows={6} value={draft.emailBody} onChange={e => setDraft({ ...draft, emailBody: e.target.value })} />
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="abtn"
              disabled={saving}
              onClick={async () => { setSaving(true); await onSave(draft); setSaving(false); }}
            >
              💾 {saving ? 'Saving…' : 'Save Message Format'}
            </button>
            <button
              type="button"
              className="abtn ghost"
              onClick={async () => { await onReset(draft.eventKey); }}
            >
              ↺ Reset to Default
            </button>
          </div>
        </div>

        {/* Right: Live 3-Channel Preview + Test Dispatcher */}
        <div>
          <div className="panel">
            <div className="panel-head">
              <h3>Live Preview (Sample: GNX-ECM/26-27/0001)</h3>
              <div style={{ display: 'flex', gap: 6 }}>
                {(['WHATSAPP', 'SMS', 'EMAIL'] as const).map(ch => (
                  <button
                    key={ch}
                    type="button"
                    className={`abtn sm ${previewTab === ch ? '' : 'ghost'}`}
                    onClick={() => setPreviewTab(ch)}
                  >
                    {ch === 'WHATSAPP' ? '💬 WhatsApp' : ch === 'SMS' ? '📱 SMS' : '✉ Email'}
                  </button>
                ))}
              </div>
            </div>

            {previewTab === 'WHATSAPP' && (
              <div style={{ background: '#e5ddd5', borderRadius: 12, padding: 16 }}>
                <div style={{ background: '#dcf8c6', borderRadius: '10px 10px 10px 2px', padding: '12px 14px', whiteSpace: 'pre-wrap', fontSize: 13.5, lineHeight: 1.5, color: '#111', boxShadow: '0 1px 2px rgba(0,0,0,.12)' }}>
                  {renderedWa}
                  <div style={{ textAlign: 'right', fontSize: 10.5, color: '#5a6b55', marginTop: 6 }}>12:35 PM ✓✓</div>
                </div>
                <button
                  type="button"
                  className="abtn sm ghost"
                  style={{ marginTop: 10 }}
                  onClick={() => navigator.clipboard?.writeText(renderedWa)}
                >
                  📋 Copy WhatsApp Text
                </button>
              </div>
            )}

            {previewTab === 'SMS' && (
              <div style={{ background: '#f1f3f5', borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#555', marginBottom: 6 }}>
                  SENDER: GNXBIO · DLT ID: {draft.dltTemplateId || '—'}
                </div>
                <div style={{ background: '#fff', border: '1px solid #d9dfe6', borderRadius: 12, padding: '12px 14px', fontSize: 13.5, lineHeight: 1.5 }}>
                  {renderedSms}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                  <small style={{ color: 'var(--g-mut)' }}>{smsLen} characters · {smsCredits} SMS segment(s)</small>
                  <button type="button" className="abtn sm ghost" onClick={() => navigator.clipboard?.writeText(renderedSms)}>
                    📋 Copy SMS
                  </button>
                </div>
              </div>
            )}

            {previewTab === 'EMAIL' && (
              <div style={{ border: '1px solid #d5d9cf', borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
                <div style={{ background: '#15301E', color: '#fff', padding: '14px 16px' }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.16em', color: '#e3b07e', fontWeight: 700 }}>GNX AGRO BIOCHEM PVT. LTD.</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginTop: 3 }}>{renderedEmailSub}</div>
                </div>
                <div style={{ padding: 16, whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.55, color: '#1c2a1e' }}>
                  {renderedEmailBody}
                </div>
                <div style={{ background: '#f6f2e8', padding: '10px 16px', fontSize: 11, color: '#5a6654', borderTop: '1px solid #e4decd' }}>
                  GNX Agro Biochem Pvt. Ltd. · GSTIN: 27AAJCG0045R1Z7 · FCO: LCFWD2022100814 · +91 84228 44244
                </div>
              </div>
            )}

            {/* Send Test Trigger */}
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--g-line)' }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--g-main)', marginBottom: 8 }}>
                Run Test Trigger (Logs Email + WhatsApp + SMS to PostgreSQL):
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input value={testPhone} onChange={e => setTestPhone(e.target.value)} placeholder="10-digit phone" style={{ width: 135, padding: '7px 10px', border: '1px solid #d5d9cf', borderRadius: 8 }} />
                <input value={testEmail} onChange={e => setTestEmail(e.target.value)} placeholder="Email" style={{ flex: 1, minWidth: 160, padding: '7px 10px', border: '1px solid #d5d9cf', borderRadius: 8 }} />
                <button type="button" className="abtn clay sm" onClick={() => onSendTest(draft.eventKey, testPhone, testEmail)}>
                  ▶ Test Send All 3
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Audit Log */}
      <div className="panel">
        <div className="panel-head">
          <h3>Recent Email, WhatsApp &amp; SMS Dispatch Log ({logs.length})</h3>
          <span className="pill blue">Live Audit Trail</span>
        </div>
        <div className="tbl-wrap" style={{ boxShadow: 'none' }}>
          <table className="atbl">
            <thead><tr><th>Time</th><th>Channel</th><th>Event</th><th>Recipient</th><th>Order / Ref</th><th>Status</th><th>Message Preview</th></tr></thead>
            <tbody>
              {logs.length ? logs.slice(0, 30).map(l => (
                <tr key={l.id}>
                  <td style={{ whiteSpace: 'nowrap' }}><small>{l.createdAt.slice(0, 16).replace('T', ' ')}</small></td>
                  <td><span className={`pill ${l.channel === 'WHATSAPP' ? 'green' : l.channel === 'SMS' ? 'amber' : 'blue'}`}>{l.channel}</span></td>
                  <td><b>{l.eventKey}</b></td>
                  <td>{l.recipient}</td>
                  <td><small>{l.orderRef || '—'}</small></td>
                  <td><small style={{ fontWeight: 600, color: '#166534' }}>{l.status}</small></td>
                  <td style={{ maxWidth: 320 }}><small>{l.message.slice(0, 120)}{l.message.length > 120 ? '…' : ''}</small></td>
                </tr>
              )) : (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 26, color: 'var(--g-mut)' }}>No notifications dispatched yet. Click &ldquo;Test Send All 3&rdquo; above or place an order!</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

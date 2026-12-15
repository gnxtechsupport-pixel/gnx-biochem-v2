'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface InstallStatus {
  locked: boolean;
  nodeVersion?: string;
  currentDbDriver?: string;
  hasEnvFile?: boolean;
  canWriteEnv?: boolean;
  suggestedAdminPathKey?: string;
  currentSiteUrl?: string;
}

interface InstallResult {
  databaseDriver: string;
  mysqlVersion: string;
  productsCount: number;
  blogsCount: number;
  adminUrl: string;
  adminUser: string;
}

function randomKey(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const seg = () => Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `${seg()}-${seg()}-${seg()}-${seg()}`;
}

export function InstallWizardClient() {
  const [status, setStatus] = useState<InstallStatus | null>(null);
  const [loading, setLoading] = useState(true);

  const [mysqlHost, setMysqlHost] = useState('localhost');
  const [mysqlPort, setMysqlPort] = useState('3306');
  const [mysqlDatabase, setMysqlDatabase] = useState('');
  const [mysqlUser, setMysqlUser] = useState('');
  const [mysqlPassword, setMysqlPassword] = useState('');
  const [mysqlSsl, setMysqlSsl] = useState(false);

  const [siteUrl, setSiteUrl] = useState('https://gnxbiochem.com');
  const [adminUser, setAdminUser] = useState('admin');
  const [adminPass, setAdminPass] = useState('');
  const [adminPathKey, setAdminPathKey] = useState('');

  const [razorpayKeyId, setRazorpayKeyId] = useState('');
  const [razorpayKeySecret, setRazorpayKeySecret] = useState('');

  const [testing, setTesting] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [testMsg, setTestMsg] = useState('');
  const [err, setErr] = useState('');
  const [result, setResult] = useState<InstallResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api/install')
      .then(r => r.json())
      .then((d: InstallStatus) => {
        setStatus(d);
        if (d.suggestedAdminPathKey) setAdminPathKey(d.suggestedAdminPathKey);
        if (d.currentSiteUrl) setSiteUrl(d.currentSiteUrl);
      })
      .catch(() => setErr('Could not load installer status.'))
      .finally(() => setLoading(false));
  }, []);

  const handleTest = async () => {
    setTesting(true);
    setErr('');
    setTestMsg('');
    try {
      const r = await fetch('/api/install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'test',
          mysqlHost,
          mysqlPort: Number(mysqlPort || 3306),
          mysqlDatabase,
          mysqlUser,
          mysqlPassword,
          mysqlSsl,
        }),
      });
      const d = await r.json();
      if (!r.ok) setErr(d.error || 'MySQL connection test failed.');
      else setTestMsg(d.message || `Connected to ${d.mysqlVersion}`);
    } catch {
      setErr('Network error while testing MySQL connection.');
    } finally {
      setTesting(false);
    }
  };

  const handleInstall = async (e: React.FormEvent) => {
    e.preventDefault();
    setInstalling(true);
    setErr('');
    setTestMsg('');
    try {
      const r = await fetch('/api/install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'install',
          mysqlHost,
          mysqlPort: Number(mysqlPort || 3306),
          mysqlDatabase,
          mysqlUser,
          mysqlPassword,
          mysqlSsl,
          siteUrl,
          adminUser,
          adminPass,
          adminPathKey,
          razorpayKeyId,
          razorpayKeySecret,
        }),
      });
      const d = await r.json();
      if (!r.ok) setErr(d.error || 'Installation failed.');
      else setResult(d);
    } catch {
      setErr('Network error while running installation.');
    } finally {
      setInstalling(false);
    }
  };

  const boxStyle: React.CSSProperties = {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #f3faf4 0%, #ffffff 100%)',
    padding: '36px 18px 64px',
  };
  const cardStyle: React.CSSProperties = {
    maxWidth: 760,
    margin: '0 auto',
    background: '#ffffff',
    border: '1px solid #d7e7da',
    borderRadius: 20,
    boxShadow: '0 18px 44px rgba(14, 107, 42, 0.08)',
    overflow: 'hidden',
  };
  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '11px 13px',
    borderRadius: 10,
    border: '1px solid #cbd9ce',
    fontSize: 14.5,
    fontFamily: 'inherit',
    background: '#fbfdfb',
  };
  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 13,
    fontWeight: 700,
    color: '#1b3a24',
    marginBottom: 6,
  };

  return (
    <main style={boxStyle}>
      <div style={cardStyle}>
        <div
          style={{
            background: 'linear-gradient(135deg, #0b5a2a 0%, #138808 65%, #1c9c10 100%)',
            color: '#fff',
            padding: '26px 30px',
            borderTop: '4px solid #ff9933',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.85 }}>
                GoDaddy cPanel · MySQL Setup
              </div>
              <h1 style={{ margin: '4px 0 0', fontSize: 26, fontWeight: 800, color: '#fff' }}>
                GNX Biochem One-Click Installer
              </h1>
            </div>
            <img
              src="/assets/img/logo.png"
              alt="GNX Biochem"
              style={{ height: 42, background: '#fff', padding: '5px 10px', borderRadius: 10 }}
            />
          </div>
        </div>

        <div style={{ padding: '28px 30px' }}>
          {loading ? (
            <p style={{ color: '#4c6252' }}>Checking server environment…</p>
          ) : result ? (
            <div>
              <div
                style={{
                  background: '#eaf7ec',
                  border: '1px solid #a9dcaf',
                  borderRadius: 14,
                  padding: '20px 22px',
                  marginBottom: 22,
                }}
              >
                <h2 style={{ margin: '0 0 8px', color: '#0d5e24', fontSize: 21 }}>
                  ✓ Installation Complete &amp; Locked
                </h2>
                <p style={{ margin: 0, color: '#1f442a', fontSize: 14.5 }}>
                  Connected to <b>{result.mysqlVersion}</b>, created all 16 MySQL tables, and seeded{' '}
                  <b>{result.productsCount} products</b> and <b>{result.blogsCount} Insights articles</b>.
                </p>
              </div>

              <div
                style={{
                  background: '#fff8ee',
                  border: '1px solid #f4cfa0',
                  borderRadius: 12,
                  padding: '16px 18px',
                  marginBottom: 22,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: '#8a4600', marginBottom: 6 }}>
                  Save Your Secret Admin Panel URL
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <code
                    style={{
                      flex: 1,
                      padding: '9px 12px',
                      background: '#fff',
                      borderRadius: 8,
                      border: '1px solid #efd0a8',
                      fontSize: 14,
                      color: '#17361f',
                    }}
                  >
                    {typeof window !== 'undefined' ? window.location.origin : ''}
                    {result.adminUrl}
                  </code>
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => {
                      navigator.clipboard?.writeText(`${window.location.origin}${result.adminUrl}`);
                      setCopied(true);
                    }}
                  >
                    {copied ? 'Copied!' : 'Copy URL'}
                  </button>
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: '#6b4d2b' }}>
                  Admin Username: <b>{result.adminUser}</b> · Installer is now automatically locked (<code>GNX_INSTALL_LOCKED=true</code>).
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/" className="btn">
                  Open Storefront →
                </Link>
                <Link href={result.adminUrl} className="btn clay">
                  Open Admin Panel →
                </Link>
              </div>
            </div>
          ) : status?.locked ? (
            <div>
              <div
                style={{
                  background: '#eaf7ec',
                  border: '1px solid #b5e0bb',
                  borderRadius: 14,
                  padding: '20px 22px',
                  marginBottom: 20,
                }}
              >
                <h2 style={{ margin: '0 0 8px', color: '#0d5e24', fontSize: 20 }}>
                  Installer Is Already Locked
                </h2>
                <p style={{ margin: 0, color: '#274931', fontSize: 14.5 }}>
                  This GNX Biochem site is already configured and protected with <code>GNX_INSTALL_LOCKED=true</code> in <code>.env</code>.
                </p>
              </div>
              <Link href="/" className="btn">
                Go to Storefront →
              </Link>
            </div>
          ) : (
            <form data-no-lead="true" onSubmit={handleInstall}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
                <span style={{ padding: '5px 12px', borderRadius: 999, background: '#edf6ee', color: '#0e6b2a', fontSize: 12.5, fontWeight: 700 }}>
                  Node.js {status?.nodeVersion}
                </span>
                <span style={{ padding: '5px 12px', borderRadius: 999, background: status?.canWriteEnv ? '#edf6ee' : '#fdecec', color: status?.canWriteEnv ? '#0e6b2a' : '#b42318', fontSize: 12.5, fontWeight: 700 }}>
                  {status?.canWriteEnv ? '✓ .env Writable' : '✕ .env Not Writable'}
                </span>
                <span style={{ padding: '5px 12px', borderRadius: 999, background: '#fff4e6', color: '#a84e00', fontSize: 12.5, fontWeight: 700 }}>
                  Active DB: {status?.currentDbDriver}
                </span>
              </div>

              <h2 style={{ fontSize: 17, color: '#0e6b2a', margin: '0 0 12px', borderBottom: '1px solid #e7f0e9', paddingBottom: 8 }}>
                1. GoDaddy cPanel MySQL Database
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14, marginBottom: 14 }}>
                <div>
                  <label style={labelStyle}>MySQL Host</label>
                  <input style={inputStyle} value={mysqlHost} onChange={e => setMysqlHost(e.target.value)} required />
                </div>
                <div>
                  <label style={labelStyle}>Port</label>
                  <input style={inputStyle} value={mysqlPort} onChange={e => setMysqlPort(e.target.value)} required />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                <div>
                  <label style={labelStyle}>MySQL Database Name (from cPanel)</label>
                  <input
                    style={inputStyle}
                    placeholder="e.g. gnxuser_biochem"
                    value={mysqlDatabase}
                    onChange={e => setMysqlDatabase(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label style={labelStyle}>MySQL Username (assigned ALL PRIVILEGES)</label>
                  <input
                    style={inputStyle}
                    placeholder="e.g. gnxuser_dbadmin"
                    value={mysqlUser}
                    onChange={e => setMysqlUser(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 14, alignItems: 'end', marginBottom: 18 }}>
                <div>
                  <label style={labelStyle}>MySQL Password</label>
                  <input
                    type="password"
                    style={inputStyle}
                    placeholder="Enter cPanel MySQL user password"
                    value={mysqlPassword}
                    onChange={e => setMysqlPassword(e.target.value)}
                  />
                </div>
                <button type="button" className="btn ghost" disabled={testing} onClick={handleTest}>
                  {testing ? 'Testing…' : 'Test MySQL Connection'}
                </button>
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#395240', marginBottom: 22 }}>
                <input type="checkbox" checked={mysqlSsl} onChange={e => setMysqlSsl(e.target.checked)} />
                Use SSL for MySQL (leave unchecked for GoDaddy cPanel <code>localhost</code>)
              </label>

              {testMsg && (
                <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eaf7ec', color: '#0d5e24', fontSize: 13.5, fontWeight: 600, marginBottom: 18 }}>
                  ✓ {testMsg}
                </div>
              )}

              <h2 style={{ fontSize: 17, color: '#0e6b2a', margin: '6px 0 12px', borderBottom: '1px solid #e7f0e9', paddingBottom: 8 }}>
                2. Website &amp; Admin Security
              </h2>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Live Website URL (used for Sitemap &amp; SEO)</label>
                <input style={inputStyle} value={siteUrl} onChange={e => setSiteUrl(e.target.value)} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                <div>
                  <label style={labelStyle}>Admin Username</label>
                  <input style={inputStyle} value={adminUser} onChange={e => setAdminUser(e.target.value)} required />
                </div>
                <div>
                  <label style={labelStyle}>Admin Password (min 6 chars)</label>
                  <input
                    type="password"
                    style={inputStyle}
                    placeholder="Set a strong Admin password"
                    value={adminPass}
                    onChange={e => setAdminPass(e.target.value)}
                    minLength={6}
                    required
                  />
                </div>
              </div>
              <div style={{ marginBottom: 22 }}>
                <label style={labelStyle}>Secret Admin Panel URL Key (<code>/gnx-oms/{adminPathKey || '...'}</code>)</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input style={inputStyle} value={adminPathKey} onChange={e => setAdminPathKey(e.target.value)} minLength={10} required />
                  <button type="button" className="btn ghost" onClick={() => setAdminPathKey(randomKey())}>
                    Regenerate
                  </button>
                </div>
              </div>

              <h2 style={{ fontSize: 17, color: '#0e6b2a', margin: '6px 0 12px', borderBottom: '1px solid #e7f0e9', paddingBottom: 8 }}>
                3. Razorpay Keys (Optional — leave blank for Sandbox mode)
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 22 }}>
                <div>
                  <label style={labelStyle}>Razorpay Key ID</label>
                  <input style={inputStyle} placeholder="rzp_live_... or rzp_test_..." value={razorpayKeyId} onChange={e => setRazorpayKeyId(e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>Razorpay Key Secret</label>
                  <input type="password" style={inputStyle} placeholder="Server-only secret" value={razorpayKeySecret} onChange={e => setRazorpayKeySecret(e.target.value)} />
                </div>
              </div>

              {err && (
                <div style={{ padding: '12px 14px', borderRadius: 10, background: '#fdecec', border: '1px solid #f5c2c0', color: '#991b1b', fontSize: 13.5, fontWeight: 600, marginBottom: 18 }}>
                  {err}
                </div>
              )}

              <button type="submit" className="btn clay block" disabled={installing} style={{ padding: '14px 20px', fontSize: 15.5 }}>
                {installing ? 'Creating MySQL Tables & Seeding 48 Products…' : 'One-Click Install & Initialize MySQL Database'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { CartItem, CustomerProfile, Lang, OrderItem, Product } from '@/types';
import { GNX_PHONE, productName, t as translate } from '@/lib/i18n';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
}

interface StoreCtxValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  cart: CartItem[];
  cartCount: number;
  addToCart: (p: Product, qty?: number, packIdx?: number, silent?: boolean) => boolean;
  reorderOrderItems: (items: OrderItem[]) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  customerToken: string;
  customerProfile: CustomerProfile | null;
  setCustomerSession: (token: string, profile: CustomerProfile) => void;
  refreshCustomerProfile: () => Promise<void>;
  logoutCustomer: () => void;
  toast: string;
  showToast: (msg: string) => void;
  confirmAction: (opts: ConfirmOptions) => Promise<boolean>;
  kakaOpen: boolean;
  kakaPendingQuery: string | null;
  openKaka: (query?: string) => void;
  closeKaka: () => void;
  clearKakaPendingQuery: () => void;
}

const StoreContext = createContext<StoreCtxValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [customerToken, setCustomerToken] = useState('');
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile | null>(null);
  const [toast, setToast] = useState('');
  const [confirmState, setConfirmState] = useState<ConfirmOptions | null>(null);
  const confirmResolverRef = useRef<((ok: boolean) => void) | null>(null);
  const [kakaOpen, setKakaOpen] = useState(false);

  const confirmAction = useCallback((opts: ConfirmOptions): Promise<boolean> => {
    return new Promise(resolve => {
      confirmResolverRef.current = resolve;
      setConfirmState(opts);
    });
  }, []);

  const settleConfirm = useCallback((ok: boolean) => {
    const fn = confirmResolverRef.current;
    confirmResolverRef.current = null;
    setConfirmState(null);
    fn?.(ok);
  }, []);
  const [kakaPendingQuery, setKakaPendingQuery] = useState<string | null>(null);

  const openKaka = useCallback((query?: string) => {
    setKakaOpen(true);
    if (query) setKakaPendingQuery(query);
  }, []);

  const closeKaka = useCallback(() => {
    setKakaOpen(false);
  }, []);

  const clearKakaPendingQuery = useCallback(() => {
    setKakaPendingQuery(null);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(prev => (prev === msg ? '' : prev)), 2300);
  }, []);

  const refreshCustomerProfile = useCallback(async (overrideTok?: string) => {
    const tk = overrideTok ?? customerToken;
    if (!tk) return;
    try {
      const r = await fetch('/api/customer/me', { headers: { Authorization: `Bearer ${tk}` } });
      if (r.status === 401) {
        setCustomerToken('');
        setCustomerProfile(null);
        localStorage.removeItem('gnxCustomerToken');
        return;
      }
      const d = await r.json();
      if (d?.profile) {
        setCustomerProfile(d.profile);
        if (Array.isArray(d.profile.wishlist)) {
          setWishlist(d.profile.wishlist);
          localStorage.setItem('gnxWishlist', JSON.stringify(d.profile.wishlist));
        }
      }
    } catch { /* ignore */ }
  }, [customerToken]);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('gnxLang') as Lang | null;
      if (savedLang && ['en', 'hi', 'mr', 'gu'].includes(savedLang)) setLangState(savedLang);
      const savedCart = JSON.parse(localStorage.getItem('gnxCart') || '[]');
      if (Array.isArray(savedCart)) setCart(savedCart);
      const savedWish = JSON.parse(localStorage.getItem('gnxWishlist') || '[]');
      if (Array.isArray(savedWish)) setWishlist(savedWish);
      const savedTok = localStorage.getItem('gnxCustomerToken') || '';
      if (savedTok) {
        setCustomerToken(savedTok);
        refreshCustomerProfile(savedTok);
      }
    } catch { /* ignore */ }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('translate', 'no');
    document.documentElement.classList.add('notranslate');
    let href = '';
    if (lang === 'gu') {
      href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+Gujarati:wght@500;600&family=Noto+Sans+Gujarati:wght@400;500;600;700&display=swap';
    } else if (lang === 'hi' || lang === 'mr') {
      href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap';
    }
    if (href) {
      let el = document.getElementById('gnx-indic-font') as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.id = 'gnx-indic-font';
        el.rel = 'stylesheet';
        document.head.appendChild(el);
      }
      if (el.href !== href) el.href = href;
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('gnxLang', l); } catch { /* ignore */ }
  }, []);

  const persistCart = useCallback((next: CartItem[]) => {
    setCart(next);
    try { localStorage.setItem('gnxCart', JSON.stringify(next)); } catch { /* ignore */ }
  }, []);

  const addToCart = useCallback((p: Product, qty = 1, packIdx = 0, silent = false): boolean => {
    const pk = p.packs[packIdx] || p.packs[0];
    if (p.enquire || !pk || !pk.price || pk.price <= 0) {
      const msg = `Hi GNX Biochem, I want to know about ${p.name}${pk ? ` (${pk.size})` : ''} [WEB]`;
      const w = window as unknown as {
        gtag?: (cmd: string, ev: string, params: Record<string, string>) => void;
        fbq?: (cmd: string, ev: string, params: Record<string, string>) => void;
      };
      const params = { method: 'whatsapp', page_path: window.location.pathname };
      if (typeof w.gtag === 'function') w.gtag('event', 'whatsapp_click', params);
      if (typeof w.fbq === 'function') w.fbq('track', 'Contact', params);
      window.open(`https://wa.me/${GNX_PHONE}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      return false;
    }
    if (pk.stock <= 0) {
      showToast(translate(lang, 'out_of_stock'));
      return false;
    }
    const key = `${p.id}|${pk.size}`;
    setCart(prev => {
      const idx = prev.findIndex(x => x.key === key);
      const next = idx >= 0
        ? prev.map((x, i) => (i === idx ? { ...x, qty: x.qty + qty, price: pk.price } : x))
        : [...prev, { key, id: p.id, name: p.name, img: p.img, size: pk.size, price: pk.price, qty }];
      try { localStorage.setItem('gnxCart', JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    if (!silent) showToast(`${productName(lang, p)} ${translate(lang, 'added_toast')}`);
    return true;
  }, [lang, showToast]);

  const reorderOrderItems = useCallback((items: OrderItem[]) => {
    setCart(prev => {
      const next = [...prev];
      for (const it of items) {
        const key = `${it.id}|${it.size}`;
        const idx = next.findIndex(x => x.key === key);
        if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + it.qty };
        else next.push({ key, id: it.id, name: it.name, img: it.img, size: it.size, price: it.unitPrice, qty: it.qty });
      }
      try { localStorage.setItem('gnxCart', JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    showToast(translate(lang, 'reorder_toast'));
  }, [lang, showToast]);

  const updateQty = useCallback((key: string, delta: number) => {
    setCart(prev => {
      const next = prev.map(i => (i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
      try { localStorage.setItem('gnxCart', JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart(prev => {
      const next = prev.filter(i => i.key !== key);
      try { localStorage.setItem('gnxCart', JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const clearCart = useCallback(() => persistCart([]), [persistCart]);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter(x => x !== productId) : [productId, ...prev];
      try { localStorage.setItem('gnxWishlist', JSON.stringify(next)); } catch { /* ignore */ }
      if (customerToken) {
        fetch('/api/customer/profile', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${customerToken}` },
          body: JSON.stringify({ wishlist: next }),
        }).catch(() => {});
      }
      showToast(exists ? translate(lang, 'wish_removed') : translate(lang, 'wish_saved'));
      return next;
    });
  }, [customerToken, lang, showToast]);

  const setCustomerSession = useCallback((tk: string, prof: CustomerProfile) => {
    setCustomerToken(tk);
    setCustomerProfile(prof);
    try { localStorage.setItem('gnxCustomerToken', tk); } catch { /* ignore */ }
    // Merge guest wishlist with PostgreSQL wishlist
    const mergedWish = Array.from(new Set([...(prof.wishlist || []), ...wishlist]));
    setWishlist(mergedWish);
    if (mergedWish.length !== (prof.wishlist || []).length) {
      fetch('/api/customer/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify({ wishlist: mergedWish }),
      }).catch(() => {});
    }
  }, [wishlist]);

  const logoutCustomer = useCallback(() => {
    setCustomerToken('');
    setCustomerProfile(null);
    try { localStorage.removeItem('gnxCustomerToken'); } catch { /* ignore */ }
    showToast(translate(lang, 'signed_out'));
  }, [lang, showToast]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        lang, setLang,
        t: (k: string) => translate(lang, k),
        cart, cartCount, addToCart, reorderOrderItems, updateQty, removeItem, clearCart,
        wishlist, toggleWishlist,
        customerToken, customerProfile, setCustomerSession, refreshCustomerProfile, logoutCustomer,
        toast, showToast, confirmAction,
        kakaOpen, kakaPendingQuery, openKaka, closeKaka, clearKakaPendingQuery,
      }}
    >
      {children}
      <div className={`toast${toast ? ' show' : ''}`}>{toast}</div>
      {confirmState && (
        <div
          className="gnx-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gnx-dialog-title"
          onClick={e => {
            if (e.target === e.currentTarget) settleConfirm(false);
          }}
        >
          <div className="gnx-dialog-card">
            <div className={`gnx-dialog-icon${confirmState.danger ? ' danger' : ''}`} aria-hidden="true">
              {confirmState.danger ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5" />
                  <circle cx="12" cy="16.2" r=".7" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 12.2l1.8 1.8 3.6-4" />
                </svg>
              )}
            </div>
            <h3 id="gnx-dialog-title">{confirmState.title}</h3>
            <p>{confirmState.message}</p>
            <div className="gnx-dialog-actions">
              <button type="button" className="btn ghost" onClick={() => settleConfirm(false)}>
                {confirmState.cancelLabel || 'Cancel'}
              </button>
              <button
                type="button"
                className={`btn${confirmState.danger ? ' clay gnx-dialog-danger' : ' clay'}`}
                onClick={() => settleConfirm(true)}
              >
                {confirmState.confirmLabel || 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

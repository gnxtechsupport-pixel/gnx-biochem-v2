import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { StoreProvider } from '@/context/StoreContext';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import './globals.css';
import './v18-design.css';

export const viewport: Viewport = {
  themeColor: '#0B5A2A',
};

export const metadata: Metadata = {
  title: 'GNX Biochem | Organic Fertilizers, Bio-Fertilizers & Crop Nutrition Online',
  description:
    'Organic fertilizers, bio-fertilizers, mycorrhiza and the full crop-nutrition range. FCO-licensed and ISO 9001:2015 certified. Delivered pan-India.',
  icons: { icon: '/assets/img/kaka_avatar.png' },
  other: { google: 'notranslate' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" translate="no" className="theme-e notranslate">
      <head>
        {/* Google tag (gtag.js) GA4 G-4EXVY2LP7P */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-4EXVY2LP7P" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-4EXVY2LP7P');`,
          }}
        />
        {/* Meta Pixel Code (Dataset: GNX Biochem Website, ID 2231026561142629) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2231026561142629');
fbq('track', 'PageView');`,
          }}
        />
        {/* Meta Domain Verification */}
        <meta name="facebook-domain-verification" content="eqprq5yw7er6zgdummps3k613w1j2i" />
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=2231026561142629&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <StoreProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </StoreProvider>
        <Script src="/assets/js/kaka_kb.js" strategy="lazyOnload" />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
        {/* GNX Biochem: WhatsApp, call and form tracking for GA4 + Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
  function send(gaEvent, fbEvent, params) {
    if (typeof gtag === 'function') gtag('event', gaEvent, params);
    if (typeof fbq === 'function') fbq('track', fbEvent, params);
  }
  document.addEventListener('click', function (e) {
    var target = e.target;
    var a = target && target.closest ? target.closest('a') : null;
    if (!a || !a.href) return;
    var page = location.pathname;
    if (a.href.indexOf('wa.me') > -1 || a.href.indexOf('api.whatsapp.com') > -1) {
      send('whatsapp_click', 'Contact', { method: 'whatsapp', page_path: page });
    } else if (a.href.indexOf('tel:') === 0) {
      send('call_click', 'Contact', { method: 'phone', page_path: page });
    }
  }, true);
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !form.getAttribute) return;
    if (
      form.getAttribute('role') === 'search' ||
      form.getAttribute('data-no-lead') === 'true' ||
      (form.classList && form.classList.contains('track-search')) ||
      location.pathname.indexOf('/gnx-oms') === 0
    ) return;
    send('generate_lead', 'Lead', {
      form_name: form.getAttribute('name') || form.id || 'website_form',
      page_path: location.pathname
    });
  }, true);
})();`,
          }}
        />
      </body>
    </html>
  );
}

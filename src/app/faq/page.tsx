'use client';

import React from 'react';
import Link from 'next/link';
import { GNX_EMAIL, GNX_PHONE, GNX_PHONE_DISPLAY } from '@/lib/i18n';
import { useStore } from '@/context/StoreContext';

const FAQ_SECTIONS: { cat: string; items: { q: string; a: string }[] }[] = [
  {
    cat: 'Ordering and payment',
    items: [
      {
        q: 'How do I place an order?',
        a: 'Add products to your cart, go to checkout, enter your delivery details and pay securely by UPI, card, netbanking, or Cash on Delivery (COD). Our team will confirm your order promptly.',
      },
      {
        q: 'Do I need an account to order?',
        a: 'No, but an account saves your address for faster checkout, shows all your orders in one place, and lets you reorder in one click or download GST invoices any time.',
      },
      {
        q: 'Which payment methods do you accept?',
        a: 'UPI, debit and credit cards and netbanking through Razorpay, plus Cash on Delivery on eligible pincodes up to ₹10,000. For bulk or dealer orders, call +91 90764 17777 to discuss other payment options.',
      },
      {
        q: 'Are prices inclusive of GST?',
        a: 'Yes, prices shown include GST unless stated otherwise. Any delivery charge is shown clearly at checkout before you pay, and an official A4 GST Tax Invoice is generated for every order.',
      },
    ],
  },
  {
    cat: 'Delivery',
    items: [
      {
        q: 'How long will delivery take?',
        a: 'Orders are dispatched within 2 working days after confirmation and usually arrive in 3 to 7 working days. Free delivery applies on retail orders above ₹1,499.',
      },
      {
        q: 'How can I track my order?',
        a: 'Visit the Track Order page or sign in to My Account to see live status and courier details. After dispatch we also share tracking updates by SMS or WhatsApp.',
      },
      {
        q: 'What if my product arrives damaged?',
        a: 'Tell us within 48 hours of delivery with photos and your order number. We will replace it or refund you in full.',
      },
    ],
  },
  {
    cat: 'Products and use',
    items: [
      {
        q: 'Is Novel a bio-stimulant?',
        a: 'Novel is an organic liquid nutrient. It is made from enriched banana pseudostem sap using a process developed at Navsari Agricultural University (NAU), and is a rich source of potassium and iron with natural plant growth regulators. Novel is patented.',
      },
      {
        q: 'Are GNX products genuine and licensed?',
        a: 'Yes. GNX manufactures under fertiliser licence LCFWD2022100814, follows the Fertiliser (Control) Order, 1985, and is an ISO 9001:2015 certified company.',
      },
      {
        q: 'Which product should I use for my crop?',
        a: 'Use the Crop Nutrition Guides page, the "Start with your crop" section on the home page, or ask GNX Kaka, our chat assistant, which shows the full season programme for sugarcane, tomato, grapes, pomegranate, onion, cotton and soybean.',
      },
    ],
  },
  {
    cat: 'Farming questions',
    items: [
      {
        q: 'Can bio-fertilisers fully replace chemical fertilisers?',
        a: "No. They reduce the need for some chemical fertiliser and improve soil health, but a crop's full nutrient need is met by combining organic, bio and mineral fertilisers according to a soil test.",
      },
      {
        q: 'Can I mix a bio-fertiliser with a water-soluble fertiliser?',
        a: 'It is best to apply them on different days. Strong salt solutions and acidic products (like 17:44:00) can harm the microbes.',
      },
      {
        q: 'Why spray in the morning or evening?',
        a: 'Leaves absorb best when cool and humid. In hot sun, the spray dries too fast and can scorch leaves.',
      },
      {
        q: 'What if it rains after spraying?',
        a: 'If heavy rain comes within 4–6 hours of a foliar spray, repeat the spray after the weather clears.',
      },
      {
        q: 'How do I know a bio-fertiliser is still good?',
        a: 'Check the expiry date and that the pack is sealed and has been stored in shade. Liquid products should not smell rotten or show heavy growth on the surface.',
      },
      {
        q: 'Can I use more than the recommended dose for faster results?',
        a: 'No. Excess fertiliser can burn leaves and roots, waste money and harm soil. Micronutrients like boron and copper are especially harmful in excess.',
      },
      {
        q: 'Which product for yellow leaves?',
        a: 'It depends on where the yellowing is: older leaves — nitrogen or magnesium; young leaves with green veins — iron; small bunched leaves — zinc.',
      },
      {
        q: 'Is FOM applied like vermicompost?',
        a: 'No. Fermented Organic Manure must be applied 15–25 days before sowing.',
      },
      {
        q: 'Are GNX products suitable for organic farming?',
        a: 'Bio-fertilisers, organic fertilisers and Novel are organic inputs. Chemical water-soluble fertilisers and sulphates are not used in certified organic farming.',
      },
    ],
  },
  {
    cat: 'Dealers',
    items: [
      {
        q: 'How do I become a GNX dealer?',
        a: 'Fill the dealer form on our Contact page or call +91 90764 17777. Our sales team will get in touch to explain terms and support.',
      },
      {
        q: 'Do you supply institutions and government buyers?',
        a: 'Yes. GNX products are available on the Government e-Marketplace (GeM) and through MAIDC. For institutional supply, write to info@gnxbiochem.com.',
      },
    ],
  },
];

export default function FaqPage() {
  const { t, openKaka } = useStore();
  return (
    <main>
      <section className="phead">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{t('nav_home')}</Link> / <span>{t('faq_h')}</span>
          </div>
          <h1>{t('faq_h')}</h1>
        </div>
      </section>

      <div className="wrap legal-wrap">
        <nav className="legal-nav" aria-label="Help pages">
          <Link href="/faq" className="on">
            {t('f_faq')}
          </Link>
          <Link href="/policies#shipping">{t('f_shipping')}</Link>
          <Link href="/policies#returns">{t('f_returns')}</Link>
          <Link href="/policies#privacy">{t('f_privacy')}</Link>
          <Link href="/policies#terms">{t('f_terms')}</Link>
        </nav>

        <article className="legal-body">
          <span className="upd">{t('legal_updated')}</span>

          {FAQ_SECTIONS.map(sec => (
            <React.Fragment key={sec.cat}>
              <div className="faq-cat">{sec.cat}</div>
              <div className="faq-list">
                {sec.items.map(item => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <div className="ans">{item.a}</div>
                  </details>
                ))}
              </div>
            </React.Fragment>
          ))}

          <h2 style={{ marginTop: 34 }}>Still have a question?</h2>
          <p>
            Ask{' '}
            <button
              type="button"
              onClick={() => openKaka()}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--or)',
                fontWeight: 800,
                fontSize: 'inherit',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              GNX Kaka
            </button>
            , our farming assistant, or talk to our team.
          </p>
          <p>
            <b>GNX Agro Biochem Pvt. Ltd.</b>
            <br />
            2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai 410208, Maharashtra, India
            <br />
            Phone: <a href={`tel:+${GNX_PHONE}`}>{GNX_PHONE_DISPLAY}</a> · Email:{' '}
            <a href={`mailto:${GNX_EMAIL}`}>{GNX_EMAIL}</a>
          </p>
        </article>
      </div>
    </main>
  );
}

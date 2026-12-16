'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

const POLICY_COPY = {
  en: {
    s1: [
      'Dispatch: Orders placed before 3:00 PM IST (Mon–Sat) dispatch within 24–48 business hours from Taloja MIDC, Navi Mumbai.',
      'Delivery ETA: 2–4 days in Maharashtra, 3–5 days in Gujarat/Central India, 4–7 days pan-India.',
      'Charges: FREE delivery above ₹1,499 (retail up to 15 kg). Weight/zone freight applies below threshold or for 25 kg / 50 kg bulk packs.',
      'COD: Available on eligible pincodes up to ₹10,000.',
    ],
    s2: [
      'Cancellation: Cancel before packing via Track Order or +91 90764 17777.',
      'Damaged / Wrong Pack: Share photo/video within 48 hours of delivery on WhatsApp (+91 90764 17777) for free replacement or full refund.',
      'Refund Timeline: Prepaid refunds are credited to original payment method within 5–7 business days.',
    ],
    s3: 'Customer data is used strictly for delivery, GST invoicing, and order support. Online payments are secured by PCI-DSS compliant Razorpay; GNX never stores card or UPI PIN details.',
    s4: 'All inputs are FCO-licensed (LCFWD2022100814) and ISO 9001:2015 certified. Prices are GST-inclusive INR. Subject to Mumbai jurisdiction.',
    s5: [
      'Legal Entity: GNX Agro Biochem Pvt. Ltd. · GSTIN: 27AAJCG0045R1Z7',
      'Address: 2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai 410208',
      'Grievance Desk: +91 90764 17777 · info@gnxbiochem.com (Acknowledgment within 48 hours; resolution within 15–30 days)',
    ],
  },
  hi: {
    s1: [
      'डिस्पैच: दोपहर 3:00 बजे से पहले किए गए ऑर्डर (सोम–शनि) तलोजा MIDC, नवी मुंबई से 24–48 कार्य घंटों में भेजे जाते हैं।',
      'डिलीवरी समय: महाराष्ट्र में 2–4 दिन, गुजरात/मध्य भारत में 3–5 दिन, पूरे भारत में 4–7 दिन।',
      'शुल्क: ₹1,499 से अधिक पर मुफ़्त डिलीवरी (15 किग्रा तक रिटेल)। 25/50 किग्रा थोक पैक पर वज़न के अनुसार भाड़ा लागू।',
      'कैश ऑन डिलीवरी (COD): ₹10,000 तक के पात्र पिनकोड पर उपलब्ध।',
    ],
    s2: [
      'ऑर्डर रद्दीकरण: पैक होने से पहले "ऑर्डर ट्रैक करें" या +91 90764 17777 पर रद्द किया जा सकता है।',
      'खराब / गलत पैक: डिलीवरी के 48 घंटों के भीतर व्हाट्सऐप (+91 90764 17777) पर फोटो/वीडियो भेजें — मुफ़्त बदलाव या पूरा रिफंड।',
      'रिफंड समय: ऑनलाइन भुगतान का रिफंड 5–7 कार्य दिवसों में मूल खाते में वापस आता है।',
    ],
    s3: 'ग्राहक विवरण केवल डिलीवरी, GST बिलिंग और ऑर्डर सहायता के लिए उपयोग होता है। ऑनलाइन भुगतान PCI-DSS सुरक्षित Razorpay द्वारा होता है; GNX कभी भी कार्ड या UPI पिन सुरक्षित नहीं करता।',
    s4: 'सभी उत्पाद FCO-लाइसेंस प्राप्त (LCFWD2022100814) व ISO 9001:2015 प्रमाणित हैं। सभी दाम GST सहित भारतीय रुपये में हैं। मुंबई न्यायक्षेत्र लागू।',
    s5: [
      'कंपनी: GNX Agro Biochem Pvt. Ltd. · GSTIN: 27AAJCG0045R1Z7',
      'पता: द्वितीय तल, यूनिट नं. 215, बी विंग, कोहिनूर इंडस्ट्रियल कॉम्प्लेक्स, हिंडाल्को के सामने, तलोजा MIDC रोड, तलोजा, नवी मुंबई 410208',
      'शिकायत डेस्क: +91 90764 17777 · info@gnxbiochem.com (48 घंटों में पावती; 15–30 दिनों में समाधान)',
    ],
  },
  mr: {
    s1: [
      'डिस्पॅच: दुपारी 3:00 पूर्वीचे ऑर्डर (सोम–शनि) तळोजा MIDC, नवी मुंबई येथून 24–48 कामाच्या तासांत रवाना होतात.',
      'डिलिव्हरी वेळ: महाराष्ट्रात 2–4 दिवस, गुजरात/मध्य भारतात 3–5 दिवस, संपूर्ण भारतात 4–7 दिवस.',
      'शुल्क: ₹1,499 वरील रिटेल ऑर्डरवर (15 किलोपर्यंत) मोफत डिलिव्हरी. 25/50 किलो घाऊक पॅकसाठी वजनानुसार शुल्क लागू.',
      'कॅश ऑन डिलिव्हरी (COD): ₹10,000 पर्यंत पात्र पिनकोडवर उपलब्ध.',
    ],
    s2: [
      'ऑर्डर रद्द करणे: पॅक होण्यापूर्वी "ऑर्डर ट्रॅक करा" किंवा +91 90764 17777 वर रद्द करू शकता.',
      'खराब / चुकीचे पॅक: डिलिव्हरीनंतर 48 तासांत व्हॉट्सअ‍ॅपवर (+91 90764 17777) फोटो/व्हिडिओ पाठवा — मोफत बदल किंवा पूर्ण परतावा.',
      'परतावा कालावधी: प्रीपेड पेमेंटचा परतावा 5–7 कामाच्या दिवसांत मूळ खात्यात जमा होतो.',
    ],
    s3: 'ग्राहकांची माहिती केवळ डिलिव्हरी, GST बिलिंग आणि मदतीसाठी वापरली जाते. ऑनलाइन पेमेंट PCI-DSS सुरक्षित Razorpay द्वारे होते; GNX कधीही कार्ड किंवा UPI पिन साठवत नाही.',
    s4: 'सर्व उत्पादने FCO-परवानाधारी (LCFWD2022100814) व ISO 9001:2015 प्रमाणित आहेत. सर्व दर GST सहित रुपयात आहेत. मुंबई न्यायक्षेत्र लागू.',
    s5: [
      'कंपनी: GNX Agro Biochem Pvt. Ltd. · GSTIN: 27AAJCG0045R1Z7',
      'पत्ता: दुसरा मजला, युनिट क्र. 215, बी विंग, कोहिनूर इंडस्ट्रियल कॉम्प्लेक्स, हिंडाल्को समोर, तळोजा MIDC रोड, तळोजा, नवी मुंबई 410208',
      'तक्रार निवारण: +91 90764 17777 · info@gnxbiochem.com (48 तासांत पावती; 15–30 दिवसांत निवारण)',
    ],
  },
  gu: {
    s1: [
      'ડિસ્પૅચ: બપોરે 3:00 પહેલાંના ઓર્ડર (સોમ–શનિ) તલોજા MIDC, નવી મુંબઈથી 24–48 કામકાજના કલાકોમાં મોકલવામાં આવે છે.',
      'ડિલિવરી સમય: મહારાષ્ટ્રમાં 2–4 દિવસ, ગુજરાત/મધ્ય ભારતમાં 3–5 દિવસ, સમગ્ર ભારતમાં 4–7 દિવસ.',
      'ચાર્જ: ₹1,499 થી વધુ પર મફત ડિલિવરી (15 કિલો સુધી રિટેલ). 25/50 કિલો જથ્થાબંધ પૅક માટે વજન મુજબ ભાડું લાગુ.',
      'કૅશ ઓન ડિલિવરી (COD): ₹10,000 સુધી લાયક પિનકોડ પર ઉપલબ્ધ.',
    ],
    s2: [
      'રદ કરવાની નીતિ: પૅક થાય તે પહેલાં "ઓર્ડર ટ્રેક કરો" અથવા +91 90764 17777 પર રદ કરી શકો છો.',
      'નુકસાન / ખોટું પૅક: ડિલિવરીના 48 કલાકમાં વૉટ્સએપ (+91 90764 17777) પર ફોટો/વીડિયો મોકલો — મફત બદલી અથવા પૂર્ણ રિફંડ.',
      'રિફંડ સમય: પ્રીપેઇડ રિફંડ 5–7 કામકાજના દિવસોમાં મૂળ ચુકવણી ખાતામાં જમા થાય છે.',
    ],
    s3: 'ગ્રાહક માહિતી ફક્ત ડિલિવરી, GST બિલિંગ અને ઓર્ડર સપોર્ટ માટે વપરાય છે. ઓનલાઇન ચુકવણી PCI-DSS સુરક્ષિત Razorpay દ્વારા થાય છે; GNX ક્યારેય કાર્ડ કે UPI પિન સાચવતું નથી.',
    s4: 'તમામ ઉત્પાદનો FCO-લાઇસન્સવાળા (LCFWD2022100814) અને ISO 9001:2015 પ્રમાણિત છે. તમામ ભાવ GST સહિત INR માં છે. મુંબઈ ન્યાયક્ષેત્ર લાગુ.',
    s5: [
      'કંપની: GNX Agro Biochem Pvt. Ltd. · GSTIN: 27AAJCG0045R1Z7',
      'સરનામું: બીજો માળ, યુનિટ નં. 215, બી વિંગ, કોહિનૂર ઇન્ડસ્ટ્રિયલ કોમ્પ્લેક્સ, હિન્દાલ્કો સામે, તલોજા MIDC રોડ, તલોજા, નવી મુંબઈ 410208',
      'ફરિયાદ ડેસ્ક: +91 90764 17777 · info@gnxbiochem.com (48 કલાકમાં સ્વીકૃતિ; 15–30 દિવસમાં નિરાકરણ)',
    ],
  },
};

export default function PoliciesPage() {
  const { lang, t } = useStore();
  const c = POLICY_COPY[lang] || POLICY_COPY.en;

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumbs"><Link href="/">{t('nav_home')}</Link> / <span>{t('policies')}</span></div>
          <h1>{t('pol_h1')}</h1>
          <p>{t('pol_sub')}</p>
        </div>
      </section>
      <div className="wrap" style={{ padding: '36px 20px 70px', maxWidth: 920 }}>
        <div className="pol-nav">
          <Link href="/faq">{t('f_faq')}</Link>
          <Link href="/shipping">{t('pol_ship')}</Link>
          <Link href="/returns">{t('pol_ref')}</Link>
          <Link href="/privacy">{t('pol_priv')}</Link>
          <Link href="/terms">{t('pol_terms')}</Link>
          <a href="#grievance">{t('pol_griev')}</a>
        </div>

        <section className="pol-sec" id="shipping">
          <h2>1. {t('pol_ship')}</h2>
          <ul>{c.s1.map((item, idx) => <li key={idx}>{item}</li>)}</ul>
        </section>

        <section className="pol-sec" id="returns">
          <span id="refund" />
          <h2>2. {t('pol_ref')}</h2>
          <ul>{c.s2.map((item, idx) => <li key={idx}>{item}</li>)}</ul>
        </section>

        <section className="pol-sec" id="privacy">
          <h2>3. {t('pol_priv')}</h2>
          <p>{c.s3}</p>
        </section>

        <section className="pol-sec" id="terms">
          <h2>4. {t('pol_terms')}</h2>
          <p>{c.s4}</p>
        </section>

        <section className="pol-sec" id="grievance">
          <h2>5. {t('pol_griev')}</h2>
          <ul>{c.s5.map((item, idx) => <li key={idx}>{item}</li>)}</ul>
        </section>
      </div>
    </>
  );
}

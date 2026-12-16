'use client';

import React from 'react';
import Link from 'next/link';
import { GNX_ADDRESS, GNX_EMAIL, GNX_PHONE, GNX_PHONE_DISPLAY } from '@/lib/i18n';
import { useStore } from '@/context/StoreContext';
import type { Lang } from '@/types';

export type PolicySlug = 'privacy' | 'terms' | 'shipping' | 'returns';

interface PolicySectionBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface PolicyDoc {
  title: string;
  subtitle: string;
  sections: PolicySectionBlock[];
}

const DOCS: Record<PolicySlug, Record<Lang, PolicyDoc>> = {
  privacy: {
    en: {
      title: 'Privacy Policy',
      subtitle: 'How GNX Agro Biochem Pvt. Ltd. collects, uses, and protects your personal information.',
      sections: [
        {
          heading: '1. Information We Collect',
          bullets: [
            'Contact & Delivery Details: Name, 10-digit mobile number, email address (optional), delivery address, village/city, state, pincode, and optional GSTIN for tax invoices.',
            'Farm Details (Optional): Primary crop and acreage if shared for dosage recommendations.',
            'Order & Support Records: Products purchased, GST tax invoices, shipping tracking details, and customer support enquiries.',
          ],
        },
        {
          heading: '2. How We Use Your Information',
          bullets: [
            'To process, pack, ship, and deliver your agricultural inputs across India.',
            'To generate GST-compliant tax invoices and send order/dispatch updates via SMS, WhatsApp, or email.',
            'To verify Cash on Delivery (COD) orders via mobile OTP and prevent fraudulent orders.',
            'To provide agronomy guidance and respond to warranty, replacement, or dealer enquiries.',
          ],
        },
        {
          heading: '3. Payments & Data Security',
          paragraphs: [
            'All online payments (UPI, debit/credit cards, netbanking) are processed securely through PCI-DSS compliant Razorpay. GNX Agro Biochem Pvt. Ltd. never stores your card number, CVV, or UPI PIN.',
            'We do not sell, rent, or trade your personal information to third-party marketers. Data is shared only with trusted courier partners and payment/notification service providers strictly for order fulfilment.',
          ],
        },
        {
          heading: '4. Your Rights & Grievance Officer',
          paragraphs: [
            'You may request access, correction, or deletion of your account information at any time by contacting our Grievance Officer.',
          ],
          bullets: [
            'Legal Entity: GNX Agro Biochem Pvt. Ltd. (GSTIN: 27AAJCG0045R1Z7)',
            `Address: ${GNX_ADDRESS}`,
            `Phone / WhatsApp: ${GNX_PHONE_DISPLAY} · Email: ${GNX_EMAIL}`,
            'Response Timeline: Acknowledgment within 48 hours; resolution within 15–30 days.',
          ],
        },
      ],
    },
    hi: {
      title: 'गोपनीयता नीति',
      subtitle: 'GNX एग्रो बायोकेम प्रा. लि. आपकी व्यक्तिगत जानकारी कैसे एकत्र, उपयोग और सुरक्षित करती है।',
      sections: [
        {
          heading: '1. हम कौन-सी जानकारी एकत्र करते हैं',
          bullets: [
            'संपर्क व डिलीवरी विवरण: नाम, 10-अंकीय मोबाइल नंबर, ईमेल (वैकल्पिक), डिलीवरी पता, शहर/गाँव, राज्य, पिनकोड और GST इनवॉइस के लिए वैकल्पिक GSTIN।',
            'खेती विवरण (वैकल्पिक): सही खुराक मार्गदर्शन हेतु प्रमुख फसल व एकड़।',
            'ऑर्डर व सहायता रिकॉर्ड: खरीदे गए उत्पाद, GST बिल, शिपिंग ट्रैकिंग और पूछताछ।',
          ],
        },
        {
          heading: '2. जानकारी का उपयोग',
          bullets: [
            'पूरे भारत में आपके कृषि उत्पादों की पैकिंग, शिपिंग और डिलीवरी के लिए।',
            'GST टैक्स इनवॉइस बनाने और SMS, व्हाट्सऐप या ईमेल से ऑर्डर अपडेट भेजने के लिए।',
            'फर्जी ऑर्डर रोकने हेतु मोबाइल OTP द्वारा COD ऑर्डर सत्यापित करने के लिए।',
          ],
        },
        {
          heading: '3. भुगतान व डेटा सुरक्षा',
          paragraphs: [
            'सभी ऑनलाइन भुगतान (UPI, कार्ड, नेटबैंकिंग) PCI-DSS सुरक्षित Razorpay द्वारा किए जाते हैं। GNX कभी भी आपका कार्ड नंबर, CVV या UPI पिन सुरक्षित नहीं करता।',
            'हम आपकी व्यक्तिगत जानकारी किसी भी तीसरे पक्ष को नहीं बेचते या किराए पर नहीं देते।',
          ],
        },
        {
          heading: '4. शिकायत अधिकारी',
          bullets: [
            'कंपनी: GNX Agro Biochem Pvt. Ltd. (GSTIN: 27AAJCG0045R1Z7)',
            `पता: ${GNX_ADDRESS}`,
            `फ़ोन / व्हाट्सऐप: ${GNX_PHONE_DISPLAY} · ईमेल: ${GNX_EMAIL}`,
          ],
        },
      ],
    },
    mr: {
      title: 'गोपनीयता धोरण',
      subtitle: 'GNX अ‍ॅग्रो बायोकेम प्रा. लि. तुमची वैयक्तिक माहिती कशी गोळा, वापर आणि सुरक्षित करते.',
      sections: [
        {
          heading: '1. आम्ही कोणती माहिती गोळा करतो',
          bullets: [
            'संपर्क व डिलिव्हरी तपशील: नाव, 10-अंकी मोबाईल नंबर, ईमेल (ऐच्छिक), डिलिव्हरी पत्ता, गाव/शहर, राज्य, पिनकोड व GST बिलासाठी GSTIN.',
            'शेती तपशील (ऐच्छिक): योग्य मात्रा मार्गदर्शनासाठी मुख्य पीक व क्षेत्र.',
            'ऑर्डर व मदत नोंदी: खरेदी केलेली उत्पादने, GST बिल आणि ट्रॅकिंग तपशील.',
          ],
        },
        {
          heading: '2. माहितीचा वापर',
          bullets: [
            'संपूर्ण भारतात तुमच्या कृषी उत्पादनांची पॅकिंग, शिपिंग आणि डिलिव्हरी करण्यासाठी.',
            'GST टॅक्स इनव्हॉइस तयार करण्यासाठी व SMS/व्हॉट्सअ‍ॅप अपडेट पाठवण्यासाठी.',
            'बनावट ऑर्डर टाळण्यासाठी मोबाईल OTP द्वारे COD ऑर्डर पडताळण्यासाठी.',
          ],
        },
        {
          heading: '3. पेमेंट व डेटा सुरक्षा',
          paragraphs: [
            'सर्व ऑनलाइन पेमेंट्स PCI-DSS सुरक्षित Razorpay द्वारे होतात. GNX कधीही तुमचा कार्ड क्रमांक, CVV किंवा UPI पिन साठवत नाही.',
            'आम्ही तुमची माहिती कोणत्याही तृतीय पक्षाला विकत किंवा भाड्याने देत नाही.',
          ],
        },
        {
          heading: '4. तक्रार निवारण अधिकारी',
          bullets: [
            'कंपनी: GNX Agro Biochem Pvt. Ltd. (GSTIN: 27AAJCG0045R1Z7)',
            `पत्ता: ${GNX_ADDRESS}`,
            `फोन / व्हॉट्सअ‍ॅप: ${GNX_PHONE_DISPLAY} · ईमेल: ${GNX_EMAIL}`,
          ],
        },
      ],
    },
    gu: {
      title: 'ગોપનીયતા નીતિ',
      subtitle: 'GNX એગ્રો બાયોકેમ પ્રા. લિ. તમારી વ્યક્તિગત માહિતી કેવી રીતે એકત્ર, ઉપયોગ અને સુરક્ષિત કરે છે.',
      sections: [
        {
          heading: '1. અમે કઈ માહિતી એકત્ર કરીએ છીએ',
          bullets: [
            'સંપર્ક અને ડિલિવરી વિગતો: નામ, 10-અંકનો મોબાઇલ નંબર, ઇમેઇલ (વૈકલ્પિક), સરનામું, શહેર/ગામ, રાજ્ય, પિનકોડ અને GST બિલ માટે GSTIN.',
            'ખેતી વિગતો (વૈકલ્પિક): યોગ્ય માત્રા માર્ગદર્શન માટે મુખ્ય પાક અને એકર.',
            'ઓર્ડર અને સપોર્ટ રેકોર્ડ્સ: ખરીદેલા ઉત્પાદનો, GST ઇન્વૉઇસ અને ટ્રેકિંગ વિગતો.',
          ],
        },
        {
          heading: '2. માહિતીનો ઉપયોગ',
          bullets: [
            'સમગ્ર ભારતમાં તમારા કૃષિ ઉત્પાદનોની પૅકિંગ, શિપિંગ અને ડિલિવરી માટે.',
            'GST ટેક્સ ઇન્વૉઇસ બનાવવા અને SMS/વૉટ્સએપ અપડેટ્સ મોકલવા માટે.',
            'ખોટા ઓર્ડર અટકાવવા મોબાઇલ OTP દ્વારા COD ઓર્ડર ચકાસવા માટે.',
          ],
        },
        {
          heading: '3. ચુકવણી અને ડેટા સુરક્ષા',
          paragraphs: [
            'તમામ ઓનલાઇન ચુકવણીઓ PCI-DSS સુરક્ષિત Razorpay દ્વારા થાય છે. GNX ક્યારેય તમારો કાર્ડ નંબર, CVV કે UPI પિન સાચવતું નથી.',
          ],
        },
        {
          heading: '4. ફરિયાદ અધિકારી',
          bullets: [
            'કંપની: GNX Agro Biochem Pvt. Ltd. (GSTIN: 27AAJCG0045R1Z7)',
            `સરનામું: ${GNX_ADDRESS}`,
            `ફોન / વૉટ્સએપ: ${GNX_PHONE_DISPLAY} · ઇમેઇલ: ${GNX_EMAIL}`,
          ],
        },
      ],
    },
  },

  terms: {
    en: {
      title: 'Terms & Conditions',
      subtitle: 'Terms governing purchases, product usage, and services on gnxbiochem.com.',
      sections: [
        {
          heading: '1. Licensed Agricultural Inputs',
          paragraphs: [
            'All products sold on gnxbiochem.com are manufactured or supplied by GNX Agro Biochem Pvt. Ltd. under Fertilizer Control Order (FCO) 1985 Licence No. LCFWD2022100814 and ISO 9001:2015 quality standards.',
            'Products are strictly for agricultural use. Always follow recommended dosage instructions on the pack or consult our agronomy team.',
          ],
        },
        {
          heading: '2. Pricing, GST & Orders',
          bullets: [
            'All prices displayed on the website are in Indian Rupees (INR) and inclusive of applicable GST unless explicitly noted as bulk enquiry.',
            'An official GST Tax Invoice with HSN code and CGST/SGST or IGST breakdown is issued for every confirmed order.',
            'Cash on Delivery (COD) orders require mobile OTP verification and are available on serviceable pincodes up to ₹10,000.',
            'GNX reserves the right to cancel or verify unusually large, duplicate, or unserviceable orders.',
          ],
        },
        {
          heading: '3. Intellectual Property & Governing Law',
          paragraphs: [
            'All GNX Biochem brand names, product labels, imagery, and agronomic guides are the intellectual property of GNX Agro Biochem Pvt. Ltd. All disputes are subject to the jurisdiction of courts in Mumbai / Navi Mumbai, Maharashtra, India.',
          ],
        },
      ],
    },
    hi: {
      title: 'नियम व शर्तें',
      subtitle: 'gnxbiochem.com पर खरीदारी, उत्पाद उपयोग और सेवाओं से संबंधित नियम व शर्तें।',
      sections: [
        {
          heading: '1. लाइसेंस प्राप्त कृषि उत्पाद',
          paragraphs: [
            'gnxbiochem.com पर उपलब्ध सभी उत्पाद GNX Agro Biochem Pvt. Ltd. द्वारा FCO 1985 लाइसेंस (LCFWD2022100814) और ISO 9001:2015 मानकों के अंतर्गत निर्मित/आपूर्ति किए जाते हैं।',
          ],
        },
        {
          heading: '2. मूल्य, GST और ऑर्डर',
          bullets: [
            'वेबसाइट पर दिखाए गए सभी दाम भारतीय रुपये (INR) में और लागू GST सहित हैं।',
            'प्रत्येक पुष्ट ऑर्डर के लिए HSN कोड सहित आधिकारिक GST टैक्स इनवॉइस जारी किया जाता है।',
            'कैश ऑन डिलीवरी (COD) ऑर्डर के लिए मोबाइल OTP सत्यापन आवश्यक है (₹10,000 तक पात्र पिनकोड पर)।',
          ],
        },
        {
          heading: '3. न्यायक्षेत्र',
          paragraphs: ['सभी विवाद मुंबई / नवी मुंबई, महाराष्ट्र के न्यायालयों के अधीन होंगे।'],
        },
      ],
    },
    mr: {
      title: 'अटी व शर्ती',
      subtitle: 'gnxbiochem.com वरील खरेदी, उत्पादन वापर आणि सेवांसाठी लागू अटी व शर्ती.',
      sections: [
        {
          heading: '1. परवानाधारी कृषी उत्पादने',
          paragraphs: [
            'gnxbiochem.com वरील सर्व उत्पादने GNX Agro Biochem Pvt. Ltd. द्वारे FCO 1985 परवाना (LCFWD2022100814) व ISO 9001:2015 मानकांनुसार पुरवली जातात.',
          ],
        },
        {
          heading: '2. दर, GST आणि ऑर्डर',
          bullets: [
            'वेबसाईटवरील सर्व दर भारतीय रुपयात (INR) व लागू GST सहित आहेत.',
            'प्रत्येक निश्चित ऑर्डरसाठी HSN कोडसह अधिकृत GST टॅक्स इनव्हॉइस दिले जाते.',
            'कॅश ऑन डिलिव्हरी (COD) ऑर्डरसाठी मोबाईल OTP पडताळणी आवश्यक आहे (₹10,000 पर्यंत).',
          ],
        },
        {
          heading: '3. न्यायक्षेत्र',
          paragraphs: ['सर्व वाद मुंबई / नवी मुंबई, महाराष्ट्र येथील न्यायालयाच्या अखत्यारीत राहतील.'],
        },
      ],
    },
    gu: {
      title: 'નિયમો અને શરતો',
      subtitle: 'gnxbiochem.com પર ખરીદી, ઉત્પાદન ઉપયોગ અને સેવાઓ માટેના નિયમો અને શરતો.',
      sections: [
        {
          heading: '1. લાઇસન્સવાળા કૃષિ ઉત્પાદનો',
          paragraphs: [
            'gnxbiochem.com પર ઉપલબ્ધ તમામ ઉત્પાદનો GNX Agro Biochem Pvt. Ltd. દ્વારા FCO 1985 લાઇસન્સ (LCFWD2022100814) અને ISO 9001:2015 ધોરણો મુજબ પૂરા પાડવામાં આવે છે.',
          ],
        },
        {
          heading: '2. ભાવ, GST અને ઓર્ડર',
          bullets: [
            'વેબસાઇટ પર દર્શાવેલ તમામ ભાવ ભારતીય રૂપિયા (INR) માં અને લાગુ GST સહિત છે.',
            'દરેક કન્ફર્મ ઓર્ડર માટે HSN કોડ સાથે અધિકૃત GST ટેક્સ ઇન્વૉઇસ આપવામાં આવે છે.',
            'કૅશ ઓન ડિલિવરી (COD) ઓર્ડર માટે મોબાઇલ OTP ચકાસણી ફરજિયાત છે (₹10,000 સુધી).',
          ],
        },
        {
          heading: '3. ન્યાયક્ષેત્ર',
          paragraphs: ['તમામ વિવાદો મુંબઈ / નવી મુંબઈ, મહારાષ્ટ્રના ન્યાયાલયોને આધીન રહેશે.'],
        },
      ],
    },
  },

  shipping: {
    en: {
      title: 'Shipping & Delivery Policy',
      subtitle: 'Pan-India dispatch timelines, shipping charges, COD availability, and tracking.',
      sections: [
        {
          heading: '1. Dispatch Timeline',
          bullets: [
            'Orders placed before 3:00 PM IST (Monday to Saturday) are processed and dispatched within 24–48 business hours from our Taloja MIDC, Navi Mumbai warehouse.',
            'Orders placed on Sundays or public holidays are dispatched on the next working day.',
          ],
        },
        {
          heading: '2. Estimated Delivery Time',
          bullets: [
            'Maharashtra: 2–4 working days.',
            'Gujarat, Madhya Pradesh & Central/West India: 3–5 working days.',
            'Rest of India (North, South, East): 4–7 working days.',
            'North-East & remote rural pincodes: 6–9 working days.',
          ],
        },
        {
          heading: '3. Shipping Charges & Free Delivery',
          bullets: [
            'FREE delivery on retail orders above ₹1,499 (total order weight up to 15 kg).',
            'Orders below ₹1,499 or heavy bulk packs (25 kg / 50 kg bags over 15 kg) carry transparent weight and zone-based courier freight displayed at checkout before payment.',
            'Cash on Delivery (COD) is available on eligible pincodes for orders up to ₹10,000 (₹40 COD handling fee below ₹1,499; FREE COD above ₹1,499).',
          ],
        },
        {
          heading: '4. Order Tracking',
          paragraphs: [
            'Once dispatched, courier name and AWB tracking number are updated in your Track Order page and My Account portal. You can verify your pincode serviceability and ETA on any product page before ordering.',
          ],
        },
      ],
    },
    hi: {
      title: 'शिपिंग व डिलीवरी नीति',
      subtitle: 'पूरे भारत में डिस्पैच समय, शिपिंग शुल्क, COD उपलब्धता और ट्रैकिंग विवरण।',
      sections: [
        {
          heading: '1. डिस्पैच समय',
          bullets: [
            'दोपहर 3:00 बजे से पहले किए गए ऑर्डर (सोमवार से शनिवार) तलोजा MIDC, नवी मुंबई वेयरहाउस से 24–48 कार्य घंटों में डिस्पैच किए जाते हैं।',
            'रविवार या सार्वजनिक अवकाश पर किए गए ऑर्डर अगले कार्यदिवस पर भेजे जाते हैं।',
          ],
        },
        {
          heading: '2. अनुमानित डिलीवरी समय',
          bullets: [
            'महाराष्ट्र: 2–4 कार्य दिवस।',
            'गुजरात, मध्य प्रदेश व पश्चिमी/मध्य भारत: 3–5 कार्य दिवस।',
            'शेष भारत: 4–7 कार्य दिवस (पूर्वोत्तर/दूरस्थ क्षेत्र: 6–9 दिन)।',
          ],
        },
        {
          heading: '3. शिपिंग शुल्क और मुफ़्त डिलीवरी',
          bullets: [
            '₹1,499 से अधिक के रिटेल ऑर्डर (15 किग्रा तक) पर मुफ़्त डिलीवरी।',
            '₹1,499 से कम या 15 किग्रा से अधिक थोक बैग (25/50 किग्रा) पर वज़न और ज़ोन अनुसार शुल्क चेकआउट पर पहले ही दिखाया जाता है।',
            'पात्र पिनकोड पर ₹10,000 तक कैश ऑन डिलीवरी (COD) उपलब्ध है।',
          ],
        },
      ],
    },
    mr: {
      title: 'शिपिंग व डिलिव्हरी धोरण',
      subtitle: 'संपूर्ण भारतात डिस्पॅच वेळ, शिपिंग शुल्क, COD उपलब्धता व ट्रॅकिंग माहिती.',
      sections: [
        {
          heading: '1. डिस्पॅच कालावधी',
          bullets: [
            'दुपारी 3:00 पूर्वी केलेले ऑर्डर (सोमवार ते शनिवार) तळोजा MIDC, नवी मुंबई गोदामातून 24–48 कामाच्या तासांत रवाना केले जातात.',
          ],
        },
        {
          heading: '2. अंदाजे डिलिव्हरी वेळ',
          bullets: [
            'महाराष्ट्र: 2–4 कामाचे दिवस.',
            'गुजरात, मध्य प्रदेश व पश्चिम/मध्य भारत: 3–5 कामाचे दिवस.',
            'उर्वरित भारत: 4–7 कामाचे दिवस.',
          ],
        },
        {
          heading: '3. शिपिंग शुल्क आणि मोफत डिलिव्हरी',
          bullets: [
            '₹1,499 वरील रिटेल ऑर्डरवर (15 किलोपर्यंत) मोफत डिलिव्हरी.',
            '₹1,499 खालील किंवा 15 किलोवरील घाऊक पॅकसाठी वजनानुसार शुल्क चेकआउटवर स्पष्ट दाखवले जाते.',
            'पात्र पिनकोडवर ₹10,000 पर्यंत कॅश ऑन डिलिव्हरी (COD) उपलब्ध.',
          ],
        },
      ],
    },
    gu: {
      title: 'શિપિંગ અને ડિલિવરી નીતિ',
      subtitle: 'સમગ્ર ભારતમાં ડિસ્પૅચ સમય, શિપિંગ ચાર્જ, COD ઉપલબ્ધતા અને ટ્રેકિંગ.',
      sections: [
        {
          heading: '1. ડિસ્પૅચ સમય',
          bullets: [
            'બપોરે 3:00 પહેલાંના ઓર્ડર (સોમવાર થી શનિવાર) તલોજા MIDC, નવી મુંબઈ વેરહાઉસથી 24–48 કામકાજના કલાકોમાં મોકલવામાં આવે છે.',
          ],
        },
        {
          heading: '2. અંદાજિત ડિલિવરી સમય',
          bullets: [
            'મહારાષ્ટ્ર: 2–4 કામકાજના દિવસો.',
            'ગુજરાત અને મધ્ય/પશ્ચિમ ભારત: 3–5 કામકાજના દિવસો.',
            'બાકી ભારત: 4–7 કામકાજના દિવસો.',
          ],
        },
        {
          heading: '3. શિપિંગ ચાર્જ અને મફત ડિલિવરી',
          bullets: [
            '₹1,499 થી વધુના રિટેલ ઓર્ડર (15 કિલો સુધી) પર મફત ડિલિવરી.',
            '₹1,499 થી ઓછા અથવા 15 કિલોથી વધુ જથ્થાબંધ પૅક માટે વજન મુજબ ચાર્જ ચેકઆઉટ પર દર્શાવાય છે.',
            'લાયક પિનકોડ પર ₹10,000 સુધી COD ઉપલબ્ધ છે.',
          ],
        },
      ],
    },
  },

  returns: {
    en: {
      title: 'Return, Refund & Cancellation Policy',
      subtitle: 'Easy cancellations before dispatch and 48-hour damaged/wrong pack replacement guarantee.',
      sections: [
        {
          heading: '1. Order Cancellation',
          bullets: [
            'You can cancel any order before it is packed directly from the Track Order page, My Account, or by calling/WhatsApping +91 90764 17777.',
            'Once an order is packed or handed over to the courier, online cancellation is no longer available.',
          ],
        },
        {
          heading: '2. Damaged, Leaked, or Wrong Product',
          bullets: [
            'If a bottle/pouch arrives damaged, leaking, expired, or different from what you ordered, report it within 48 hours of delivery with clear pack photos/video on WhatsApp (+91 90764 17777) or via My Account → Support.',
            'After quick verification, we dispatch a free replacement or issue a full refund.',
            'Opened or used agricultural inputs without transit damage cannot be returned for safety and FCO compliance reasons.',
          ],
        },
        {
          heading: '3. Refund Timeline',
          bullets: [
            'Prepaid online orders (Razorpay UPI / Card / Netbanking): Full refund is initiated immediately upon approval and reflects in your original payment account within 5–7 business days.',
            'COD orders eligible for refund: Refunded via UPI or bank transfer within 3–5 business days after verifying account details.',
          ],
        },
      ],
    },
    hi: {
      title: 'रिटर्न, रिफंड व रद्दीकरण नीति',
      subtitle: 'डिस्पैच से पहले आसान रद्दीकरण और 48 घंटे में खराब/गलत पैक बदलने की गारंटी।',
      sections: [
        {
          heading: '1. ऑर्डर रद्दीकरण',
          bullets: [
            'पैक होने से पहले आप "ऑर्डर ट्रैक करें", "मेरा खाता" या +91 90764 17777 पर कॉल/व्हाट्सऐप करके ऑर्डर रद्द कर सकते हैं।',
          ],
        },
        {
          heading: '2. खराब, लीक या गलत उत्पाद',
          bullets: [
            'यदि कोई बोतल/पैक क्षतिग्रस्त, लीक या गलत प्राप्त होता है, तो डिलीवरी के 48 घंटे के भीतर व्हाट्सऐप (+91 90764 17777) पर फोटो/वीडियो साझा करें — हम मुफ़्त बदलाव या पूरा रिफंड देंगे।',
          ],
        },
        {
          heading: '3. रिफंड समय-सीमा',
          bullets: [
            'ऑनलाइन भुगतान (Razorpay UPI/कार्ड/नेटबैंकिंग): स्वीकृति के 5–7 कार्य दिवसों में मूल खाते में रिफंड।',
          ],
        },
      ],
    },
    mr: {
      title: 'रिटर्न, परतावा व रद्दीकरण धोरण',
      subtitle: 'डिस्पॅचपूर्वी सोपे रद्दीकरण आणि 48 तासांत खराब/चुकीच्या पॅकसाठी बदलण्याची हमी.',
      sections: [
        {
          heading: '1. ऑर्डर रद्द करणे',
          bullets: [
            'ऑर्डर पॅक होण्यापूर्वी तुम्ही "ऑर्डर ट्रॅक करा", "माझे खाते" किंवा +91 90764 17777 वर कॉल/व्हॉट्सअ‍ॅप करून ऑर्डर रद्द करू शकता.',
          ],
        },
        {
          heading: '2. खराब, गळती झालेले किंवा चुकीचे उत्पादन',
          bullets: [
            'डिलिव्हरीनंतर 48 तासांत व्हॉट्सअ‍ॅपवर (+91 90764 17777) पॅकचा फोटो/व्हिडिओ पाठवा — आम्ही मोफत बदलून देऊ किंवा पूर्ण परतावा देऊ.',
          ],
        },
        {
          heading: '3. परतावा कालावधी',
          bullets: [
            'ऑनलाइन पेमेंट (Razorpay UPI/कार्ड): मंजुरीनंतर 5–7 कामाच्या दिवसांत मूळ खात्यात परतावा जमा होतो.',
          ],
        },
      ],
    },
    gu: {
      title: 'રિટર્ન, રિફંડ અને રદ કરવાની નીતિ',
      subtitle: 'ડિસ્પૅચ પહેલાં સરળ રદીકરણ અને 48 કલાકમાં નુકસાન/ખોટા પૅક માટે બદલીની ખાતરી.',
      sections: [
        {
          heading: '1. ઓર્ડર રદ કરવો',
          bullets: [
            'ઓર્ડર પૅક થાય તે પહેલાં તમે "ઓર્ડર ટ્રેક કરો", "મારું ખાતું" અથવા +91 90764 17777 પર કૉલ/વૉટ્સએપ કરીને રદ કરી શકો છો.',
          ],
        },
        {
          heading: '2. નુકસાન, લીક કે ખોટું ઉત્પાદન',
          bullets: [
            'ડિલિવરીના 48 કલાકમાં વૉટ્સએપ (+91 90764 17777) પર ફોટો/વીડિયો મોકલો — અમે મફત બદલી અથવા પૂર્ણ રિફંડ આપીશું.',
          ],
        },
        {
          heading: '3. રિફંડ સમયમર્યાદા',
          bullets: [
            'ઓનલાઇન ચુકવણી (Razorpay UPI/કાર્ડ): મંજૂરી પછી 5–7 કામકાજના દિવસોમાં મૂળ ખાતામાં રિફંડ.',
          ],
        },
      ],
    },
  },
};

export function PolicyDocumentView({ slug }: { slug: PolicySlug }) {
  const { lang, t } = useStore();
  const doc = DOCS[slug][lang] || DOCS[slug].en;

  return (
    <main>
      <section className="phead">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{t('nav_home')}</Link> / <Link href="/policies">{t('policies')}</Link> / <span>{doc.title}</span>
          </div>
          <h1>{doc.title}</h1>
          <p>{doc.subtitle}</p>
        </div>
      </section>

      <div className="wrap legal-wrap">
        <nav className="legal-nav" aria-label="Policy pages">
          <Link href="/faq">{t('f_faq')}</Link>
          <Link href="/shipping" className={slug === 'shipping' ? 'on' : ''}>{t('pol_ship')}</Link>
          <Link href="/returns" className={slug === 'returns' ? 'on' : ''}>{t('pol_ref')}</Link>
          <Link href="/privacy" className={slug === 'privacy' ? 'on' : ''}>{t('pol_priv')}</Link>
          <Link href="/terms" className={slug === 'terms' ? 'on' : ''}>{t('pol_terms')}</Link>
          <Link href="/policies">{t('policies')}</Link>
        </nav>

        <article className="legal-body">
          <span className="upd">{t('legal_updated')}</span>

          {doc.sections.map((sec, idx) => (
            <section key={idx} style={{ marginBottom: 24 }}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs?.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
              {sec.bullets && (
                <ul style={{ paddingLeft: 20, marginTop: 8 }}>
                  {sec.bullets.map((b, bi) => (
                    <li key={bi} style={{ marginBottom: 8, lineHeight: 1.65 }}>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pol-sec" style={{ marginTop: 28 }}>
            <h2 style={{ fontSize: 19 }}>{t('pol_griev')}</h2>
            <p>
              <b>GNX Agro Biochem Pvt. Ltd.</b> · GSTIN: 27AAJCG0045R1Z7 · FCO: LCFWD2022100814
              <br />
              {GNX_ADDRESS}
              <br />
              Phone / WhatsApp: <a href={`tel:+${GNX_PHONE}`}>{GNX_PHONE_DISPLAY}</a> · Email:{' '}
              <a href={`mailto:${GNX_EMAIL}`}>{GNX_EMAIL}</a>
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}

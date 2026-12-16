import type { Lang } from '@/types';

export interface CropScheduleItem {
  stage: string;
  productText: string;
  productLinks?: { label: string; productId: string }[];
  quantity: string;
  method: string;
}

export interface CropGuideLocale {
  name: string;
  subtitle: string;
  intro: string;
  scheduleTitle: string;
  schedule: CropScheduleItem[];
}

export interface CropGuide {
  slug: string;
  name: string;
  localName: string;
  img: string;
  subtitle: string;
  intro: string;
  scheduleTitle: string;
  schedule: CropScheduleItem[];
  productsUsed: { productId: string; label: string }[];
  kits?: { productId: string; label: string }[];
  i18n?: Partial<Record<Exclude<Lang, 'en'>, CropGuideLocale>>;
}

export interface CropGuideFaq {
  q: string;
  a: string;
  i18n?: Partial<Record<Exclude<Lang, 'en'>, { q: string; a: string }>>;
}

export const CROP_GUIDE_FAQS: CropGuideFaq[] = [
  {
    q: 'Can bio-fertilisers fully replace chemical fertilisers?',
    a: "No. They reduce the need for some chemical fertiliser and improve soil health, but a crop's full nutrient need is met by combining organic, bio and mineral fertilisers according to a soil test.",
    i18n: {
      hi: {
        q: 'क्या जैव-उर्वरक रासायनिक उर्वरकों का पूरी तरह स्थान ले सकते हैं?',
        a: 'नहीं। ये रासायनिक उर्वरकों की आवश्यकता को कम करते हैं और मिट्टी की सेहत सुधारते हैं, लेकिन फसल की पूर्ण पोषण आवश्यकता मिट्टी परीक्षण के अनुसार जैविक, जैव-उर्वरक और खनिज उर्वरकों के संतुलित संयोजन से पूरी होती है।',
      },
      mr: {
        q: 'जैविक खते रासायनिक खतांना पूर्णपणे पर्याय ठरू शकतात का?',
        a: 'नाही. ती रासायनिक खतांची गरज कमी करतात आणि जमिनीचे आरोग्य सुधारतात, परंतु पिकाची संपूर्ण अन्नद्रव्य गरज माती परीक्षणानुसार सेंद्रिय, जैविक आणि रासायनिक खतांच्या संतुलित वापरातून पूर्ण होते.',
      },
      gu: {
        q: 'શું જૈવિક ખાતરો રાસાયણિક ખાતરોનો સંપૂર્ણ વિકલ્પ બની શકે છે?',
        a: 'ના. તે રાસાયણિક ખાતરની જરૂરિયાત ઘટાડે છે અને માટીનું સ્વાસ્થ્ય સુધારે છે, પરંતુ પાકની સંપૂર્ણ પોષક જરૂરિયાત માટી પરીક્ષણ મુજબ સેન્દ્રિય, જૈવિક અને ખનિજ ખાતરોના સંયોજનથી પૂરી થાય છે.',
      },
    },
  },
  {
    q: 'Can I mix a bio-fertiliser with a water-soluble fertiliser?',
    a: 'It is best to apply them on different days. Strong salt solutions and acidic products (like 17:44:00) can harm the microbes.',
    i18n: {
      hi: {
        q: 'क्या मैं जैव-उर्वरक को जल-घुलनशील उर्वरक के साथ मिला सकता हूँ?',
        a: 'इन्हें अलग-अलग दिनों में देना सबसे अच्छा रहता है। तेज़ लवण घोल और अम्लीय उत्पाद (जैसे 17:44:00) उपयोगी जीवाणुओं को नुकसान पहुँचा सकते हैं।',
      },
      mr: {
        q: 'मी जैविक खत आणि विद्राव्य खत एकत्र मिसळून देऊ शकतो का?',
        a: 'ती वेगवेगळ्या दिवशी देणे सर्वात चांगले असते. तीव्र क्षार द्रावण आणि आम्लधर्मी उत्पादने (उदा. 17:44:00) उपयुक्त जिवाणूंना हानी पोहोचवू शकतात.',
      },
      gu: {
        q: 'શું હું જૈવિક ખાતર અને પાણીમાં દ્રાવ્ય ખાતર સાથે ભેળવી શકું?',
        a: 'તેને અલગ-અલગ દિવસે આપવું શ્રેષ્ઠ છે. તીવ્ર ક્ષાર દ્રાવણ અને એસિડિક ઉત્પાદનો (જેમ કે 17:44:00) ઉપયોગી જીવાણુઓને નુકસાન પહોંચાડી શકે છે.',
      },
    },
  },
  {
    q: 'Why spray in the morning or evening?',
    a: 'Leaves absorb best when cool and humid. In hot sun, the spray dries too fast and can scorch leaves.',
    i18n: {
      hi: {
        q: 'सुबह या शाम को ही छिड़काव क्यों करना चाहिए?',
        a: 'ठंडे और नम मौसम में पत्तियाँ पोषक तत्व सबसे अच्छी तरह सोखती हैं। तेज़ धूप में घोल जल्दी सूख जाता है और पत्तियाँ झुलस सकती हैं।',
      },
      mr: {
        q: 'सकाळी किंवा संध्याकाळीच फवारणी का करावी?',
        a: 'थंड आणि दमट वातावरणात पाने अन्नद्रव्ये उत्तम शोषून घेतात. कडक उन्हात फवारणी लवकर सुकते आणि पाने करपू शकतात.',
      },
      gu: {
        q: 'સવારે કે સાંજે જ છંટકાવ કેમ કરવો જોઈએ?',
        a: 'ઠંડા અને ભેજવાળા વાતાવરણમાં પાંદડા પોષક તત્વો સારી રીતે શોષે છે. તીવ્ર તડકામાં છંટકાવ ઝડપથી સુકાઈ જાય છે અને પાંદડા બળી શકે છે.',
      },
    },
  },
  {
    q: 'What if it rains after spraying?',
    a: 'If heavy rain comes within 4–6 hours of a foliar spray, repeat the spray after the weather clears.',
    i18n: {
      hi: {
        q: 'यदि छिड़काव के बाद बारिश हो जाए तो क्या करें?',
        a: 'यदि पर्णीय छिड़काव के 4–6 घंटे के भीतर तेज़ बारिश हो जाए, तो मौसम साफ होने पर छिड़काव दोबारा करें।',
      },
      mr: {
        q: 'फवारणीनंतर पाऊस आला तर काय करावे?',
        a: 'फवारणीनंतर 4–6 तासांच्या आत जोरदार पाऊस पडल्यास हवामान स्वच्छ झाल्यावर पुन्हा फवारणी करा.',
      },
      gu: {
        q: 'છંટકાવ પછી વરસાદ પડે તો શું કરવું?',
        a: 'જો પર્ણ છંટકાવના 4–6 કલાકની અંદર ભારે વરસાદ આવે, તો હવામાન સ્વચ્છ થયા પછી ફરી છંટકાવ કરો.',
      },
    },
  },
  {
    q: 'How do I know a bio-fertiliser is still good?',
    a: 'Check the expiry date and that the pack is sealed and has been stored in shade. Liquid products should not smell rotten or show heavy growth on the surface.',
    i18n: {
      hi: {
        q: 'कैसे पता चले कि जैव-उर्वरक अभी उपयोग के लिए सही है?',
        a: 'एक्सपायरी डेट जाँचें और सुनिश्चित करें कि पैक सील बंद हो और छाया में रखा गया हो। तरल उत्पाद से सड़ी हुई गंध नहीं आनी चाहिए और सतह पर भारी फफूंद नहीं होनी चाहिए।',
      },
      mr: {
        q: 'जैविक खत अजून वापरण्यास योग्य आहे हे कसे ओळखावे?',
        a: 'वापरण्याची अंतिम तारीख तपासा आणि पॅक सीलबंद व सावलीत साठवलेला असल्याची खात्री करा. द्रवरूप उत्पादनाला कुजट वास किंवा पृष्ठभागावर जाड थर नसावा.',
      },
      gu: {
        q: 'જૈવિક ખાતર હજુ સારી સ્થિતિમાં છે તે કેવી રીતે જાણવું?',
        a: 'એક્સપાયરી તારીખ તપાસો અને ખાતરી કરો કે પૅક સીલબંધ અને છાંયડામાં સંગ્રહિત છે. પ્રવાહી ઉત્પાદનમાંથી દુર્ગંધ કે સપાટી પર ભારે ફૂગ ન હોવી જોઈએ.',
      },
    },
  },
];

export const CROP_GUIDES: CropGuide[] = [
  {
    slug: 'sugarcane',
    name: 'Sugarcane',
    localName: 'ऊस / गन्ना',
    img: 'crop_sugarcane.jpg',
    subtitle: 'Sugarcane fertilizer schedule and nutrition plan',
    intro:
      'Sugarcane stays in the field for 12 to 18 months and removes a large amount of nitrogen, potash and micronutrients from the soil. A plan that starts with organic manure and bio-fertilisers at planting, then feeds the crop through drip during grand growth, keeps tillers strong and builds cane weight and sugar.',
    scheduleTitle: 'Stage-wise schedule (per acre)',
    schedule: [
      { stage: 'Land preparation', productText: 'Vermicompost or City Compost + PROM + PDM', quantity: '1 t + 100 kg + 100 kg', method: 'Basal, mix in soil' },
      { stage: 'Planting', productText: 'Acetobacter + PSB', quantity: '1 L each in 100 L water', method: 'Sett dip 15–20 min' },
      { stage: 'Planting', productText: 'MycoGNX + Zinc Sulphate Monohydrate + Silicon', quantity: '4 kg + 10 kg + 10 kg', method: 'Basal, mixed with FYM' },
      { stage: '30–90 days', productText: 'Liquid Consortia / KMB', quantity: '1 L each', method: 'Drip / soil with FYM' },
      { stage: '45, 75, 105 days', productText: 'GNX Novel', quantity: '1.5% (3 L per acre)', method: 'Foliar' },
      { stage: 'Grand growth (4–8 months)', productText: '13:00:45 or SOP; Magnesium Sulphate', quantity: '5 kg every 10–15 days; 5 kg', method: 'Drip' },
    ],
    i18n: {
      hi: {
        name: 'गन्ना',
        subtitle: 'गन्ना उर्वरक समय-सारणी और पोषण योजना',
        intro:
          'गन्ना 12 से 18 महीने तक खेत में रहता है और मिट्टी से बड़ी मात्रा में नाइट्रोजन, पोटाश और सूक्ष्म पोषक तत्व लेता है। रोपाई पर जैविक खाद व जैव-उर्वरकों से शुरुआत और मुख्य बढ़वार अवस्था में ड्रिप से पोषण देने से कल्ले मज़बूत रहते हैं तथा गन्ने का वज़न व मिठास बढ़ती है।',
        scheduleTitle: 'अवस्था-वार समय-सारणी (प्रति एकड़)',
        schedule: [
          { stage: 'खेत की तैयारी', productText: 'वर्मीकम्पोस्ट या सिटी कम्पोस्ट + PROM + PDM', quantity: '1 टन + 100 किग्रा + 100 किग्रा', method: 'बेसल, मिट्टी में मिलाएँ' },
          { stage: 'रोपाई', productText: 'एसिटोबैक्टर + PSB', quantity: '100 लीटर पानी में 1–1 लीटर', method: 'गन्ना टुकड़ा उपचार (15–20 मिनट)' },
          { stage: 'रोपाई', productText: 'माइको GNX + जिंक सल्फेट मोनोहाइड्रेट + सिलिकॉन', quantity: '4 किग्रा + 10 किग्रा + 10 किग्रा', method: 'बेसल, गोबर खाद के साथ मिलाएँ' },
          { stage: '30–90 दिन', productText: 'लिक्विड कंसोर्शिया / KMB', quantity: 'प्रत्येक 1 लीटर', method: 'ड्रिप / गोबर खाद के साथ मिट्टी में' },
          { stage: '45, 75, 105 दिन', productText: 'GNX नोवेल', quantity: '1.5% (3 लीटर प्रति एकड़)', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'मुख्य बढ़वार (4–8 माह)', productText: '13:00:45 या SOP; मैग्नीशियम सल्फेट', quantity: 'हर 10–15 दिन में 5 किग्रा; 5 किग्रा', method: 'ड्रिप सिंचाई' },
        ],
      },
      mr: {
        name: 'ऊस',
        subtitle: 'ऊस खत वेळापत्रक आणि पोषण योजना',
        intro:
          'ऊस 12 ते 18 महिने शेतात राहतो आणि जमिनीतून मोठ्या प्रमाणात नत्र, पालाश व सूक्ष्म अन्नद्रव्ये घेतो. लागवडीला सेंद्रिय व जैविक खतांनी सुरुवात करून मुख्य वाढीच्या काळात ठिबकमधून अन्नद्रव्ये दिल्यास फुटवे मजबूत राहतात आणि उसाचे वजन व साखर उतारा वाढतो.',
        scheduleTitle: 'अवस्थानिहाय वेळापत्रक (प्रति एकर)',
        schedule: [
          { stage: 'जमीन तयारी', productText: 'गांडूळ खत किंवा सिटी कंपोस्ट + PROM + PDM', quantity: '1 टन + 100 किलो + 100 किलो', method: 'बेसल, मातीत मिसळा' },
          { stage: 'लागवड', productText: 'अ‍ॅसिटोबॅक्टर + PSB', quantity: '100 लिटर पाण्यात प्रत्येकी 1 लिटर', method: 'बेणे प्रक्रिया (15–20 मिनिटे)' },
          { stage: 'लागवड', productText: 'मायको GNX + झिंक सल्फेट मोनोहायड्रेट + सिलिकॉन', quantity: '4 किलो + 10 किलो + 10 किलो', method: 'बेसल, शेणखतात मिसळून' },
          { stage: '30–90 दिवस', productText: 'लिक्विड कन्सोर्शिया / KMB', quantity: 'प्रत्येकी 1 लिटर', method: 'ठिबक / शेणखतासोबत जमिनीत' },
          { stage: '45, 75, 105 दिवस', productText: 'GNX नोव्हेल', quantity: '1.5% (3 लिटर प्रति एकर)', method: 'फवारणी (फोलिअर)' },
          { stage: 'जोमदार वाढ (4–8 महिने)', productText: '13:00:45 किंवा SOP; मॅग्नेशियम सल्फेट', quantity: 'दर 10–15 दिवसांनी 5 किलो; 5 किलो', method: 'ठिबक सिंचन' },
        ],
      },
      gu: {
        name: 'શેરડી',
        subtitle: 'શેરડી ખાતર સમયપત્રક અને પોષણ યોજના',
        intro:
          'શેરડી 12 થી 18 મહિના સુધી ખેતરમાં રહે છે અને જમીનમાંથી મોટા પ્રમાણમાં નાઇટ્રોજન, પોટાશ અને સૂક્ષ્મ પોષક તત્વો લે છે. રોપણી સમયે સેન્દ્રિય અને જૈવિક ખાતરથી શરૂઆત કરી મુખ્ય વૃદ્ધિ સમયે ડ્રિપથી પોષણ આપવાથી પીલા મજબૂત રહે છે અને શેરડીનું વજન તથા ખાંડ વધે છે.',
        scheduleTitle: 'તબક્કાવાર સમયપત્રક (પ્રતિ એકર)',
        schedule: [
          { stage: 'જમીન તૈયારી', productText: 'વર્મીકમ્પોસ્ટ અથવા સિટી કમ્પોસ્ટ + PROM + PDM', quantity: '1 ટન + 100 કિગ્રા + 100 કિગ્રા', method: 'બેસલ, માટીમાં ભેળવો' },
          { stage: 'રોપણી', productText: 'એસિટોબેક્ટર + PSB', quantity: '100 લિટર પાણીમાં દરેક 1 લિટર', method: 'કટકા બોળવા (15–20 મિનિટ)' },
          { stage: 'રોપણી', productText: 'માયકો GNX + ઝિંક સલ્ફેટ મોનોહાઇડ્રેટ + સિલિકોન', quantity: '4 કિગ્રા + 10 કિગ્રા + 10 કિગ્રા', method: 'બેસલ, છાણિયા ખાતર સાથે ભેળવો' },
          { stage: '30–90 દિવસ', productText: 'લિક્વિડ કન્સોર્શિયા / KMB', quantity: 'દરેક 1 લિટર', method: 'ડ્રિપ / છાણિયા ખાતર સાથે જમીનમાં' },
          { stage: '45, 75, 105 દિવસ', productText: 'GNX નોવેલ', quantity: '1.5% (3 લિટર પ્રતિ એકર)', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'મુખ્ય વૃદ્ધિ (4–8 મહિના)', productText: '13:00:45 અથવા SOP; મેગ્નેશિયમ સલ્ફેટ', quantity: 'દર 10–15 દિવસે 5 કિગ્રા; 5 કિગ્રા', method: 'ડ્રિપ સિંચાઈ' },
        ],
      },
    },
    productsUsed: [
      { productId: 'org_city', label: 'Bhumi Poshan (City Compost)' },
      { productId: 'org_prom', label: 'Phosphate Rich Organic Manure (PROM)' },
      { productId: 'org_pdm', label: 'Potash Derived from Molasses (PDM)' },
      { productId: 'bf_acetobacter', label: 'Acetobacter' },
      { productId: 'bf_psb', label: 'Phosphate Solubilizing Bacteria (PSB)' },
      { productId: 'mic_znmono', label: 'Zinc Sulphate Monohydrate (Zn 33%)' },
      { productId: 'mycognx', label: 'MycoGNX (VAM)' },
      { productId: 'mic_silicon', label: 'Diatomite Silicon' },
      { productId: 'bf_consortia', label: 'Liquid Consortia' },
      { productId: 'bf_kmb', label: 'Potassium Mobilizing Biofertilizer (KMB)' },
      { productId: 'novel', label: 'GNX Novel' },
      { productId: 'mic_mag', label: 'Magnesium Sulphate (MgSO₄)' },
      { productId: 'ws_130045', label: 'Potassium Nitrate 13:00:45' },
      { productId: 'ws_000050', label: 'SOP 00:00:50 (Sulphate of Potash)' },
    ],
    kits: [
      { productId: 'kit_cane_veg', label: 'Sugarcane BioVikas Kit' },
      { productId: 'kit_cane_rep', label: 'Sugarcane Samruddhi Poshan Kit' },
    ],
  },
  {
    slug: 'tomato',
    name: 'Tomato',
    localName: 'टोमॅटो / टमाटर',
    img: 'crop_tomato.jpg',
    subtitle: 'Tomato fertilizer schedule and nutrition plan',
    intro:
      'Tomato needs quick early root growth, steady feeding through flowering and plenty of calcium and potash while fruits fill. Splitting nutrition into small weekly doses through drip, with sprays at flowering, reduces flower drop, cracking and blossom end rot.',
    scheduleTitle: 'Stage-wise schedule (per acre)',
    schedule: [
      { stage: 'Before transplanting', productText: 'Vermicompost + PROM', quantity: '1–2 t + 100 kg', method: 'Basal' },
      { stage: 'Transplanting', productText: 'Azotobacter + PSB', quantity: '100 ml each in 10 L water', method: 'Root dip' },
      { stage: 'Transplanting', productText: 'MycoGNX', quantity: '4 kg', method: 'Near roots' },
      { stage: '0–30 days', productText: '12:61:00 then 19:19:19', quantity: '4–5 kg per week', method: 'Drip' },
      { stage: '30–45 days', productText: '13:40:13; Boron 20%', quantity: '5 g/L; 1 g/L', method: 'Foliar' },
      { stage: 'Flowering', productText: '00:52:34; GNX Novel', quantity: '10–15 g/L; 1%', method: 'Foliar' },
      { stage: 'Fruit development', productText: 'Calcium Nitrate; 13:00:45', quantity: '5 kg each, on different days', method: 'Drip' },
    ],
    i18n: {
      hi: {
        name: 'टमाटर',
        subtitle: 'टमाटर उर्वरक समय-सारणी और पोषण योजना',
        intro:
          'टमाटर को शुरुआत में तेज़ जड़ विकास, फूल अवस्था में नियमित पोषण और फल भराव के समय भरपूर कैल्शियम व पोटाश की आवश्यकता होती है। ड्रिप से साप्ताहिक छोटी मात्रा और फूल अवस्था पर छिड़काव से फूल गिरना, फल फटना और निचला सड़न रोग कम होता है।',
        scheduleTitle: 'अवस्था-वार समय-सारणी (प्रति एकड़)',
        schedule: [
          { stage: 'रोपाई से पहले', productText: 'वर्मीकम्पोस्ट + PROM', quantity: '1–2 टन + 100 किग्रा', method: 'बेसल (जमीन में)' },
          { stage: 'रोपाई के समय', productText: 'एज़ोटोबैक्टर + PSB', quantity: '10 लीटर पानी में 100–100 मिली', method: 'जड़ उपचार (रूट डिप)' },
          { stage: 'रोपाई के समय', productText: 'माइको GNX', quantity: '4 किग्रा', method: 'जड़ों के पास' },
          { stage: '0–30 दिन', productText: '12:61:00 फिर 19:19:19', quantity: '4–5 किग्रा प्रति सप्ताह', method: 'ड्रिप सिंचाई' },
          { stage: '30–45 दिन', productText: '13:40:13; बोरॉन 20%', quantity: '5 ग्राम/लीटर; 1 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फूल अवस्था', productText: '00:52:34; GNX नोवेल', quantity: '10–15 ग्राम/लीटर; 1%', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फल विकास अवस्था', productText: 'कैल्शियम नाइट्रेट; 13:00:45', quantity: 'अलग-अलग दिन 5–5 किग्रा', method: 'ड्रिप सिंचाई' },
        ],
      },
      mr: {
        name: 'टोमॅटो',
        subtitle: 'टोमॅटो खत वेळापत्रक आणि पोषण योजना',
        intro:
          'टोमॅटोला सुरुवातीला मुळांची जलद वाढ, फुलोऱ्यात नियमित अन्नद्रव्ये आणि फळ वाढताना भरपूर कॅल्शियम व पालाश लागते. ठिबकमधून साप्ताहिक विभागून मात्रा आणि फुलोऱ्यात फवारणी केल्यास फूलगळ, फळे तडकणे व बुडखा कुजणे कमी होते.',
        scheduleTitle: 'अवस्थानिहाय वेळापत्रक (प्रति एकर)',
        schedule: [
          { stage: 'पुनर्लागवडीपूर्वी', productText: 'गांडूळ खत + PROM', quantity: '1–2 टन + 100 किलो', method: 'बेसल (जमिनीत)' },
          { stage: 'पुनर्लागवड', productText: 'अ‍ॅझोटोबॅक्टर + PSB', quantity: '10 लिटर पाण्यात प्रत्येकी 100 मिली', method: 'मूळ प्रक्रिया (रूट डिप)' },
          { stage: 'पुनर्लागवड', productText: 'मायको GNX', quantity: '4 किलो', method: 'मुळांजवळ' },
          { stage: '0–30 दिवस', productText: '12:61:00 नंतर 19:19:19', quantity: '4–5 किलो प्रति आठवडा', method: 'ठिबक सिंचन' },
          { stage: '30–45 दिवस', productText: '13:40:13; बोरॉन 20%', quantity: '5 ग्रॅम/लिटर; 1 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: 'फुलोरा अवस्था', productText: '00:52:34; GNX नोव्हेल', quantity: '10–15 ग्रॅम/लिटर; 1%', method: 'फवारणी (फोलिअर)' },
          { stage: 'फळ विकास अवस्था', productText: 'कॅल्शियम नायट्रेट; 13:00:45', quantity: 'वेगवेगळ्या दिवशी प्रत्येकी 5 किलो', method: 'ठिबक सिंचन' },
        ],
      },
      gu: {
        name: 'ટામેટાં',
        subtitle: 'ટામેટાં ખાતર સમયપત્રક અને પોષણ યોજના',
        intro:
          'ટામેટાંને શરૂઆતમાં ઝડપી મૂળ વિકાસ, ફૂલ અવસ્થામાં નિયમિત પોષણ અને ફળ ભરાતી વખતે ભરપૂર કેલ્શિયમ તથા પોટાશની જરૂર હોય છે. ડ્રિપ દ્વારા સાપ્તાહિક નાની માત્રા અને ફૂલ સમયે છંટકાવથી ફૂલ ખરવા, ફળ ફાટવા અને બ્લોસમ એન્ડ રોટ ઘટે છે.',
        scheduleTitle: 'તબક્કાવાર સમયપત્રક (પ્રતિ એકર)',
        schedule: [
          { stage: 'ફેરરોપણી પહેલાં', productText: 'વર્મીકમ્પોસ્ટ + PROM', quantity: '1–2 ટન + 100 કિગ્રા', method: 'બેસલ (જમીનમાં)' },
          { stage: 'ફેરરોપણી સમયે', productText: 'એઝોટોબેક્ટર + PSB', quantity: '10 લિટર પાણીમાં દરેક 100 મિલી', method: 'મૂળ બોળવા (રૂટ ડિપ)' },
          { stage: 'ફેરરોપણી સમયે', productText: 'માયકો GNX', quantity: '4 કિગ્રા', method: 'મૂળ પાસે' },
          { stage: '0–30 દિવસ', productText: '12:61:00 પછી 19:19:19', quantity: '4–5 કિગ્રા પ્રતિ અઠવાડિયે', method: 'ડ્રિપ સિંચાઈ' },
          { stage: '30–45 દિવસ', productText: '13:40:13; બોરોન 20%', quantity: '5 ગ્રામ/લિટર; 1 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ફૂલ અવસ્થા', productText: '00:52:34; GNX નોવેલ', quantity: '10–15 ગ્રામ/લિટર; 1%', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ફળ વિકાસ અવસ્થા', productText: 'કેલ્શિયમ નાઇટ્રેટ; 13:00:45', quantity: 'અલગ દિવસે દરેક 5 કિગ્રા', method: 'ડ્રિપ સિંચાઈ' },
        ],
      },
    },
    productsUsed: [
      { productId: 'org_prom', label: 'Phosphate Rich Organic Manure (PROM)' },
      { productId: 'bf_azotobacter', label: 'Azotobacter' },
      { productId: 'bf_psb', label: 'Phosphate Solubilizing Bacteria (PSB)' },
      { productId: 'mycognx', label: 'MycoGNX (VAM)' },
      { productId: 'ws_126100', label: 'Mono Ammonium Phosphate 12:61:00' },
      { productId: 'ws_191919', label: 'NPK 19:19:19' },
      { productId: 'mic_boron', label: 'GNX Boron 20%' },
      { productId: 'ws_134013', label: 'NPK 13:40:13' },
      { productId: 'ws_005234', label: 'Mono Potassium Phosphate 00:52:34' },
      { productId: 'novel', label: 'GNX Novel' },
      { productId: 'ws_calnit', label: 'Calcium Nitrate Granules' },
      { productId: 'ws_130045', label: 'Potassium Nitrate 13:00:45' },
    ],
    kits: [
      { productId: 'kit_tom_veg', label: 'GNX Tomato PowerGrow Kit' },
      { productId: 'kit_tom_rep', label: 'GNX Tomato FruitSet Pro Kit' },
    ],
  },
  {
    slug: 'pomegranate-grapes',
    name: 'Pomegranate and grapes',
    localName: 'डाळिंब, द्राक्ष / अनार, अंगूर',
    img: 'crop_pomegranate.jpg',
    subtitle: 'Pomegranate and grapes fertilizer schedule and nutrition plan',
    intro:
      'In pomegranate and grapes, the crop cycle starts at pruning. Root activity, new flush, flowering and fruit set each need a different nutrient balance, so the schedule below is counted in days after pruning and given per acre.',
    scheduleTitle: 'Stage-wise schedule (per acre, after pruning)',
    schedule: [
      { stage: 'Pruning', productText: 'Organic Manure / Vermicompost + MycoGNX', quantity: '2–5 kg/plant + 50–100 g/plant', method: 'Ring' },
      { stage: '0–30 days after pruning', productText: '12:61:00 + Liquid Consortia', quantity: '5 kg weekly + 1 L', method: 'Drip' },
      { stage: 'New flush', productText: 'Zinc EDTA, Magnesium Sulphate', quantity: '1 g/L; 5 g/L', method: 'Foliar' },
      { stage: 'Pre-flowering', productText: '13:40:13, then 00:52:34; Boron 20%', quantity: '5 g/L, then 10–15 g/L; 1 g/L', method: 'Foliar' },
      { stage: 'Fruit set', productText: 'GNX Novel; Calcium Nitrate', quantity: '1%; 5 g/L', method: 'Foliar' },
      { stage: 'Fruit development', productText: '13:00:45 / SOP; KMB', quantity: '3–5 kg every 10 days; 1 L', method: 'Drip' },
    ],
    i18n: {
      hi: {
        name: 'अनार और अंगूर',
        subtitle: 'अनार और अंगूर उर्वरक समय-सारणी व पोषण योजना',
        intro:
          'अनार और अंगूर में फसल चक्र छंटाई (प्रूनिंग) से शुरू होता है। जड़ सक्रियता, नई कोपल, फूल और फल लगने के हर चरण में अलग पोषण संतुलन चाहिए, इसलिए नीचे की समय-सारणी छंटाई के बाद दिनों के अनुसार प्रति एकड़ दी गई है।',
        scheduleTitle: 'अवस्था-वार समय-सारणी (प्रति एकड़, छंटाई के बाद)',
        schedule: [
          { stage: 'छंटाई (प्रूनिंग)', productText: 'जैविक खाद / वर्मीकम्पोस्ट + माइको GNX', quantity: '2–5 किग्रा/पौधा + 50–100 ग्राम/पौधा', method: 'थाला (रिंग विधि)' },
          { stage: 'छंटाई के 0–30 दिन बाद', productText: '12:61:00 + लिक्विड कंसोर्शिया', quantity: '5 किग्रा साप्ताहिक + 1 लीटर', method: 'ड्रिप सिंचाई' },
          { stage: 'नई कोपल (फ्लश)', productText: 'ज़िंक EDTA, मैग्नीशियम सल्फेट', quantity: '1 ग्राम/लीटर; 5 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फूल आने से पहले', productText: '13:40:13, फिर 00:52:34; बोरॉन 20%', quantity: '5 ग्राम/लीटर, फिर 10–15 ग्राम/लीटर; 1 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फल लगना (फ्रूट सेट)', productText: 'GNX नोवेल; कैल्शियम नाइट्रेट', quantity: '1%; 5 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फल विकास अवस्था', productText: '13:00:45 / SOP; KMB', quantity: 'हर 10 दिन में 3–5 किग्रा; 1 लीटर', method: 'ड्रिप सिंचाई' },
        ],
      },
      mr: {
        name: 'डाळिंब आणि द्राक्ष',
        subtitle: 'डाळिंब व द्राक्ष खत वेळापत्रक आणि पोषण योजना',
        intro:
          'डाळिंब आणि द्राक्षामध्ये पीक चक्र छाटणीपासून सुरू होते. मुळांची कार्यक्षमता, नवीन फूट, फुलोरा आणि फळधारणा या प्रत्येक टप्प्यासाठी वेगळे अन्नद्रव्य संतुलन आवश्यक असते, म्हणून खालील वेळापत्रक छाटणीनंतरच्या दिवसांनुसार प्रति एकर दिले आहे.',
        scheduleTitle: 'अवस्थानिहाय वेळापत्रक (प्रति एकर, छाटणीनंतर)',
        schedule: [
          { stage: 'छाटणी (बहार धरणे)', productText: 'सेंद्रिय खत / गांडूळ खत + मायको GNX', quantity: '2–5 किलो/झाड + 50–100 ग्रॅम/झाड', method: 'आळे (रिंग पद्धत)' },
          { stage: 'छाटणीनंतर 0–30 दिवस', productText: '12:61:00 + लिक्विड कन्सोर्शिया', quantity: '5 किलो साप्ताहिक + 1 लिटर', method: 'ठिबक सिंचन' },
          { stage: 'नवीन फूट', productText: 'झिंक EDTA, मॅग्नेशियम सल्फेट', quantity: '1 ग्रॅम/लिटर; 5 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: 'फुलोऱ्यापूर्वी', productText: '13:40:13, नंतर 00:52:34; बोरॉन 20%', quantity: '5 ग्रॅम/लिटर, नंतर 10–15 ग्रॅम/लिटर; 1 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: 'फळधारणा (फ्रूट सेट)', productText: 'GNX नोव्हेल; कॅल्शियम नायट्रेट', quantity: '1%; 5 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: 'फळ विकास अवस्था', productText: '13:00:45 / SOP; KMB', quantity: 'दर 10 दिवसांनी 3–5 किलो; 1 लिटर', method: 'ठिबक सिंचन' },
        ],
      },
      gu: {
        name: 'દાડમ અને દ્રાક્ષ',
        subtitle: 'દાડમ અને દ્રાક્ષ ખાતર સમયપત્રક અને પોષણ યોજના',
        intro:
          'દાડમ અને દ્રાક્ષમાં પાક ચક્ર છંટણી (પ્રુનિંગ) થી શરૂ થાય છે. મૂળની સક્રિયતા, નવી કૂંપળ, ફૂલ અને ફળ બેસવાના દરેક તબક્કે અલગ પોષક સંતુલન જરૂરી છે, તેથી નીચેનું સમયપત્રક છંટણી પછીના દિવસો મુજબ પ્રતિ એકર આપ્યું છે.',
        scheduleTitle: 'તબક્કાવાર સમયપત્રક (પ્રતિ એકર, છંટણી પછી)',
        schedule: [
          { stage: 'છંટણી (પ્રુનિંગ)', productText: 'સેન્દ્રિય ખાતર / વર્મીકમ્પોસ્ટ + માયકો GNX', quantity: '2–5 કિગ્રા/છોડ + 50–100 ગ્રામ/છોડ', method: 'રિંગ પદ્ધતિ' },
          { stage: 'છંટણીના 0–30 દિવસ પછી', productText: '12:61:00 + લિક્વિડ કન્સોર્શિયા', quantity: '5 કિગ્રા સાપ્તાહિક + 1 લિટર', method: 'ડ્રિપ સિંચાઈ' },
          { stage: 'નવી કૂંપળ', productText: 'ઝિંક EDTA, મેગ્નેશિયમ સલ્ફેટ', quantity: '1 ગ્રામ/લિટર; 5 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ફૂલ પહેલાં', productText: '13:40:13, પછી 00:52:34; બોરોન 20%', quantity: '5 ગ્રામ/લિટર, પછી 10–15 ગ્રામ/લિટર; 1 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ફળ બેસવાની અવસ્થા', productText: 'GNX નોવેલ; કેલ્શિયમ નાઇટ્રેટ', quantity: '1%; 5 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ફળ વિકાસ અવસ્થા', productText: '13:00:45 / SOP; KMB', quantity: 'દર 10 દિવસે 3–5 કિગ્રા; 1 લિટર', method: 'ડ્રિપ સિંચાઈ' },
        ],
      },
    },
    productsUsed: [
      { productId: 'mycognx', label: 'MycoGNX (VAM)' },
      { productId: 'bf_consortia', label: 'Liquid Consortia' },
      { productId: 'ws_126100', label: 'Mono Ammonium Phosphate 12:61:00' },
      { productId: 'mic_mag', label: 'Magnesium Sulphate (MgSO₄)' },
      { productId: 'ws_zincchel', label: 'Zinc Chelated (EDTA 12%)' },
      { productId: 'mic_boron', label: 'GNX Boron 20%' },
      { productId: 'ws_134013', label: 'NPK 13:40:13' },
      { productId: 'ws_005234', label: 'Mono Potassium Phosphate 00:52:34' },
      { productId: 'ws_calnit', label: 'Calcium Nitrate Granules' },
      { productId: 'novel', label: 'GNX Novel' },
      { productId: 'ws_130045', label: 'Potassium Nitrate 13:00:45' },
      { productId: 'bf_kmb', label: 'Potassium Mobilizing Biofertilizer (KMB)' },
      { productId: 'ws_000050', label: 'SOP 00:00:50 (Sulphate of Potash)' },
    ],
    kits: [
      { productId: 'kit_fruit_booster', label: 'Universal Fruit Booster Bio Kit' },
    ],
  },
  {
    slug: 'onion',
    name: 'Onion',
    localName: 'कांदा / प्याज',
    img: 'crop_vegetables.jpg',
    subtitle: 'Onion fertilizer schedule and nutrition plan',
    intro:
      'Onion has a short, shallow root system, so nutrients must be close to the roots and given in time. Sulphur and potash decide bulb size, colour and storage life.',
    scheduleTitle: 'Stage-wise schedule (per acre)',
    schedule: [
      { stage: 'Before transplanting', productText: 'Vermicompost + PDM + Zinc Sulphate', quantity: '1 t + 50 kg + 10 kg', method: 'Basal' },
      { stage: 'Transplanting', productText: 'Azotobacter + PSB', quantity: '100 ml each in 10 L', method: 'Root dip' },
      { stage: '15–30 days', productText: '19:19:19', quantity: '3 g/L', method: 'Foliar' },
      { stage: '30, 45, 60 days', productText: 'GNX Novel', quantity: '1%', method: 'Foliar' },
      { stage: 'Bulb development', productText: 'Potassium Sulphate (SOP 00:00:50)', quantity: '5 g/L or 3–5 kg drip', method: 'Foliar / drip' },
    ],
    i18n: {
      hi: {
        name: 'प्याज',
        subtitle: 'प्याज उर्वरक समय-सारणी और पोषण योजना',
        intro:
          'प्याज की जड़ें छोटी और उथली होती हैं, इसलिए पोषक तत्व जड़ों के पास और सही समय पर मिलने चाहिए। सल्फर और पोटाश कंद का आकार, रंग और भंडारण क्षमता तय करते हैं।',
        scheduleTitle: 'अवस्था-वार समय-सारणी (प्रति एकड़)',
        schedule: [
          { stage: 'रोपाई से पहले', productText: 'वर्मीकम्पोस्ट + PDM + जिंक सल्फेट', quantity: '1 टन + 50 किग्रा + 10 किग्रा', method: 'बेसल (जमीन में)' },
          { stage: 'रोपाई के समय', productText: 'एज़ोटोबैक्टर + PSB', quantity: '10 लीटर पानी में 100–100 मिली', method: 'जड़ उपचार (रूट डिप)' },
          { stage: '15–30 दिन', productText: '19:19:19', quantity: '3 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: '30, 45, 60 दिन', productText: 'GNX नोवेल', quantity: '1%', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'कंद विकास अवस्था', productText: 'पोटैशियम सल्फेट (SOP 00:00:50)', quantity: '5 ग्राम/लीटर या 3–5 किग्रा ड्रिप', method: 'फोलियर / ड्रिप' },
        ],
      },
      mr: {
        name: 'कांदा',
        subtitle: 'कांदा खत वेळापत्रक आणि पोषण योजना',
        intro:
          'कांद्याची मुळे आखूड आणि उथळ असतात, त्यामुळे अन्नद्रव्ये मुळांजवळ आणि वेळेवर मिळणे आवश्यक आहे. गंधक (सल्फर) आणि पालाश कांद्याचा आकार, रंग आणि साठवण क्षमता ठरवतात.',
        scheduleTitle: 'अवस्थानिहाय वेळापत्रक (प्रति एकर)',
        schedule: [
          { stage: 'पुनर्लागवडीपूर्वी', productText: 'गांडूळ खत + PDM + झिंक सल्फेट', quantity: '1 टन + 50 किलो + 10 किलो', method: 'बेसल (जमिनीत)' },
          { stage: 'पुनर्लागवड', productText: 'अ‍ॅझोटोबॅक्टर + PSB', quantity: '10 लिटर पाण्यात प्रत्येकी 100 मिली', method: 'मूळ प्रक्रिया (रूट डिप)' },
          { stage: '15–30 दिवस', productText: '19:19:19', quantity: '3 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: '30, 45, 60 दिवस', productText: 'GNX नोव्हेल', quantity: '1%', method: 'फवारणी (फोलिअर)' },
          { stage: 'कांदा पोसण्याची अवस्था', productText: 'पोटॅशियम सल्फेट (SOP 00:00:50)', quantity: '5 ग्रॅम/लिटर किंवा 3–5 किलो ठिबक', method: 'फवारणी / ठिबक' },
        ],
      },
      gu: {
        name: 'ડુંગળી',
        subtitle: 'ડુંગળી ખાતર સમયપત્રક અને પોષણ યોજના',
        intro:
          'ડુંગળીના મૂળ ટૂંકા અને છીછરા હોય છે, તેથી પોષક તત્વો મૂળ પાસે અને સમયસર મળવા જરૂરી છે. સલ્ફર અને પોટાશ ગાંઠિયાનું કદ, રંગ અને સંગ્રહ શક્તિ નક્કી કરે છે.',
        scheduleTitle: 'તબક્કાવાર સમયપત્રક (પ્રતિ એકર)',
        schedule: [
          { stage: 'ફેરરોપણી પહેલાં', productText: 'વર્મીકમ્પોસ્ટ + PDM + ઝિંક સલ્ફેટ', quantity: '1 ટન + 50 કિગ્રા + 10 કિગ્રા', method: 'બેસલ (જમીનમાં)' },
          { stage: 'ફેરરોપણી સમયે', productText: 'એઝોટોબેક્ટર + PSB', quantity: '10 લિટર પાણીમાં દરેક 100 મિલી', method: 'મૂળ બોળવા (રૂટ ડિપ)' },
          { stage: '15–30 દિવસ', productText: '19:19:19', quantity: '3 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: '30, 45, 60 દિવસ', productText: 'GNX નોવેલ', quantity: '1%', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ગાંઠિયા વિકાસ અવસ્થા', productText: 'પોટેશિયમ સલ્ફેટ (SOP 00:00:50)', quantity: '5 ગ્રામ/લિટર અથવા 3–5 કિગ્રા ડ્રિપ', method: 'ફોલિયર / ડ્રિપ' },
        ],
      },
    },
    productsUsed: [
      { productId: 'mic_znmono', label: 'Zinc Sulphate Monohydrate (Zn 33%)' },
      { productId: 'org_pdm', label: 'Potash Derived from Molasses (PDM)' },
      { productId: 'bf_azotobacter', label: 'Azotobacter' },
      { productId: 'bf_psb', label: 'Phosphate Solubilizing Bacteria (PSB)' },
      { productId: 'ws_191919', label: 'NPK 19:19:19' },
      { productId: 'novel', label: 'GNX Novel' },
      { productId: 'ws_000050', label: 'SOP 00:00:50 (Sulphate of Potash)' },
    ],
  },
  {
    slug: 'cotton',
    name: 'Cotton',
    localName: 'कापूस / कपास',
    img: 'bg_field.jpg',
    subtitle: 'Cotton fertilizer schedule and nutrition plan',
    intro:
      'Cotton needs a good start from seed treatment, then magnesium and boron at square formation and flowering, and potash during boll development to reduce shedding and improve boll weight.',
    scheduleTitle: 'Stage-wise schedule (per acre)',
    schedule: [
      { stage: 'Sowing', productText: 'Azotobacter + PSB (or Carrier Consortia)', quantity: '10 ml (g) per kg seed', method: 'Seed treatment' },
      { stage: 'Sowing', productText: 'MycoGNX + PROM', quantity: '4 kg + 100 kg', method: 'In furrow' },
      { stage: '30–45 days', productText: '19:19:19; Magnesium Sulphate', quantity: '3 g/L; 5 g/L', method: 'Foliar' },
      { stage: 'Square formation', productText: '13:40:13; GNX Novel', quantity: '5 g/L; 1%', method: 'Foliar' },
      { stage: 'Flowering', productText: 'Boron 20%', quantity: '1–1.5 g/L', method: 'Foliar' },
      { stage: 'Boll development', productText: '13:00:45', quantity: '10–15 g/L, 2 sprays', method: 'Foliar' },
    ],
    i18n: {
      hi: {
        name: 'कपास',
        subtitle: 'कपास उर्वरक समय-सारणी और पोषण योजना',
        intro:
          'कपास को बीजोपचार से मज़बूत शुरुआत, फिर कलियाँ व फूल बनते समय मैग्नीशियम व बोरॉन, और टिंडे विकसित होते समय पोटाश की आवश्यकता होती है ताकि फूल-टिंडे गिरना कम हो और टिंडे का वज़न बढ़े।',
        scheduleTitle: 'अवस्था-वार समय-सारणी (प्रति एकड़)',
        schedule: [
          { stage: 'बुवाई', productText: 'एज़ोटोबैक्टर + PSB (या कैरियर कंसोर्शिया)', quantity: '10 मिली (ग्राम) प्रति किग्रा बीज', method: 'बीजोपचार' },
          { stage: 'बुवाई', productText: 'माइको GNX + PROM', quantity: '4 किग्रा + 100 किग्रा', method: 'कूड़ (फरो) में' },
          { stage: '30–45 दिन', productText: '19:19:19; मैग्नीशियम सल्फेट', quantity: '3 ग्राम/लीटर; 5 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'कली बनना (स्क्वेयर अवस्था)', productText: '13:40:13; GNX नोवेल', quantity: '5 ग्राम/लीटर; 1%', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फूल अवस्था', productText: 'बोरॉन 20%', quantity: '1–1.5 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'टिंडा विकास अवस्था', productText: '13:00:45', quantity: '10–15 ग्राम/लीटर, 2 छिड़काव', method: 'पर्णीय छिड़काव (फोलियर)' },
        ],
      },
      mr: {
        name: 'कापूस',
        subtitle: 'कापूस खत वेळापत्रक आणि पोषण योजना',
        intro:
          'कापसाला बीजप्रक्रियेने चांगली सुरुवात, पाते व फुलोरा अवस्थेत मॅग्नेशियम व बोरॉन आणि बोंडे पोसताना पालाश आवश्यक असते, ज्यामुळे पातेगळ कमी होते व बोंडाचे वजन वाढते.',
        scheduleTitle: 'अवस्थानिहाय वेळापत्रक (प्रति एकर)',
        schedule: [
          { stage: 'पेरणी', productText: 'अ‍ॅझोटोबॅक्टर + PSB (किंवा कॅरिअर कन्सोर्शिया)', quantity: '10 मिली (ग्रॅम) प्रति किलो बियाणे', method: 'बीजप्रक्रिया' },
          { stage: 'पेरणी', productText: 'मायको GNX + PROM', quantity: '4 किलो + 100 किलो', method: 'सरीत (फरोमध्ये)' },
          { stage: '30–45 दिवस', productText: '19:19:19; मॅग्नेशियम सल्फेट', quantity: '3 ग्रॅम/लिटर; 5 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: 'पाते लागण्याची अवस्था', productText: '13:40:13; GNX नोव्हेल', quantity: '5 ग्रॅम/लिटर; 1%', method: 'फवारणी (फोलिअर)' },
          { stage: 'फुलोरा अवस्था', productText: 'बोरॉन 20%', quantity: '1–1.5 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: 'बोंडे विकास अवस्था', productText: '13:00:45', quantity: '10–15 ग्रॅम/लिटर, 2 फवारण्या', method: 'फवारणी (फोलिअर)' },
        ],
      },
      gu: {
        name: 'કપાસ',
        subtitle: 'કપાસ ખાતર સમયપત્રક અને પોષણ યોજના',
        intro:
          'કપાસને બીજ માવજતથી સારી શરૂઆત, ભમરી અને ફૂલ અવસ્થામાં મેગ્નેશિયમ તથા બોરોન, અને ઝીંડવા વિકાસ સમયે પોટાશની જરૂર હોય છે જેથી ખરણ ઘટે અને ઝીંડવાનું વજન વધે.',
        scheduleTitle: 'તબક્કાવાર સમયપત્રક (પ્રતિ એકર)',
        schedule: [
          { stage: 'વાવણી', productText: 'એઝોટોબેક્ટર + PSB (અથવા કૅરિયર કન્સોર્શિયા)', quantity: '10 મિલી (ગ્રામ) પ્રતિ કિગ્રા બીજ', method: 'બીજ માવજત' },
          { stage: 'વાવણી', productText: 'માયકો GNX + PROM', quantity: '4 કિગ્રા + 100 કિગ્રા', method: 'ચાસમાં' },
          { stage: '30–45 દિવસ', productText: '19:19:19; મેગ્નેશિયમ સલ્ફેટ', quantity: '3 ગ્રામ/લિટર; 5 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ભમરી અવસ્થા', productText: '13:40:13; GNX નોવેલ', quantity: '5 ગ્રામ/લિટર; 1%', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ફૂલ અવસ્થા', productText: 'બોરોન 20%', quantity: '1–1.5 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ઝીંડવા વિકાસ અવસ્થા', productText: '13:00:45', quantity: '10–15 ગ્રામ/લિટર, 2 છંટકાવ', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
        ],
      },
    },
    productsUsed: [
      { productId: 'bf_carrier_consortia', label: 'Carrier Based Consortia' },
      { productId: 'bf_azotobacter', label: 'Azotobacter' },
      { productId: 'bf_psb', label: 'Phosphate Solubilizing Bacteria (PSB)' },
      { productId: 'mycognx', label: 'MycoGNX (VAM)' },
      { productId: 'org_prom', label: 'Phosphate Rich Organic Manure (PROM)' },
      { productId: 'mic_mag', label: 'Magnesium Sulphate (MgSO₄)' },
      { productId: 'ws_191919', label: 'NPK 19:19:19' },
      { productId: 'ws_134013', label: 'NPK 13:40:13' },
      { productId: 'novel', label: 'GNX Novel' },
      { productId: 'mic_boron', label: 'GNX Boron 20%' },
      { productId: 'ws_130045', label: 'Potassium Nitrate 13:00:45' },
    ],
  },
  {
    slug: 'soybean',
    name: 'Soybean',
    localName: 'सोयाबीन',
    img: 'bg_planting.jpg',
    subtitle: 'Soybean fertilizer schedule and nutrition plan',
    intro:
      'Soybean fixes its own nitrogen when its roots are treated with Rhizobium, so the plan focuses on seed treatment, phosphorus for root and nodule growth, and sprays at flowering and pod filling.',
    scheduleTitle: 'Stage-wise schedule (per acre)',
    schedule: [
      { stage: 'Sowing', productText: 'Rhizobium + PSB', quantity: '10 ml each per kg seed (300 ml each for 30 kg seed)', method: 'Seed treatment' },
      { stage: 'Sowing', productText: 'PROM + Zinc Sulphate', quantity: '100 kg + 10 kg', method: 'Basal' },
      { stage: '25–35 days', productText: '19:19:19', quantity: '3 g/L', method: 'Foliar' },
      { stage: 'Flowering', productText: '00:52:34 (10–15 g/L) or 13:40:13 (5 g/L)', quantity: 'As shown', method: 'Foliar' },
      { stage: 'Pod filling', productText: 'GNX Novel', quantity: '1%', method: 'Foliar' },
    ],
    i18n: {
      hi: {
        name: 'सोयाबीन',
        subtitle: 'सोयाबीन उर्वरक समय-सारणी और पोषण योजना',
        intro:
          'राइज़ोबियम से बीजोपचार करने पर सोयाबीन स्वयं नाइट्रोजन स्थिरीकरण करता है, इसलिए इस योजना में बीजोपचार, जड़ व ग्रंथि विकास के लिए फॉस्फोरस और फूल व फली भराव पर छिड़काव पर ध्यान दिया गया है।',
        scheduleTitle: 'अवस्था-वार समय-सारणी (प्रति एकड़)',
        schedule: [
          { stage: 'बुवाई', productText: 'राइज़ोबियम + PSB', quantity: '10 मिली प्रत्येक प्रति किग्रा बीज (30 किग्रा बीज हेतु 300 मिली प्रत्येक)', method: 'बीजोपचार' },
          { stage: 'बुवाई', productText: 'PROM + जिंक सल्फेट', quantity: '100 किग्रा + 10 किग्रा', method: 'बेसल (जमीन में)' },
          { stage: '25–35 दिन', productText: '19:19:19', quantity: '3 ग्राम/लीटर', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फूल अवस्था', productText: '00:52:34 (10–15 ग्राम/लीटर) या 13:40:13 (5 ग्राम/लीटर)', quantity: 'निर्देशानुसार', method: 'पर्णीय छिड़काव (फोलियर)' },
          { stage: 'फली भराव अवस्था', productText: 'GNX नोवेल', quantity: '1%', method: 'पर्णीय छिड़काव (फोलियर)' },
        ],
      },
      mr: {
        name: 'सोयाबीन',
        subtitle: 'सोयाबीन खत वेळापत्रक आणि पोषण योजना',
        intro:
          'रायझोबियम बीजप्रक्रियेमुळे सोयाबीन स्वतः नत्र स्थिरीकरण करते, त्यामुळे या योजनेत बीजप्रक्रिया, मुळे व गाठींच्या वाढीसाठी स्फुरद आणि फुलोरा व शेंगा भरण्याच्या अवस्थेत फवारणीवर भर दिला आहे.',
        scheduleTitle: 'अवस्थानिहाय वेळापत्रक (प्रति एकर)',
        schedule: [
          { stage: 'पेरणी', productText: 'रायझोबियम + PSB', quantity: '10 मिली प्रत्येकी प्रति किलो बियाणे (30 किलोसाठी प्रत्येकी 300 मिली)', method: 'बीजप्रक्रिया' },
          { stage: 'पेरणी', productText: 'PROM + झिंक सल्फेट', quantity: '100 किलो + 10 किलो', method: 'बेसल (जमिनीत)' },
          { stage: '25–35 दिवस', productText: '19:19:19', quantity: '3 ग्रॅम/लिटर', method: 'फवारणी (फोलिअर)' },
          { stage: 'फुलोरा अवस्था', productText: '00:52:34 (10–15 ग्रॅम/लिटर) किंवा 13:40:13 (5 ग्रॅम/लिटर)', quantity: 'दाखविल्याप्रमाणे', method: 'फवारणी (फोलिअर)' },
          { stage: 'शेंगा भरण्याची अवस्था', productText: 'GNX नोव्हेल', quantity: '1%', method: 'फवारणी (फोलिअर)' },
        ],
      },
      gu: {
        name: 'સોયાબીન',
        subtitle: 'સોયાબીન ખાતર સમયપત્રક અને પોષણ યોજના',
        intro:
          'રાઇઝોબિયમથી બીજ માવજત કરવાથી સોયાબીન પોતે નાઇટ્રોજન સ્થિર કરે છે, તેથી આ યોજનામાં બીજ માવજત, મૂળ અને ગાંઠના વિકાસ માટે ફોસ્ફરસ તથા ફૂલ અને શિંગો ભરાતી વખતે છંટકાવ પર ભાર મૂકવામાં આવ્યો છે.',
        scheduleTitle: 'તબક્કાવાર સમયપત્રક (પ્રતિ એકર)',
        schedule: [
          { stage: 'વાવણી', productText: 'રાઇઝોબિયમ + PSB', quantity: '10 મિલી દરેક પ્રતિ કિગ્રા બીજ (30 કિગ્રા બીજ માટે 300 મિલી દરેક)', method: 'બીજ માવજત' },
          { stage: 'વાવણી', productText: 'PROM + ઝિંક સલ્ફેટ', quantity: '100 કિગ્રા + 10 કિગ્રા', method: 'બેસલ (જમીનમાં)' },
          { stage: '25–35 દિવસ', productText: '19:19:19', quantity: '3 ગ્રામ/લિટર', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'ફૂલ અવસ્થા', productText: '00:52:34 (10–15 ગ્રામ/લિટર) અથવા 13:40:13 (5 ગ્રામ/લિટર)', quantity: 'દર્શાવ્યા મુજબ', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
          { stage: 'શિંગો ભરાવાની અવસ્થા', productText: 'GNX નોવેલ', quantity: '1%', method: 'પર્ણ છંટકાવ (ફોલિયર)' },
        ],
      },
    },
    productsUsed: [
      { productId: 'bf_rhizobium', label: 'Rhizobium' },
      { productId: 'bf_psb', label: 'Phosphate Solubilizing Bacteria (PSB)' },
      { productId: 'mic_znmono', label: 'Zinc Sulphate Monohydrate (Zn 33%)' },
      { productId: 'org_prom', label: 'Phosphate Rich Organic Manure (PROM)' },
      { productId: 'ws_191919', label: 'NPK 19:19:19' },
      { productId: 'ws_134013', label: 'NPK 13:40:13' },
      { productId: 'ws_005234', label: 'Mono Potassium Phosphate 00:52:34' },
      { productId: 'novel', label: 'GNX Novel' },
    ],
  },
];

export function getCropGuide(slug: string): CropGuide | undefined {
  return CROP_GUIDES.find(c => c.slug === slug);
}

export function localizeCropGuide(guide: CropGuide, lang: Lang): CropGuideLocale {
  if (lang !== 'en' && guide.i18n?.[lang]) {
    return guide.i18n[lang]!;
  }
  return {
    name: guide.name,
    subtitle: guide.subtitle,
    intro: guide.intro,
    scheduleTitle: guide.scheduleTitle,
    schedule: guide.schedule,
  };
}

export function localizeCropGuideFaq(faq: CropGuideFaq, lang: Lang): { q: string; a: string } {
  if (lang !== 'en' && faq.i18n?.[lang]) {
    return faq.i18n[lang]!;
  }
  return { q: faq.q, a: faq.a };
}

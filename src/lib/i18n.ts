import type { Lang, Product } from '@/types';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'mr', label: 'मराठी' },
  { code: 'gu', label: 'ગુજરાતી' },
];

export const GNX_PHONE = '919076417777';
export const GNX_PHONE_DISPLAY = '+91 90764 17777';
export const GNX_WA_DEFAULT_URL =
  `https://wa.me/${GNX_PHONE}?text=Hi%20GNX%20Biochem%2C%20I%20need%20help%20with%20my%20crop%20%5BWEB%5D`;
export function gnxWaProductUrl(name: string): string {
  return `https://wa.me/${GNX_PHONE}?text=${encodeURIComponent(
    `Hi GNX Biochem, I want to know about ${name} [WEB]`
  )}`;
}
export const GNX_EMAIL = 'info@gnxbiochem.com';
export const GNX_ADDRESS =
  '2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai 410208';

export interface GnxLocation {
  type: 'hq' | 'mf' | 'br' | 'wh';
  city: string;
  name: string;
  addr: string;
}

export const GNX_LOCATIONS: GnxLocation[] = [
  { type: 'hq', city: 'Taloja, Navi Mumbai', name: 'GNX Agro Biochem Pvt. Ltd.', addr: '2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai 410208, Maharashtra' },
  { type: 'br', city: 'Satara', name: 'Sahyadri Mahila Krushi Udyog Bahuuddeshiya Seva Sahkari Sanstha', addr: 'Gate No. 214, At Varye, Post Panmalewadi, Tal. & Dist. Satara 415015' },
  { type: 'wh', city: 'Jejuri, Pune', name: 'VTC 3PL Services', addr: 'Gat No. 1191/5-80, A/p Yamai Shivari, Pune Jejuri Road, near Yamai Mata Mandir, Tal. Purandar, Dist. Pune 412301' },
  { type: 'wh', city: 'Fursungi, Pune', name: 'VTC 3PL Services Ltd.', addr: 'S. No. 164, Shrinath Warehousing Co., Fursungi, Tal. Haveli, Dist. Pune 412308' },
  { type: 'br', city: 'Akola', name: 'SK Agricare', addr: 'Plot No. N/71, Akola Growth Centre, Akola 444104, Maharashtra' },
];

export const GNX_PARTNERS = [
  { id: 'amazon', name: 'Amazon', url: 'https://www.amazon.in/s?k=GNX+Biochem' },
  { id: 'flipkart', name: 'Flipkart', url: 'https://www.flipkart.com/search?q=GNX+Biochem' },
  { id: 'jiomart', name: 'JioMart', url: 'https://www.jiomart.com/search/GNX%20Biochem' },
  { id: 'gem', name: 'GeM (Government e-Marketplace)', url: 'https://gem.gov.in/' },
  { id: 'maidc', name: 'MAIDC', url: 'https://www.maidcmumbai.com/' },
  { id: 'ebay', name: 'eBay', url: 'https://www.ebay.com/sch/i.html?_nkw=GNX+Biochem' },
];

export const AMAZON_ASINS: Record<string, string> = {
  ws_zincchel: 'B0FR469MMH',
  bf_consortia: 'B0G4VWL11B',
  bf_acetobacter: 'B0G58CBB1K',
  ws_126100: 'B0HH9SDT1K',
  bio_sanjivani: 'B0HB5CV6W5',
  gold: 'B0H8TFR634',
};

export const CATS = [
  { id: 'bio-stimulant', img: 'novel.jpg',        i18n: ['Organic Liquid Nutrient', 'जैविक तरल पोषक', 'सेंद्रिय द्रवरूप पोषक', 'ઓર્ગેનિક લિક્વિડ ન્યુટ્રિઅન્ટ'] },
  { id: 'mycorrhiza',    img: 'mycognx.jpg',      i18n: ['Mycorrhiza', 'माइकोराइज़ा', 'मायकोरायझा', 'માઇકોરાઇઝા'] },
  { id: 'water-soluble', img: 'ws_npk191919.jpg', i18n: ['Water Soluble Fertilizers', 'जल-घुलनशील उर्वरक', 'विद्राव्य खते', 'પાણીમાં દ્રાવ્ય ખાતર'] },
  { id: 'bio-fertilizer',img: 'bf_h.jpg',         i18n: ['Bio-fertilizers', 'जैव उर्वरक', 'जैविक खते', 'જૈવિક ખાતર'] },
  { id: 'kit',           img: 'kit_tom_rep.jpg',  i18n: ['Crop Kits', 'फसल किट', 'पीक किट', 'પાક કિટ'] },
  { id: 'sulphate',      img: 'mic_znhepta.jpg',  i18n: ['Sulphates', 'सल्फेट', 'सल्फेट', 'સલ્ફેટ'] },
  { id: 'organic',       img: 'org_manure.jpg',   i18n: ['Organic Fertilizers', 'जैविक खाद', 'सेंद्रिय खते', 'સેન્દ્રિય ખાતર'] },
];

export const CROPS = [
  { id: 'Sugarcane',   img: 'crop_sugarcane.jpg',   i18n: ['Sugarcane', 'गन्ना', 'ऊस', 'શેરડી'] },
  { id: 'Grapes',      img: 'crop_grapes.jpg',      i18n: ['Grapes', 'अंगूर', 'द्राक्ष', 'દ્રાક્ષ'] },
  { id: 'Pomegranate', img: 'crop_pomegranate.jpg', i18n: ['Pomegranate', 'अनार', 'डाळिंब', 'દાડમ'] },
  { id: 'Banana',      img: 'crop_banana.jpg',      i18n: ['Banana', 'केला', 'केळी', 'કેળાં'] },
  { id: 'Tomato',      img: 'crop_tomato.jpg',      i18n: ['Tomato', 'टमाटर', 'टोमॅटो', 'ટામેટાં'] },
  { id: 'Vegetables',  img: 'crop_vegetables.jpg',  i18n: ['Vegetables', 'सब्ज़ियाँ', 'भाजीपाला', 'શાકભાજી'] },
  { id: 'Turmeric',    img: 'crop_turmeric.jpg',    i18n: ['Turmeric', 'हल्दी', 'हळद', 'હળદર'] },
  { id: 'Maize',       img: 'bg_field.jpg',         i18n: ['Maize', 'मक्का', 'मका', 'મકાઈ'] },
  { id: 'Pulses',      img: 'bg_field.jpg',         i18n: ['Pulses', 'दालें', 'कडधान्ये', 'કઠોળ'] },
  { id: 'All crops',   img: 'bg_field.jpg',         i18n: ['All crops', 'सभी फसलें', 'सर्व पिके', 'બધા પાકો'] },
];

export const SEASONS = [
  { id: 'Kharif', i18n: ['Kharif (Jun–Oct)', 'खरीफ (जून–अक्टूबर)', 'खरीप (जून–ऑक्टो)', 'ખરીફ (જૂન–ઓક્ટો)'] },
  { id: 'Rabi',   i18n: ['Rabi (Oct–Mar)', 'रबी (अक्टूबर–मार्च)', 'रब्बी (ऑक्टो–मार्च)', 'રવી (ઓક્ટો–માર્ચ)'] },
  { id: 'Summer', i18n: ['Summer / Zaid (Mar–Jun)', 'ग्रीष्म / ज़ायद (मार्च–जून)', 'उन्हाळी / झायद (मार्च–जून)', 'ઉનાળુ / ઝાયદ (માર્ચ–જૂન)'] },
];

export const PROBLEMS = [
  {
    key: 'fruit-drop', query: 'flower fruit drop फूल फल गिरना फूलगळ फळगळ',
    ids: ['novel', 'mic_boron', 'ws_005234', 'kit_fruit_booster', 'kit_tom_rep', 'kit_veg_rep'],
    tag: ['Flowering', 'फूल अवस्था', 'फुलोरा अवस्था', 'ફૂલ અવસ્થા'],
    title: ['Flower & Fruit Drop', 'फूल और फल गिरना', 'फूलगळ व फळगळ', 'ફૂલ અને ફળ ખરવું'],
    desc: ['Hold flowers, improve pollination & increase fruit set.', 'फूल टिकाएँ, परागण बढ़ाएँ और फल लगना सुधारें।', 'फुले टिकवा, परागीभवन वाढवा आणि फळधारणा सुधारा.', 'ફૂલો ટકાવો, પરાગનયન વધારો અને ફળ બંધાવા સુધારો.'],
  },
  {
    key: 'yellowing', query: 'yellowing deficiency पत्ते पीले पाने पिवळी',
    ids: ['mic_fer', 'mic_mag', 'ws_zincchel', 'bf_zsb', 'mic_znhepta', 'mic_znmono'],
    tag: ['Deficiency', 'पोषक कमी', 'अन्नद्रव्य कमतरता', 'પોષક ઉણપ'],
    title: ['Yellowing Leaves', 'पत्ते पीले पड़ना', 'पाने पिवळी पडणे', 'પાંદડાં પીળા પડવા'],
    desc: ['Fix iron, magnesium & zinc deficiency fast for lush green crops.', 'आयरन, मैग्नीशियम व जिंक की कमी जल्दी दूर करें।', 'लोह, मॅग्नेशियम व झिंकची कमतरता झटपट दूर करा.', 'લોહ, મેગ્નેશિયમ અને ઝિંકની ઉણપ ઝડપથી દૂર કરો.'],
  },
  {
    key: 'weak-roots', query: 'root rooting जड़ें मुळे મૂળ',
    ids: ['mycognx', 'gold', 'ws_134013', 'ws_126100', 'kit_tom_veg', 'kit_cane_veg', 'kit_turm_veg', 'kit_veg_veg'],
    tag: ['Early Stage', 'शुरुआती अवस्था', 'सुरुवातीची अवस्था', 'શરૂઆતનો તબક્કો'],
    title: ['Weak Roots & Slow Start', 'कमज़ोर जड़ें व धीमी बढ़वार', 'कमकुवत मुळे व मंद वाढ', 'નબળા મૂળ અને ધીમો વિકાસ'],
    desc: ['Build deep white roots and strong early tillering.', 'गहरी सफेद जड़ें और मज़बूत शुरुआती बढ़वार पाएँ।', 'खोल पांढरी मुळे आणि मजबूत फुटवा मिळवा.', 'ઊંડા સફેદ મૂળ અને મજબૂત શરૂઆતનો વિકાસ મેળવો.'],
  },
  {
    key: 'soil-health', query: 'soil biology organic मिट्टी माती માટી',
    ids: ['bf_consortia', 'bf_carrier_consortia', 'bio_sanjivani', 'bf_psb', 'bf_kmb', 'bf_azotobacter', 'org_manure'],
    tag: ['Living Soil', 'जीवंत मिट्टी', 'जिवंत माती', 'જીવંત માટી'],
    title: ['Hard / Tired Soil', 'सख़्त और थकी मिट्टी', 'कडक व थकलेली जमीन', 'કડક અને થાકેલી જમીન'],
    desc: ['Restore soil microbes and cut chemical fertilizer bills.', 'मिट्टी के जीवाणु बढ़ाएँ और रासायनिक खाद खर्च घटाएँ।', 'मातीतील जिवाणू वाढवा आणि रासायनिक खत खर्च कमी करा.', 'માટીના જીવાણુ વધારો અને રાસાયણિક ખાતર ખર્ચ ઘટાડો.'],
  },
  {
    key: 'fruit-size', query: 'size weight sweetness आकार वजन चमक',
    ids: ['ws_130045', 'ws_000050', 'ws_calnit', 'novel', 'kit_cane_rep', 'kit_turm_rep'],
    tag: ['Harvest Quality', 'उपज गुणवत्ता', 'काढणी गुणवत्ता', 'ઉપજ ગુણવત્તા'],
    title: ['Size, Weight & Shine', 'फल का आकार, वज़न व चमक', 'फळांचा आकार, वजन व चमक', 'ફળનું કદ, વજન અને ચમક'],
    desc: ['Better fruit weight, sweetness, firmness & market price.', 'बेहतर वज़न, मिठास, सख़्ती और मंडी में ज़्यादा दाम।', 'चांगले वजन, गोडी, टिकाऊपणा आणि बाजारात चांगला दर.', 'વધુ વજન, મીઠાશ, ટકાઉપણું અને બજારમાં સારો ભાવ.'],
  },
];

export const FORM_I18N: Record<string, string[]> = {
  liquid:          ['Liquid', 'तरल', 'द्रवरूप', 'પ્રવાહી'],
  powder:          ['Powder', 'पाउडर', 'भुकटी', 'પાવડર'],
  crystals:        ['Crystals', 'क्रिस्टल', 'स्फटिक', 'સ્ફટિક'],
  cryst_powder:    ['Crystalline powder', 'क्रिस्टलीय पाउडर', 'स्फटिकमय भुकटी', 'સ્ફટિકમય પાવડર'],
  granules:        ['Granules', 'दानेदार', 'दाणेदार', 'દાણાદાર'],
  ws_powder:       ['Water-soluble powder', 'जल-घुलनशील पाउडर', 'विद्राव्य भुकटी', 'દ્રાવ્ય પાવડર'],
  powder_granules: ['Powder / granules', 'पाउडर / दाने', 'भुकटी / दाणेदार', 'પાવડર / દાણા'],
  carrier_powder:  ['Powder (carrier-based)', 'पाउडर (कैरियर-आधारित)', 'भुकटी (कॅरिअर-आधारित)', 'પાવડર (કૅરિયર-આધારિત)'],
  kit:             ['Combo Kit', 'कॉम्बो किट', 'कॉम्बो किट', 'કોમ્બો કિટ'],
};

export const FORM_BY_ID: Record<string, string> = {
  novel: 'liquid', mycognx: 'powder_granules', gold: 'ws_powder',
  bf_rhizobium: 'liquid', bf_azospirillum: 'liquid', bf_azotobacter: 'liquid', bf_acetobacter: 'liquid',
  bf_psb: 'liquid', bf_psfb: 'liquid', bf_kmb: 'liquid', bf_zsb: 'liquid', bf_consortia: 'liquid', bf_ferm_liquid: 'liquid',
  bf_carrier_consortia: 'carrier_powder', bio_sanjivani: 'powder_granules',
  ws_191919: 'powder', ws_134013: 'powder', ws_126100: 'cryst_powder', ws_005234: 'cryst_powder',
  ws_130045: 'cryst_powder', ws_174400: 'cryst_powder', ws_000050: 'powder', ws_calnit: 'granules',
  ws_zincchel: 'powder', ws_006020: 'powder',
  mic_mag: 'crystals', mic_fer: 'crystals', mic_znmono: 'powder_granules', mic_znhepta: 'crystals',
  mic_cu: 'crystals', mic_boron: 'powder', mic_silicon: 'granules',
  org_manure: 'powder_granules', org_xceltrio: 'powder_granules', org_city: 'powder_granules',
  org_prom: 'powder_granules', org_pdm: 'powder_granules', org_ferm: 'powder_granules',
  org_maize: 'powder_granules', org_cane: 'powder_granules',
  kit_tom_veg: 'kit', kit_turm_veg: 'kit', kit_veg_veg: 'kit', kit_cane_veg: 'kit',
  kit_tom_rep: 'kit', kit_turm_rep: 'kit', kit_veg_rep: 'kit', kit_cane_rep: 'kit', kit_fruit_booster: 'kit',
};

export const BADGE_I18N: Record<string, string[]> = {
  'patented':       ['Patented', 'पेटेंटेड', 'पेटंट', 'પેટન્ટેડ'],
  'bestseller':     ['Bestseller', 'बेस्टसेलर', 'बेस्टसेलर', 'બેસ્ટસેલર'],
  'best seller':    ['Best seller', 'बेस्टसेलर', 'बेस्टसेलर', 'બેસ્ટસેલર'],
  'water-soluble':  ['Water-soluble', 'जल-घुलनशील', 'विद्राव्य', 'દ્રાવ્ય'],
  'balanced':       ['Balanced', 'संतुलित', 'संतुलित', 'સંતુલિત'],
  'rooting':        ['Rooting', 'जड़ विकास', 'मूळ विकास', 'મૂળ વિકાસ'],
  'phosphorus':     ['Phosphorus', 'फॉस्फोरस', 'स्फुरद', 'ફોસ્ફરસ'],
  'flowering':      ['Flowering', 'फूल अवस्था', 'फुलोरा अवस्था', 'ફૂલ તબક્કો'],
  'fruiting':       ['Fruiting', 'फल अवस्था', 'फळ अवस्था', 'ફળ તબક્કો'],
  'fruit set':      ['Fruit set', 'फल जमाव', 'फळधारणा', 'ફળ બેસવું'],
  'quality':        ['Quality', 'गुणवत्ता', 'गुणवत्ता', 'ગુણવત્તા'],
  'firm fruit':     ['Firm fruit', 'सख्त फल', 'टणक फळ', 'કઠણ ફળ'],
  'micronutrient':  ['Micronutrient', 'सूक्ष्म पोषक', 'सूक्ष्म अन्नद्रव्य', 'સૂક્ષ્મ પોષક'],
  'deficiency fix': ['Deficiency fix', 'कमी दूर करे', 'कमतरता दूर', 'કમી દૂર'],
  'stronger stems': ['Stronger stems', 'मजबूत तने', 'मजबूत खोड', 'મજબૂત થડ'],
  'bio-fertilizer': ['Bio-fertilizer', 'जैव-उर्वरक', 'जैविक खत', 'જૈવિક ખાતર'],
  'soil enricher':  ['Soil enricher', 'मृदा संवर्धक', 'माती समृद्ध', 'માટી સમૃદ્ધ'],
  'organic':        ['Organic', 'जैविक', 'सेंद्रिय', 'ઓર્ગેનિક'],
  'all fruit crops':['All fruit crops', 'सभी फल फसलें', 'सर्व फळपिके', 'બધા ફળ પાક'],
  'vegetative':     ['Vegetative', 'वानस्पतिक', 'वाढीची अवस्था', 'વાનસ્પતિક'],
  'reproductive':   ['Reproductive', 'प्रजनन', 'प्रजनन', 'પ્રજનન'],
  'crop kit':       ['Crop kit', 'फसल किट', 'पीक किट', 'પાક કિટ'],
  'bulk / b2b':     ['Bulk / B2B', 'थोक / B2B', 'घाऊक / B2B', 'જથ્થાબંધ / B2B'],
};

export const CAT_BULLETS_I18N: Record<string, { hi: string[]; mr: string[]; gu: string[] }> = {
  'bio-stimulant': {
    hi: ['फूल टिकाता है, फल गिरना कम करता है', 'फल का आकार, चमक व दाना भराव बढ़ाता है', 'प्राकृतिक पौध वृद्धि तत्वों से मजबूत सफेद जड़ें'],
    mr: ['फुले टिकवते, फळगळ कमी करते', 'फळांचा आकार, चमक व दाणे भरणे वाढवते', 'नैसर्गिक वाढीच्या घटकांमुळे मजबूत पांढरी मुळे'],
    gu: ['ફૂલ ટકાવે છે, ફળ ખરવું ઘટાડે છે', 'ફળનું કદ, ચમક અને દાણા ભરાવો વધારે છે', 'કુદરતી વૃદ્ધિ તત્વોથી મજબૂત સફેદ મૂળ'],
  },
  'mycorrhiza': {
    hi: ['जड़ प्रणाली का तेज़ विस्तार करता है', 'मिट्टी में बंद फॉस्फोरस व जिंक फसल को उपलब्ध कराता है', 'पानी की बचत और उपज में +5–15% तक बढ़त'],
    mr: ['मूळ प्रणालीचा वेगाने विस्तार करते', 'जमिनीत अडकलेला स्फुरद व जस्त पिकाला उपलब्ध करते', 'पाण्याची बचत आणि उत्पादनात +5–15% पर्यंत वाढ'],
    gu: ['મૂળ પ્રણાલીનો ઝડપી વિસ્તાર કરે છે', 'જમીનમાં બંધ ફોસ્ફરસ અને જસત પાકને ઉપલબ્ધ કરે છે', 'પાણીની બચત અને ઉપજમાં +5–15% સુધી વધારો'],
  },
  'water-soluble': {
    hi: ['100% जल-घुलनशील, फसल द्वारा तेज़ अवशोषण', 'ड्रिप फर्टिगेशन और फोलियर स्प्रे दोनों के लिए उपयुक्त', 'बढ़वार, फूल और फल की गुणवत्ता में सीधा सुधार'],
    mr: ['100% विद्राव्य, पिकाद्वारे जलद शोषण', 'ड्रिप फर्टिगेशन व फवारणी दोन्हीसाठी उपयुक्त', 'वाढ, फुले व फळांच्या गुणवत्तेत थेट सुधारणा'],
    gu: ['100% પાણીમાં દ્રાવ્ય, પાક દ્વારા ઝડપી શોષણ', 'ડ્રિપ ફર્ટિગેશન અને ફોલિયર સ્પ્રે બંને માટે યોગ્ય', 'વૃદ્ધિ, ફૂલ અને ફળની ગુણવત્તામાં સીધો સુધારો'],
  },
  'bio-fertilizer': {
    hi: ['जीवित, FCO-लाइसेंस प्राप्त उच्च CFU जैव-उर्वरक', 'मिट्टी के पोषक तत्व प्राकृतिक रूप से फसल को उपलब्ध कराता है', 'रासायनिक उर्वरक खर्च घटाता है और मिट्टी की सेहत सुधारता है'],
    mr: ['जिवंत, FCO-परवानाधारी उच्च CFU जैविक खत', 'जमिनीतील अन्नद्रव्ये नैसर्गिकरीत्या पिकाला उपलब्ध करते', 'रासायनिक खत खर्च कमी करते आणि जमिनीचे आरोग्य सुधारते'],
    gu: ['જીવંત, FCO-લાઇસન્સવાળું ઉચ્ચ CFU જૈવિક ખાતર', 'જમીનના પોષક તત્વો કુદરતી રીતે પાકને ઉપલબ્ધ કરે છે', 'રાસાયણિક ખાતર ખર્ચ ઘટાડે છે અને માટીનું સ્વાસ્થ્ય સુધારે છે'],
  },
  'kit': {
    hi: ['तैयार, फसल-अवस्था अनुसार संपूर्ण पोषण कार्यक्रम', 'सही मात्रा और सही समय के लिए संतुलित जैविक मिश्रण', 'क्या और कब डालें — किसानों के लिए बेहद आसान'],
    mr: ['तयार, पीक-अवस्थेनुसार संपूर्ण पोषण कार्यक्रम', 'योग्य प्रमाण व योग्य वेळेसाठी संतुलित जैविक संच', 'काय आणि केव्हा द्यावे — शेतकऱ्यांसाठी अत्यंत सोपे'],
    gu: ['તૈયાર, પાક-તબક્કા મુજબ સંપૂર્ણ પોષણ કાર્યક્રમ', 'યોગ્ય માત્રા અને સમય માટે સંતુલિત જૈવિક સંયોજન', 'શું અને ક્યારે આપવું — ખેડૂતો માટે ખૂબ સરળ'],
  },
  'sulphate': {
    hi: ['सूक्ष्म व द्वितीयक पोषक तत्वों की कमी जल्दी दूर करता है', 'मिट्टी (ड्रिप/बेसल) या पत्तियों पर स्प्रे — दोनों तरीके से उपयोगी', 'पीलापन हटाकर स्वस्थ, गहरी हरी फसल तैयार करता है'],
    mr: ['सूक्ष्म व दुय्यम अन्नद्रव्यांची कमतरता झटपट दूर करते', 'जमीन (ड्रिप/बेसल) किंवा फवारणी दोन्हीसाठी उपयुक्त', 'पिवळेपणा घालवून निरोगी, गर्द हिरवी पिके तयार करते'],
    gu: ['સૂક્ષ્મ અને ગૌણ પોષક તત્વોની કમી ઝડપથી દૂર કરે છે', 'જમીન (ડ્રિપ/બેસલ) કે ફોલિયર સ્પ્રે બંને માટે ઉપયોગી', 'પીળાશ દૂર કરી સ્વસ્થ, ઘેરો લીલો પાક બનાવે છે'],
  },
  'organic': {
    hi: ['100% जैविक — थकी हुई मिट्टी को फिर से उपजाऊ बनाता है', 'मिट्टी में जल-धारण क्षमता और कार्बनिक पदार्थ बढ़ाता है', 'जीवंत मिट्टी और स्थायी खेती की मज़बूत नींव'],
    mr: ['100% सेंद्रिय — थकलेली जमीन पुन्हा सुपीक बनवते', 'जमिनीची पाणी धरून ठेवण्याची क्षमता व सेंद्रिय कर्ब वाढवते', 'जिवंत माती व शाश्वत शेतीचा मजबूत पाया'],
    gu: ['100% ઓર્ગેનિક — થાકેલી જમીનને ફરી ફળદ્રુપ બનાવે છે', 'જમીનની ભેજ-ધારણ ક્ષમતા અને ઓર્ગેનિક કાર્બન વધારે છે', 'જીવંત માટી અને ટકાઉ ખેતીનો મજબૂત પાયો'],
  },
};

export const USAGE_I18N: Record<string, Record<Lang, string>> = {
  liquid:          { en: 'Mix with water and spray on the leaves, or apply through drip.', hi: 'पानी में मिलाकर पत्तियों पर छिड़कें या ड्रिप से दें।', mr: 'पाण्यात मिसळून पानांवर फवारा किंवा ड्रिपने द्या.', gu: 'પાણીમાં મિક્સ કરી પાન પર છાંટો અથવા ડ્રિપથી આપો.' },
  powder:          { en: 'Dissolve fully in water and apply as a foliar spray or through drip.', hi: 'पानी में पूरी तरह घोलकर फोलियर स्प्रे या ड्रिप से दें।', mr: 'पाण्यात पूर्ण विरघळवून फवारणी किंवा ड्रिपने द्या.', gu: 'પાણીમાં સંપૂર્ણ ઓગાળી ફોલિયર સ્પ્રે કે ડ્રિપથી આપો.' },
  crystals:        { en: 'Dissolve fully in water and apply as a foliar spray or through drip.', hi: 'पानी में पूरी तरह घोलकर फोलियर स्प्रे या ड्रिप से दें।', mr: 'पाण्यात पूर्ण विरघळवून फवारणी किंवा ड्रिपने द्या.', gu: 'પાણીમાં સંપૂર્ણ ઓગાળી ફોલિયર સ્પ્રે કે ડ્રિપથી આપો.' },
  cryst_powder:    { en: 'Dissolve fully in water and apply as a foliar spray or through drip.', hi: 'पानी में पूरी तरह घोलकर फोलियर स्प्रे या ड्रिप से दें।', mr: 'पाण्यात पूर्ण विरघळवून फवारणी किंवा ड्रिपने द्या.', gu: 'પાણીમાં સંપૂર્ણ ઓગાળી ફોલિયર સ્પ્રે કે ડ્રિપથી આપો.' },
  ws_powder:       { en: 'Dissolve in water and apply through drip or as a foliar spray.', hi: 'पानी में घोलकर ड्रिप या फोलियर स्प्रे से दें।', mr: 'पाण्यात विरघळवून ड्रिप किंवा फवारणीने द्या.', gu: 'પાણીમાં ઓગાળી ડ્રિપ કે ફોલિયર સ્પ્રેથી આપો.' },
  granules:        { en: 'Mix with soil / manure at land preparation and apply near the root zone.', hi: 'जमीन की तैयारी के समय मिट्टी/खाद के साथ मिलाकर जड़ों के पास डालें।', mr: 'जमिनीच्या तयारीच्या वेळी माती/खताबरोबर मिसळून मुळांजवळ द्या.', gu: 'જમીન તૈયારી વખતે માટી/ખાતર સાથે મિક્સ કરી મૂળ પાસે આપો.' },
  powder_granules: { en: 'Mix with soil / manure at land preparation and apply to the soil.', hi: 'जमीन की तैयारी के समय मिट्टी/खाद के साथ मिलाकर डालें।', mr: 'जमिनीच्या तयारीच्या वेळी माती/खताबरोबर मिसळून द्या.', gu: 'જમીન તૈયારી વખતે માટી/ખાતર સાથે મિક્સ કરી આપો.' },
  carrier_powder:  { en: 'Apply to the soil together with organic manure / compost.', hi: 'जैविक खाद / कम्पोस्ट के साथ मिट्टी में प्रयोग करें।', mr: 'सेंद्रिय खतासोबत जमिनीत वापरा.', gu: 'ઓર્ગેનિક ખાતર / કમ્પોસ્ટ સાથે જમીનમાં વાપરો.' },
  kit:             { en: 'Mix the kit contents in water and apply near the root zone via drip or drench.', hi: 'किट की सभी बोतलें पानी में मिलाकर ड्रिप या ड्रेंच से जड़ों के पास दें।', mr: 'किटमधील सर्व बाटल्या पाण्यात मिसळून ड्रिप किंवा ड्रेंचने मुळांजवळ द्या.', gu: 'કિટની બધી બોટલ પાણીમાં મિક્સ કરી ડ્રિપ કે ડ્રેન્ચથી મૂળ પાસે આપો.' },
};

export const PRODUCT_NAME_I18N: Record<string, [string, string, string]> = {
  novel: ['GNX नोवेल', 'GNX नोव्हेल', 'GNX નોવેલ'],
  mycognx: ['माइको GNX (VAM)', 'मायको GNX (VAM)', 'માયકો GNX (VAM)'],
  gold: ['माइकोराइज़ल गोल्ड', 'मायकोरायझल गोल्ड', 'માઇકોરાઇઝલ ગોલ્ડ'],
  bf_rhizobium: ['राइज़ोबियम', 'रायझोबियम', 'રાઇઝોબિયમ'],
  bf_azospirillum: ['लिक्विड एज़ोस्पिरिलम', 'लिक्विड अ‍ॅझोस्पिरिलम', 'લિક્વિડ એઝોસ્પિરિલમ'],
  bf_azotobacter: ['एज़ोटोबैक्टर', 'अ‍ॅझोटोबॅक्टर', 'એઝોટોબેક્ટર'],
  bf_acetobacter: ['एसिटोबैक्टर', 'अ‍ॅसिटोबॅक्टर', 'એસિટોબેક્ટર'],
  bf_psb: ['फॉस्फेट घोलक जीवाणु (PSB)', 'स्फुरद विरघळवणारे जीवाणू (PSB)', 'ફોસ્ફેટ ઓગાળનાર બેક્ટેરિયા (PSB)'],
  bf_psfb: ['फॉस्फेट घोलक फफूंद जैव-उर्वरक', 'स्फुरद विरघळवणारे बुरशी जैविक खत', 'ફોસ્ફેટ ઓગાળનાર ફૂગ જૈવિક ખાતર'],
  bf_kmb: ['पोटाश गतिशील जैव-उर्वरक (KMB)', 'पालाश गतिशील जैविक खत (KMB)', 'પોટાશ ગતિશીલ જૈવિક ખાતર (KMB)'],
  bf_zsb: ['जिंक घोलक जीवाणु (ZSB)', 'जस्त विरघळवणारे जीवाणू (ZSB)', 'જસત ઓગાળનાર બેક્ટેરિયા (ZSB)'],
  bf_consortia: ['लिक्विड कंसोर्शिया', 'लिक्विड कन्सोर्शिया', 'લિક્વિડ કન્સોર્શિયા'],
  bf_ferm_liquid: ['लिक्विड किण्वित जैविक खाद', 'लिक्विड आंबवलेले सेंद्रिय खत', 'લિક્વિડ આથેલું ઓર્ગેનિક ખાતર'],
  bf_carrier_consortia: ['कैरियर आधारित कंसोर्शिया', 'कॅरिअर आधारित कन्सोर्शिया', 'કૅરિયર આધારિત કન્સોર્શિયા'],
  bio_sanjivani: ['GNX बायो संजीवनी', 'GNX बायो संजीवनी', 'GNX બાયો સંજીવની'],
  ws_191919: ['एनपीके 19:19:19', 'एनपीके 19:19:19', 'એનપીકે 19:19:19'],
  ws_134013: ['एनपीके 13:40:13', 'एनपीके 13:40:13', 'એનપીકે 13:40:13'],
  ws_126100: ['मोनो अमोनियम फॉस्फेट 12:61:00', 'मोनो अमोनियम फॉस्फेट 12:61:00', 'મોનો એમોનિયમ ફોસ્ફેટ 12:61:00'],
  ws_005234: ['मोनो पोटैशियम फॉस्फेट 00:52:34', 'मोनो पोटॅशियम फॉस्फेट 00:52:34', 'મોનો પોટેશિયમ ફોસ્ફેટ 00:52:34'],
  ws_130045: ['पोटैशियम नाइट्रेट 13:00:45', 'पोटॅशियम नायट्रेट 13:00:45', 'પોટેશિયમ નાઇટ્રેટ 13:00:45'],
  ws_174400: ['यूरिया फॉस्फेट 17:44:00', 'युरिया फॉस्फेट 17:44:00', 'યુરિયા ફોસ્ફેટ 17:44:00'],
  ws_000050: ['एसओपी 00:00:50 (सल्फेट ऑफ पोटाश)', 'एसओपी 00:00:50 (सल्फेट ऑफ पोटॅश)', 'એસઓપી 00:00:50 (સલ્ફેટ ઓફ પોટાશ)'],
  ws_calnit: ['कैल्शियम नाइट्रेट ग्रैन्यूल्स', 'कॅल्शियम नायट्रेट ग्रॅन्युल्स', 'કેલ્શિયમ નાઇટ્રેટ ગ્રેન્યુલ્સ'],
  ws_zincchel: ['ज़िंक चिलेटेड (EDTA 12%)', 'जस्त चिलेटेड (EDTA 12%)', 'ઝિંક ચિલેટેડ (EDTA 12%)'],
  ws_006020: ['एनपीके 00:60:20', 'एनपीके 00:60:20', 'એનપીકે 00:60:20'],
  mic_mag: ['मैग्नीशियम सल्फेट (MgSO₄)', 'मॅग्नेशियम सल्फेट (MgSO₄)', 'મેગ્નેશિયમ સલ્ફેટ (MgSO₄)'],
  mic_fer: ['फेरस सल्फेट (FeSO₄)', 'फेरस सल्फेट (FeSO₄)', 'ફેરસ સલ્ફેટ (FeSO₄)'],
  mic_znmono: ['ज़िंक सल्फेट मोनोहाइड्रेट (Zn 33%)', 'जस्त सल्फेट मोनोहायड्रेट (Zn 33%)', 'ઝિંક સલ્ફેટ મોનોહાઇડ્રેટ (Zn 33%)'],
  mic_znhepta: ['ज़िंक सल्फेट हेप्टाहाइड्रेट (Zn 21%)', 'जस्त सल्फेट हेप्टाहायड्रेट (Zn 21%)', 'ઝિંક સલ્ફેટ હેપ્ટાહાઇડ્રેટ (Zn 21%)'],
  mic_cu: ['कॉपर सल्फेट (CuSO₄)', 'कॉपर सल्फेट (CuSO₄)', 'કોપર સલ્ફેટ (CuSO₄)'],
  mic_boron: ['GNX बोरॉन 20%', 'GNX बोरॉन 20%', 'GNX બોરોન 20%'],
  mic_silicon: ['डायटोमाइट सिलिकॉन', 'डायटोमाइट सिलिकॉन', 'ડાયટોમાઇટ સિલિકોન'],
  org_manure: ['GNX अमृत (जैविक खाद)', 'GNX अमृत (सेंद्रिय खत)', 'GNX અમૃત (ઓર્ગેનિક ખાતર)'],
  org_xceltrio: ['GNX एक्सेल ट्रायो (जैव-समृद्ध जैविक खाद)', 'GNX एक्सेल ट्रायो (जैव-समृद्ध सेंद्रिय खत)', 'GNX એક્સેલ ટ્રાયો (જૈવ-સમૃદ્ધ ઓર્ગેનિક ખાતર)'],
  org_city: ['भूमि पोषण (सिटी कम्पोस्ट)', 'भूमी पोषण (सिटी कंपोस्ट)', 'ભૂમિ પોષણ (સિટી કમ્પોસ્ટ)'],
  org_prom: ['फॉस्फेट समृद्ध जैविक खाद (PROM)', 'स्फुरद समृद्ध सेंद्रिय खत (PROM)', 'ફોસ્ફેટ સમૃદ્ધ ઓર્ગેનિક ખાતર (PROM)'],
  org_pdm: ['शीरे से प्राप्त पोटाश (PDM)', 'मळीपासून पालाश (PDM)', 'મોલાસિસમાંથી પોટાશ (PDM)'],
  org_ferm: ['किण्वित जैविक खाद', 'आंबवलेले सेंद्रिय खत', 'આથેલું ઓર્ગેનિક ખાતર'],
  org_maize: ['मक्का स्पेशल जैविक खाद', 'मका स्पेशल सेंद्रिय खत', 'મકાઈ સ્પેશિયલ ઓર્ગેનિક ખાતર'],
  org_cane: ['गन्ना स्पेशल जैविक खाद', 'ऊस स्पेशल सेंद्रिय खत', 'શેરડી સ્પેશિયલ ઓર્ગેનિક ખાતર'],
  kit_tom_veg: ['GNX टमाटर पावरग्रो किट', 'GNX टोमॅटो पॉवरग्रो किट', 'GNX ટામેટાં પાવરગ્રો કિટ'],
  kit_turm_veg: ['हल्दी ग्रोमैक्स किट', 'हळद ग्रोमॅक्स किट', 'હળદર ગ્રોમેક્સ કિટ'],
  kit_veg_veg: ['वेजिटेबल स्ट्रॉन्गस्टार्ट बायो किट', 'भाजीपाला स्ट्राँगस्टार्ट बायो किट', 'વેજિટેબલ સ્ટ્રોંગસ્ટાર્ટ બાયો કિટ'],
  kit_cane_veg: ['गन्ना बायोविकास किट', 'ऊस बायोविकास किट', 'શેરડી બાયોવિકાસ કિટ'],
  kit_tom_rep: ['GNX टमाटर फ्रूटसेट प्रो किट', 'GNX टोमॅटो फ्रूटसेट प्रो किट', 'GNX ટામેટાં ફ્રૂટસેટ પ્રો કિટ'],
  kit_turm_rep: ['हल्दी राइज़ोशक्ति पोषण किट', 'हळद रायझोशक्ती पोषण किट', 'હળદર રાઇઝોશક્તિ પોષણ કિટ'],
  kit_veg_rep: ['वेजिटेबल संपूर्ण यील्ड किट', 'भाजीपाला संपूर्ण यील्ड किट', 'વેજિટેબલ સંપૂર્ણ યીલ્ડ કિટ'],
  kit_cane_rep: ['गन्ना समृद्धि पोषण किट', 'ऊस समृद्धी पोषण किट', 'શેરડી સમૃદ્ધિ પોષણ કિટ'],
  kit_fruit_booster: ['यूनिवर्सल फ्रूट बूस्टर बायो किट', 'युनिव्हर्सल फ्रूट बूस्टर बायो किट', 'યુનિવર્સલ ફ્રૂટ બૂસ્ટર બાયો કિટ'],
};

export const TOPIC_I18N: Record<string, string[]> = {
  'All':                ['All', 'सभी', 'सर्व', 'બધા'],
  'Seasons':            ['Seasons', 'मौसम', 'हंगाम', 'સિઝન'],
  'Crops':              ['Crops', 'फसलें', 'पिके', 'પાક'],
  'Problems':           ['Problems', 'समस्याएँ', 'समस्या', 'સમસ્યાઓ'],
  'Fertilizer use':     ['Fertilizer use', 'उर्वरक उपयोग', 'खत वापर', 'ખાતર ઉપયોગ'],
  'Government schemes': ['Government schemes', 'सरकारी योजनाएँ', 'शासकीय योजना', 'સરકારી યોજનાઓ'],
  'FAQ':                ['FAQ', 'सामान्य प्रश्न', 'सामान्य प्रश्न', 'સામાન્ય પ્રશ્નો'],
};

export const STATUS_I18N: Record<string, string[]> = {
  'Pending Payment': ['Pending Payment', 'भुगतान बाकी', 'पेमेंट प्रलंबित', 'ચુકવણી બાકી'],
  'Placed':          ['Placed', 'ऑर्डर प्राप्त', 'ऑर्डर प्राप्त', 'ઓર્ડર મળ્યો'],
  'Confirmed':       ['Confirmed', 'पुष्ट (कन्फर्म)', 'निश्चित (कन्फर्म)', 'કન્ફર્મ'],
  'Packed':          ['Packed', 'पैक हो गया', 'पॅक झाले', 'પૅક થઈ ગયું'],
  'Shipped':         ['Shipped', 'डिस्पैच / रवाना', 'पाठवले (डिस्पॅच)', 'મોકલાયું (ડિસ્પૅચ)'],
  'Delivered':       ['Delivered', 'डिलीवर हो गया', 'वितरित झाले', 'ડિલિવર થયું'],
  'Cancelled':       ['Cancelled', 'रद्द (कैंसल)', 'रद्द केले', 'રદ થયું'],
  'Returned':        ['Returned', 'वापस (रिटर्न)', 'परत (रिटर्न)', 'પરત (રિટર્ન)'],
};

const DICT: Record<string, string[]> = {
  // Topbar & Header
  tagline: ['Genuine, licensed soil biology · Delivered pan-India', 'असली, लाइसेंस प्राप्त मृदा जैविकी · पूरे भारत में डिलीवरी', 'अस्सल, परवानाधारी माती जैविकी · संपूर्ण भारतात वितरण', 'અસલી, લાઇસન્સવાળું માટી જૈવિક · સમગ્ર ભારતમાં ડિલિવરી'],
  callwa: ['Call / WhatsApp', 'कॉल / व्हाट्सऐप', 'कॉल / व्हॉट्सअ‍ॅप', 'કૉલ / વૉટ્સએપ'],
  nav_home: ['Home', 'होम', 'मुख्यपृष्ठ', 'હોમ'],
  nav_shop: ['Shop', 'शॉप', 'खरेदी', 'ખરીદી'],
  nav_crops: ['Crops', 'फसलें', 'पिके', 'પાકો'],
  nav_why: ['Why GNX', 'GNX क्यों', 'GNX का', 'GNX કેમ'],
  nav_insights: ['Insights', 'जानकारी', 'माहिती', 'માહિતી'],
  nav_contact: ['Contact', 'संपर्क', 'संपर्क', 'સંપર્ક'],
  track_nav: ['Track Order', 'ऑर्डर ट्रैक करें', 'ऑर्डर ट्रॅक करा', 'ઓર્ડર ટ્રેક કરો'],
  account_nav: ['My Account', 'मेरा खाता', 'माझे खाते', 'મારું ખાતું'],
  search_ph: ['Search for a product, crop or problem…', 'उत्पाद, फसल या समस्या खोजें…', 'उत्पादन, पीक किंवा समस्या शोधा…', 'ઉત્પાદન, પાક કે સમસ્યા શોધો…'],
  search_view_all: ['View all matching', 'सभी मिलते-जुलते देखें', 'सर्व जुळणारे पहा', 'બધા મેળ ખાતા જુઓ'],
  search_none: ['No matching products for', 'इसके लिए कोई उत्पाद नहीं मिला:', 'यासाठी कोणतेही उत्पादन सापडले नाही:', 'આ માટે કોઈ ઉત્પાદન મળ્યું નથી:'],
  enquire_short: ['Enquire', 'पूछें', 'विचारा', 'પૂછો'],
  cart: ['Cart', 'कार्ट', 'कार्ट', 'કાર્ટ'],

  // Common Buttons & Labels
  add: ['Add to cart', 'कार्ट में डालें', 'कार्टमध्ये टाका', 'કાર્ટમાં ઉમેરો'],
  enquire: ['Enquire on WhatsApp', 'व्हाट्सऐप पर पूछें', 'व्हॉट्सअ‍ॅपवर विचारा', 'વૉટ્સએપ પર પૂછો'],
  buynow: ['Buy now', 'अभी खरीदें', 'आता खरेदी करा', 'હમણાં ખરીદો'],
  viewall: ['View all', 'सभी देखें', 'सर्व पहा', 'બધું જુઓ'],
  onwards: ['onwards', 'से', 'पासून', 'થી'],
  products: ['products', 'उत्पाद', 'उत्पादने', 'ઉત્પાદનો'],
  clear: ['Clear filters', 'फ़िल्टर हटाएँ', 'फिल्टर काढा', 'ફિલ્ટર કાઢો'],
  rd_more: ['Read more →', 'और पढ़ें →', 'अधिक वाचा →', 'વધુ વાંચો →'],
  out_of_stock: ['Out of stock', 'स्टॉक खत्म', 'स्टॉक संपला', 'સ્ટોક પૂરો'],
  in_stock_short: ['In stock · ships pan-India', 'स्टॉक में · पूरे भारत में डिलीवरी', 'स्टॉकमध्ये · संपूर्ण भारतात वितरण', 'સ્ટોકમાં · સમગ્ર ભારતમાં ડિલિવરી'],
  save_product: ['Save for later', 'बाद के लिए सहेजें', 'नंतरसाठी जतन करा', 'પછી માટે સાચવો'],
  saved_product: ['Saved in My Account', 'मेरे खाते में सहेजा गया', 'माझ्या खात्यात जतन', 'મારા ખાતામાં સાચવેલ'],

  // Toasts
  added_toast: ['added to cart', 'कार्ट में जोड़ा गया', 'कार्टमध्ये जोडले', 'કાર્ટમાં ઉમેર્યું'],
  reorder_toast: ['Past order items added to cart!', 'पिछले ऑर्डर के उत्पाद कार्ट में जोड़े गए!', 'मागील ऑर्डरमधील उत्पादने कार्टमध्ये जोडली!', 'પાછલા ઓર્ડરના ઉત્પાદનો કાર્ટમાં ઉમેરાયા!'],
  wish_saved: ['Saved to My Account ♥', 'मेरे खाते में सहेजा गया ♥', 'माझ्या खात्यात जतन केले ♥', 'મારા ખાતામાં સાચવ્યું ♥'],
  wish_removed: ['Removed from Saved Products', 'सहेजे गए उत्पादों से हटाया गया', 'जतन उत्पादनांमधून काढले', 'સાચવેલા ઉત્પાદનોમાંથી દૂર કર્યું'],
  signed_out: ['Signed out', 'साइन आउट हो गए', 'साइन आउट झाले', 'સાઇન આઉટ થયું'],

  // Shop Filters & Sorting
  ph_shop_t: ['Shop GNX products', 'GNX उत्पाद खरीदें', 'GNX उत्पादने खरेदी करा', 'GNX ઉત્પાદનો ખરીદો'],
  ph_shop_s: ['Genuine, licensed biology for every crop. Delivered pan-India.', 'हर फसल के लिए असली, लाइसेंस प्राप्त जैविकी। पूरे भारत में डिलीवरी।', 'प्रत्येक पिकासाठी अस्सल, परवानाधारी जैविकी. संपूर्ण भारतात वितरण.', 'દરેક પાક માટે અસલી, લાઇસન્સવાળું જૈવિક. સમગ્ર ભારતમાં ડિલિવરી.'],
  f_category: ['Category', 'श्रेणी', 'वर्ग', 'શ્રેણી'],
  f_season: ['Season', 'मौसम', 'हंगाम', 'ઋતુ'],
  f_crop: ['Crop', 'फसल', 'पीक', 'પાક'],
  f_price: ['Max price', 'अधिकतम मूल्य', 'कमाल किंमत', 'મહત્તમ કિંમત'],
  f_upto: ['Up to', 'तक', 'पर्यंत', 'સુધી'],
  mob_filters: ['Filters', 'फ़िल्टर', 'फिल्टर', 'ફિલ્ટર'],
  apply_close: ['Apply & Close', 'लागू करें', 'लागू करा', 'લાગુ કરો'],
  sort_pop: ['Sort: Popular', 'क्रम: लोकप्रिय', 'क्रम: लोकप्रिय', 'ક્રમ: લોકપ્રિય'],
  sort_low: ['Price: low to high', 'मूल्य: कम से अधिक', 'किंमत: कमी ते जास्त', 'કિંમત: ઓછીથી વધુ'],
  sort_high: ['Price: high to low', 'मूल्य: अधिक से कम', 'किंमत: जास्त ते कमी', 'કિંમત: વધુથી ઓછી'],
  sort_rating: ['Top rated', 'सर्वोच्च रेटेड', 'सर्वोत्तम रेटेड', 'ટોપ રેટેડ'],
  nomatch: ['No products match. Try clearing a filter.', 'कोई उत्पाद नहीं मिला। कोई फ़िल्टर हटाएँ।', 'कोणतेही उत्पादन सापडले नाही. फिल्टर काढून पहा.', 'કોઈ ઉત્પાદન મળ્યું નથી. ફિલ્ટર કાઢો.'],

  // Home Page (v18.4)
  home_eyebrow: ['Healthy soil. Richer harvests.', 'स्वस्थ मिट्टी, भरपूर फसल', 'निरोगी माती, भरघोस पीक', 'તંદુરસ્ત જમીન, ભરપૂર પાક'],
  home_h1: ['Genuine soil biology for every farmer.', 'हर किसान के लिए असली मृदा जैविकी।', 'प्रत्येक शेतकऱ्यासाठी अस्सल माती जैविकी.', 'દરેક ખેડૂત માટે અસલી માટી જૈવિક.'],
  home_hero_p: ['GNX offers a complete range of bio-fertilizers, organic fertilizers, bio-stimulants, mycorrhiza, plant growth regulators and crop nutrition products. All GNX products are made as per our FCO licence, and our company is ISO 9001:2015 certified. GNX also offers Novel, a patented product that is a rich source of plant nutrients such as potassium (K) and iron (Fe), along with natural plant growth regulators.', 'GNX जैव उर्वरक, जैविक खाद, बायो-स्टिमुलेंट, माइकोराइजा, प्लांट ग्रोथ रेगुलेटर और फसल पोषण उत्पादों की पूरी रेंज प्रदान करता है। GNX के सभी उत्पाद हमारे FCO लाइसेंस के अनुसार बनते हैं, और हमारी कंपनी ISO 9001:2015 प्रमाणित है। GNX पेटेंटेड उत्पाद Novel भी प्रदान करता है, जो पोटैशियम (K) और आयरन (Fe) जैसे पौधों के पोषक तत्वों का समृद्ध स्रोत है, साथ ही इसमें प्राकृतिक प्लांट ग्रोथ रेगुलेटर भी हैं।', 'GNX जैविक खते, सेंद्रिय खते, बायो-स्टिम्युलंट, मायकोरायझा, वनस्पती वाढ नियंत्रक आणि पीक पोषण उत्पादनांची संपूर्ण श्रेणी देते. GNX ची सर्व उत्पादने आमच्या FCO परवान्यानुसार तयार होतात आणि आमची कंपनी ISO 9001:2015 प्रमाणित आहे. GNX पेटंटेड उत्पादन Novel देखील देते, जे पोटॅशियम (K) आणि लोह (Fe) यांसारख्या वनस्पती पोषक घटकांचा समृद्ध स्रोत आहे आणि त्यात नैसर्गिक वनस्पती वाढ नियंत्रकही आहेत.', 'GNX બાયો-ફર્ટિલાઇઝર, ઓર્ગેનિક ખાતર, બાયો-સ્ટિમ્યુલન્ટ, માયકોરાઇઝા, પ્લાન્ટ ગ્રોથ રેગ્યુલેટર અને પાક પોષણ ઉત્પાદનોની સંપૂર્ણ શ્રેણી આપે છે. GNXનાં તમામ ઉત્પાદનો અમારા FCO લાઇસન્સ મુજબ બને છે, અને અમારી કંપની ISO 9001:2015 પ્રમાણિત છે. GNX પેટન્ટેડ ઉત્પાદન Novel પણ આપે છે, જે પોટેશિયમ (K) અને આયર્ન (Fe) જેવા છોડના પોષક તત્વોનો સમૃદ્ધ સ્ત્રોત છે, અને તેમાં કુદરતી પ્લાન્ટ ગ્રોથ રેગ્યુલેટર પણ છે.'],
  home_shop_all: ['Shop all products', 'सभी उत्पाद देखें', 'सर्व उत्पादने पहा', 'બધા ઉત્પાદનો જુઓ'],
  home_ask_kaka: ['Ask GNX Kaka', 'GNX काका से पूछें', 'GNX काकांना विचारा', 'GNX કાકાને પૂછો'],
  read_about: ['Read about us', 'हमारे बारे में जानें', 'आमच्याबद्दल वाचा', 'અમારા વિશે વાંચો'],
  home_talk: ['Talk to us on WhatsApp', 'व्हाट्सऐप पर बात करें', 'व्हॉट्सअ‍ॅपवर बोला', 'વૉટ્સએપ પર વાત કરો'],
  mini_licensed: ['licensed', 'लाइसेंस प्राप्त', 'परवानाधारी', 'લાઇસન્સવાળું'],
  mini_patented: ['Patented', 'पेटेंटेड', 'पेटंट', 'પેટન્ટેડ'],
  trust1: ['Genuine & licensed (LCFWD2022100814)', 'असली और लाइसेंस प्राप्त (LCFWD2022100814)', 'अस्सल आणि परवानाधारी (LCFWD2022100814)', 'અસલી અને લાઇસન્સવાળું (LCFWD2022100814)'],
  trust2: ['Patented Novel, with NAU Navsari', 'पेटेंटेड Novel, NAU नवसारी के साथ', 'पेटंट Novel, NAU नवसारीसह', 'પેટન્ટેડ Novel, NAU નવસારી સાથે'],
  trust3: ['Also on Amazon, Flipkart, JioMart, GeM', 'Amazon, Flipkart, JioMart, GeM पर भी', 'Amazon, Flipkart, JioMart, GeM वरही', 'Amazon, Flipkart, JioMart, GeM પર પણ'],
  trust4: ['Pan-India delivery', 'पूरे भारत में डिलीवरी', 'संपूर्ण भारतात वितरण', 'સમગ્ર ભારતમાં ડિલિવરી'],
  ks_free: ['Free Delivery above ₹1,499', '₹1,499+ पर मुफ़्त डिलीवरी', '₹1,499+ वर मोफत डिलिव्हरी', '₹1,499+ પર મફત ડિલિવરી'],
  ks_cod: ['Cash on Delivery Available', 'कैश ऑन डिलीवरी उपलब्ध', 'कॅश ऑन डिलिव्हरी उपलब्ध', 'કૅશ ઓન ડિલિવરી ઉપલબ્ધ'],
  ks_gst: ['100% Genuine FCO + GST Bill', '100% असली FCO + GST बिल', '100% अस्सल FCO + GST बिल', '100% અસલી FCO + GST બિલ'],
  ks_help: ['Kisan Helpline: +91 90764 17777', 'किसान हेल्पलाइन: +91 90764 17777', 'शेतकरी हेल्पलाइन: +91 90764 17777', 'ખેડૂત હેલ્પલાઇન: +91 90764 17777'],
  prob_eyebrow: ['Kisan Crop Doctor', 'किसान फसल सलाह', 'शेतकरी पीक सल्ला', 'ખેડૂત પાક સલાહ'],
  prob_h: ['What problem is your crop facing?', 'आपकी फसल में क्या समस्या है?', 'तुमच्या पिकात कोणती समस्या आहे?', 'તમારા પાકમાં શું સમસ્યા છે?'],
  prob_p: ['Tap a common farm problem to see the exact genuine GNX solution.', 'आम खेती समस्या पर टैप करें और सही असली GNX समाधान देखें।', 'सामान्य शेती समस्येवर टॅप करा आणि योग्य अस्सल GNX उपाय पहा.', 'સામાન્ય ખેતી સમસ્યા પર ટેપ કરો અને યોગ્ય અસલી GNX ઉપાય જુઓ.'],
  see_sol: ['See products →', 'उत्पाद देखें →', 'उत्पादने पहा →', 'ઉત્પાદનો જુઓ →'],
  home_cats_eyebrow: ['Shop by need', 'ज़रूरत के अनुसार', 'गरजेनुसार', 'જરૂરિયાત મુજબ'],
  home_cats_h: ['The GNX shelf', 'GNX शेल्फ', 'GNX शेल्फ', 'GNX શેલ્ફ'],
  home_cats_p: ['Every category farmers ask us for, from organic manures to precise water-soluble grades.', 'किसानों की हर ज़रूरत की श्रेणी, जैविक खाद से लेकर सटीक जल-घुलनशील ग्रेड तक।', 'शेतकऱ्यांना लागणारी प्रत्येक श्रेणी, सेंद्रिय खतांपासून अचूक विद्राव्य ग्रेडपर्यंत.', 'ખેડૂતોને જોઈતી દરેક શ્રેણી, ઓર્ગેનિક ખાતરથી લઈને ચોક્કસ પાણીમાં દ્રાવ્ય ગ્રેડ સુધી.'],
  home_feat_eyebrow: ['Featured products', 'चुनिंदा उत्पाद', 'निवडक उत्पादने', 'વિશેષ ઉત્પાદનો'],
  home_feat_h: ['Hand-picked for this season', 'इस मौसम के लिए चुने हुए', 'या हंगामासाठी निवडलेले', 'આ ઋતુ માટે પસંદ કરેલા'],
  home_feat_p: ['Our most trusted products for the crops in the field right now.', 'इस समय खेत में लगी फसलों के लिए हमारे सबसे भरोसेमंद उत्पाद।', 'सध्या शेतात असलेल्या पिकांसाठी आमची सर्वात विश्वासार्ह उत्पादने.', 'અત્યારે ખેતરમાં રહેલા પાકો માટે અમારા સૌથી ભરોસાપાત્ર ઉત્પાદનો.'],
  ban_tag: ['This season', 'इस मौसम', 'या हंगामात', 'આ સિઝન'],
  ban_h: ['Start the crop journey with GNX', 'GNX के साथ फसल यात्रा शुरू करें', 'GNX सोबत पीक प्रवास सुरू करा', 'GNX સાથે પાક યાત્રા શરૂ કરો'],
  ban_p: ['This season, enrich the soil with GNX products and see the difference on your land.', 'इस मौसम GNX उत्पादों से मिट्टी को समृद्ध करें और अपनी ज़मीन पर फर्क देखें।', 'या हंगामात GNX उत्पादनांनी माती समृद्ध करा आणि तुमच्या जमिनीवर फरक पाहा.', 'આ ઋતુમાં GNX ઉત્પાદનોથી જમીનને સમૃદ્ધ કરો અને તમારી જમીન પર ફરક જુઓ.'],
  ban_cta: ['Explore crop kits', 'फसल किट देखें', 'पीक किट पहा', 'પાક કિટ જુઓ'],
  home_crop_eyebrow: ['Start with your crop', 'अपनी फसल से शुरू करें', 'तुमच्या पिकापासून सुरुवात', 'તમારા પાકથી શરૂ કરો'],
  home_crop_h: ['Find exactly what your crop needs from GNX', 'GNX से पाएँ वही जो आपकी फसल को चाहिए', 'GNX कडून तुमच्या पिकाला हवे तेच मिळवा', 'GNX પાસેથી મેળવો એ જ જે તમારા પાકને જોઈએ'],
  why_eyebrow: ['Why GNX', 'GNX क्यों', 'GNX का', 'GNX શા માટે'],
  why_h: ['Healthier soil today, bigger harvests every season', 'आज स्वस्थ मिट्टी, हर मौसम बेहतर उपज', 'आज निरोगी माती, प्रत्येक हंगामात भरघोस उत्पादन', 'આજે તંદુરસ્ત જમીન, દરેક ઋતુમાં વધુ ઉપજ'],
  why_sub: ['Organic and biological inputs that enrich the soil, protect it from damage and lift your harvest, season after season.', 'जैविक उत्पाद जो मिट्टी को उपजाऊ बनाते हैं, उसे नुकसान से बचाते हैं और हर मौसम आपकी उपज बढ़ाते हैं।', 'सेंद्रिय आणि जैविक उत्पादने जी माती सुपीक करतात, तिचे नुकसान टाळतात आणि प्रत्येक हंगामात उत्पादन वाढवतात.', 'જૈવિક ઉત્પાદનો જે જમીનને ફળદ્રુપ બનાવે છે, તેને નુકસાનથી બચાવે છે અને દરેક ઋતુમાં ઉપજ વધારે છે.'],
  why_soil_h: ['Enriches soil', 'मिट्टी को समृद्ध करता है', 'माती समृद्ध करते', 'જમીનને સમૃદ્ધ કરે છે'],
  why_soil_p: ['Restores natural nutrients and improves soil organic carbon, so every season starts on richer ground.', 'प्राकृतिक पोषक तत्व लौटाता है और मिट्टी का जैविक कार्बन बढ़ाता है, ताकि हर मौसम की शुरुआत उपजाऊ ज़मीन से हो।', 'नैसर्गिक अन्नद्रव्ये परत मिळवून देते आणि मातीतील सेंद्रिय कर्ब वाढवते, म्हणजे प्रत्येक हंगाम सुपीक जमिनीवर सुरू होतो.', 'કુદરતી પોષક તત્વો પાછા લાવે છે અને જમીનનો ઓર્ગેનિક કાર્બન વધારે છે, જેથી દરેક ઋતુ ફળદ્રુપ જમીનથી શરૂ થાય.'],
  why_protect_h: ['Prevents soil degradation', 'मिट्टी के क्षरण को रोकता है', 'मातीचा ऱ्हास थांबवते', 'જમીનના ધોવાણને અટકાવે છે'],
  why_protect_p: ['Reduces the adverse effects of chemical fertilizers and keeps your soil alive and productive.', 'रासायनिक उर्वरकों के दुष्प्रभाव कम करता है और मिट्टी को जीवंत व उत्पादक रखता है।', 'रासायनिक खतांचे दुष्परिणाम कमी करते आणि माती जिवंत व उत्पादक ठेवते.', 'રાસાયણિક ખાતરની આડઅસરો ઘટાડે છે અને જમીનને જીવંત અને ઉત્પાદક રાખે છે.'],
  why_yield_h: ['Higher yield', 'अधिक उपज', 'अधिक उत्पादन', 'વધુ ઉપજ'],
  why_yield_p: ['Proven to increase crop yield and quality, from better flowering to fuller, healthier produce.', 'उपज और गुणवत्ता बढ़ाने में सिद्ध, बेहतर फूल से लेकर भरपूर, स्वस्थ उपज तक।', 'उत्पादन व गुणवत्ता वाढवण्यात सिद्ध, चांगल्या फुलोऱ्यापासून भरघोस, निरोगी उत्पादनापर्यंत.', 'ઉપજ અને ગુણવત્તા વધારવામાં સાબિત, સારા ફૂલથી લઈને ભરપૂર, તંદુરસ્ત ઉત્પાદન સુધી.'],
  why1_h: ['Genuine & licensed', 'असली और लाइसेंस प्राप्त', 'अस्सल आणि परवानाधारी', 'અસલી અને લાઇસન્સવાળું'],
  why1_p: ['FCO licence LCFWD2022100814 and ISO 9001:2015 certified quality.', 'FCO लाइसेंस LCFWD2022100814 और ISO 9001:2015 प्रमाणित गुणवत्ता।', 'FCO परवाना LCFWD2022100814 आणि ISO 9001:2015 प्रमाणित गुणवत्ता.', 'FCO લાઇસન્સ LCFWD2022100814 અને ISO 9001:2015 પ્રમાણિત ગુણવત્તા.'],
  why2_h: ['Patented science', 'पेटेंटेड विज्ञान', 'पेटंट विज्ञान', 'પેટન્ટેડ વિજ્ઞાન'],
  why2_p: ['Novel is patented, and was developed and tested with NAU, Navsari.', 'Novel पेटेंटेड है और इसे NAU, नवसारी के साथ विकसित व परखा गया है।', 'Novel पेटंटप्राप्त असून ते NAU, नवसारी सोबत विकसित व तपासले आहे.', 'Novel પેટન્ટેડ છે અને તેને NAU, નવસારી સાથે વિકસાવી અને ચકાસવામાં આવ્યું છે.'],
  why3_h: ['The whole shelf', 'पूरी रेंज', 'संपूर्ण श्रेणी', 'સંપૂર્ણ રેન્જ'],
  why3_p: ['Organic liquid nutrient, mycorrhiza, bio-fertilizers, water-solubles, sulphates and organics — one genuine source.', 'जैविक तरल पोषक, माइकोराइज़ा, जैव-उर्वरक, जल-घुलनशील, सल्फेट और जैविक — एक ही असली स्रोत।', 'सेंद्रिय द्रवरूप पोषक, मायकोरायझा, जैविक खते, विद्राव्य, सल्फेट आणि सेंद्रिय — एकच अस्सल स्रोत.', 'ઓર્ગેનિક લિક્વિડ ન્યુટ્રિઅન્ટ, માઇકોરાઇઝા, જૈવિક ખાતર, દ્રાવ્ય, સલ્ફેટ અને ઓર્ગેનિક — એક જ અસલી સ્રોત.'],
  why4_h: ['Affordable & complete', 'किफायती और संपूर्ण', 'परवडणारे आणि संपूर्ण', 'પરવડે તેવું અને સંપૂર્ણ'],
  why4_p: ['Fair prices for the whole shelf, in both the organic and conventional segments.', 'जैविक और पारंपरिक दोनों श्रेणियों में पूरी रेंज के लिए उचित मूल्य।', 'सेंद्रिय व पारंपरिक दोन्ही श्रेणींमध्ये संपूर्ण रेंजसाठी योग्य किंमत.', 'ઓર્ગેનિક અને પરંપરાગત બંને સેગમેન્ટમાં સંપૂર્ણ રેન્જ માટે વાજબી કિંમત.'],
  home_insights_eyebrow: ['Agricultural insights', 'कृषि जानकारी', 'कृषी माहिती', 'કૃષિ માહિતી'],
  home_insights_h: ['Practical reading for better farming', 'बेहतर खेती के लिए उपयोगी जानकारी', 'चांगल्या शेतीसाठी उपयुक्त वाचन', 'સારી ખેતી માટે ઉપયોગી વાંચન'],
  home_insights_p: ['Season guides, crop nutrition plans, fixes for common problems and government schemes, written for the Indian farmer.', 'मौसम गाइड, फसल पोषण योजनाएं, आम समस्याओं के समाधान और सरकारी योजनाएं, भारतीय किसान के लिए।', 'हंगाम मार्गदर्शक, पीक पोषण योजना, सामान्य समस्यांवर उपाय आणि शासकीय योजना, भारतीय शेतकऱ्यासाठी.', 'સિઝન ગાઇડ, પાક પોષણ યોજના, સામાન્ય સમસ્યાઓના ઉકેલ અને સરકારી યોજનાઓ, ભારતીય ખેડૂત માટે.'],
  mb_eyebrow: ['Your farming partner', 'आपका खेती साथी', 'तुमचा शेतीचा साथीदार', 'તમારો ખેતી સાથી'],
  mb_h: ['Not sure what your crop needs?', 'आपकी फसल को क्या चाहिए, पता नहीं?', 'तुमच्या पिकाला काय हवे, माहीत नाही?', 'તમારા પાકને શું જોઈએ, ખબર નથી?'],
  mb_p: ['Tell GNX Kaka your crop, its stage and the problem you see. You will get the right GNX product, the dose and how to apply it, in your language.', 'GNX काका को अपनी फसल, उसकी अवस्था और दिख रही समस्या बताइए। आपको सही GNX उत्पाद, मात्रा और देने का तरीका आपकी भाषा में मिलेगा।', 'GNX काकांना तुमचे पीक, त्याची अवस्था आणि दिसणारी समस्या सांगा. तुम्हाला योग्य GNX उत्पादन, मात्रा आणि देण्याची पद्धत तुमच्या भाषेत मिळेल.', 'GNX કાકાને તમારો પાક, તેની અવસ્થા અને દેખાતી સમસ્યા કહો. તમને યોગ્ય GNX ઉત્પાદન, માત્રા અને આપવાની રીત તમારી ભાષામાં મળશે.'],
  from_price: ['From', 'से शुरू', 'पासून', 'થી શરૂ'],
  sc_view: ['View', 'देखें', 'पहा', 'જુઓ'],
  wa_chat: ['Chat on WhatsApp', 'व्हाट्सऐप पर बात करें', 'व्हॉट्सॲपवर बोला', 'વૉટ્સએપ પર વાત કરો'],
  nav_login: ['Sign in', 'साइन इन', 'साइन इन', 'સાઇન ઇન'],

  // Footer
  footer_retail: ['For agri-retailers', 'कृषि-विक्रेताओं के लिए', 'कृषी-विक्रेत्यांसाठी', 'કૃષિ-વિક્રેતાઓ માટે'],
  footer_stock: ['Stock the genuine one.', 'असली उत्पाद रखें।', 'अस्सल उत्पादन ठेवा.', 'અસલી ઉત્પાદન રાખો.'],
  become_gnx_dealer: ['Become a GNX dealer →', 'GNX डीलर बनें →', 'GNX डीलर व्हा →', 'GNX ડીલર બનો →'],
  footer_desc: ['Organic bio-stimulants, mycorrhiza, bio-fertilizers, water-solubles, micronutrients, sulphates and organic fertilizers.', 'जैविक बायो-स्टिमुलेंट, माइकोराइज़ा, जैव-उर्वरक, जल-घुलनशील उर्वरक, सूक्ष्म पोषक तत्व, सल्फेट और जैविक खाद।', 'सेंद्रिय बायो-स्टिम्युलंट, मायकोरायझा, जैविक खते, विद्राव्य खते, सूक्ष्म अन्नद्रव्ये, सल्फेट आणि सेंद्रिय खते.', 'ઓર્ગેનિક બાયો-સ્ટિમ્યુલન્ટ, માઇકોરાઇઝા, જૈવિક ખાતર, પાણીમાં દ્રાવ્ય ખાતર, સૂક્ષ્મ પોષક તત્વો, સલ્ફેટ અને ઓર્ગેનિક ખાતર.'],
  f_company: ['Company', 'कंपनी', 'कंपनी', 'કંપની'],
  f_about: ['About GNX', 'GNX के बारे में', 'GNX विषयी', 'GNX વિશે'],
  f_whygenuine: ['Why GNX', 'GNX क्यों', 'GNX का', 'GNX શા માટે'],
  f_team: ['Our team', 'हमारी टीम', 'आमची टीम', 'અમારી ટીમ'],
  f_locations: ['Our locations', 'हमारे स्थान', 'आमची ठिकाणे', 'અમારાં સ્થળો'],
  f_contact_link: ['Contact', 'संपर्क', 'संपर्क', 'સંપર્ક'],
  f_help: ['Help', 'सहायता', 'मदत', 'મદદ'],
  f_allproducts: ['All products', 'सभी उत्पाद', 'सर्व उत्पादने', 'બધા ઉત્પાદનો'],
  f_cropguides: ['Crop nutrition guides', 'फसल पोषण गाइड', 'पीक पोषण मार्गदर्शक', 'પાક પોષણ માર્ગદર્શિકા'],
  f_faq: ['FAQs', 'सामान्य प्रश्न', 'सामान्य प्रश्न', 'સામાન્ય પ્રશ્નો'],
  f_shipping: ['Shipping & delivery', 'शिपिंग और डिलीवरी', 'शिपिंग व वितरण', 'શિપિંગ અને ડિલિવરી'],
  f_returns: ['Cancellations & refunds', 'रद्दीकरण और रिफंड', 'रद्द करणे व परतावा', 'રદ અને રિફંડ'],
  f_privacy: ['Privacy policy', 'गोपनीयता नीति', 'गोपनीयता धोरण', 'ગોપનીયતા નીતિ'],
  f_terms: ['Terms & conditions', 'नियम और शर्तें', 'अटी व शर्ती', 'નિયમો અને શરતો'],
  f_myacct: ['My account & orders', 'मेरा खाता और ऑर्डर', 'माझे खाते व ऑर्डर', 'મારું ખાતું અને ઓર્ડર'],
  f_available: ['Also available on', 'यहाँ भी उपलब्ध', 'येथेही उपलब्ध', 'અહીં પણ ઉપલબ્ધ'],
  f_rights: ['All rights reserved.', 'सर्वाधिकार सुरक्षित।', 'सर्व हक्क राखीव.', 'સર્વ હક્ક સુરક્ષિત.'],
  become_dealer: ['Become a dealer', 'डीलर बनें', 'डीलर व्हा', 'ડીલર બનો'],
  f_touch: ['Get in touch', 'संपर्क करें', 'संपर्क साधा', 'સંપર્ક કરો'],
  policies: ['Policies & Terms', 'नीतियाँ व शर्तें', 'धोरणे व अटी', 'નીતિઓ અને શરતો'],
  admin_link: ['Admin Portal', 'एडमिन पोर्टल', 'अ‍ॅडमिन पोर्टल', 'એડમિન પોર્ટલ'],

  // Product Detail Page
  reviews: ['reviews', 'समीक्षाएँ', 'पुनरावलोकने', 'સમીક્ષાઓ'],
  pdp_bulk_pill: ['Bulk / Institutional Pack · Direct Factory Dispatch', 'थोक / संस्थागत पैक · सीधे कारखाने से डिस्पैच', 'घाऊक / संस्थात्मक पॅक · थेट कारखान्यातून पाठवणी', 'જથ્થાબંધ / સંસ્થાકીય પૅક · સીધા ફેક્ટરીથી ડિસ્પૅચ'],
  pdp_hurry_pre: ['Hurry — only', 'जल्दी करें — केवल', 'लवकर करा — फक्त', 'જલ્દી કરો — માત્ર'],
  pdp_hurry_post: ['packs left', 'पैक बचे हैं', 'पॅक शिल्लक', 'પૅક બાકી છે'],
  pdp_in_stock_pre: ['✓ In Stock', '✓ स्टॉक में उपलब्ध', '✓ स्टॉकमध्ये उपलब्ध', '✓ સ્ટોકમાં ઉપલબ્ધ'],
  pdp_in_stock_post: ['available · Ships from Navi Mumbai', 'उपलब्ध · नवी मुंबई से डिस्पैच', 'उपलब्ध · नवी मुंबईतून पाठवणी', 'ઉપલબ્ધ · નવી મુંબઈથી ડિસ્પૅચ'],
  pdp_tax_bulk: ['Bulk / Dealer pricing available on WhatsApp or call', 'थोक / डीलर कीमत व्हाट्सऐप या कॉल पर उपलब्ध', 'घाऊक / डीलर दर व्हॉट्सअ‍ॅप किंवा कॉलवर उपलब्ध', 'જથ્થાબંધ / ડીલર ભાવ વૉટ્સએપ કે કૉલ પર ઉપલબ્ધ'],
  pdp_tax_incl: ['GST Tax Invoice included', 'GST टैक्स इनवॉइस शामिल', 'GST टॅक्स इनव्हॉइस समाविष्ट', 'GST ટૅક્સ ઇન્વૉઇસ સામેલ'],
  pdp_incl_gst: ['Inclusive of', 'शामिल:', 'समाविष्ट:', 'સામેલ:'],
  pin_lbl: ['Check Delivery & COD by Pincode', 'पिनकोड से डिलीवरी और COD जाँचें', 'पिनकोडवरून डिलिव्हरी व COD तपासा', 'પિનકોડથી ડિલિવરી અને COD તપાસો'],
  pin_ph: ['e.g. 422001 (Nashik)', 'जैसे 422001 (नासिक)', 'उदा. 422001 (नाशिक)', 'દા.ત. 422001 (નાસિક)'],
  pin_check: ['Check', 'जाँचें', 'तपासा', 'તપાસો'],
  pin_avail: ['Delivery available to', 'डिलीवरी उपलब्ध:', 'डिलिव्हरी उपलब्ध:', 'ડિલિવરી ઉપલબ્ધ:'],
  pin_in: ['in', 'में', 'मध्ये', 'માં'],
  pin_cod_yes: ['COD Available', 'COD उपलब्ध', 'COD उपलब्ध', 'COD ઉપલબ્ધ'],
  pin_prepaid: ['Prepaid UPI/Card', 'प्रीपेड UPI/कार्ड', 'प्रीपेड UPI/कार्ड', 'પ્રીપેઇડ UPI/કાર્ડ'],
  acre_h: ['Farm Acreage & Pack Calculator', 'एकड़ के अनुसार मात्रा कैलकुलेटर', 'एकरनुसार प्रमाण कॅल्क्युलेटर', 'એકર મુજબ જથ્થો કેલ્ક્યુલેટર'],
  acre_sub: ['Select your farm area to know how many packs you need:', 'जानें कि आपके खेत के लिए कितने पैक चाहिए:', 'तुमच्या शेतासाठी किती पॅक लागतील ते पहा:', 'તમારા ખેતર માટે કેટલા પૅક જોઈએ તે જાણો:'],
  acres: ['Acres', 'एकड़', 'एकर', 'એકર'],
  acre_rec: ['Recommended:', 'सुझाव:', 'शिफारस:', 'ભલામણ:'],
  acre_add: ['Add recommended', 'सुझाई मात्रा जोड़ें', 'शिफारस प्रमाण जोडा', 'ભલામણ કરેલ ઉમેરો'],
  call_to_order: ['📞 Call to Order:', '📞 कॉल करके ऑर्डर करें:', '📞 कॉल करून ऑर्डर करा:', '📞 કૉલ કરીને ઓર્ડર કરો:'],
  share_wa: ['↗ Share on WhatsApp', '↗ व्हाट्सऐप पर शेयर करें', '↗ व्हॉट्सअ‍ॅपवर शेअर करा', '↗ વૉટ્સએપ પર શેર કરો'],
  benefits_h: ['Key benefits', 'मुख्य लाभ', 'मुख्य फायदे', 'મુખ્ય લાભ'],
  usage_h: ['How to use', 'उपयोग कैसे करें', 'कसे वापरावे', 'કેવી રીતે વાપરવું'],
  dosage_h: ['Recommended Dosage', 'सुझाई गई मात्रा', 'शिफारस केलेली मात्रा', 'ભલામણ કરેલ માત્રા'],
  th_crop: ['Crop / Use', 'फसल / उपयोग', 'पीक / वापर', 'પાક / ઉપયોગ'],
  th_rate: ['Rate', 'दर', 'प्रमाण', 'પ્રમાણ'],
  th_apply: ['How to apply', 'कैसे डालें', 'कसे वापरावे', 'કેવી રીતે આપવું'],
  details_h: ['Product details', 'उत्पाद विवरण', 'उत्पादन तपशील', 'ઉત્પાદન વિગત'],
  d_form: ['Form', 'रूप', 'स्वरूप', 'સ્વરૂપ'],
  d_pack: ['Pack sizes', 'पैक आकार', 'पॅक आकार', 'પૅક સાઇઝ'],
  d_crops: ['Best for crops', 'किन फसलों के लिए', 'कोणत्या पिकांसाठी', 'કયા પાકો માટે'],
  bulk_quote: ['Enquire for Bulk Quote', 'थोक कीमत के लिए पूछें', 'घाऊक दरासाठी विचारा', 'જથ્થાબંધ ભાવ માટે પૂછો'],
  farmer_revs: ['Verified Farmer Reviews', 'किसानों की समीक्षाएँ', 'शेतकऱ्यांची मते', 'ખેડૂતોના પ્રતિભાવ'],
  verified_farmer: ['✓ Verified Farmer', '✓ प्रमाणित किसान', '✓ प्रमाणित शेतकरी', '✓ પ્રમાણિત ખેડૂત'],
  no_reviews_yet: ['Be the first farmer to review this product!', 'इस उत्पाद की पहली समीक्षा लिखने वाले किसान बनें!', 'या उत्पादनावर पहिले मत देणारे शेतकरी व्हा!', 'આ ઉત્પાદન પર પ્રથમ સમીક્ષા આપનાર ખેડૂત બનો!'],
  rev_form_h: ['Share Your Farm Experience', 'अपना खेती अनुभव साझा करें', 'तुमचा शेती अनुभव सांगा', 'તમારો ખેતી અનુભવ શેર કરો'],
  rev_ph_name: ['Your Name (e.g. Ramesh Patil)', 'आपका नाम (जैसे रमेश पाटिल)', 'तुमचे नाव (उदा. रमेश पाटील)', 'તમારું નામ (દા.ત. રમેશ પટેલ)'],
  rev_ph_loc: ['Village / District / State', 'गाँव / जिला / राज्य', 'गाव / जिल्हा / राज्य', 'ગામ / જિલ્લો / રાજ્ય'],
  rev_ph_crop: ['Crop (e.g. Grapes, Sugarcane, Tomato)', 'फसल (जैसे अंगूर, गन्ना, टमाटर)', 'पीक (उदा. द्राक्ष, ऊस, टोमॅटो)', 'પાક (દા.ત. દ્રાક્ષ, શેરડી, ટામેટાં)'],
  rev_ph_text: ['How did this product perform on your farm?', 'यह उत्पाद आपके खेत में कैसा काम किया?', 'हे उत्पादन तुमच्या शेतात कसे काम केले?', 'આ ઉત્પાદને તમારા ખેતરમાં કેવું પરિણામ આપ્યું?'],
  rev_submit: ['Submit Review', 'समीक्षा भेजें', 'समीक्षा पाठवा', 'સમીક્ષા મોકલો'],
  rev_saved: ['✓ Thank you! Your review is published.', '✓ धन्यवाद! आपकी समीक्षा प्रकाशित हो गई है।', '✓ धन्यवाद! तुमचे मत प्रकाशित झाले आहे.', '✓ આભાર! તમારી સમીક્ષા પ્રકાશિત થઈ ગઈ છે.'],
  related_prods: ['You may also need', 'ये भी ज़रूरी हो सकते हैं', 'हे देखील उपयोगी पडू शकते', 'આ પણ જરૂરી હોઈ શકે'],

  // Cart & Checkout
  cart_title: ['Your cart', 'आपकी कार्ट', 'तुमची कार्ट', 'તમારી કાર્ટ'],
  cart_empty_t: ['Your cart is empty', 'आपकी कार्ट खाली है', 'तुमची कार्ट रिकामी आहे', 'તમારી કાર્ટ ખાલી છે'],
  cart_empty_p: ['Add genuine GNX products and check out securely with Online Payment or Cash on Delivery.', 'असली GNX उत्पाद जोड़ें और ऑनलाइन भुगतान या कैश ऑन डिलीवरी से सुरक्षित ऑर्डर करें।', 'अस्सल GNX उत्पादने जोडा आणि ऑनलाइन पेमेंट किंवा कॅश ऑन डिलिव्हरीने सुरक्षित ऑर्डर करा.', 'અસલી GNX ઉત્પાદનો ઉમેરો અને ઓનલાઇન પેમેન્ટ કે કૅશ ઓન ડિલિવરીથી સુરક્ષિત ઓર્ડર કરો.'],
  browse: ['Browse products', 'उत्पाद देखें', 'उत्पादने पहा', 'ઉત્પાદનો જુઓ'],
  each: ['each', 'प्रत्येक', 'प्रत्येकी', 'દરેક'],
  remove: ['Remove', 'हटाएँ', 'काढा', 'દૂર કરો'],
  order_summary: ['Order summary', 'ऑर्डर सारांश', 'ऑर्डर सारांश', 'ઓર્ડર સારાંશ'],
  subtotal: ['Subtotal', 'उप-योग', 'उप-बेरीज', 'સબટોટલ'],
  items_lbl: ['items', 'वस्तुएँ', 'वस्तू', 'વસ્તુઓ'],
  delivery: ['Delivery', 'डिलीवरी', 'डिलिव्हरी', 'ડિલિવરી'],
  delivery_free_ret: ['FREE (retail)', 'मुफ़्त (रिटेल)', 'मोफत (रिटेल)', 'મફત (રિટેલ)'],
  delivery_calc: ['Calculated at checkout', 'चेकआउट पर तय होगा', 'चेकआउटला ठरेल', 'ચેકઆઉટ પર ગણાશે'],
  total: ['Total', 'कुल', 'एकूण', 'કુલ'],
  proceed: ['Proceed to checkout', 'चेकआउट पर जाएँ', 'चेकआउटला जा', 'ચેકઆઉટ પર જાઓ'],
  continue: ['Continue shopping', 'खरीदारी जारी रखें', 'खरेदी सुरू ठेवा', 'ખરીદી ચાલુ રાખો'],
  cart_trust_note: ['Free delivery above ₹1,499 · Cash on Delivery & UPI available · Official GST Invoice included.', '₹1,499+ पर मुफ़्त डिलीवरी · COD व UPI उपलब्ध · आधिकारिक GST बिल शामिल।', '₹1,499+ वर मोफत डिलिव्हरी · COD व UPI उपलब्ध · अधिकृत GST बिल समाविष्ट.', '₹1,499+ પર મફત ડિલિવરી · COD અને UPI ઉપલબ્ધ · સત્તાવાર GST બિલ સામેલ.'],

  checkout_title: ['Checkout', 'चेकआउट', 'चेकआउट', 'ચેકઆઉટ'],
  delivery_details: ['Delivery details', 'डिलीवरी विवरण', 'वितरण तपशील', 'ડિલિવરી વિગતો'],
  have_account_otp: ['Have an account? Sign in with OTP →', 'खाता है? OTP से साइन इन करें →', 'खाते आहे का? OTP ने साइन इन करा →', 'ખાતું છે? OTP થી સાઇન ઇન કરો →'],
  saved_addr_tap: ['1-Tap Saved Addresses:', '1-टैप सहेजे गए पते:', '1-टॅप जतन पत्ते:', '1-ટૅપ સાચવેલા સરનામાં:'],
  ph_fullname: ['Full name *', 'पूरा नाम *', 'पूर्ण नाव *', 'પૂરું નામ *'],
  ph_mobile10: ['10-digit Mobile *', '10 अंकों का मोबाइल नंबर *', '10 अंकी मोबाईल नंबर *', '10 અંકનો મોબાઇલ નંબર *'],
  ph_email_opt: ['Email (optional)', 'ईमेल (वैकल्पिक)', 'ईमेल (ऐच्छिक)', 'ઈમેલ (વૈકલ્પિક)'],
  ph_address: ['Full address (House/Plot, Village, Taluka) *', 'पूरा पता (मकान/प्लॉट, गाँव, तहसील) *', 'पूर्ण पत्ता (घर/प्लॉट, गाव, तालुका) *', 'પૂરું સરનામું (મકાન/પ્લોટ, ગામ, તાલુકો) *'],
  ph_pincode: ['6-digit Pincode *', '6 अंकों का पिनकोड *', '6 अंकी पिनकोड *', '6 અંકનો પિનકોડ *'],
  ph_city: ['Village / City *', 'गाँव / शहर *', 'गाव / शहर *', 'ગામ / શહેર *'],
  ph_state: ['State *', 'राज्य *', 'राज्य *', 'રાજ્ય *'],
  ph_crop_opt: ['Crop (optional)', 'फसल (वैकल्पिक)', 'पीक (ऐच्छिक)', 'પાક (વૈકલ્પિક)'],
  ph_acres_opt: ['Farm Area (Acres, optional)', 'खेत का क्षेत्रफल (एकड़, वैकल्पिक)', 'शेत क्षेत्र (एकर, ऐच्छिक)', 'ખેતર વિસ્તાર (એકર, વૈકલ્પિક)'],
  ph_gstin_opt: ['Business / Dealer GSTIN (optional — for GST Tax Invoice)', 'व्यापार / डीलर GSTIN (वैकल्पिक — GST बिल हेतु)', 'व्यवसाय / डीलर GSTIN (ऐच्छिक — GST बिलासाठी)', 'વ્યવસાય / ડીલર GSTIN (વૈકલ્પિક — GST બિલ માટે)'],
  choose_pay: ['Choose Payment Method', 'भुगतान का तरीका चुनें', 'पेमेंट पद्धत निवडा', 'ચુકવણીની રીત પસંદ કરો'],
  pay_online: ['Pay Online (UPI / GPay / PhonePe / Card)', 'ऑनलाइन भुगतान (UPI / GPay / PhonePe / कार्ड)', 'ऑनलाइन पेमेंट (UPI / GPay / PhonePe / कार्ड)', 'ઓનલાઇન ચુકવણી (UPI / GPay / PhonePe / કાર્ડ)'],
  pay_online_sub: ['Razorpay UPI / Cards · Instant Confirmation', 'Razorpay UPI / कार्ड · तुरंत पुष्टि', 'Razorpay UPI / कार्ड · त्वरित पुष्टी', 'Razorpay UPI / કાર્ડ · તુરંત કન્ફર્મેશન'],
  pay_cod: ['Cash on Delivery (COD)', 'कैश ऑन डिलीवरी (COD)', 'कॅश ऑन डिलिव्हरी (COD)', 'કૅશ ઓન ડિલિવરી (COD)'],
  pay_cod_sub: ['Pay cash or UPI on delivery', 'डिलीवरी पर नकद या UPI दें', 'डिलिव्हरीवर रोख किंवा UPI द्या', 'ડિલિવરી પર રોકડ કે UPI ચૂકવો'],
  processing: ['Processing…', 'प्रक्रिया हो रही है…', 'प्रक्रिया सुरू आहे…', 'પ્રક્રિયા ચાલુ છે…'],
  place_cod: ['Place COD Order', 'COD ऑर्डर करें', 'COD ऑर्डर करा', 'COD ઓર્ડર કરો'],
  pay_securely: ['Pay Securely', 'सुरक्षित भुगतान करें', 'सुरक्षित पेमेंट करा', 'સુરક્ષિત ચુકવણી કરો'],
  free_ship_unlocked: ['✓ Free Delivery Unlocked!', '✓ मुफ़्त डिलीवरी मिल गई!', '✓ मोफत डिलिव्हरी मिळाली!', '✓ મફત ડિલિવરી મળી ગઈ!'],
  free_ship_add_pre: ['Add', 'मुफ़्त डिलीवरी के लिए', 'मोफत डिलिव्हरीसाठी आणखी', 'મફત ડિલિવરી માટે વધુ'],
  free_ship_add_post: ['more for FREE Delivery', 'और जोड़ें', 'जोडा', 'ઉમેરો'],
  coupon_ph: ['Coupon (e.g. KISAN10)', 'कूपन कोड (जैसे KISAN10)', 'कूपन कोड (उदा. KISAN10)', 'કૂપન કોડ (દા.ત. KISAN10)'],
  apply_btn: ['Apply', 'लागू करें', 'लागू करा', 'લાગુ કરો'],
  applied_lbl: ['applied', 'लागू हुआ', 'लागू झाले', 'લાગુ થયું'],
  discount_lbl: ['Discount', 'छूट', 'सवलत', 'ડિસ્કાઉન્ટ'],
  free_lbl: ['FREE', 'मुफ़्त', 'मोफत', 'મફત'],
  cod_fee: ['COD Fee', 'COD शुल्क', 'COD शुल्क', 'COD ફી'],
  taxable_val: ['Taxable Value', 'कर-योग्य मूल्य', 'करपात्र मूल्य', 'કરપાત્ર મૂલ્ય'],
  order_placed: ['Order placed!', 'ऑर्डर हो गया!', 'ऑर्डर झाला!', 'ઓર્ડર થઈ ગયો!'],
  order_saved_eta: ['Estimated delivery:', 'अनुमानित डिलीवरी:', 'अंदाजित डिलिव्हरी:', 'અંદાજિત ડિલિવરી:'],
  print_inv: ['Print / Download GST Invoice', 'GST बिल प्रिंट / डाउनलोड करें', 'GST बिल प्रिंट / डाउनलोड करा', 'GST બિલ પ્રિન્ટ / ડાઉનલોડ કરો'],
  track_this: ['Track This Order', 'यह ऑर्डर ट्रैक करें', 'हा ऑर्डर ट्रॅक करा', 'આ ઓર્ડર ટ્રેક કરો'],
  send_wa: ['Send on WhatsApp', 'व्हाट्सऐप पर भेजें', 'व्हॉट्सअ‍ॅपवर पाठवा', 'વૉટ્સએપ પર મોકલો'],

  // Track Order Page
  track_h1: ['Track Your Order', 'अपना ऑर्डर ट्रैक करें', 'तुमचा ऑर्डर ट्रॅक करा', 'તમારો ઓર્ડર ટ્રેક કરો'],
  track_sub: ['Enter your Order ID (e.g. GNX2611-1001) or 10-digit mobile number to view status & download GST invoice.', 'स्टेटस देखने व GST बिल डाउनलोड करने के लिए अपना ऑर्डर आईडी (जैसे GNX2611-1001) या 10 अंकों का मोबाइल नंबर डालें।', 'स्थिती पाहण्यासाठी आणि GST बिल डाउनलोड करण्यासाठी तुमचा ऑर्डर आयडी (उदा. GNX2611-1001) किंवा 10 अंकी मोबाईल नंबर टाका.', 'સ્ટેટસ જોવા અને GST બિલ ડાઉનલોડ કરવા માટે તમારો ઓર્ડર ID (દા.ત. GNX2611-1001) અથવા 10 અંકનો મોબાઇલ નંબર નાખો.'],
  track_ph: ['Order ID or 10-digit Mobile Number…', 'ऑर्डर आईडी या 10 अंकों का मोबाइल नंबर…', 'ऑर्डर आयडी किंवा 10 अंकी मोबाईल नंबर…', 'ઓર્ડર ID અથવા 10 અંકનો મોબાઇલ નંબર…'],
  track_btn: ['Track Order →', 'ऑर्डर ट्रैक करें →', 'ऑर्डर ट्रॅक करा →', 'ઓર્ડર ટ્રેક કરો →'],
  track_loading: ['Searching orders…', 'ऑर्डर खोजे जा रहे हैं…', 'ऑर्डर शोधत आहे…', 'ઓર્ડર શોધી રહ્યા છીએ…'],
  track_none: ['No orders found for', 'इसके लिए कोई ऑर्डर नहीं मिला:', 'यासाठी कोणताही ऑर्डर सापडला नाही:', 'આ માટે કોઈ ઓર્ડર મળ્યો નથી:'],
  need_help: ['Need help? Call +91 90764 17777', 'मदद चाहिए? कॉल करें +91 90764 17777', 'मदत हवी आहे का? कॉल करा +91 90764 17777', 'મદદ જોઈએ છે? કૉલ કરો +91 90764 17777'],
  invoice_lbl: ['Invoice', 'बिल नं.', 'बिल क्र.', 'બિલ નં.'],
  courier_lbl: ['Courier', 'कूरियर', 'कुरियर', 'કુરિયર'],
  cancel_order: ['Cancel Order', 'ऑर्डर रद्द करें', 'ऑर्डर रद्द करा', 'ઓર્ડર રદ કરો'],

  // Customer Portal (/account)
  acc_h1: ['GNX Kisan & Customer Portal', 'GNX किसान एवं ग्राहक पोर्टल', 'GNX शेतकरी व ग्राहक पोर्टल', 'GNX ખેડૂત અને ગ્રાહક પોર્ટલ'],
  acc_sub: ['Sign in with your 10-digit mobile number to view your purchase history, 1-click reorder, download GST invoices & manage farm delivery addresses.', 'अपने 10 अंकों के मोबाइल नंबर से साइन इन करें — खरीद इतिहास देखें, 1-क्लिक री-ऑर्डर करें, GST बिल डाउनलोड करें व पते संभालें।', 'तुमच्या 10 अंकी मोबाईल नंबरने साइन इन करा — खरेदी इतिहास पहा, 1-क्लिक पुन्हा ऑर्डर करा, GST बिल डाउनलोड करा व पत्ते जतन करा.', 'તમારા 10 અંકના મોબાઇલ નંબરથી સાઇન ઇન કરો — ખરીદી ઇતિહાસ જુઓ, 1-ક્લિક ફરી ઓર્ડર કરો, GST બિલ ડાઉનલોડ કરો અને સરનામાં સાચવો.'],
  acc_otp_eyebrow: ['Fast Mobile OTP Sign In', 'तेज़ मोबाइल OTP लॉगिन', 'जलद मोबाईल OTP लॉगिन', 'ઝડપી મોબાઇલ OTP લૉગિન'],
  acc_welcome: ['Welcome, Farmer / Buyer', 'स्वागत है, किसान / ग्राहक', 'स्वागत आहे, शेतकरी / ग्राहक', 'સ્વાગત છે, ખેડૂત / ગ્રાહક'],
  acc_no_pass: ['No password needed. Use the same mobile number you used while ordering to see all your past orders automatically.', 'पासवर्ड की ज़रूरत नहीं। ऑर्डर करते समय दिया गया मोबाइल नंबर डालें — आपके सभी पुराने ऑर्डर अपने-आप दिख जाएँगे।', 'पासवर्डची गरज नाही. ऑर्डर करताना दिलेला मोबाईल नंबर वापरा — तुमचे सर्व जुने ऑर्डर आपोआप दिसतील.', 'પાસવર્ડની જરૂર નથી. ઓર્ડર કરતી વખતે આપેલો મોબાઇલ નંબર નાખો — તમારા બધા જૂના ઓર્ડર આપમેળે દેખાશે.'],
  acc_mob_lbl: ['10-Digit Mobile Number', '10 अंकों का मोबाइल नंबर', '10 अंकी मोबाईल नंबर', '10 અંકનો મોબાઇલ નંબર'],
  acc_send_otp: ['Send 6-Digit OTP →', '6 अंकों का OTP भेजें →', '6 अंकी OTP पाठवा →', '6 અંકનો OTP મોકલો →'],
  acc_sending: ['Sending OTP…', 'OTP भेजा जा रहा है…', 'OTP पाठवत आहे…', 'OTP મોકલી રહ્યા છીએ…'],
  acc_otp_sent: ['✓ OTP sent to', '✓ OTP भेजा गया:', '✓ OTP पाठवला:', '✓ OTP મોકલવામાં આવ્યો:'],
  acc_enter_otp: ['Enter 6-Digit OTP', '6 अंकों का OTP डालें', '6 अंकी OTP टाका', '6 અંકનો OTP નાખો'],
  acc_verify: ['Verify & Open My Account →', 'सत्यापित करें और खाता खोलें →', 'पडताळा व माझे खाते उघडा →', 'ચકાસો અને મારું ખાતું ખોલો →'],
  acc_verifying: ['Verifying…', 'सत्यापन हो रहा है…', 'पडताळणी सुरू…', 'ચકાસણી ચાલુ…'],
  acc_change_mob: ['← Change Mobile Number', '← मोबाइल नंबर बदलें', '← मोबाईल नंबर बदला', '← મોબાઇલ નંબર બદલો'],
  acc_perk1: ['✓ Complete Purchase History & Live Tracking', '✓ पूरा खरीद इतिहास और लाइव ट्रैकिंग', '✓ संपूर्ण खरेदी इतिहास व थेट ट्रॅकिंग', '✓ સંપૂર્ણ ખરીદી ઇતિહાસ અને લાઇવ ટ્રેકિંગ'],
  acc_perk2: ['✓ 1-Click Buy Again for Repeat Crop Schedules', '✓ अगली फसल के लिए 1-क्लिक में दोबारा ऑर्डर', '✓ पुढील हंगामासाठी 1-क्लिकमध्ये पुन्हा खरेदी', '✓ આગામી પાક માટે 1-ક્લિકમાં ફરી ખરીદી'],
  acc_perk3: ['✓ Instant A4 GST Tax Invoice Downloads', '✓ तुरंत A4 GST टैक्स इनवॉइस डाउनलोड', '✓ त्वरित A4 GST टॅक्स इनव्हॉइस डाउनलोड', '✓ તુરંત A4 GST ટૅક્સ ઇન્વૉઇસ ડાઉનલોડ'],
  acc_perk4: ['✓ Saved Home / Farm Plot Addresses & Favourites', '✓ सहेजे गए घर / खेत के पते और पसंदीदा उत्पाद', '✓ जतन घर / शेताचे पत्ते व आवडती उत्पादने', '✓ સાચવેલા ઘર / ખેતરના સરનામાં અને પસંદગીના ઉત્પાદનો'],
  acc_namaste: ['Namaste', 'नमस्ते', 'नमस्कार', 'નમસ્તે'],
  acc_farmer: ['Farmer', 'किसान जी', 'शेतकरी बंधू', 'ખેડૂત મિત્ર'],
  acc_shop_inputs: ['Shop Inputs →', 'उत्पाद खरीदें →', 'उत्पादने खरेदी करा →', 'ઉત્પાદનો ખરીદો →'],
  acc_sign_out: ['Sign Out', 'साइन आउट', 'साइन आउट', 'સાઇન આઉટ'],
  kpi_orders: ['Total Orders', 'कुल ऑर्डर', 'एकूण ऑर्डर', 'કુલ ઓર્ડર'],
  kpi_spent: ['Total Purchased', 'कुल खरीद', 'एकूण खरेदी', 'કુલ ખરીદી'],
  kpi_active: ['Active Shipments', 'सक्रिय डिलीवरी', 'सक्रिय वितरण', 'સક્રિય શિપમેન્ટ'],
  kpi_saved: ['Saved Products', 'सहेजे उत्पाद', 'जतन उत्पादने', 'સાચવેલા ઉત્પાદનો'],
  tab_orders: ['Purchase History', 'खरीद इतिहास', 'खरेदी इतिहास', 'ખરીદી ઇતિહાસ'],
  tab_addresses: ['Saved Addresses', 'सहेजे गए पते', 'जतन पत्ते', 'સાચવેલા સરનામાં'],
  tab_profile: ['My Profile & Farm', 'मेरा प्रोफ़ाइल व खेत', 'माझे प्रोफाइल व शेत', 'મારી પ્રોફાઇલ અને ખેતર'],
  tab_wishlist: ['Saved Products', 'पसंदीदा उत्पाद', 'जतन उत्पादने', 'સાચવેલા ઉત્પાદનો'],
  tab_support: ['Returns & Support', 'रिटर्न व सहायता', 'रिटर्न व मदत', 'રિટર્ન અને મદદ'],
  flt_all: ['All Orders', 'सभी ऑर्डर', 'सर्व ऑर्डर', 'બધા ઓર્ડર'],
  flt_active: ['In Progress', 'प्रगति में', 'प्रगतीपथावर', 'પ્રગતિમાં'],
  flt_delivered: ['Delivered', 'डिलीवर हुए', 'वितरित झालेले', 'ડિલિવર થયેલ'],
  flt_cancelled: ['Cancelled / Returned', 'रद्द / वापस', 'रद्द / परत', 'રદ / પરત'],
  buy_again: ['↻ Buy Again (1-Click Reorder)', '↻ फिर से खरीदें (1-क्लिक)', '↻ पुन्हा खरेदी करा (1-क्लिक)', '↻ ફરી ખરીદો (1-ક્લિક)'],
  report_return: ['Report Damage / Return', 'नुकसान / रिटर्न रिपोर्ट करें', 'नुकसान / रिटर्न नोंदवा', 'નુકસાન / રિટર્ન નોંધાવો'],
  addr_h: ['Saved Farm & Home Addresses', 'सहेजे गए खेत व घर के पते', 'जतन शेत व घराचे पत्ते', 'સાચવેલા ખેતર અને ઘરના સરનામાં'],
  addr_add: ['+ Add New Address', '+ नया पता जोड़ें', '+ नवीन पत्ता जोडा', '+ નવું સરનામું ઉમેરો'],
  addr_save: ['Save Address', 'पता सहेजें', 'पत्ता जतन करा', 'સરનામું સાચવો'],
  addr_default: ['Default', 'मुख्य पता', 'मुख्य पत्ता', 'મુખ્ય સરનામું'],
  addr_set_def: ['Set as Default', 'मुख्य पता बनाएँ', 'मुख्य पत्ता करा', 'મુખ્ય સરનામું બનાવો'],
  prof_h: ['My Profile & Farm Information', 'मेरा प्रोफ़ाइल और खेती जानकारी', 'माझे प्रोफाइल व शेती माहिती', 'મારી પ્રોફાઇલ અને ખેતી માહિતી'],
  prof_save: ['Save Profile Changes', 'प्रोफ़ाइल सहेजें', 'प्रोफाइल जतन करा', 'પ્રોફાઇલ સાચવો'],
  wish_empty_h: ['No saved products yet', 'अभी कोई सहेजा गया उत्पाद नहीं', 'अद्याप कोणतेही जतन उत्पादन नाही', 'હજુ સુધી કોઈ સાચવેલ ઉત્પાદન નથી'],
  wish_empty_p: ['Tap the ♡ heart icon on any product to bookmark it for your next Kharif or Rabi season.', 'अपने अगले खरीफ या रबी मौसम के लिए किसी भी उत्पाद पर ♡ आइकन दबाकर सहेजें।', 'पुढील खरीप किंवा रब्बी हंगामासाठी कोणत्याही उत्पादनावरील ♡ चिन्हावर टॅप करून जतन करा.', 'આગામી ખરીફ કે રવી સિઝન માટે કોઈપણ ઉત્પાદન પર ♡ આઇકન દબાવી સાચવો.'],
  supp_ret_h: ['My Return & Replacement Requests', 'मेरे रिटर्न व रिप्लेसमेंट अनुरोध', 'माझ्या रिटर्न व बदली विनंत्या', 'મારી રિટર્ન અને રિપ્લેસમેન્ટ વિનંતીઓ'],
  supp_rev_h: ['My Product Reviews', 'मेरी उत्पाद समीक्षाएँ', 'माझी उत्पादन मते', 'મારી ઉત્પાદન સમીક્ષાઓ'],
  supp_desk_h: ['GNX Kisan Helpline & Agronomist Desk', 'GNX किसान हेल्पलाइन व कृषि विशेषज्ञ', 'GNX शेतकरी हेल्पलाइन व कृषी तज्ज्ञ', 'GNX ખેડૂત હેલ્પલાઇન અને કૃષિ નિષ્ણાત'],
  supp_desk_p: ['Need dosage help, damaged bottle replacement, or bulk 50 kg quotes? Talk directly to our team.', 'मात्रा की सलाह, खराब बोतल बदलवाना या 50 किग्रा थोक भाव — सीधे हमारी टीम से बात करें।', 'मात्रा सल्ला, खराब बाटली बदलणे किंवा 50 किलो घाऊक दर — थेट आमच्या टीमशी बोला.', 'માત્રાની સલાહ, ખરાબ બોટલ બદલાવવી કે 50 કિલો જથ્થાબંધ ભાવ — સીધા અમારી ટીમ સાથે વાત કરો.'],
  call_helpline: ['📞 Call Kisan Helpline', '📞 किसान हेल्पलाइन पर कॉल करें', '📞 शेतकरी हेल्पलाइनवर कॉल करा', '📞 ખેડૂત હેલ્પલાઇન પર કૉલ કરો'],

  // About & Team Pages (v18.4)
  about_eyebrow: ['About GNX', 'GNX के बारे में', 'GNX विषयी', 'GNX વિશે'],
  about_h1: ['Rooted in science. Committed to the soil.', 'विज्ञान पर आधारित, मिट्टी के प्रति समर्पित।', 'विज्ञानावर आधारित, मातीशी बांधिलकी.', 'વિજ્ઞાન પર આધારિત, જમીન પ્રત્યે સમર્પિત.'],
  about_hero_p: ['Since 2020, GNX Agro Biochem has made organic and biological inputs that restore soil health and help Indian farmers grow more, season after season.', '2020 से GNX एग्रो बायोकेम ऐसे जैविक उत्पाद बना रही है जो मिट्टी की सेहत लौटाते हैं और भारतीय किसानों को हर मौसम अधिक उपज देने में मदद करते हैं।', '2020 पासून GNX ॲग्रो बायोकेम अशी सेंद्रिय व जैविक उत्पादने बनवते जी मातीचे आरोग्य परत आणतात आणि भारतीय शेतकऱ्यांना प्रत्येक हंगामात अधिक उत्पादन घेण्यास मदत करतात.', '2020થી GNX એગ્રો બાયોકેમ એવા ઓર્ગેનિક અને જૈવિક ઉત્પાદનો બનાવે છે જે જમીનનું આરોગ્ય પાછું લાવે છે અને ભારતીય ખેડૂતોને દરેક ઋતુમાં વધુ ઉપજ મેળવવામાં મદદ કરે છે.'],
  ab_story_h: ['Our story', 'हमारी कहानी', 'आमची कहाणी', 'અમારી વાર્તા'],
  about_who_eyebrow: ['Who we are', 'हम कौन हैं', 'आम्ही कोण', 'અમે કોણ છીએ'],
  about_p1: ['GNX Agro Biochem Pvt. Ltd. makes organic fertilizers, bio-fertilizers, soil enrichers, nutrients and organic plant tonics under the brand GNX Biochem. The company was founded in 2020 under the leadership of its Chairman, Shri Bharat Kumar Shah, an industrialist known for encouraging innovation.', 'GNX एग्रो बायोकेम प्रा. लि. GNX Biochem ब्रांड के तहत जैविक उर्वरक, जैव-उर्वरक, मृदा संवर्धक, पोषक तत्व और जैविक प्लांट टॉनिक बनाती है। कंपनी की स्थापना 2020 में इसके अध्यक्ष श्री भरत कुमार शाह के नेतृत्व में हुई, जो नवाचार को प्रोत्साहन देने वाले उद्योगपति हैं।', 'GNX ॲग्रो बायोकेम प्रा. लि. ही GNX Biochem या ब्रँडखाली सेंद्रिय खते, जैविक खते, माती संवर्धक, अन्नद्रव्ये आणि सेंद्रिय प्लांट टॉनिक बनवते. कंपनीची स्थापना 2020 मध्ये अध्यक्ष श्री भरत कुमार शाह यांच्या नेतृत्वाखाली झाली, जे नावीन्याला प्रोत्साहन देणारे उद्योगपती आहेत.', 'GNX એગ્રો બાયોકેમ પ્રા. લિ. GNX Biochem બ્રાન્ડ હેઠળ ઓર્ગેનિક ખાતર, જૈવિક ખાતર, માટી સમૃદ્ધકર્તા, પોષક તત્વો અને ઓર્ગેનિક પ્લાન્ટ ટોનિક બનાવે છે. કંપનીની સ્થાપના 2020માં તેના ચેરમેન શ્રી ભરત કુમાર શાહના નેતૃત્વ હેઠળ થઈ, જેઓ નવીનતાને પ્રોત્સાહન આપનારા ઉદ્યોગપતિ છે.'],
  about_p2: ['Our products are made to the specifications of the Fertiliser (Control) Order, 1985, and we supply City Compost, Mycorrhizal Biofertiliser and PDM to Rashtriya Chemicals & Fertilizers (RCF).', 'हमारे उत्पाद उर्वरक (नियंत्रण) आदेश, 1985 के मानकों के अनुसार बनते हैं, और हम राष्ट्रीय केमिकल्स एंड फर्टिलाइज़र्स (RCF) को सिटी कम्पोस्ट, माइकोराइज़ल जैव-उर्वरक और PDM की आपूर्ति करते हैं।', 'आमची उत्पादने खत (नियंत्रण) आदेश, 1985 च्या मानकांनुसार बनवली जातात आणि आम्ही राष्ट्रीय केमिकल्स अँड फर्टिलायझर्स (RCF) ला सिटी कंपोस्ट, मायकोरायझल जैविक खत आणि PDM पुरवतो.', 'અમારા ઉત્પાદનો ખાતર (નિયંત્રણ) આદેશ, 1985ના ધોરણો મુજબ બને છે, અને અમે રાષ્ટ્રીય કેમિકલ્સ એન્ડ ફર્ટિલાઇઝર્સ (RCF)ને સિટી કમ્પોસ્ટ, માઇકોરાઇઝલ જૈવિક ખાતર અને PDM પૂરા પાડીએ છીએ.'],
  about_mission_h: ['Our vision', 'हमारा दृष्टिकोण', 'आमची दृष्टी', 'અમારી દૃષ્ટિ'],
  about_mission_p: ['To reduce the harmful effects of overusing chemical fertilizers and shift farming towards organic inputs, protecting the soil from further damage and rebuilding living, fertile land for the next generation.', 'रासायनिक उर्वरकों के अत्यधिक उपयोग के दुष्प्रभाव कम करना और खेती को जैविक साधनों की ओर ले जाना, ताकि मिट्टी को और नुकसान न हो और अगली पीढ़ी के लिए जीवंत, उपजाऊ ज़मीन बने।', 'रासायनिक खतांच्या अतिवापराचे दुष्परिणाम कमी करणे आणि शेतीला सेंद्रिय साधनांकडे वळवणे, जेणेकरून मातीचे आणखी नुकसान होणार नाही आणि पुढील पिढीसाठी जिवंत, सुपीक जमीन घडेल.', 'રાસાયણિક ખાતરના વધુ પડતા ઉપયોગની આડઅસરો ઘટાડવી અને ખેતીને ઓર્ગેનિક સાધનો તરફ વાળવી, જેથી જમીનને વધુ નુકસાન ન થાય અને આવનારી પેઢી માટે જીવંત, ફળદ્રુપ જમીન બને.'],
  stat_founded: ['Founded', 'स्थापना', 'स्थापना', 'સ્થાપના'],
  stat_lic: ['Fertiliser licence', 'उर्वरक लाइसेंस', 'खत परवाना', 'ખાતર લાઇસન્સ'],
  stat_iso: ['Quality certified', 'गुणवत्ता प्रमाणित', 'गुणवत्ता प्रमाणित', 'ગુણવત્તા પ્રમાણિત'],
  stat_rcf: ['Supplier to RCF', 'RCF को आपूर्तिकर्ता', 'RCF ला पुरवठादार', 'RCF ને સપ્લાયર'],
  stat_licensed: ['Licensed', 'लाइसेंस प्राप्त', 'परवानाधारी', 'લાઇસન્સવાળું'],
  stat_certified: ['Certified', 'प्रमाणित', 'प्रमाणित', 'પ્રમાણિત'],
  stat_products: ['Products', 'उत्पाद', 'उत्पादने', 'ઉત્પાદનો'],
  wp_team_btn: ['Meet our team', 'हमारी टीम से मिलें', 'आमच्या टीमला भेटा', 'અમારી ટીમને મળો'],
  about_team_eyebrow: ['Our people', 'हमारे लोग', 'आमची माणसे', 'અમારા લોકો'],
  about_team_h: ['The team behind GNX', 'GNX के पीछे की टीम', 'GNX मागील टीम', 'GNX પાછળની ટીમ'],
  about_team_p: ['A leadership team with deep roots in industry and agriculture, and department heads who keep every order, every dealer and every farmer well looked after.', 'उद्योग और कृषि में गहरी जड़ों वाला नेतृत्व, और विभाग प्रमुख जो हर ऑर्डर, हर डीलर और हर किसान का ध्यान रखते हैं।', 'उद्योग व शेतीत खोल अनुभव असलेले नेतृत्व, आणि प्रत्येक ऑर्डर, डीलर व शेतकऱ्याची काळजी घेणारे विभागप्रमुख.', 'ઉદ્યોગ અને ખેતીમાં ઊંડો અનુભવ ધરાવતું નેતૃત્વ, અને દરેક ઓર્ડર, ડીલર અને ખેડૂતનું ધ્યાન રાખતા વિભાગ વડા.'],
  team_mgmt: ['Management', 'प्रबंधन', 'व्यवस्थापन', 'મેનેજમેન્ટ'],
  team_heads: ['Our team', 'हमारी टीम', 'आमची टीम', 'અમારી ટીમ'],
  tm_bs_r: ['Chairman', 'अध्यक्ष', 'अध्यक्ष', 'ચેરમેન'],
  tm_bs_p: ['An industrialist known for encouraging innovation, he founded GNX in 2020 to bring genuine soil biology to every farmer.', 'नवाचार को प्रोत्साहन देने वाले उद्योगपति, जिन्होंने 2020 में GNX की स्थापना की ताकि हर किसान तक असली मृदा जैविकी पहुँचे।', 'नावीन्याला प्रोत्साहन देणारे उद्योगपती, ज्यांनी प्रत्येक शेतकऱ्यापर्यंत अस्सल माती जैविकी पोहोचवण्यासाठी 2020 मध्ये GNX ची स्थापना केली.', 'નવીનતાને પ્રોત્સાહન આપનારા ઉદ્યોગપતિ, જેમણે દરેક ખેડૂત સુધી અસલી માટી જૈવિક પહોંચાડવા 2020માં GNXની સ્થાપના કરી.'],
  tm_jk_p: ['Guides strategy and day-to-day operations, keeping quality and farmer trust at the centre of every decision.', 'रणनीति और दैनिक संचालन का मार्गदर्शन करते हैं, हर निर्णय में गुणवत्ता और किसानों के भरोसे को केंद्र में रखते हैं।', 'धोरण व दैनंदिन कामकाजाचे मार्गदर्शन करतात, प्रत्येक निर्णयात गुणवत्ता व शेतकऱ्यांचा विश्वास केंद्रस्थानी ठेवतात.', 'વ્યૂહરચના અને રોજિંદા સંચાલનનું માર્ગદર્શન કરે છે, દરેક નિર્ણયમાં ગુણવત્તા અને ખેડૂતોના ભરોસાને કેન્દ્રમાં રાખે છે.'],
  tm_sh_p: ['Drives production planning and quality, so every pack that leaves our works meets FCO standards.', 'उत्पादन योजना और गुणवत्ता का नेतृत्व करते हैं, ताकि कारखाने से निकलने वाला हर पैक FCO मानकों पर खरा उतरे।', 'उत्पादन नियोजन व गुणवत्तेचे नेतृत्व करतात, जेणेकरून कारखान्यातून जाणारा प्रत्येक पॅक FCO मानकांनुसार असेल.', 'ઉત્પાદન આયોજન અને ગુણવત્તાનું નેતૃત્વ કરે છે, જેથી કારખાનામાંથી નીકળતું દરેક પૅક FCO ધોરણો પર ખરું ઊતરે.'],
  tm_na_p: ['Supports governance and long-term planning, keeping GNX focused on farmers and the health of the soil.', 'प्रशासन और दीर्घकालिक योजना में सहयोग करते हैं, GNX को किसानों और मिट्टी की सेहत पर केंद्रित रखते हैं।', 'प्रशासन व दीर्घकालीन नियोजनात साथ देतात, GNX ला शेतकरी व मातीच्या आरोग्यावर केंद्रित ठेवतात.', 'વહીવટ અને લાંબા ગાળાના આયોજનમાં સહયોગ આપે છે, GNXને ખેડૂતો અને જમીનના આરોગ્ય પર કેન્દ્રિત રાખે છે.'],
  tm_pa_r: ['Head, Sales & Marketing', 'प्रमुख, बिक्री एवं विपणन', 'प्रमुख, विक्री व विपणन', 'વડા, વેચાણ અને માર્કેટિંગ'],
  tm_pa_p: ['Leads our dealer network and field marketing, so GNX products reach farmers right when the crop needs them.', 'हमारे डीलर नेटवर्क और फील्ड मार्केटिंग का नेतृत्व करते हैं, ताकि GNX उत्पाद सही समय पर किसानों तक पहुँचें।', 'आमचे डीलर नेटवर्क व क्षेत्रीय विपणनाचे नेतृत्व करतात, जेणेकरून GNX उत्पादने योग्य वेळी शेतकऱ्यांपर्यंत पोहोचतात.', 'અમારા ડીલર નેટવર્ક અને ફીલ્ડ માર્કેટિંગનું નેતૃત્વ કરે છે, જેથી GNX ઉત્પાદનો યોગ્ય સમયે ખેડૂતો સુધી પહોંચે.'],
  tm_st_r: ['Head, Human Resources', 'प्रमुख, मानव संसाधन', 'प्रमुख, मनुष्यबळ', 'વડા, માનવ સંસાધન'],
  tm_st_p: ['Builds and looks after the GNX team, from field officers to the factory floor.', 'फील्ड अधिकारियों से लेकर कारखाने तक, GNX टीम को बनाते और संभालते हैं।', 'क्षेत्रीय अधिकाऱ्यांपासून कारखान्यापर्यंत GNX टीम घडवतात व सांभाळतात.', 'ફીલ્ડ અધિકારીઓથી લઈને કારખાના સુધી, GNX ટીમને ઘડે છે અને સંભાળે છે.'],
  tm_sk_r: ['Head, Accounts', 'प्रमुख, लेखा', 'प्रमुख, लेखा', 'વડા, હિસાબ'],
  tm_sk_p: ['Keeps our books transparent and our dealer and supplier payments on time.', 'हमारे खाते पारदर्शी और डीलर व आपूर्तिकर्ता भुगतान समय पर रखती हैं।', 'आमचे हिशेब पारदर्शक आणि डीलर व पुरवठादारांची देयके वेळेवर ठेवतात.', 'અમારા હિસાબ પારદર્શક અને ડીલર તથા સપ્લાયરની ચુકવણી સમયસર રાખે છે.'],
  tm_ac_r: ['Head, IT', 'प्रमुख, आईटी', 'प्रमुख, आयटी', 'વડા, IT'],
  tm_ac_p: ['Runs the technology behind GNX, from this online store to our order and billing systems.', 'इस ऑनलाइन स्टोर से लेकर ऑर्डर और बिलिंग सिस्टम तक, GNX की तकनीक संभालते हैं।', 'या ऑनलाइन स्टोअरपासून ऑर्डर व बिलिंग प्रणालीपर्यंत GNX चे तंत्रज्ञान सांभाळतात.', 'આ ઓનલાઇન સ્ટોરથી લઈને ઓર્ડર અને બિલિંગ સિસ્ટમ સુધી, GNXની ટેકનોલોજી સંભાળે છે.'],
  about_make_eyebrow: ['What we make', 'हम क्या बनाते हैं', 'आम्ही काय बनवतो', 'અમે શું બનાવીએ છીએ'],
  about_make_h: ['A complete, genuine range', 'एक संपूर्ण, असली रेंज', 'एक संपूर्ण, अस्सल श्रेणी', 'એક સંપૂર્ણ, અસલી રેન્જ'],
  about_trust_h: ['Licensed, certified and accountable', 'लाइसेंस प्राप्त, प्रमाणित और जवाबदेह', 'परवानाधारी, प्रमाणित आणि जबाबदार', 'લાઇસન્સવાળું, પ્રમાણિત અને જવાબદાર'],
  about_trust_p: ['GNX holds manufacturing licence LCFWD2022100814 for organic and bio-fertilizers, along with licences for the manufacturing, wholesale and marketing of water-soluble fertilizers. We are an ISO 9001:2015 certified company, and our products follow the Fertiliser (Control) Order, 1985 of the Government of India.', 'GNX के पास जैविक और जैव-उर्वरकों के लिए निर्माण लाइसेंस LCFWD2022100814 है, साथ ही जल-घुलनशील उर्वरकों के निर्माण, थोक और विपणन के लाइसेंस भी हैं। हम ISO 9001:2015 प्रमाणित कंपनी हैं और हमारे उत्पाद भारत सरकार के उर्वरक (नियंत्रण) आदेश, 1985 का पालन करते हैं।', 'GNX कडे सेंद्रिय व जैविक खतांसाठी उत्पादन परवाना LCFWD2022100814 आहे, तसेच विद्राव्य खतांच्या उत्पादन, घाऊक व विपणनाचे परवाने आहेत. आम्ही ISO 9001:2015 प्रमाणित कंपनी आहोत आणि आमची उत्पादने भारत सरकारच्या खत (नियंत्रण) आदेश, 1985 चे पालन करतात.', 'GNX પાસે ઓર્ગેનિક અને જૈવિક ખાતર માટે ઉત્પાદન લાઇસન્સ LCFWD2022100814 છે, સાથે પાણીમાં દ્રાવ્ય ખાતરના ઉત્પાદન, જથ્થાબંધ અને માર્કેટિંગના લાઇસન્સ પણ છે. અમે ISO 9001:2015 પ્રમાણિત કંપની છીએ અને અમારા ઉત્પાદનો ભારત સરકારના ખાતર (નિયંત્રણ) આદેશ, 1985નું પાલન કરે છે.'],
  about_buy_eyebrow: ['Where to find us', 'हमें कहाँ पाएं', 'आम्ही कुठे मिळतो', 'અમને ક્યાં મળશો'],
  about_buy_h2: ['On every shelf farmers trust', 'हर उस जगह जहाँ किसान भरोसा करते हैं', 'शेतकरी विश्वास ठेवतात तिथे सर्वत्र', 'ખેડૂતો ભરોસો કરે તે દરેક જગ્યાએ'],
  about_buy_p: ['Order directly on this website, or buy through our dealer network, MAIDC, the Government e-Marketplace (GeM), JioMart, Amazon, Flipkart and eBay.', 'सीधे इस वेबसाइट पर ऑर्डर करें, या हमारे डीलर नेटवर्क, MAIDC, सरकारी ई-मार्केटप्लेस (GeM), JioMart, Amazon, Flipkart और eBay से खरीदें।', 'थेट या वेबसाइटवर ऑर्डर करा, किंवा आमचे डीलर नेटवर्क, MAIDC, शासकीय ई-मार्केटप्लेस (GeM), JioMart, Amazon, Flipkart आणि eBay वरून खरेदी करा.', 'સીધા આ વેબસાઇટ પર ઓર્ડર કરો, અથવા અમારા ડીલર નેટવર્ક, MAIDC, સરકારી ઈ-માર્કેટપ્લેસ (GeM), JioMart, Amazon, Flipkart અને eBay પરથી ખરીદો.'],
  about_cta_h: ['Grow with GNX', 'GNX के साथ आगे बढ़ें', 'GNX सोबत वाढा', 'GNX સાથે આગળ વધો'],
  about_cta_p: ['Whether you farm one acre or run an agri-input store, we would love to work with you.', 'चाहे आप एक एकड़ में खेती करते हों या कृषि-दुकान चलाते हों, हम आपके साथ काम करना चाहेंगे।', 'तुम्ही एक एकर शेती करत असाल किंवा कृषी दुकान चालवत असाल, आम्हाला तुमच्यासोबत काम करायला आवडेल.', 'તમે એક એકરમાં ખેતી કરતા હો કે કૃષિ-દુકાન ચલાવતા હો, અમને તમારી સાથે કામ કરવું ગમશે.'],
  about_contact_h: ['Reach us', 'संपर्क करें', 'संपर्क साधा', 'સંપર્ક કરો'],
  about_contact_p: ['2nd Floor, Unit No 215, B Wing, Kohinoor Industrial Complex, Opp. Hindalco, Taloja MIDC Road, Taloja, Navi Mumbai 410208. Customer care: +91 90764 17777.', 'द्वितीय तल, यूनिट नं. 215, बी विंग, कोहिनूर इंडस्ट्रियल कॉम्प्लेक्स, हिंडाल्को के सामने, तलोजा MIDC रोड, तलोजा, नवी मुंबई 410208। ग्राहक सेवा: +91 90764 17777।', 'दुसरा मजला, युनिट क्र. 215, बी विंग, कोहिनूर इंडस्ट्रियल कॉम्प्लेक्स, हिंडाल्को समोर, तळोजा MIDC रोड, तळोजा, नवी मुंबई 410208. ग्राहक सेवा: +91 90764 17777.', 'બીજો માળ, યુનિટ નં. 215, બી વિંગ, કોહિનૂર ઇન્ડસ્ટ્રિયલ કોમ્પ્લેક્સ, હિન્દાલ્કો સામે, તલોજા MIDC રોડ, તલોજા, નવી મુંબઈ 410208. ગ્રાહક સેવા: +91 90764 17777.'],

  // Contact & Presence (v18.4)
  ph_contact_s: ['Questions about a product, an order or a dealership? Call, write or send us a message and our team will get back to you.', 'किसी उत्पाद, ऑर्डर या डीलरशिप के बारे में प्रश्न? कॉल करें, ईमेल करें या संदेश भेजें, हमारी टीम आपसे संपर्क करेगी।', 'उत्पादन, ऑर्डर किंवा डीलरशिपबद्दल प्रश्न? कॉल करा, ईमेल करा किंवा संदेश पाठवा, आमची टीम तुमच्याशी संपर्क करेल.', 'ઉત્પાદન, ઓર્ડર કે ડીલરશિપ વિશે પ્રશ્ન? કૉલ કરો, ઈમેલ કરો કે સંદેશ મોકલો, અમારી ટીમ તમારો સંપર્ક કરશે.'],
  c_call: ['Call', 'कॉल', 'कॉल', 'કૉલ'],
  c_talk_h: ['Talk to GNX', 'GNX से बात करें', 'GNX शी बोला', 'GNX સાથે વાત કરો'],
  c_l_email: ['Email', 'ईमेल', 'ईमेल', 'ઈમેલ'],
  c_l_office: ['Head office', 'मुख्य कार्यालय', 'मुख्य कार्यालय', 'મુખ્ય કાર્યાલય'],
  c_l_works: ['Manufacturing unit', 'निर्माण इकाई', 'उत्पादन केंद्र', 'ઉત્પાદન એકમ'],
  c_l_licence: ['Licence', 'लाइसेंस', 'परवाना', 'લાઇસન્સ'],
  c_wa_btn: ['Message us on WhatsApp →', 'व्हाट्सऐप पर संदेश भेजें →', 'व्हॉट्सअ‍ॅपवर संदेश पाठवा →', 'વૉટ્સએપ પર સંદેશ મોકલો →'],
  c_msg_h: ['Send us a message', 'हमें संदेश भेजें', 'आम्हाला संदेश पाठवा', 'અમને સંદેશ મોકલો'],
  c_msg_p: ['Tell us what you need. We usually reply within one working day.', 'बताइए आपको क्या चाहिए। हम आमतौर पर एक कार्य दिवस में जवाब देते हैं।', 'तुम्हाला काय हवे ते सांगा. आम्ही साधारणपणे एका कामकाजाच्या दिवसात उत्तर देतो.', 'તમને શું જોઈએ છે તે જણાવો. અમે સામાન્ય રીતે એક કામકાજના દિવસમાં જવાબ આપીએ છીએ.'],
  c_t_product: ['Product or dose advice', 'उत्पाद या मात्रा सलाह', 'उत्पादन किंवा मात्रा सल्ला', 'ઉત્પાદન કે માત્રા સલાહ'],
  c_t_order: ['An order I placed', 'मेरा दिया हुआ ऑर्डर', 'मी दिलेला ऑर्डर', 'મેં આપેલો ઓર્ડર'],
  c_t_bulk: ['Bulk or institutional supply', 'थोक या संस्थागत आपूर्ति', 'घाऊक किंवा संस्थात्मक पुरवठा', 'જથ્થાબંધ કે સંસ્થાકીય પુરવઠો'],
  c_t_other: ['Something else', 'कुछ और', 'इतर', 'બીજું કંઈ'],
  c_ph_email: ['Email (optional)', 'ईमेल (वैकल्पिक)', 'ईमेल (ऐच्छिक)', 'ઈમેલ (વૈકલ્પિક)'],
  c_ph_msg2: ['Your message', 'आपका संदेश', 'तुमचा संदेश', 'તમારો સંદેશ'],
  c_send2: ['Send message', 'संदेश भेजें', 'संदेश पाठवा', 'સંદેશ મોકલો'],
  c_dealer_h: ['Become a GNX dealer', 'GNX डीलर बनें', 'GNX डीलर व्हा', 'GNX ડીલર બનો'],
  c_dealer_p: ['Stock a licensed, trusted range. We support our dealers with farmer meetings, product training and steady supply.', 'लाइसेंस प्राप्त, भरोसेमंद रेंज रखें। हम डीलरों को किसान बैठकों, उत्पाद प्रशिक्षण और नियमित आपूर्ति से सहयोग देते हैं।', 'परवानाधारी, विश्वासार्ह श्रेणी ठेवा. आम्ही डीलरांना शेतकरी बैठका, उत्पादन प्रशिक्षण आणि नियमित पुरवठ्याने साथ देतो.', 'લાઇસન્સવાળી, ભરોસાપાત્ર રેન્જ રાખો. અમે ડીલરોને ખેડૂત બેઠકો, ઉત્પાદન તાલીમ અને નિયમિત પુરવઠાથી સહયોગ આપીએ છીએ.'],
  c_cred_h: ['Company credentials', 'कंपनी विवरण', 'कंपनी तपशील', 'કંપની વિગતો'],
  c_cr_name: ['Registered name', 'पंजीकृत नाम', 'नोंदणीकृत नाव', 'નોંધાયેલ નામ'],
  c_cr_lic: ['Fertiliser manufacturing licence', 'उर्वरक निर्माण लाइसेंस', 'खत उत्पादन परवाना', 'ખાતર ઉત્પાદન લાઇસન્સ'],
  c_cr_iso: ['Quality management', 'गुणवत्ता प्रबंधन', 'गुणवत्ता व्यवस्थापन', 'ગુણવત્તા વ્યવસ્થાપન'],
  c_cr_gst: ['GST registration', 'GST पंजीकरण', 'GST नोंदणी', 'GST નોંધણી'],
  c_offices_h: ['Visit us', 'हमसे मिलें', 'आम्हाला भेटा', 'અમને મળો'],
  loc_eyebrow: ['Our presence', 'हमारी उपस्थिति', 'आमची उपस्थिती', 'અમારી હાજરી'],
  loc_h: ['Offices, factory and branches', 'कार्यालय, कारखाना और शाखाएँ', 'कार्यालये, कारखाना व शाखा', 'કચેરીઓ, કારખાનું અને શાખાઓ'],
  loc_p: ['From our head office and works at Kohinoor Industrial Complex, Taloja, Navi Mumbai to branches across Maharashtra, GNX stays close to the farmers it serves.', 'तलोजा, नवी मुंबई स्थित हमारे मुख्य कार्यालय व कारखाने से लेकर पूरे महाराष्ट्र की शाखाओं तक, GNX अपने किसानों के करीब रहती है।', 'तळोजा, नवी मुंबई येथील आमच्या मुख्य कार्यालय व कारखान्यापासून महाराष्ट्रभरातील शाखांपर्यंत, GNX आपल्या शेतकऱ्यांच्या जवळ राहते.', 'તલોજા, નવી મુંબઈ ખાતેની અમારી મુખ્ય કચેરી અને કારખાનાથી લઈને સમગ્ર મહારાષ્ટ્રની શાખાઓ સુધી, GNX પોતાના ખેડૂતોની નજીક રહે છે.'],
  net_title: ['Across Maharashtra', 'पूरे महाराष्ट्र में', 'संपूर्ण महाराष्ट्रात', 'સમગ્ર મહારાષ્ટ્રમાં'],
  loc_hq: ['Head office', 'मुख्य कार्यालय', 'मुख्य कार्यालय', 'મુખ્ય કચેરી'],
  loc_mf: ['Manufacturing unit', 'निर्माण इकाई', 'उत्पादन केंद्र', 'ઉત્પાદન એકમ'],
  loc_br: ['Branch office', 'शाखा कार्यालय', 'शाखा कार्यालय', 'શાખા કચેરી'],
  loc_wh: ['Branch · Warehouse', 'शाखा · गोदाम', 'शाखा · गोदाम', 'શાખા · ગોડાઉન'],
  loc_dir: ['Get directions', 'रास्ता देखें', 'मार्ग पहा', 'રસ્તો જુઓ'],
  c_ph_name: ['Your name *', 'आपका नाम *', 'तुमचे नाव *', 'તમારું નામ *'],
  c_ph_district: ['District / taluka *', 'जिला / तालुका *', 'जिल्हा / तालुका *', 'જિલ્લો / તાલુકો *'],
  c_ph_phone: ['Phone number *', 'फ़ोन नंबर *', 'फोन नंबर *', 'ફોન નંબર *'],
  c_ph_msg: ['Which crops do farmers grow in your area?', 'आपके क्षेत्र में किसान कौन-सी फसलें उगाते हैं?', 'तुमच्या भागात शेतकरी कोणती पिके घेतात?', 'તમારા વિસ્તારમાં ખેડૂતો કયા પાક ઉગાડે છે?'],
  c_send: ['Send dealer enquiry', 'डीलर पूछताछ भेजें', 'डीलर चौकशी पाठवा', 'ડીલર પૂછપરછ મોકલો'],
  c_submitting: ['Submitting…', 'भेजा जा रहा है…', 'पाठवत आहे…', 'મોકલી રહ્યા છીએ…'],
  c_saved: ['✓ Enquiry saved! Our GNX team will call you shortly.', '✓ आपकी पूछताछ दर्ज हो गई! हमारी GNX टीम जल्द ही कॉल करेगी।', '✓ तुमची चौकशी नोंदवली गेली! आमची GNX टीम लवकरच कॉल करेल.', '✓ તમારી પૂછપરછ નોંધાઈ ગઈ! અમારી GNX ટીમ ટૂંક સમયમાં કૉલ કરશે.'],

  // GNX Kaka Assistant
  kk_hint: ['Ram Ram! I am GNX Kaka.', 'राम राम! मैं GNX काका हूँ।', 'राम राम! मी GNX काका.', 'રામ રામ! હું GNX કાકા છું.'],
  kk_hint2: ['Ask me about any crop or product.', 'किसी भी फसल या उत्पाद के बारे में पूछें।', 'कोणत्याही पिकाबद्दल किंवा उत्पादनाबद्दल विचारा.', 'કોઈપણ પાક કે ઉત્પાદન વિશે પૂછો.'],
  kk_sub: ['Your farming guide · online', 'आपका खेती मार्गदर्शक · ऑनलाइन', 'तुमचा शेती मार्गदर्शक · ऑनलाइन', 'તમારો ખેતી માર્ગદર્શક · ઓનલાઇન'],
  kk_ph: ['Type your question…', 'अपना प्रश्न लिखें…', 'तुमचा प्रश्न लिहा…', 'તમારો પ્રશ્ન લખો…'],
  kk_foot: ['GNX Kaka answers from the GNX product guide. For field-specific advice, call +91 90764 17777.', 'GNX काका GNX उत्पाद गाइड से जवाब देते हैं। खेत-विशेष सलाह के लिए +91 90764 17777 पर कॉल करें।', 'GNX काका GNX उत्पादन मार्गदर्शिकेतून उत्तर देतात. शेतानुसार सल्ल्यासाठी +91 90764 17777 वर कॉल करा.', 'GNX કાકા GNX ઉત્પાદન માર્ગદર્શિકામાંથી જવાબ આપે છે. ખેતર મુજબ સલાહ માટે +91 90764 17777 પર કૉલ કરો.'],
  kk_welcome: ['Ram Ram! I am <b>GNX Kaka</b>. Ask me which product suits your crop, the dose, how to mix it, or anything about GNX. You can type in English, or tap a question below.', 'राम राम! मैं <b>GNX काका</b> हूँ। मुझसे पूछिए कौन-सा उत्पाद आपकी फसल के लिए सही है, मात्रा क्या है, कैसे मिलाना है, या GNX के बारे में कुछ भी। अंग्रेज़ी में लिखें या नीचे कोई प्रश्न चुनें।', 'राम राम! मी <b>GNX काका</b>. तुमच्या पिकासाठी कोणते उत्पादन योग्य, मात्रा किती, कसे मिसळायचे किंवा GNX बद्दल काहीही विचारा. इंग्रजीत लिहा किंवा खालील प्रश्न निवडा.', 'રામ રામ! હું <b>GNX કાકા</b> છું. તમારા પાક માટે કયું ઉત્પાદન યોગ્ય છે, માત્રા કેટલી, કેવી રીતે ભેળવવું કે GNX વિશે કંઈ પણ પૂછો. અંગ્રેજીમાં લખો અથવા નીચેનો પ્રશ્ન પસંદ કરો.'],
  legal_updated: ['Last updated: 1 December 2026', 'अंतिम अद्यतन: 1 दिसंबर 2026', 'शेवटचे अद्यतन: 1 डिसेंबर 2026', 'છેલ્લો સુધારો: 1 ડિસેમ્બર 2026'],

  // Insights & Articles
  ins_hero_eyebrow: ['Agricultural Insights', 'कृषि जानकारी', 'कृषी माहिती', 'કૃષિ માહિતી'],
  ins_hero_h: ['Practical farming knowledge, written for the Indian farmer', 'भारतीय किसान के लिए लिखा गया व्यावहारिक कृषि ज्ञान', 'भारतीय शेतकऱ्यासाठी लिहिलेले व्यावहारिक शेती ज्ञान', 'ભારતીય ખેડૂત માટે લખાયેલ વ્યવહારુ ખેતી જ્ઞાન'],
  ins_hero_p: ['Season guides, crop nutrition plans, fixes for common problems, and government schemes — backed by genuine GNX science.', 'मौसम गाइड, फसल पोषण योजनाएँ, आम समस्याओं के समाधान और सरकारी योजनाएँ — असली GNX विज्ञान द्वारा समर्थित।', 'हंगाम मार्गदर्शक, पीक पोषण योजना, सामान्य समस्यांवर उपाय आणि शासकीय योजना — अस्सल GNX विज्ञानाने समर्थित.', 'સિઝન ગાઇડ, પાક પોષણ યોજના, સામાન્ય સમસ્યાના ઉકેલ અને સરકારી યોજનાઓ — અસલી GNX વિજ્ઞાન દ્વારા સમર્થિત.'],
  minread: ['min read', 'मिनट पढ़ें', 'मिनिटे वाचन', 'મિનિટ વાંચન'],
  art_cta_h: ['Shop genuine GNX products', 'असली GNX उत्पाद खरीदें', 'अस्सल GNX उत्पादने खरेदी करा', 'અસલી GNX ઉત્પાદનો ખરીદો'],
  art_cta_p: ['Genuine, FCO-licensed, ISO 9001:2015 certified soil biology and crop nutrition — delivered pan-India.', 'असली, FCO-लाइसेंस प्राप्त, ISO 9001:2015 प्रमाणित मृदा जीव-विज्ञान व फसल पोषण — पूरे भारत में डिलीवरी।', 'अस्सल, FCO-परवानाधारी, ISO 9001:2015 प्रमाणित माती जीवशास्त्र व पीक पोषण — संपूर्ण भारतात वितरण.', 'અસલી, FCO-લાઇસન્સવાળું, ISO 9001:2015 પ્રમાણિત માટી જીવવિજ્ઞાન અને પાક પોષણ — સમગ્ર ભારતમાં ડિલિવરી.'],
  art_cta_btn: ['Shop now →', 'अभी खरीदें →', 'आता खरेदी करा →', 'હવે ખરીદો →'],
  faq_h: ['Frequently asked questions', 'अक्सर पूछे जाने वाले प्रश्न', 'वारंवार विचारले जाणारे प्रश्न', 'વારંવાર પૂછાતા પ્રશ્નો'],
  related_h: ['Related reading', 'संबंधित लेख', 'संबंधित वाचन', 'સંબંધિત વાંચન'],

  // Policies
  pol_h1: ['Store Policies & Legal Information', 'स्टोर नीतियाँ एवं कानूनी जानकारी', 'स्टोअर धोरणे व कायदेशीर माहिती', 'સ્ટોર નીતિઓ અને કાનૂની માહિતી'],
  pol_sub: ['GNX Agro Biochem Pvt. Ltd. · Compliant with Indian Consumer Protection (E-Commerce) Rules, 2020 and Razorpay KYC.', 'GNX एग्रो बायोकेम प्रा. लि. · भारतीय उपभोक्ता संरक्षण (ई-कॉमर्स) नियम, 2020 एवं Razorpay KYC के अनुरूप।', 'GNX अ‍ॅग्रो बायोकेम प्रा. लि. · भारतीय ग्राहक संरक्षण (ई-कॉमर्स) नियम, 2020 व Razorpay KYC नुसार.', 'GNX એગ્રો બાયોકેમ પ્રા. લિ. · ભારતીય ગ્રાહક સુરક્ષા (ઈ-કોમર્સ) નિયમો, 2020 અને Razorpay KYC મુજબ.'],
  pol_ship: ['Shipping & Delivery', 'शिपिंग व डिलीवरी', 'शिपिंग व डिलिव्हरी', 'શિપિંગ અને ડિલિવરી'],
  pol_ref: ['Return, Refund & Cancellation', 'रिटर्न, रिफंड व रद्दीकरण', 'रिटर्न, परतावा व रद्दीकरण', 'રિટર્ન, રિફંડ અને રદ'],
  pol_priv: ['Privacy Policy', 'गोपनीयता नीति', 'गोपनीयता धोरण', 'ગોપનીયતા નીતિ'],
  pol_terms: ['Terms & Conditions', 'नियम व शर्तें', 'अटी व शर्ती', 'નિયમો અને શરતો'],
  pol_griev: ['Grievance Officer', 'शिकायत अधिकारी', 'तक्रार निवारण अधिकारी', 'ફરિયાદ અધિકારી'],

  // Secure Track Order & Product Marketplace
  track_sub_secure: [
    'Enter your Order ID (or Invoice No) together with your registered 10-digit mobile number to view your order status and GST invoice.',
    'अपना ऑर्डर स्टेटस और GST इनवॉइस देखने के लिए अपना ऑर्डर आईडी (या इनवॉइस नंबर) और पंजीकृत 10-अंकीय मोबाइल नंबर दर्ज करें।',
    'तुमची ऑर्डर स्थिती आणि GST बिल पाहण्यासाठी ऑर्डर आयडी (किंवा इनव्हॉइस क्रमांक) व नोंदणीकृत 10-अंकी मोबाईल क्रमांक टाका.',
    'તમારા ઓર્ડરની સ્થિતિ અને GST ઇન્વૉઇસ જોવા માટે તમારો ઓર્ડર આઈડી (અથવા ઇન્વૉઇસ નંબર) અને રજિસ્ટર્ડ 10-અંકનો મોબાઇલ નંબર દાખલ કરો.',
  ],
  track_ph_order: ['Order ID or Invoice No (e.g. GNX2612-1001)', 'ऑर्डर आईडी या इनवॉइस नंबर (जैसे GNX2612-1001)', 'ऑर्डर आयडी किंवा इनव्हॉइस क्रमांक (उदा. GNX2612-1001)', 'ઓર્ડર આઈડી કે ઇન્વૉઇસ નંબર (જેમ કે GNX2612-1001)'],
  track_ph_phone: ['Registered 10-digit mobile number', 'पंजीकृत 10-अंकीय मोबाइल नंबर', 'नोंदणीकृत 10-अंकी मोबाईल नंबर', 'રજિસ્ટર્ડ 10-અંકનો મોબાઇલ નંબર'],
  track_verify_req: [
    'Please enter both your Order ID and your registered 10-digit mobile number to verify ownership.',
    'कृपया सत्यापन के लिए अपना ऑर्डर आईडी और पंजीकृत 10-अंकीय मोबाइल नंबर दोनों दर्ज करें।',
    'कृपया पडताळणीसाठी तुमचा ऑर्डर आयडी आणि नोंदणीकृत 10-अंकी मोबाईल नंबर दोन्ही टाका.',
    'કૃપા કરીને ચકાસણી માટે તમારો ઓર્ડર આઈડી અને રજિસ્ટર્ડ 10-અંકનો મોબાઇલ નંબર બંને દાખલ કરો.',
  ],
  track_signed_in_note: [
    'Showing orders verified for your signed-in mobile:',
    'आपके साइन-इन मोबाइल से सत्यापित ऑर्डर दिखाए जा रहे हैं:',
    'तुमच्या साइन-इन मोबाईलसाठी पडताळलेले ऑर्डर दाखवत आहोत:',
    'તમારા સાઇન-ઇન મોબાઇલ માટે ચકાસાયેલા ઓર્ડર બતાવી રહ્યા છીએ:',
  ],
  track_none_secure: [
    'No matching order found for these details',
    'इस विवरण से मेल खाने वाला कोई ऑर्डर नहीं मिला',
    'या तपशिलाशी जुळणारा कोणताही ऑर्डर सापडला नाही',
    'આ વિગતો સાથે મેળ ખાતો કોઈ ઓર્ડર મળ્યો નથી',
  ],
  track_verify_hint: [
    'Make sure the Order ID and 10-digit mobile number match the ones used while placing the order.',
    'सुनिश्चित करें कि ऑर्डर आईडी और 10-अंकीय मोबाइल नंबर ऑर्डर करते समय उपयोग किए गए विवरण से मेल खाते हों।',
    'ऑर्डर करताना वापरलेला ऑर्डर आयडी आणि 10-अंकी मोबाईल नंबर बरोबर असल्याची खात्री करा.',
    'ઓર્ડર કરતી વખતે વાપરેલો ઓર્ડર આઈડી અને 10-અંકનો મોબાઇલ નંબર સાચો છે તેની ખાતરી કરો.',
  ],
  buy_on_amazon: ['Buy on Amazon', 'Amazon पर खरीदें', 'Amazon वर खरेदी करा', 'Amazon પર ખરીદો'],
  buy_on_flipkart: ['Buy on Flipkart', 'Flipkart पर खरीदें', 'Flipkart वर खरेदी करा', 'Flipkart પર ખરીદો'],

  // Crop Nutrition Guides UI
  cg_hub_p: [
    'Stage-wise, per-acre fertilizer schedules that combine organic manure, bio-fertilizers and water soluble fertilizers, from the GNX Complete Product Guide.',
    'GNX पूर्ण उत्पाद गाइड से जैविक खाद, जैव-उर्वरक और जल-घुलनशील उर्वरकों के संयोजन वाली अवस्था-वार, प्रति एकड़ उर्वरक समय-सारणी।',
    'GNX संपूर्ण उत्पादन मार्गदर्शिकेतील सेंद्रिय खते, जैविक खते आणि विद्राव्य खतांचा समावेश असलेले अवस्थानिहाय, एकरी खत वेळापत्रक.',
    'GNX સંપૂર્ણ ઉત્પાદન માર્ગદર્શિકામાંથી સેન્દ્રિય ખાતર, જૈવિક ખાતર અને પાણીમાં દ્રાવ્ય ખાતરનું સંયોજન કરતું તબક્કાવાર, પ્રતિ એકર ખાતર સમયપત્રક.',
  ],
  cg_stage: ['Stage', 'अवस्था', 'अवस्था', 'તબક્કો'],
  cg_product: ['Product', 'उत्पाद', 'उत्पादन', 'ઉત્પાદન'],
  cg_quantity: ['Quantity', 'मात्रा', 'प्रमाण', 'માત્રા'],
  cg_how_apply: ['How to apply', 'कैसे उपयोग करें', 'कसे वापरावे', 'કેવી રીતે વાપરવું'],
  cg_split_note: [
    'Split doses: on drip, give fertiliser in the middle half of the irrigation time. Apply bio-fertilisers and water soluble fertilisers on different days. Never mix calcium nitrate with phosphate or sulphate products. Adjust quantities to your soil test.',
    'विभाजित मात्रा: ड्रिप पर सिंचाई के मध्य समय में उर्वरक दें। जैव-उर्वरक और जल-घुलनशील उर्वरक अलग-अलग दिनों में दें। कैल्शियम नाइट्रेट को कभी भी फॉस्फेट या सल्फेट उत्पादों के साथ न मिलाएँ। मिट्टी परीक्षण के अनुसार मात्रा समायोजित करें।',
    'विभागून मात्रा: ठिबक सिंचनावर पाणी देण्याच्या मधल्या वेळेत खत द्या. जैविक खते आणि विद्राव्य खते वेगवेगळ्या दिवशी द्या. कॅल्शियम नायट्रेट कधीही फॉस्फेट किंवा सल्फेट खतांसोबत मिसळू नका. माती परीक्षणानुसार प्रमाणात बदल करा.',
    'વિભાજિત માત્રા: ડ્રિપમાં સિંચાઈના મધ્ય સમયમાં ખાતર આપો. જૈવિક ખાતર અને પાણીમાં દ્રાવ્ય ખાતર અલગ દિવસે આપો. કેલ્શિયમ નાઇટ્રેટને ક્યારેય ફોસ્ફેટ કે સલ્ફેટ ઉત્પાદનો સાથે ભેળવશો નહીં. માટી પરીક્ષણ મુજબ માત્રા ગોઠવો.',
  ],
  cg_products_used: ['Products used in this plan', 'इस योजना में उपयोग किए गए उत्पाद', 'या योजनेत वापरलेली उत्पादने', 'આ યોજનામાં વપરાયેલા ઉત્પાદનો'],
  cg_ready_kits: ['Ready crop kits', 'तैयार फसल किट', 'तयार पीक किट', 'તૈયાર પાક કિટ'],
  cg_ready_kits_p: [
    'If you prefer one box per stage, these GNX kits pack the right products together:',
    'यदि आप प्रति अवस्था एक तैयार बॉक्स पसंद करते हैं, तो इन GNX किट में सभी सही उत्पाद एक साथ हैं:',
    'तुम्हाला प्रत्येक अवस्थेसाठी एकच तयार बॉक्स हवा असल्यास, या GNX किटमध्ये योग्य उत्पादने एकत्र दिली आहेत:',
    'જો તમે દરેક તબક્કા માટે એક તૈયાર બોક્સ પસંદ કરો છો, તો આ GNX કિટમાં બધા યોગ્ય ઉત્પાદનો એકસાથે છે:',
  ],
  cg_common_q: ['Common questions', 'सामान्य प्रश्न', 'सामान्य प्रश्न', 'સામાન્ય પ્રશ્નો'],
  cg_need_plan_h: ['Need a plan for your exact field?', 'क्या आपके खेत के लिए विशेष योजना चाहिए?', 'तुमच्या शेतासाठी खास खत योजना हवी आहे का?', 'તમારા ખેતર માટે ખાસ યોજના જોઈએ છે?'],
  cg_need_plan_p: [
    'Tell GNX Kaka your crop, stage and problem, or call our agronomy team on',
    'GNX काका को अपनी फसल, अवस्था और समस्या बताएँ, या हमारी कृषि विशेषज्ञ टीम को कॉल करें:',
    'GNX काकांना तुमचे पीक, अवस्था आणि समस्या सांगा किंवा आमच्या कृषी तज्ज्ञ टीमला कॉल करा:',
    'GNX કાકાને તમારો પાક, તબક્કો અને સમસ્યા જણાવો અથવા અમારી કૃષિ નિષ્ણાત ટીમને કૉલ કરો:',
  ],
  cg_other_h: ['Growing another crop?', 'कोई अन्य फसल उगा रहे हैं?', 'दुसरे कोणते पीक घेत आहात?', 'બીજો કોઈ પાક ઉગાડી રહ્યા છો?'],
  cg_other_p: [
    'Tell GNX Kaka your crop, its stage and the problem you see — get a stage-wise product plan and dose in seconds.',
    'GNX काका को अपनी फसल, अवस्था और समस्या बताएँ — कुछ ही सेकंड में अवस्था-वार उत्पाद योजना और मात्रा पाएँ।',
    'GNX काकांना तुमचे पीक, अवस्था आणि दिसणारी समस्या सांगा — काही सेकंदांत अवस्थानिहाय उत्पादन योजना आणि मात्रा मिळवा.',
    'GNX કાકાને તમારો પાક, તબક્કો અને સમસ્યા જણાવો — થોડી જ સેકન્ડમાં તબક્કાવાર ઉત્પાદન યોજના અને માત્રા મેળવો.',
  ],
};

export function langIdx(lang: Lang): number {
  return Math.max(0, ['en', 'hi', 'mr', 'gu'].indexOf(lang));
}

export function t(lang: Lang, key: string): string {
  const row = DICT[key];
  if (!row) return key;
  return row[langIdx(lang)] || row[0];
}

export function catName(lang: Lang, catId: string): string {
  const c = CATS.find(x => x.id === catId);
  return c ? (c.i18n[langIdx(lang)] || c.i18n[0]) : catId;
}

export function cropName(lang: Lang, cropId: string): string {
  const c = CROPS.find(x => x.id === cropId);
  return c ? (c.i18n[langIdx(lang)] || c.i18n[0]) : cropId;
}

export function badgeName(lang: Lang, badge: string): string {
  if (!badge) return '';
  const row = BADGE_I18N[badge.trim().toLowerCase()];
  return row ? (row[langIdx(lang)] || row[0]) : badge;
}

export function formName(lang: Lang, productId: string, fallbackFormKey?: string): string {
  const fk = FORM_BY_ID[productId] || fallbackFormKey || '';
  const row = FORM_I18N[fk];
  return row ? (row[langIdx(lang)] || row[0]) : fk;
}

export function topicName(lang: Lang, topic: string): string {
  const row = TOPIC_I18N[topic];
  return row ? (row[langIdx(lang)] || row[0]) : topic;
}

export function statusName(lang: Lang, status: string): string {
  const row = STATUS_I18N[status];
  return row ? (row[langIdx(lang)] || row[0]) : status;
}

export function productName(lang: Lang, p: Product): string {
  const li = langIdx(lang);
  if (li === 0) return p.name;
  return p.nameI18n?.[li - 1] || PRODUCT_NAME_I18N[p.id]?.[li - 1] || p.name;
}

export function productNameById(lang: Lang, id: string, fallbackName: string): string {
  const li = langIdx(lang);
  if (li === 0) return fallbackName;
  return PRODUCT_NAME_I18N[id]?.[li - 1] || fallbackName;
}

export function productDesc(lang: Lang, p: Product): string {
  if (lang === 'en') return p.desc;
  return p.descI18n?.[lang] || p.desc;
}

export function productBullets(lang: Lang, p: Product): string[] {
  if (lang === 'en') return p.bullets || [];
  const catB = CAT_BULLETS_I18N[p.cat]?.[lang];
  return catB && catB.length ? catB : (p.bullets || []);
}

export function productUsage(lang: Lang, p: Product): string {
  const fk = FORM_BY_ID[p.id] || p.formKey || 'liquid';
  const row = USAGE_I18N[fk] || USAGE_I18N.liquid;
  return row[lang] || row.en;
}

export function formatINR(n: number): string {
  return '₹' + Number(n || 0).toLocaleString('en-IN');
}

const DOSE_CELL_I18N: Record<string, [string, string, string]> = {
  // Column 0: Crop / Application
  'All crops': ['सभी फसलें', 'सर्व पिके', 'બધા પાકો'],
  'All fruit crops': ['सभी फल फसलें', 'सर्व फळपिके', 'બધા ફળ પાકો'],
  'Apply': ['प्रयोग विधि', 'वापरण्याची पद्धत', 'ઉપયોગ પદ્ધતિ'],
  'Banana, Mango, Vegetables': ['केला, आम, सब्ज़ियाँ', 'केळी, आंबा, भाजीपाला', 'કેળાં, કેરી, શાકભાજી'],
  'Drip': ['ड्रिप सिंचाई', 'ठिबक सिंचन (ड्रिप)', 'ડ્રિપ સિંચાઈ'],
  'Drip / fertigation': ['ड्रिप / फर्टिगेशन', 'ठिबक / फर्टिगेशन', 'ડ્રિપ / ફર્ટિગેશન'],
  'Drip / foliar': ['ड्रिप / फोलियर स्प्रे', 'ठिबक / फवारणी', 'ડ્રિપ / ફોલિયર સ્પ્રે'],
  'Fertigation': ['फर्टिगेशन (ड्रिप)', 'फर्टिगेशन (ठिबक)', 'ફર્ટિગેશન (ડ્રિપ)'],
  'Flowers': ['फूलों की फसलें', 'फुलपिके', 'ફૂલ પાકો'],
  'Foliar': ['पर्णीय छिड़काव (फोलियर)', 'फवारणी (फोलिअर)', 'પર્ણ છંટકાવ (ફોલિયર)'],
  'Foliar / drip': ['फोलियर स्प्रे / ड्रिप', 'फवारणी / ठिबक', 'ફોલિયર સ્પ્રે / ડ્રિપ'],
  'Foliar spray': ['पर्णीय छिड़काव (फोलियर स्प्रे)', 'पानांवरील फवारणी', 'પર્ણ છંટકાવ (ફોલિયર સ્પ્રે)'],
  'Liquid bottles': ['तरल बोतलें', 'द्रवरूप बाटल्या', 'પ્રવાહી બોટલો'],
  'Mycorrhizal / soil': ['माइकोराइज़ा / मिट्टी', 'मायकोरायझा / जमीन', 'માઇકોરાઇઝા / જમીન'],
  'Nursery': ['नर्सरी (पौधशाला)', 'रोपवाटिका (नर्सरी)', 'નર્સરી (ધરુવાડિયું)'],
  'Soil': ['मिट्टी में प्रयोग', 'जमिनीतून वापर', 'જમીનમાં ઉપયોગ'],
  'Soil / foliar': ['मिट्टी / फोलियर स्प्रे', 'जमिनीतून / फवारणी', 'જમીન / ફોલિયર સ્પ્રે'],
  'Soil application': ['मिट्टी में प्रयोग', 'जमिनीतून वापर', 'જમીનમાં ઉપયોગ'],
  'Sugarcane': ['गन्ना', 'ऊस', 'શેરડી'],
  'Timing': ['प्रयोग का समय', 'वापराची वेळ', 'ઉપયોગનો સમય'],

  // Column 1: Rate / Quantity
  '10 kg / acre': ['10 किग्रा / एकड़', '10 किलो / एकर', '10 કિગ્રા / એકર'],
  '1–2 L / acre': ['1–2 लीटर / एकड़', '1–2 लिटर / एकर', '1–2 લિટર / એકર'],
  '1–2 kg / acre': ['1–2 किग्रा / एकड़', '1–2 किलो / एकर', '1–2 કિગ્રા / એકર'],
  '4 kg / acre': ['4 किग्रा / एकड़', '4 किलो / एकर', '4 કિગ્રા / એકર'],
  'As recommended': ['सिफारिश के अनुसार', 'शिफारशीनुसार', 'ભલામણ મુજબ'],
  '200 L solution / acre': ['200 लीटर घोल / एकड़', '200 लिटर द्रावण / एकर', '200 લિટર દ્રાવણ / એકર'],
  'Drip or soil drench': ['ड्रिप या जड़ क्षेत्र में ड्रेंचिंग', 'ठिबक किंवा आळवणी (ड्रेंचिंग)', 'ડ્રિપ અથવા મૂળમાં ડ્રેન્ચિંગ'],
  '1.0–1.5%': ['1.0–1.5%', '1.0–1.5%', '1.0–1.5%'],
  '50–100 g / acre': ['50–100 ग्राम / एकड़', '50–100 ग्रॅम / एकर', '50–100 ગ્રામ / એકર'],
  '2–3 kg / acre': ['2–3 किग्रा / एकड़', '2–3 किलो / एकर', '2–3 કિગ્રા / એકર'],
  '2–5 kg / acre': ['2–5 किग्रा / एकड़', '2–5 किलो / एकर', '2–5 કિગ્રા / એકર'],
  'As per crop stage': ['फसल की अवस्था के अनुसार', 'पिकाच्या अवस्थेनुसार', 'પાકના તબક્કા મુજબ'],
  '0.5–1.0%': ['0.5–1.0%', '0.5–1.0%', '0.5–1.0%'],
  '0.1–0.2%': ['0.1–0.2%', '0.1–0.2%', '0.1–0.2%'],
  '0.2–0.4% (2–4 g/L)': ['0.2–0.4% (2–4 ग्राम/लीटर)', '0.2–0.4% (2–4 ग्रॅम/लिटर)', '0.2–0.4% (2–4 ગ્રામ/લિટર)'],
  '0.2–0.5% (2–5 g/L)': ['0.2–0.5% (2–5 ग्राम/लीटर)', '0.2–0.5% (2–5 ग्रॅम/लिटर)', '0.2–0.5% (2–5 ગ્રામ/લિટર)'],
  '0.5% (5 g/L)': ['0.5% (5 ग्राम/लीटर)', '0.5% (5 ग्रॅम/लिटर)', '0.5% (5 ગ્રામ/લિટર)'],
  '0.5–1.0 g / L water': ['0.5–1.0 ग्राम / लीटर पानी', '0.5–1.0 ग्रॅम / लिटर पाणी', '0.5–1.0 ગ્રામ / લિટર પાણી'],
  '0.5–1.0% (5–10 g/L)': ['0.5–1.0% (5–10 ग्राम/लीटर)', '0.5–1.0% (5–10 ग्रॅम/लिटर)', '0.5–1.0% (5–10 ગ્રામ/લિટર)'],
  '5 g / L water': ['5 ग्राम / लीटर पानी', '5 ग्रॅम / लिटर पाणी', '5 ગ્રામ / લિટર પાણી'],
  '5–10 g / L water': ['5–10 ग्राम / लीटर पानी', '5–10 ग्रॅम / लिटर पाणी', '5–10 ગ્રામ / લિટર પાણી'],
  'Mix 500 ml of each': ['प्रत्येक की 500 मिली मात्रा मिलाएँ', 'प्रत्येकी 500 मिली मिसळा', 'દરેકનું 500 મિલી ભેળવો'],
  '100 g per acre': ['100 ग्राम प्रति एकड़', '100 ग्रॅम प्रति एकर', '100 ગ્રામ પ્રતિ એકર'],
  '0.25–0.5%': ['0.25–0.5%', '0.25–0.5%', '0.25–0.5%'],
  '10–25 kg / acre': ['10–25 किग्रा / एकड़', '10–25 किलो / एकर', '10–25 કિગ્રા / એકર'],
  '8–10 kg / acre': ['8–10 किग्रा / एकड़', '8–10 किलो / एकर', '8–10 કિગ્રા / એકર'],
  '25–50 kg / acre': ['25–50 किग्रा / एकड़', '25–50 किलो / एकर', '25–50 કિગ્રા / એકર'],
  '1.5–2.0%': ['1.5–2.0%', '1.5–2.0%', '1.5–2.0%'],
  '2–3 applications': ['2–3 बार प्रयोग', '2–3 वेळा वापर', '2–3 વખત ઉપયોગ'],

  // Column 2: How to apply
  'Broadcast with FYM / compost': ['गोबर की खाद / कम्पोस्ट के साथ छिड़काव करें', 'शेणखत / कंपोस्ट खतासोबत मिसळून टाका', 'છાણિયા ખાતર / કમ્પોસ્ટ સાથે જમીનમાં ભેળવો'],
  'Soil application with organic matter': ['जैविक खाद के साथ मिट्टी में प्रयोग करें', 'सेंद्रिय खतासोबत जमिनीत वापरा', 'સેન્દ્રિય ખાતર સાથે જમીનમાં આપો'],
  'Soil or drip application with organic matter; do not mix with chemical fungicides': [
    'जैविक खाद के साथ मिट्टी या ड्रिप से दें; रासायनिक फफूंदनाशी के साथ न मिलाएँ',
    'सेंद्रिय खतासोबत जमिनीतून किंवा ठिबकने द्या; रासायनिक बुरशीनाशकासोबत मिसळू नका',
    'સેન્દ્રિય ખાતર સાથે જમીન કે ડ્રિપથી આપો; રાસાયણિક ફૂગનાશક સાથે ભેળવશો નહીં',
  ],
  'Mix with compost / FYM and apply to the soil': [
    'कम्पोस्ट / गोबर की खाद में मिलाकर मिट्टी में डालें',
    'कंपोस्ट / शेणखतात मिसळून जमिनीत टाका',
    'કમ્પોસ્ટ / છાણિયા ખાતરમાં ભેળવી જમીનમાં આપો',
  ],
  'Broadcast / soil application with land preparation': [
    'खेत की तैयारी के समय मिट्टी में छिड़काव / प्रयोग करें',
    'जमिनीच्या मशागतीच्या वेळी जमिनीत मिसळून टाका',
    'જમીન તૈયારી વખતે જમીનમાં ફેલાવી ભેળવો',
  ],
  'Through drip / fertigation (Venturi), near the root zone': [
    'ड्रिप / वेंचुरी फर्टिगेशन द्वारा जड़ क्षेत्र के पास दें',
    'ठिबक / व्हेंचुरी फर्टिगेशनद्वारे मुळांजवळ द्या',
    'ડ્રિપ / વેન્ચુરી ફર્ટિગેશન દ્વારા મૂળ વિસ્તાર પાસે આપો',
  ],
  'Near the root zone, repeat every 20–25 days': [
    'जड़ क्षेत्र के पास दें, हर 20–25 दिन में दोहराएँ',
    'मुळांजवळ द्या, दर 20–25 दिवसांनी पुन्हा द्या',
    'મૂળ વિસ્તાર પાસે આપો, દર 20–25 દિવસે પુનરાવર્તન કરો',
  ],
  '100–150 ml / 10 L water': ['100–150 मिली / 10 लीटर पानी', '100–150 मिली / 10 लिटर पाणी', '100–150 મિલી / 10 લિટર પાણી'],
  'Give through the drip system': ['ड्रिप सिंचाई प्रणाली से दें', 'ठिबक सिंचन प्रणालीतून द्या', 'ડ્રિપ સિંચાઈ પદ્ધતિ દ્વારા આપો'],
  'Through fertigation': ['फर्टिगेशन (ड्रिप) के माध्यम से', 'फर्टिगेशनद्वारे (ठिबकमधून)', 'ફર્ટિગેશન (ડ્રિપ) દ્વારા'],
  'Dissolve fully, apply at 10–15 day intervals': [
    'पूरी तरह घोलकर 10–15 दिन के अंतराल पर दें',
    'पूर्णपणे विरघळवून 10–15 दिवसांच्या अंतराने द्या',
    'સંપૂર્ણ ઓગાળી 10–15 દિવસના અંતરે આપો',
  ],
  'Apply at 10–15 day intervals by crop stage': [
    'फसल की अवस्था के अनुसार 10–15 दिन के अंतराल पर दें',
    'पिकाच्या अवस्थेनुसार 10–15 दिवसांच्या अंतराने द्या',
    'પાકના તબક્કા મુજબ 10–15 દિવસના અંતરે આપો',
  ],
  'Use in the early / vegetative stage': [
    'शुरुआती / वानस्पतिक बढ़वार की अवस्था में उपयोग करें',
    'सुरुवातीच्या / वाढीच्या अवस्थेत वापरा',
    'શરૂઆતના / વાનસ્પતિક વૃદ્ધિ તબક્કામાં વાપરો',
  ],
  'Use early for a phosphorus push': [
    'शुरुआती अवस्था में फॉस्फोरस की पूर्ति के लिए उपयोग करें',
    'सुरुवातीच्या अवस्थेत स्फुरद (फॉस्फोरस) वाढीसाठी वापरा',
    'શરૂઆતમાં ફોસ્ફરસના પોષણ માટે વાપરો',
  ],
  'Repeat every 10–15 days': ['हर 10–15 दिन में दोहराएँ', 'दर 10–15 दिवसांनी पुन्हा द्या', 'દર 10–15 દિવસે પુનરાવર્તન કરો'],
  '50–100 ml / 10 L water': ['50–100 मिली / 10 लीटर पानी', '50–100 मिली / 10 लिटर पाणी', '50–100 મિલી / 10 લિટર પાણી'],
  '1–2 g / L of water': ['1–2 ग्राम / लीटर पानी', '1–2 ग्रॅम / लिटर पाणी', '1–2 ગ્રામ / લિટર પાણી'],
  'As recommended for the crop': ['फसल की सिफारिश के अनुसार', 'पिकाच्या शिफारशीनुसार', 'પાકની ભલામણ મુજબ'],
  'Spray at active growth': ['सक्रिय बढ़वार की अवस्था में छिड़काव करें', 'सक्रिय वाढीच्या अवस्थेत फवारणी करा', 'સક્રિય વૃદ્ધિના તબક્કે છંટકાવ કરો'],
  'Spray at the active growth stage': ['सक्रिय बढ़वार अवस्था में छिड़काव करें', 'सक्रिय वाढीच्या अवस्थेत फवारणी करा', 'સક્રિય વૃદ્ધિ તબક્કામાં છંટકાવ કરો'],
  'Spray on young foliage to green it up': [
    'नई पत्तियों पर हरियाली बढ़ाने के लिए छिड़काव करें',
    'कोवळ्या पानांवर हिरवेपणा वाढवण्यासाठी फवारणी करा',
    'નવા પાંદડા પર લીલાશ વધારવા છંટકાવ કરો',
  ],
  'Dissolve fully before spraying': ['छिड़काव से पहले पानी में पूरी तरह घोल लें', 'फवारणीपूर्वी पाण्यात पूर्ण विरघळवून घ्या', 'છંટકાવ પહેલાં પાણીમાં સંપૂર્ણ ઓગાળી લો'],
  'Use in the early / vegetative stage for rooting': [
    'जड़ विकास के लिए शुरुआती / वानस्पतिक अवस्था में उपयोग करें',
    'मुळांच्या वाढीसाठी सुरुवातीच्या / वाढीच्या अवस्थेत वापरा',
    'મૂળના વિકાસ માટે શરૂઆતના / વાનસ્પતિક તબક્કામાં વાપરો',
  ],
  'Use in the fruiting / maturity stage': [
    'फल विकास / परिपक्वता अवस्था में उपयोग करें',
    'फळधारणा / पक्वतेच्या अवस्थेत वापरा',
    'ફળ વિકાસ / પાકવાની અવસ્થામાં વાપરો',
  ],
  'Spray early morning / evening, repeat every 10–15 days': [
    'सुबह जल्दी या शाम को छिड़काव करें, हर 10–15 दिन में दोहराएँ',
    'सकाळी लवकर किंवा संध्याकाळी फवारणी करा, दर 10–15 दिवसांनी पुन्हा करा',
    'વહેલી સવારે કે સાંજે છંટકાવ કરો, દર 10–15 દિવસે પુનરાવર્તન કરો',
  ],
  'As required to correct deficiency': [
    'पोषक तत्व की कमी दूर करने हेतु आवश्यकतानुसार',
    'अन्नद्रव्यांची कमतरता भरून काढण्यासाठी आवश्यकतेनुसार',
    'પોષક તત્વોની ઉણપ દૂર કરવા જરૂર મુજબ',
  ],
  'Spray 2–3 times at 10–15 day intervals': [
    '10–15 दिन के अंतराल पर 2–3 बार छिड़काव करें',
    '10–15 दिवसांच्या अंतराने 2–3 वेळा फवारणी करा',
    '10–15 દિવસના અંતરે 2–3 વખત છંટકાવ કરો',
  ],
  'Spray 2–3 times at 10–15 day intervals during flowering & fruiting': [
    'फूल और फल बनने की अवस्था में 10–15 दिन के अंतराल पर 2–3 बार छिड़काव करें',
    'फुलोरा व फळधारणेच्या काळात 10–15 दिवसांच्या अंतराने 2–3 वेळा फवारणी करा',
    'ફૂલ અને ફળ આવવાના સમયે 10–15 દિવસના અંતરે 2–3 વખત છંટકાવ કરો',
  ],
  'Dissolve in 150–200 L water per acre': [
    'प्रति एकड़ 150–200 लीटर पानी में घोलें',
    'प्रति एकर 150–200 लिटर पाण्यात विरघळवा',
    'પ્રતિ એકર 150–200 લિટર પાણીમાં ઓગાળો',
  ],
  'Mix with FYM / soil at planting (vegetative kit)': [
    'बुवाई / रोपाई के समय गोबर की खाद या मिट्टी में मिलाएँ (वानस्पतिक किट)',
    'लागवडीच्या वेळी शेणखत किंवा मातीत मिसळा (वाढीची किट)',
    'વાવણી / રોપણી વખતે છાણિયા ખાતર કે માટીમાં ભેળવો (વાનસ્પતિક કિટ)',
  ],
  '25–50 ml / 10 L water': ['25–50 मिली / 10 लीटर पानी', '25–50 मिली / 10 लिटर पाणी', '25–50 મિલી / 10 લિટર પાણી'],
  'Broadcast with land preparation': ['खेत की तैयारी के समय छिड़काव करें', 'जमिनीच्या मशागतीवेळी मिसळून टाका', 'જમીન તૈયારી વખતે જમીનમાં ભેળવો'],
  'Apply through soil during land preparation': [
    'खेत की तैयारी के दौरान मिट्टी में प्रयोग करें',
    'जमिनीच्या तयारीच्या वेळी मातीतून द्या',
    'જમીન તૈયારી દરમિયાન માટીમાં આપો',
  ],
  'With organic matter': ['जैविक खाद के साथ', 'सेंद्रिय खतासोबत', 'સેન્દ્રિય ખાતર સાથે'],
  'Soil application or 1% (10 g/L) foliar spray': [
    'मिट्टी में प्रयोग या 1% (10 ग्राम/लीटर) पर्णीय छिड़काव',
    'जमिनीतून वापर किंवा 1% (10 ग्रॅम/लिटर) फवारणी',
    'જમીનમાં ઉપયોગ અથવા 1% (10 ગ્રામ/લિટર) પર્ણ છંટકાવ',
  ],
  'During vegetative & early reproductive growth': [
    'वानस्पतिक और शुरुआती प्रजनन वृद्धि अवस्था में',
    'वाढीच्या व सुरुवातीच्या फुलोरा अवस्थेत',
    'વાનસ્પતિક અને શરૂઆતના પ્રજનન વૃદ્ધિ તબક્કામાં',
  ],
  '150–200 ml / 10 L water': ['150–200 मिली / 10 लीटर पानी', '150–200 मिली / 10 लिटर पाणी', '150–200 મિલી / 10 લિટર પાણી'],
  'At flowering start, again after 20–25 days, once after fruit set': [
    'फूल शुरू होने पर, फिर 20–25 दिन बाद, और एक बार फल लगने के बाद',
    'फुलोरा सुरू होताना, पुन्हा 20–25 दिवसांनी आणि एकदा फळधारणेनंतर',
    'ફૂલ શરૂ થાય ત્યારે, ફરી 20–25 દિવસ પછી અને એક વખત ફળ બેઠા પછી',
  ],

  // Acreage Calculator Dose Labels
  '250 ml / acre (foliar spray)': ['250 मिली / एकड़ (पर्णीय छिड़काव)', '250 मिली / एकर (फवारणी)', '250 મિલી / એકર (પર્ણ છંટકાવ)'],
  '4 kg / acre (soil with FYM/compost)': ['4 किग्रा / एकड़ (गोबर खाद/कम्पोस्ट के साथ मिट्टी में)', '4 किलो / एकर (शेणखत/कंपोस्टसोबत जमिनीत)', '4 કિગ્રા / એકર (છાણિયા ખાતર/કમ્પોસ્ટ સાથે જમીનમાં)'],
  '100 g / acre (drip fertigation)': ['100 ग्राम / एकड़ (ड्रिप फर्टिगेशन)', '100 ग्रॅम / एकर (ठिबक फर्टिगेशन)', '100 ગ્રામ / એકર (ડ્રિપ ફર્ટિગેશન)'],
  '3 kg / acre (drip) or 5 g/L foliar': ['3 किग्रा / एकड़ (ड्रिप) या 5 ग्राम/लीटर फोलियर', '3 किलो / एकर (ठिबक) किंवा 5 ग्रॅम/लिटर फवारणी', '3 કિગ્રા / એકર (ડ્રિપ) અથવા 5 ગ્રામ/લિટર ફોલિયર'],
  '3 kg / acre (early rooting stage)': ['3 किग्रा / एकड़ (शुरुआती जड़ अवस्था)', '3 किलो / एकर (सुरुवातीची मूळ वाढ अवस्था)', '3 કિગ્રા / એકર (શરૂઆતનો મૂળ વિકાસ તબક્કો)'],
  '3 kg / acre (phosphorus push)': ['3 किग्रा / एकड़ (फॉस्फोरस पूर्ति)', '3 किलो / एकर (स्फुरद वाढीसाठी)', '3 કિગ્રા / એકર (ફોસ્ફરસ પોષણ)'],
  '3 kg / acre (flowering & fruit set)': ['3 किग्रा / एकड़ (फूल व फल लगना)', '3 किलो / एकर (फुलोरा व फळधारणा)', '3 કિગ્રા / એકર (ફૂલ અને ફળ બેસવા)'],
  '3 kg / acre (fruit filling & shine)': ['3 किग्रा / एकड़ (फल भराव व चमक)', '3 किलो / एकर (फळ पोसणे व चमक)', '3 કિગ્રા / એકર (ફળ ભરાવો અને ચમક)'],
  '3 kg / acre (maturity & sweetness)': ['3 किग्रा / एकड़ (परिपक्वता व मिठास)', '3 किलो / एकर (पक्वता व गोडी)', '3 કિગ્રા / એકર (પાકવાની અવસ્થા અને મીઠાશ)'],
  '5 kg / acre (drip) or 25 kg soil': ['5 किग्रा / एकड़ (ड्रिप) या 25 किग्रा मिट्टी में', '5 किलो / एकर (ठिबक) किंवा 25 किलो जमिनीत', '5 કિગ્રા / એકર (ડ્રિપ) અથવા 25 કિગ્રા જમીનમાં'],
  '250–500 g / acre (1–2 g/L foliar)': ['250–500 ग्राम / एकड़ (1–2 ग्राम/लीटर फोलियर)', '250–500 ग्रॅम / एकर (1–2 ग्रॅम/लिटर फवारणी)', '250–500 ગ્રામ / એકર (1–2 ગ્રામ/લિટર ફોલિયર)'],
  '10 kg / acre (soil) or 10 g/L foliar': ['10 किग्रा / एकड़ (मिट्टी) या 10 ग्राम/लीटर फोलियर', '10 किलो / एकर (जमिनीत) किंवा 10 ग्रॅम/लिटर फवारणी', '10 કિગ્રા / એકર (જમીનમાં) અથવા 10 ગ્રામ/લિટર ફોલિયર'],
  '10 kg / acre (broadcast with compost)': ['10 किग्रा / एकड़ (कम्पोस्ट के साथ छिड़काव)', '10 किलो / एकर (कंपोस्टसोबत जमिनीत)', '10 કિગ્રા / એકર (કમ્પોસ્ટ સાથે જમીનમાં)'],
  '1–2 kg / acre (soil with organic matter)': ['1–2 किग्रा / एकड़ (जैविक खाद के साथ मिट्टी में)', '1–2 किलो / एकर (सेंद्रिय खतासोबत जमिनीत)', '1–2 કિગ્રા / એકર (સેન્દ્રિય ખાતર સાથે જમીનમાં)'],
  '1 L / acre (drip or soil drench)': ['1 लीटर / एकड़ (ड्रिप या मिट्टी में ड्रेंचिंग)', '1 लिटर / एकर (ठिबक किंवा आळवणी)', '1 લિટર / એકર (ડ્રિપ કે જમીનમાં ડ્રેન્ચિંગ)'],
  '1 complete kit / acre (200 L drip/drench)': ['1 संपूर्ण किट / एकड़ (200 लीटर ड्रिप/ड्रेंच)', '1 संपूर्ण किट / एकर (200 लिटर ठिबक/आळवणी)', '1 સંપૂર્ણ કિટ / એકર (200 લિટર ડ્રિપ/ડ્રેન્ચ)'],
  '50–100 kg / acre (basal soil application)': ['50–100 किग्रा / एकड़ (बेसल मिट्टी प्रयोग)', '50–100 किलो / एकर (बेसल जमिनीत वापर)', '50–100 કિગ્રા / એકર (બેસલ જમીનમાં ઉપયોગ)'],
  'As per crop stage recommendation': ['फसल की अवस्था की सिफारिश के अनुसार', 'पिकाच्या अवस्थेच्या शिफारशीनुसार', 'પાકના તબક્કાની ભલામણ મુજબ'],
};

export function translateDoseCell(lang: Lang, text: string): string {
  const li = langIdx(lang);
  if (li === 0 || !text) return text;
  const trimmed = text.trim();
  const exact = DOSE_CELL_I18N[trimmed];
  if (exact) return exact[li - 1] || trimmed;
  // Fallback unit translation for custom admin-edited cells
  const unitMap: Record<string, [string, string, string]> = {
    ' / acre': [' / एकड़', ' / एकर', ' / એકર'],
    ' per acre': [' प्रति एकड़', ' प्रति एकर', ' પ્રતિ એકર'],
    ' / L water': [' / लीटर पानी', ' / लिटर पाणी', ' / લિટર પાણી'],
    ' water': [' पानी', ' पाणी', ' પાણી'],
    ' kg': [' किग्रा', ' किलो', ' કિગ્રા'],
    ' g': [' ग्राम', ' ग्रॅम', ' ગ્રામ'],
    ' ml': [' मिली', ' मिली', ' મિલી'],
    ' L': [' लीटर', ' लिटर', ' લિટર'],
    ' pack': [' पैक', ' पॅक', ' પૅક'],
    ' kit': [' किट', ' किट', ' કિટ'],
  };
  let out = trimmed;
  for (const [k, vals] of Object.entries(unitMap)) {
    if (out.includes(k)) out = out.replaceAll(k, vals[li - 1]);
  }
  return out;
}

export function translateDoseRow(lang: Lang, row: [string, string, string]): [string, string, string] {
  if (lang === 'en') return row;
  return [
    translateDoseCell(lang, row[0]),
    translateDoseCell(lang, row[1]),
    translateDoseCell(lang, row[2]),
  ];
}

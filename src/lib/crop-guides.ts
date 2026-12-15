export interface CropScheduleItem {
  stage: string;
  productText: string;
  productLinks?: { label: string; productId: string }[];
  quantity: string;
  method: string;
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
}

export const CROP_GUIDE_FAQS: { q: string; a: string }[] = [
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

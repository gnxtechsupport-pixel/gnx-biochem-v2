'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { formatINR, GNX_EMAIL, GNX_LOCATIONS, GNX_PHONE, GNX_PHONE_DISPLAY, GNX_WA_DEFAULT_URL, productName } from '@/lib/i18n';
import type { Product } from '@/types';

interface KakaKBProduct {
  title: string;
  sub?: string;
  simple?: string;
  about?: string;
  facts?: { form?: string; packs?: string; often?: string };
  dose?: string[][];
  steps?: string[];
  inside?: string[][];
  benefits?: string[];
  precautions?: string[];
  cover?: string[][];
}

interface KakaKB {
  products?: KakaKBProduct[];
  kits?: { title: string; crop?: string; stage?: string; contents?: string }[];
  kit_intro?: string;
  kit_prep?: string[];
  faq?: [string, string][];
  chunks?: string[];
  glossary?: [string, string][];
  programmes?: { crop: string; rows: string[][] }[];
}

declare global {
  interface Window {
    GNX_KB?: KakaKB;
  }
}

interface ChatMessage {
  id: string;
  me: boolean;
  html: string;
}

const STOP = new Set(
  'the a an of to for in on and or is are what which how much many i my me we our you your can do does should with it this that be at by from as per use using give tell about please kaka gnx'.split(
    ' '
  )
);

const SHOP_ID: Record<string, string> = {
  'GNX Novel': 'novel',
  'GNX Liquid Consortia': 'bf_consortia',
  'GNX Carrier Based Consortia': 'bf_carrier_consortia',
  'GNX Azotobacter': 'bf_azotobacter',
  'GNX Liquid Azospirillum': 'bf_azospirillum',
  'GNX Acetobacter': 'bf_acetobacter',
  'GNX Rhizobium': 'bf_rhizobium',
  'GNX PSB': 'bf_psb',
  'GNX PSF': 'bf_psfb',
  'GNX KMB': 'bf_kmb',
  'GNX ZSB': 'bf_zsb',
  MycoGNX: 'mycognx',
  'Mycorrhizal Gold': 'gold',
  'GNX Mono Ammonium Phosphate 12:61:00': 'ws_126100',
  'GNX Urea Phosphate 17:44:00': 'ws_174400',
  'GNX NPK 19:19:19': 'ws_191919',
  'GNX NPK 13:40:13': 'ws_134013',
  'GNX Mono Potassium Phosphate 00:52:34': 'ws_005234',
  'GNX Potassium Nitrate 13:00:45': 'ws_130045',
  'GNX Potassium Sulphate (SOP) 00:00:50': 'ws_000050',
  'GNX Calcium Nitrate': 'ws_calnit',
  'GNX Zinc EDTA 12% (Chelated Zinc)': 'ws_zincchel',
  'GNX Magnesium Sulphate': 'mic_mag',
  'GNX Ferrous Sulphate': 'mic_fer',
  'GNX Zinc Sulphate Monohydrate': 'mic_znmono',
  'GNX Zinc Sulphate Heptahydrate': 'mic_znhepta',
  'GNX Copper Sulphate': 'mic_cu',
  'GNX Boron 20%': 'mic_boron',
  'GNX Silicon': 'mic_silicon',
  'GNX Amrut': 'org_manure',
  'GNX Xcel Trio': 'org_xceltrio',
  'GNX PROM': 'org_prom',
  'GNX PDM': 'org_pdm',
  'GNX Bhumi Poshan': 'org_city',
  'GNX Fermented Organic Manure (FOM)': 'org_ferm',
  'GNX Liquid Fermented Organic Manure (LFOM)': 'bf_ferm_liquid',
};

const ALIAS: [string, string][] = (
  [
    ['carrier based consortia', 'GNX Carrier Based Consortia'],
    ['carrier consortia', 'GNX Carrier Based Consortia'],
    ['carrier based', 'GNX Carrier Based Consortia'],
    ['liquid consortia', 'GNX Liquid Consortia'],
    ['consortia', 'GNX Liquid Consortia'],
    ['bio npk', 'GNX Liquid Consortia'],
    ['azotobacter', 'GNX Azotobacter'],
    ['azospirillum', 'GNX Liquid Azospirillum'],
    ['acetobacter', 'GNX Acetobacter'],
    ['rhizobium', 'GNX Rhizobium'],
    ['phosphate solubilising bacteria', 'GNX PSB'],
    ['phosphate solubilizing bacteria', 'GNX PSB'],
    ['psb', 'GNX PSB'],
    ['psf', 'GNX PSF'],
    ['psfb', 'GNX PSF'],
    ['phosphate solubilising fungal', 'GNX PSF'],
    ['phosphate solubilizing fungal', 'GNX PSF'],
    ['kmb', 'GNX KMB'],
    ['potash mobilising', 'GNX KMB'],
    ['potash mobilizing', 'GNX KMB'],
    ['potassium mobilizing', 'GNX KMB'],
    ['zsb', 'GNX ZSB'],
    ['zinc solubilising', 'GNX ZSB'],
    ['zinc solubilizing', 'GNX ZSB'],
    ['zinc bacteria', 'GNX ZSB'],
    ['mycorrhizal gold', 'Mycorrhizal Gold'],
    ['myco gold', 'Mycorrhizal Gold'],
    ['gold', 'Mycorrhizal Gold'],
    ['mycognx', 'MycoGNX'],
    ['myco gnx', 'MycoGNX'],
    ['myco', 'MycoGNX'],
    ['vam', 'MycoGNX'],
    ['mycorrhiza', 'MycoGNX'],
    ['mycorrhizal', 'MycoGNX'],
    ['12:61:00', 'GNX Mono Ammonium Phosphate 12:61:00'],
    ['12 61 00', 'GNX Mono Ammonium Phosphate 12:61:00'],
    ['126100', 'GNX Mono Ammonium Phosphate 12:61:00'],
    ['mono ammonium', 'GNX Mono Ammonium Phosphate 12:61:00'],
    ['map', 'GNX Mono Ammonium Phosphate 12:61:00'],
    ['17:44:00', 'GNX Urea Phosphate 17:44:00'],
    ['urea phosphate', 'GNX Urea Phosphate 17:44:00'],
    ['19:19:19', 'GNX NPK 19:19:19'],
    ['19 19 19', 'GNX NPK 19:19:19'],
    ['191919', 'GNX NPK 19:19:19'],
    ['13:40:13', 'GNX NPK 13:40:13'],
    ['13 40 13', 'GNX NPK 13:40:13'],
    ['134013', 'GNX NPK 13:40:13'],
    ['00:52:34', 'GNX Mono Potassium Phosphate 00:52:34'],
    ['0:52:34', 'GNX Mono Potassium Phosphate 00:52:34'],
    ['0 52 34', 'GNX Mono Potassium Phosphate 00:52:34'],
    ['005234', 'GNX Mono Potassium Phosphate 00:52:34'],
    ['mkp', 'GNX Mono Potassium Phosphate 00:52:34'],
    ['mono potassium', 'GNX Mono Potassium Phosphate 00:52:34'],
    ['13:00:45', 'GNX Potassium Nitrate 13:00:45'],
    ['13 0 45', 'GNX Potassium Nitrate 13:00:45'],
    ['130045', 'GNX Potassium Nitrate 13:00:45'],
    ['potassium nitrate', 'GNX Potassium Nitrate 13:00:45'],
    ['00:00:50', 'GNX Potassium Sulphate (SOP) 00:00:50'],
    ['sulphate of potash', 'GNX Potassium Sulphate (SOP) 00:00:50'],
    ['potassium sulphate', 'GNX Potassium Sulphate (SOP) 00:00:50'],
    ['sop', 'GNX Potassium Sulphate (SOP) 00:00:50'],
    ['calcium nitrate', 'GNX Calcium Nitrate'],
    ['zinc edta', 'GNX Zinc EDTA 12% (Chelated Zinc)'],
    ['chelated zinc', 'GNX Zinc EDTA 12% (Chelated Zinc)'],
    ['zinc chelated', 'GNX Zinc EDTA 12% (Chelated Zinc)'],
    ['edta', 'GNX Zinc EDTA 12% (Chelated Zinc)'],
    ['magnesium sulphate', 'GNX Magnesium Sulphate'],
    ['magnesium', 'GNX Magnesium Sulphate'],
    ['ferrous sulphate', 'GNX Ferrous Sulphate'],
    ['ferrous', 'GNX Ferrous Sulphate'],
    ['iron sulphate', 'GNX Ferrous Sulphate'],
    ['zinc sulphate monohydrate', 'GNX Zinc Sulphate Monohydrate'],
    ['monohydrate', 'GNX Zinc Sulphate Monohydrate'],
    ['zinc sulphate', 'GNX Zinc Sulphate Monohydrate'],
    ['heptahydrate', 'GNX Zinc Sulphate Heptahydrate'],
    ['copper sulphate', 'GNX Copper Sulphate'],
    ['copper', 'GNX Copper Sulphate'],
    ['boron', 'GNX Boron 20%'],
    ['silicon', 'GNX Silicon'],
    ['diatomite', 'GNX Silicon'],
    ['amrut', 'GNX Amrut'],
    ['xcel trio', 'GNX Xcel Trio'],
    ['xcel', 'GNX Xcel Trio'],
    ['vermicompost', 'GNX Vermicompost'],
    ['vermi compost', 'GNX Vermicompost'],
    ['organic manure', 'GNX Organic Manure'],
    ['prom', 'GNX PROM'],
    ['phosphate rich', 'GNX PROM'],
    ['pdm', 'GNX PDM'],
    ['molasses', 'GNX PDM'],
    ['bhumi poshan', 'GNX Bhumi Poshan'],
    ['city compost', 'GNX Bhumi Poshan'],
    ['bhumi', 'GNX Bhumi Poshan'],
    ['lfom', 'GNX Liquid Fermented Organic Manure (LFOM)'],
    ['liquid fermented', 'GNX Liquid Fermented Organic Manure (LFOM)'],
    ['fom', 'GNX Fermented Organic Manure (FOM)'],
    ['fermented organic manure', 'GNX Fermented Organic Manure (FOM)'],
    ['novel', 'GNX Novel'],
    ['banana sap', 'GNX Novel'],
    ['pseudostem', 'GNX Novel'],
  ] as [string, string][]
).sort((a, b) => b[0].length - a[0].length);

const CROP_WORDS: Record<string, string[]> = {
  tomato: ['tomato', 'tamatar', 'tameta', 'tomatoes'],
  sugarcane: ['sugarcane', 'ganna', 'oos', 'us', 'oosa', 'cane'],
  grapes: ['grapes', 'grape', 'angoor', 'angur', 'draksh', 'draksha'],
  pomegranate: ['pomegranate', 'anar', 'dalimb', 'dalimbh', 'dadam'],
  banana: ['banana', 'kela', 'keli', 'bananas'],
  onion: ['onion', 'pyaz', 'pyaaz', 'kanda', 'dungli'],
  cotton: ['cotton', 'kapas', 'kapus'],
  soybean: ['soybean', 'soyabean', 'soya'],
  turmeric: ['turmeric', 'haldi', 'halad', 'halud'],
  chilli: ['chilli', 'chili', 'mirchi', 'mirch', 'chillies'],
  mango: ['mango', 'aam', 'amba', 'keri'],
  wheat: ['wheat', 'gehu', 'gahu', 'gehun'],
  paddy: ['paddy', 'rice', 'dhan', 'bhat', 'chawal'],
  maize: ['maize', 'corn', 'makka', 'maka'],
  potato: ['potato', 'aloo', 'batata'],
  vegetables: ['vegetable', 'vegetables', 'sabzi', 'bhaji', 'brinjal', 'okra', 'cabbage', 'cauliflower'],
  citrus: ['citrus', 'orange', 'lemon', 'mosambi', 'santra'],
  flowers: ['flower', 'flowers', 'marigold', 'rose', 'gerbera', 'phool'],
  pulses: ['pulses', 'gram', 'tur', 'chana', 'moong', 'urad', 'dal'],
  groundnut: ['groundnut', 'peanut', 'moongfali', 'shengdana'],
};

const CROP_GROUP: Record<string, string[]> = {
  tomato: ['tomato', 'vegetable'],
  chilli: ['chilli', 'vegetable'],
  onion: ['onion', 'vegetable'],
  potato: ['potato', 'vegetable'],
  grapes: ['grape', 'fruit', 'orchard', 'horticulture'],
  pomegranate: ['pomegranate', 'fruit', 'orchard', 'horticulture'],
  mango: ['mango', 'fruit', 'orchard', 'horticulture'],
  banana: ['banana', 'fruit'],
  citrus: ['citrus', 'fruit', 'orchard'],
  sugarcane: ['sugarcane', 'cane'],
  cotton: ['cotton'],
  soybean: ['soybean', 'legume', 'pulse'],
  pulses: ['pulse', 'legume', 'gram'],
  wheat: ['wheat', 'cereal'],
  paddy: ['paddy', 'rice', 'cereal'],
  maize: ['maize', 'cereal'],
  turmeric: ['turmeric', 'ginger'],
  vegetables: ['vegetable'],
  flowers: ['flower'],
  groundnut: ['groundnut', 'legume'],
};

const PROG_FOR: Record<string, string> = {
  sugarcane: 'Sugarcane',
  tomato: 'Tomato',
  pomegranate: 'Pomegranate',
  grapes: 'Pomegranate',
  onion: 'Onion',
  cotton: 'Cotton',
  soybean: 'Soybean',
};

const SHOP_CROP: Record<string, string> = {
  sugarcane: 'Sugarcane',
  grapes: 'Grapes',
  pomegranate: 'Pomegranate',
  banana: 'Banana',
  tomato: 'Tomato',
  vegetables: 'Vegetables',
  turmeric: 'Turmeric',
  maize: 'Maize',
  pulses: 'Pulses',
  onion: 'Vegetables',
  chilli: 'Vegetables',
  potato: 'Vegetables',
  soybean: 'Pulses',
};

const PROBLEM_ANSWERS = [
  {
    k: ['yellow', 'yellowing', 'pale leaves', 'pili', 'pivla', 'pila'],
    a: 'Yellowing depends on where it starts. <b>Older leaves</b> usually point to nitrogen or magnesium (try Magnesium Sulphate, Liquid Consortia or 19:19:19). <b>Young leaves with green veins</b> point to iron (Ferrous Sulphate). <b>Small, bunched leaves</b> point to zinc (Zinc EDTA 12% or Zinc Sulphate).',
    ids: ['mic_mag', 'mic_fer', 'ws_zincchel', 'ws_191919'],
  },
  {
    k: ['fruit drop', 'flower drop', 'dropping', 'falling', 'phool gir', 'fal gir', 'falgal', 'phulgal', 'gal'],
    a: 'Flower and fruit drop is often linked to stress, low potash, boron or calcium. A foliar programme of <b>Novel</b> (1 to 1.5%) with <b>00:52:34</b> at flowering, <b>Boron 20%</b> before flowering and <b>Calcium Nitrate</b> during fruit development helps flowers set and stay on the plant.',
    ids: ['novel', 'ws_005234', 'mic_boron', 'ws_calnit'],
  },
  {
    k: ['root', 'roots', 'white roots', 'root growth', 'jad', 'jadein', 'mul', 'mula'],
    a: 'For a stronger root system, use <b>MycoGNX</b> (4 kg per acre with FYM) or <b>Mycorrhizal Gold</b> by drip, start the crop on <b>12:61:00</b> and add <b>Liquid Consortia</b> for living soil bacteria.',
    ids: ['mycognx', 'gold', 'ws_126100', 'bf_consortia'],
  },
  {
    k: ['flowering', 'more flowers', 'flower', 'phool', 'phul', 'bloom'],
    a: 'To push flowering, spray <b>13:40:13</b> before bud formation and <b>00:52:34</b> with <b>Novel</b> at flowering. <b>Boron 20%</b> helps pollination and fruit set.',
    ids: ['ws_134013', 'ws_005234', 'novel', 'mic_boron'],
  },
  {
    k: ['fruit size', 'size', 'sweetness', 'colour', 'color', 'shine', 'lustre', 'quality', 'bada'],
    a: 'For fruit size, colour and sweetness use <b>13:00:45</b> (Potassium Nitrate) or <b>SOP 00:00:50</b> during fruit development, with <b>Calcium Nitrate</b> for firm, crack-free fruit.',
    ids: ['ws_130045', 'ws_000050', 'ws_calnit', 'novel'],
  },
  {
    k: ['zinc deficiency', 'zinc', 'khaira', 'khera'],
    a: 'For zinc, choose by how you apply it: <b>Zinc EDTA 12%</b> for fast foliar or drip correction, <b>Zinc Sulphate Monohydrate</b> for soil application, or <b>ZSB</b> bacteria to free the zinc already locked in your soil.',
    ids: ['ws_zincchel', 'mic_znmono', 'bf_zsb', 'mic_znhepta'],
  },
  {
    k: ['soil health', 'soil carbon', 'organic carbon', 'hard soil', 'salty', 'degraded', 'soil', 'mitti', 'mati', 'zameen', 'jamin'],
    a: 'To rebuild tired soil, start with organic matter: <b>GNX Amrut</b> or <b>Bhumi Poshan City Compost</b> at land preparation, plus <b>PROM</b> and <b>PDM</b> for natural phosphorus and potash, and living biology like <b>MycoGNX</b> and <b>Liquid Consortia</b>.',
    ids: ['org_manure', 'org_city', 'org_prom', 'mycognx'],
  },
  {
    k: ['organic farming', 'organic certified', 'residue', 'chemical free'],
    a: 'For organic and residue-conscious farming, GNX bio-fertilisers, organic fertilisers and Novel are organic inputs. Chemical water-soluble fertilisers and sulphates are not used in certified organic farming.',
    ids: ['novel', 'bf_consortia', 'mycognx', 'org_manure'],
  },
];

const DEFAULT_CHIPS = [
  'Which product for my crop?',
  'What is Novel?',
  'MycoGNX dose',
  'Yellow leaves',
  'Fruit drop',
  'Bacteria kits',
  'Track my order',
  'Become a dealer',
];

const CHIP_Q: Record<string, string> = {
  'Which product for my crop?': '__crop',
  'Contact an expert': 'contact',
  'Contact GNX': 'contact',
  'Track my order': 'track my order',
  'Show all products': 'all products',
  'Where can I buy?': 'where can i buy',
  'Delivery time': 'delivery time',
  'Return policy': 'return refund policy',
  'Tomato plan': 'tomato',
  'Sugarcane plan': 'sugarcane',
  'Grapes plan': 'grapes',
  'Tomato kit': 'tomato kit',
  'Sugarcane kit': 'sugarcane kit',
};

const esc = (s: unknown) =>
  String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m] || m));

const norm = (s: string) =>
  ' ' +
  String(s || '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9:%.ऀ-૿ ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() +
  ' ';

const has = (q: string, words: string[]) => words.some(w => q.includes(' ' + w + ' ') || (w.length > 4 && q.includes(w)));
const toks = (s: string) => norm(s).trim().split(' ').filter(w => w.length > 2 && !STOP.has(w));
const shopIdFor = (title: string): string | null => {
  for (const k in SHOP_ID) {
    if (title.startsWith(k)) return SHOP_ID[k];
  }
  return null;
};

export function GnxKaka({ products }: { products: Product[] }) {
  const { lang, t, kakaOpen, kakaPendingQuery, openKaka, closeKaka, clearKakaPendingQuery } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chips, setChips] = useState<string[]>(DEFAULT_CHIPS);
  const [inputVal, setInputVal] = useState('');
  const [typing, setTyping] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const initializedRef = useRef(false);

  const minPrice = useCallback((p: Product) => {
    const prices = p.packs.map(x => x.price).filter(x => x > 0);
    return prices.length ? Math.min(...prices) : 0;
  }, []);

  const buildAnswer = useCallback(
    (raw: string): { html: string; chips: string[] } | null => {
      const KB: KakaKB = (typeof window !== 'undefined' && window.GNX_KB) || {
        products: [],
        kits: [],
        faq: [],
        chunks: [],
        programmes: [],
        glossary: [],
      };
      const shopP = (id: string) => products.find(p => p.id === id);

      const priceLine = (sp: Product | undefined) => {
        if (!sp) return '';
        const packs = sp.packs.filter(k => k.price > 0);
        if (!packs.length)
          return `Price on request. Call <a href="tel:+${GNX_PHONE}">${GNX_PHONE_DISPLAY}</a> or message on WhatsApp.`;
        return packs.map(k => `<b>${esc(k.size)}</b>: ${formatINR(k.price)}`).join(' · ');
      };

      const cardsHtml = (ids: string[]) => {
        const list = ids.map(shopP).filter((x): x is Product => Boolean(x)).slice(0, 6);
        if (!list.length) return '';
        return `<div class="kk-pcards">${list
          .map(p => {
            const mp = minPrice(p);
            return `<a class="kk-pc" href="/product/${encodeURIComponent(p.id)}"><img src="/assets/img/${esc(p.img)}" alt=""><span>${esc(productName(lang, p))}</span><em>${mp ? 'From ' + formatINR(mp) : 'Enquire'}</em></a>`;
          })
          .join('')}</div>`;
      };

      const tableHtml = (head: string[], rows: string[][]) =>
        `<table><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${rows
          .map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`)
          .join('')}</table>`;

      const shortTitle = (p: KakaKBProduct) => p.title.replace(/^GNX /, '');

      const findCrop = (q: string) => {
        for (const c in CROP_WORDS) {
          if (has(q, CROP_WORDS[c])) return c;
        }
        return null;
      };

      const findProducts = (q: string) => {
        const hits: KakaKBProduct[] = [];
        let rest = q;
        for (const [a, title] of ALIAS) {
          const pat = ' ' + a + ' ';
          if (rest.includes(pat) || (a.includes(':') && rest.includes(a))) {
            const p = (KB.products || []).find(x => x.title.startsWith(title));
            if (p && !hits.includes(p)) hits.push(p);
            rest = rest.split(a).join(' ');
          }
        }
        return hits;
      };

      const productAnswer = (p: KakaKBProduct, q: string, crop: string | null) => {
        const id = shopIdFor(p.title);
        const sp = id ? shopP(id) : undefined;
        const wantsDose = has(q, ['dose', 'dosage', 'how much', 'quantity', 'kitna', 'kiti', 'ml', 'gram', 'grams', 'kg', 'litre', 'liter', 'per acre', 'rate', 'matra']);
        const wantsUse = has(q, ['how to use', 'use', 'apply', 'application', 'mix', 'spray', 'drip', 'method', 'steps', 'procedure', 'kaise', 'kasa', 'vapar', 'vaparu']);
        const wantsWhat = has(q, ['what is', 'inside', 'composition', 'contain', 'content', 'ingredients', 'specification', 'made of', 'analysis']);
        const wantsBen = has(q, ['benefit', 'benefits', 'advantage', 'advantages', 'fayde', 'fayda', 'why use', 'result', 'results']);
        const wantsCare = has(q, ['precaution', 'precautions', 'safety', 'storage', 'store', 'expiry', 'careful', 'side effect', 'mixing', 'compatible', 'jar test']);
        const wantsPrice = has(q, ['price', 'cost', 'rate', 'mrp', 'rupees', 'rs', 'kimat', 'kimmat', 'buy', 'order']);
        const wantsPack = has(q, ['pack', 'packs', 'size', 'sizes', 'packing', 'available in', 'bottle', 'bag']);
        const wantsCover = has(q, ['cover', 'covers', 'coverage', 'area', 'how many acres', 'one bottle', 'one bag', 'one pack']);
        const doseOK = wantsDose && !(wantsCover && !has(q, ['dose', 'dosage']));

        let out = `<b>${esc(shortTitle(p))}</b>${p.sub ? `: ${esc(p.sub)}.` : ''}<br>`;
        let any = false;
        if (doseOK && p.dose && p.dose.length) {
          let rows = p.dose;
          if (crop) {
            const g = CROP_GROUP[crop] || [crop];
            const f = rows.filter(r => g.some(w => r[0].toLowerCase().includes(w)));
            if (f.length) rows = f;
          }
          out +=
            `<div style="margin-top:6px">Dose${crop && rows !== p.dose ? ' for ' + esc(crop) : ''}:</div>` +
            tableHtml(['Crop', 'Dose', 'Method', 'When'].slice(0, rows[0].length), rows.map(r => r.slice(0, 4)));
          if (p.facts?.often) out += `<div class="kk-note">How often: ${esc(p.facts.often)}</div>`;
          any = true;
        }
        if (wantsUse && p.steps && p.steps.length) {
          out += `<div style="margin-top:6px">How to use:</div><ul>${p.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
          any = true;
        }
        if (wantsWhat) {
          out += `${p.simple ? `<p style="margin-top:6px">${esc(p.simple)}</p>` : ''}${p.inside && p.inside.length ? tableHtml(['What is inside', ''], p.inside) : ''}`;
          any = true;
        }
        if (wantsBen && p.benefits && p.benefits.length) {
          out += `<div style="margin-top:6px">Benefits:</div><ul>${p.benefits.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
          any = true;
        }
        if (wantsCare && p.precautions && p.precautions.length) {
          out += `<div style="margin-top:6px">Precautions and storage:</div><ul>${p.precautions.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
          any = true;
        }
        if (wantsCover && p.cover && p.cover.length) {
          out += `<div style="margin-top:6px">How much area one pack covers:</div>` + tableHtml(['Pack', 'Coverage'], p.cover);
          any = true;
        }
        if (wantsPack && p.facts?.packs) {
          out += `<div style="margin-top:6px">Pack sizes: ${esc(p.facts.packs)}</div>`;
          any = true;
        }
        if (wantsPrice && sp) {
          out += `<div style="margin-top:6px">Price on our store: ${priceLine(sp)}</div>`;
          any = true;
        }
        if (!any) {
          out += `${p.simple ? `<p style="margin-top:6px">${esc(p.simple)}</p>` : ''}<ul>
            ${p.facts?.form ? `<li><b>Form:</b> ${esc(p.facts.form)}</li>` : ''}
            ${p.facts?.packs ? `<li><b>Packs:</b> ${esc(p.facts.packs)}</li>` : ''}
            ${p.facts?.often ? `<li><b>How often:</b> ${esc(p.facts.often)}</li>` : ''}</ul>
            ${p.benefits && p.benefits.length ? `<div>Key benefits: ${esc(p.benefits.slice(0, 3).join('; '))}.</div>` : ''}`;
          if (sp) out += `<div style="margin-top:6px">Price: ${priceLine(sp)}</div>`;
        }
        if (id) out += cardsHtml([id]);
        const name = shortTitle(p).split(' ')[0] === 'Mono' || shortTitle(p).startsWith('NPK') ? shortTitle(p) : shortTitle(p).split(', ')[0];
        return {
          html: out,
          chips: [`Dose of ${name}`, `How to use ${name}`, `Benefits of ${name}`, `Price of ${name}`].filter(
            c => !norm(c).includes(norm(q).trim())
          ),
        };
      };

      const cropAnswer = (crop: string) => {
        const progKey = PROG_FOR[crop];
        const prog = progKey ? (KB.programmes || []).find(p => p.crop.startsWith(progKey)) : undefined;
        const sc = SHOP_CROP[crop];
        let ids: string[] = [];
        if (sc) {
          ids = products
            .filter(p => p.crops.includes(sc))
            .sort((a, b) => (b.rating || 0) - (a.rating || 0))
            .map(p => p.id);
        }
        if (!ids.length) ids = ['novel', 'mycognx', 'bf_consortia', 'ws_191919'];
        const kit = (KB.kits || []).filter(
          k => (k.crop || '').toLowerCase().includes(crop) || (crop === 'vegetables' && /vegetable/i.test(k.crop || ''))
        );
        let out = `Here is what GNX recommends for <b>${esc(crop)}</b>.`;
        if (prog) {
          out +=
            `<div style="margin-top:6px">Full season programme (${esc(prog.crop.replace(/^.*\(/, '').replace(')', ''))}):</div>` +
            tableHtml(['Stage', 'Product', 'Dose', 'Method'], prog.rows);
        } else {
          out += ` A good base for most crops is MycoGNX or Liquid Consortia at sowing for strong roots, a water-soluble grade matched to the growth stage, and Novel as a foliar spray during flowering.`;
        }
        if (kit.length) {
          out += `<div style="margin-top:6px">Ready-made bio kits: ${kit.map(k => `<b>${esc(k.title)}</b> (${esc(k.stage || '')})`).join(', ')}.</div>`;
        }
        out += `<div class="kk-note">Doses are general guidance. Soil test results and local conditions can change them.</div>` + cardsHtml(ids);
        return { html: out, chips: [`Novel dose for ${crop}`, `MycoGNX for ${crop}`, 'Contact an expert'] };
      };

      if (raw.startsWith('__enquire:')) {
        const id = raw.slice(10);
        const sp = shopP(id);
        if (!sp) return null;
        const kbp = (KB.products || []).find(p => shopIdFor(p.title) === id);
        let html = `<b>${esc(productName(lang, sp))}</b> is priced on request because rates depend on quantity and delivery location.<br>Call <a href="tel:+${GNX_PHONE}">${GNX_PHONE_DISPLAY}</a> or email <a href="mailto:${GNX_EMAIL}?subject=${encodeURIComponent('Price enquiry: ' + sp.name)}">${GNX_EMAIL}</a> and our team will share the best price for your order.`;
        if (kbp?.simple) html += `<p style="margin-top:6px">${esc(kbp.simple)}</p>`;
        if (kbp?.facts?.packs) html += `<div>Pack sizes: ${esc(kbp.facts.packs)}</div>`;
        return {
          html: html + cardsHtml([id]),
          chips: kbp
            ? [`Dose of ${shortTitle(kbp).split(',')[0]}`, `How to use ${shortTitle(kbp).split(',')[0]}`, 'Become a dealer']
            : ['Become a dealer', 'Contact GNX'],
        };
      }

      const q = norm(raw);
      if (!q.trim()) return null;

      if (
        has(q, ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'ram ram', 'jai kisan', 'good morning', 'good evening', 'kaka']) &&
        toks(raw).length <= 1
      ) {
        return {
          html: 'Ram Ram! How can I help your crop today? Ask about a product, a dose, or tell me your crop.',
          chips: DEFAULT_CHIPS,
        };
      }
      if (has(q, ['thank', 'thanks', 'dhanyavad', 'dhanyawad', 'shukriya', 'abhar'])) {
        return { html: 'You are welcome! Wishing you a great harvest. Ask me anything else any time.', chips: DEFAULT_CHIPS };
      }
      if (
        has(q, ['contact', 'phone', 'number', 'call', 'email', 'mail', 'address', 'office', 'location', 'where are you', 'talk to', 'expert', 'agronomist', 'human', 'person'])
      ) {
        const locs = GNX_LOCATIONS.map(l => `<li><b>${esc(l.city)}</b>: ${esc(l.name)}, ${esc(l.addr)}</li>`).join('');
        return {
          html: `You can reach the GNX team here:<ul>
            <li>Phone: <a href="tel:+${GNX_PHONE}">${GNX_PHONE_DISPLAY}</a></li>
            <li>WhatsApp: <a href="${GNX_WA_DEFAULT_URL}" target="_blank" rel="noopener">${GNX_PHONE_DISPLAY}</a></li>
            <li>Email: <a href="mailto:${GNX_EMAIL}">${GNX_EMAIL}</a></li></ul>
            Our offices, factory and branches:<ul>${locs}</ul><a href="/contact#offices">Open the contact page →</a>`,
          chips: ['Become a dealer', 'Track my order'],
        };
      }
      if (has(q, ['dealer', 'dealership', 'distributor', 'retailer', 'franchise', 'stockist', 'agency'])) {
        return {
          html: `Happy to hear that! GNX supports dealers with a licensed range, farmer meetings, product training and steady supply. Fill the short dealer form and our sales team will call you.<br><a class="btn clay" style="margin-top:8px;padding:8px 16px;font-size:13px" href="/contact#dealer">Dealer enquiry form →</a><div class="kk-note">Or call <a href="tel:+${GNX_PHONE}">${GNX_PHONE_DISPLAY}</a>.</div>`,
          chips: ['Contact GNX', 'Show all products'],
        };
      }
      if (
        has(q, ['order', 'track', 'tracking', 'delivery', 'deliver', 'shipping', 'dispatch', 'courier', 'return', 'refund', 'cancel', 'cancellation', 'payment', 'pay', 'upi', 'cod', 'cash on delivery']) &&
        !findProducts(q).length
      ) {
        if (has(q, ['return', 'refund', 'cancel', 'cancellation', 'damaged', 'wrong', 'replace', 'replacement'])) {
          return {
            html: `You can cancel an order before it is dispatched for a full refund. If a product arrives damaged, leaking or wrong, tell us within <b>48 hours of delivery</b> with photos and we will replace it or refund you. Refunds go back to the original payment method within 5 to 7 working days.<br><a href="/policies#returns">Read the cancellation and refund policy →</a>`,
            chips: ['Track my order', 'Contact GNX'],
          };
        }
        if (has(q, ['delivery', 'deliver', 'shipping', 'ship', 'dispatch', 'courier', 'days', 'kab', 'when will'])) {
          return {
            html: `Orders are usually dispatched within <b>2 working days</b> after confirmation and reach most locations in <b>3 to 7 working days</b>. Free delivery on retail orders above ₹1,499.<br><a href="/policies#shipping">Read the shipping policy →</a>`,
            chips: ['Track my order', 'Return policy'],
          };
        }
        if (has(q, ['pay', 'payment', 'upi', 'cod', 'cash', 'card'])) {
          return {
            html: `We accept UPI, debit and credit cards, netbanking via Razorpay, and Cash on Delivery (COD) on eligible pincodes up to ₹10,000. For bulk or dealer orders, call <a href="tel:+${GNX_PHONE}">${GNX_PHONE_DISPLAY}</a>.`,
            chips: ['Delivery time', 'Return policy'],
          };
        }
        return {
          html: `Track your order any time on <a href="/track">Track Order</a> or sign in to <a href="/account">My Account</a> to see every order and download GST invoices. For anything urgent, call <a href="tel:+${GNX_PHONE}">${GNX_PHONE_DISPLAY}</a>.`,
          chips: ['Delivery time', 'Return policy', 'Contact GNX'],
        };
      }
      if (
        has(q, ['where to buy', 'where can i buy', 'amazon', 'flipkart', 'jiomart', 'gem', 'maidc', 'online', 'shop', 'store']) &&
        !findProducts(q).length
      ) {
        return {
          html: `The easiest way is to order right here: add products to your cart and pay securely by UPI, card, netbanking or COD. GNX products are also sold through our dealers, MAIDC, GeM, JioMart, Amazon, Flipkart and eBay.<br><a href="/shop">Open the shop →</a>`,
          chips: ['Track my order', 'Delivery time', 'Return policy'],
        };
      }
      if (
        has(q, ['licence', 'license', 'iso', 'fco', 'certified', 'patent', 'patented', 'nau', 'navsari', 'company', 'about gnx', 'who are you', 'who is', 'founder', 'chairman', 'owner', 'genuine', 'fake']) &&
        !findProducts(q).filter(p => !p.title.includes('Novel')).length &&
        !has(q, ['dose', 'use', 'price'])
      ) {
        return {
          html: `<b>GNX Agro Biochem Pvt. Ltd.</b> makes organic fertilisers, bio-fertilisers, soil enrichers, nutrients and organic plant tonics under the brand GNX Biochem. Founded in 2020 under Chairman Shri Bharat Kumar Shah.<ul>
            <li>Manufacturing licence <b>LCFWD2022100814</b> (organic and bio-fertilisers), plus licences for water-soluble fertilisers</li>
            <li><b>ISO 9001:2015</b> certified; products follow the Fertiliser (Control) Order, 1985</li>
            <li><b>Novel</b> is patented and was developed and tested with NAU, Navsari</li>
            <li>Supplier of City Compost, Mycorrhizal Biofertiliser and PDM to RCF</li></ul>
            <a href="/team">Read more about GNX →</a>`,
          chips: ['Where can I buy?', 'Become a dealer', 'Contact GNX'],
        };
      }
      if (
        has(q, ['kit', 'kits', 'powergrow', 'fruitset', 'strongstart', 'sampurna', 'biovikas', 'samruddhi', 'gromax', 'rhizoshakti', 'fruit booster'])
      ) {
        const crop = findCrop(q);
        let k = KB.kits || [];
        if (crop) {
          const f = k.filter(
            x =>
              (x.crop || '').toLowerCase().includes(crop) ||
              (x.title || '').toLowerCase().includes(crop) ||
              (crop === 'vegetables' && /vegetable/i.test(x.crop || '')) ||
              (['grapes', 'pomegranate', 'mango', 'banana', 'citrus'].includes(crop) && /fruit/i.test(x.title))
          );
          if (f.length) k = f;
        }
        const byName = (n: string) => products.find(p => p.cat === 'kit' && norm(p.name).trim() === norm(n).trim())?.id;
        const kIds = k
          .map(x => byName(x.title) || byName(x.title.replace(/^GNX /, '')))
          .filter((x): x is string => Boolean(x));
        const finalIds = kIds.length
          ? kIds
          : ['kit_tom_veg', 'kit_tom_rep', 'kit_cane_veg', 'kit_fruit_booster', 'kit_veg_rep', 'kit_turm_veg'];
        return {
          html: `${esc(KB.kit_intro || '')}<ul>${k
            .map(x => `<li><b>${esc(x.title)}</b>: ${esc(x.crop || '')} · ${esc(x.stage || '')} · ${esc(x.contents || '')}</li>`)
            .join('')}</ul>${KB.kit_prep?.length ? `<div>How to prepare any kit:</div><ol>${KB.kit_prep.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}${cardsHtml(finalIds)}`,
          chips: ['Tomato kit', 'Sugarcane kit', 'Contact an expert'],
        };
      }

      const prods = findProducts(q);
      const crop = findCrop(q);
      if (prods.length === 1) return productAnswer(prods[0], q, crop);
      if (prods.length > 1) {
        const parts = prods.slice(0, 3).map(p => productAnswer(p, q, crop).html);
        if (has(q, ['mix', 'together', 'combine', 'with', 'along'])) {
          parts.unshift(
            '<b>Mixing tip:</b> apply bio-fertilisers and water-soluble fertilisers on different days, and always do a small jar test before mixing anything in one tank.'
          );
        }
        return { html: parts.join('<hr style="border:none;border-top:1px solid #eee;margin:10px 0">'), chips: ['Contact an expert'] };
      }

      for (const pr of PROBLEM_ANSWERS) {
        if (has(q, pr.k)) {
          return {
            html: pr.a + `<div class="kk-note">Tell me your crop for a stage-wise plan.</div>` + cardsHtml(pr.ids),
            chips: ['Tomato plan', 'Sugarcane plan', 'Grapes plan'],
          };
        }
      }
      if (crop) return cropAnswer(crop);

      if (has(q, ['price', 'cost', 'rate', 'mrp', 'cheap', 'discount', 'offer'])) {
        return {
          html: `Prices are shown on every product in the <a href="/shop">shop</a>. Tell me the product name (for example "price of Novel") and I will show you the packs and prices.`,
          chips: ['Price of Novel', 'Price of MycoGNX', 'Price of 19:19:19'],
        };
      }
      if (has(q, ['product', 'products', 'range', 'catalogue', 'catalog', 'everything', 'all'])) {
        return {
          html:
            `GNX makes seven families of products: organic liquid nutrient (Novel), mycorrhiza, 100% water-soluble fertilisers, bio-fertilisers, crop bio kits, sulphates and micronutrients, and organic fertilisers.<br><a href="/shop">Browse all products →</a>` +
            cardsHtml(['novel', 'mycognx', 'gold', 'ws_191919', 'bf_consortia', 'org_manure']),
          chips: ['Which product for my crop?', 'Bacteria kits'],
        };
      }

      // Glossary
      if (has(q, ['meaning', 'mean', 'means', 'what is', 'what are', 'define', 'definition', 'matlab', 'arth', 'full form'])) {
        const hit = (KB.glossary || []).find(g =>
          g[0]
            .toLowerCase()
            .split(/\s*\/\s*|\s*\(|,\s*/)
            .some(term => term.trim().length > 1 && q.includes(' ' + term.trim().replace(/\)$/, '') + ' '))
        );
        if (hit) {
          return { html: `<b>${esc(hit[0])}</b>: ${esc(hit[1])}`, chips: ['Which product for my crop?', 'Contact an expert'] };
        }
      }

      // Keyword retrieval over FAQ + KB chunks
      const qt = toks(raw);
      if (qt.length) {
        const score = (txt: string) => {
          const n = norm(txt);
          let s = 0;
          qt.forEach(w => {
            if (n.includes(' ' + w + ' ')) s += w.length > 5 ? 2 : 1;
            else if (w.length > 4 && n.includes(w)) s += 0.5;
          });
          return s / Math.sqrt(1 + n.length / 400);
        };
        let best: { s: number; html?: string; p?: KakaKBProduct } | null = null;
        (KB.faq || []).forEach(f => {
          const s = score(f[0]) * 1.6 + score(f[1]);
          if (!best || s > best.s) best = { s, html: `<b>${esc(f[0])}</b><br>${esc(f[1])}` };
        });
        (KB.chunks || []).forEach(c => {
          const s = score(c);
          if (!best || s > best.s) best = { s, html: esc(c) };
        });
        (KB.products || []).forEach(p => {
          const s = score(`${p.title} ${p.sub || ''} ${p.simple || ''} ${p.about || ''}`) * 0.9;
          if (!best || s > best.s) best = { s, p };
        });
        if (best && (best as { s: number }).s >= 1.2) {
          const b = best as { s: number; html?: string; p?: KakaKBProduct };
          if (b.p) return productAnswer(b.p, q, findCrop(q));
          if (b.html) return { html: b.html, chips: ['Which product for my crop?', 'Contact an expert'] };
        }
      }
      return null;
    },
    [lang, minPrice, products]
  );

  const ask = useCallback(
    (rawText: string) => {
      const text = String(rawText || '').trim();
      if (!text || typing) return;
      if (text === 'Which product for my crop?') {
        setMessages(prev => [
          ...prev,
          { id: 'u' + Date.now(), me: true, html: esc(text) },
          { id: 'b' + Date.now(), me: false, html: 'Which crop are you growing? Tap one, or type its name.' },
        ]);
        setChips(['Tomato', 'Sugarcane', 'Grapes', 'Pomegranate', 'Onion', 'Cotton', 'Soybean', 'Banana', 'Turmeric', 'Chilli']);
        return;
      }
      const isEnq = text.startsWith('__enquire:');
      const targetProd = isEnq ? products.find(p => p.id === text.slice(10)) : undefined;
      const shown = isEnq ? `Price of ${targetProd ? productName(lang, targetProd) : 'this product'}` : text;

      setMessages(prev => [...prev, { id: 'u' + Date.now(), me: true, html: esc(shown) }]);
      setInputVal('');
      setTyping(true);

      const q = CHIP_Q[text] || text;
      const r =
        buildAnswer(q) || {
          html: `I could not find that in the GNX guide yet. Try naming a product or your crop (for example "Novel dose for tomato" or "yellow leaves in grapes"), or talk to our team on <a href="tel:+${GNX_PHONE}">${GNX_PHONE_DISPLAY}</a> or <a href="mailto:${GNX_EMAIL}">${GNX_EMAIL}</a>.`,
          chips: DEFAULT_CHIPS,
        };

      window.setTimeout(() => {
        setTyping(false);
        setMessages(prev => [...prev, { id: 'b' + Date.now(), me: false, html: r.html }]);
        setChips(r.chips && r.chips.length ? r.chips : DEFAULT_CHIPS);
      }, 380 + Math.min(600, r.html.length / 8));
    },
    [buildAnswer, lang, products, typing]
  );

  // Welcome message
  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      setMessages([{ id: 'welcome', me: false, html: t('kk_welcome') }]);
    }
  }, [t]);

  // Handle pending query when triggered from another component
  useEffect(() => {
    if (kakaOpen && kakaPendingQuery) {
      const q = kakaPendingQuery;
      clearKakaPendingQuery();
      const timer = window.setTimeout(() => ask(q), 220);
      return () => window.clearTimeout(timer);
    }
  }, [kakaOpen, kakaPendingQuery, clearKakaPendingQuery, ask]);

  // Auto-scroll chat body & focus input when opened
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    if (kakaOpen) {
      setShowHint(false);
      try { sessionStorage.setItem('gnxKakaSeen', '1'); } catch { /* ignore */ }
      const timer = window.setTimeout(() => inputRef.current?.focus(), 260);
      return () => window.clearTimeout(timer);
    }
  }, [kakaOpen]);

  // Escape key closes panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && kakaOpen) closeKaka();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [kakaOpen, closeKaka]);

  // Hint bubble after scroll / delay
  useEffect(() => {
    try {
      if (sessionStorage.getItem('gnxKakaSeen')) return;
    } catch { /* ignore */ }
    const timer = window.setTimeout(() => {
      if (!kakaOpen) setShowHint(true);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [kakaOpen]);

  return (
    <>
      <section className={`kaka-panel${kakaOpen ? ' open' : ''}`} aria-label="GNX Kaka chat">
        <div className="kk-head">
          <img src="/assets/img/kaka_avatar.png" alt="GNX Kaka" />
          <div>
            <b>GNX Kaka</b>
            <small>{t('kk_sub')}</small>
          </div>
          <button type="button" className="kk-x" aria-label="Close" onClick={closeKaka}>
            ×
          </button>
        </div>
        <div className="kk-body" ref={bodyRef} aria-live="polite">
          {messages.map(m => (
            <div key={m.id} className={`kk-msg${m.me ? ' me' : ''}`}>
              {!m.me && <img className="av" src="/assets/img/kaka_avatar.png" alt="" />}
              <div className="bub" dangerouslySetInnerHTML={{ __html: m.html }} />
            </div>
          ))}
          {typing && (
            <div className="kk-msg kk-typing">
              <img className="av" src="/assets/img/kaka_avatar.png" alt="" />
              <div className="bub">
                <i /><i /><i />
              </div>
            </div>
          )}
        </div>
        <div className="kk-chips">
          {chips.slice(0, 6).map(c => (
            <button key={c} type="button" onClick={() => ask(c)}>
              {c}
            </button>
          ))}
        </div>
        <form
          className="kk-input"
          data-no-lead="true"
          onSubmit={e => {
            e.preventDefault();
            ask(inputVal);
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            placeholder={t('kk_ph')}
            aria-label={t('kk_ph')}
          />
          <button type="submit" aria-label="Send">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </form>
        <div className="kk-foot">{t('kk_foot')}</div>
      </section>

      <div className="fab-stack">
        <a
          className="wa-fab"
          href={GNX_WA_DEFAULT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('wa_chat')}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.057 0c3.18.001 6.167 1.24 8.413 3.488a11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <span className="tip">{t('wa_chat')}</span>
        </a>

        <div className="kaka-fab">
          <div className={`kaka-hint${showHint && !kakaOpen ? ' show' : ''}`} role="status">
            {t('kk_hint')}
            <small>{t('kk_hint2')}</small>
          </div>
          <button
            type="button"
            className="kaka-btn"
            aria-label="Chat with GNX Kaka"
            onClick={() => (kakaOpen ? closeKaka() : openKaka())}
          >
            <img src="/assets/img/kaka_avatar.png" alt="GNX Kaka" />
            <span className="dot" />
          </button>
        </div>
      </div>
    </>
  );
}

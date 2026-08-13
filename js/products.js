/* ============================================================
   RUSHÉ — Product Catalogue
   ============================================================ */

const IMG = (seed, w = 900, h = 1200) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&q=80`;

/* Curated set of real, freely-licensed Unsplash perfume-bottle photographs.
   Re-used thoughtfully across products to keep the file lightweight. */
const BOTTLE = {
  amber:   'photo-1541643600914-78b084683601',
  dark:    'photo-1585386959984-a4155224a1ad',
  gold:    'photo-1594035910387-fea47794261f',
  glass:   'photo-1616949755610-8c1b2a0b7f6e',
  studio:  'photo-1571781926291-c477ebfd024b',
  black:   'photo-1592945403244-b3fbafd7f539',
  rose:    'photo-1587017539504-67cfbddac569',
  clean:   'photo-1523293182086-7651a899d37f',
  edit1:   'photo-1608528577891-eb055944f2e7',
  edit2:   'photo-1615369968642-31d61a9c15f9',
  edit3:   'photo-1622597489100-0eefd3a75a08',
  edit4:   'photo-1616949755610-8c1b2a0b7f6e'
};

const PRODUCTS = [
  {
    id: 1, brand: 'Tom Ford', name: 'Oud Wood', price: 27075,
    category: 'Eau de Parfum', gender: 'Unisex', family: 'Woody',
    size: ['50 ML', '100 ML'], rating: 4.8, reviews: 612,
    image: IMG(BOTTLE.dark), gallery: [IMG(BOTTLE.dark), IMG(BOTTLE.studio), IMG(BOTTLE.black)],
    topNotes: ['Rare Oud', 'Rosewood', 'Cardamom'],
    heartNotes: ['Sandalwood', 'Vetiver'],
    baseNotes: ['Tonka Bean', 'Vanilla', 'Amber'],
    longevity: '8–10 hours', sillage: 'Strong', season: 'Autumn / Winter', occasion: 'Evening / Formal',
    description: 'A smoky exotic blend of rare oud, exotic woods and spice — the fragrance that defined a genre.',
    mood: ['dark', 'woody'], intensity: 'strong', occasionTags: ['evening', 'formal']
  },
  {
    id: 2, brand: 'Tom Ford', name: 'Tobacco Vanille', price: 29450,
    category: 'Eau de Parfum', gender: 'Unisex', family: 'Oriental',
    size: ['50 ML', '100 ML'], rating: 4.9, reviews: 891,
    image: IMG(BOTTLE.amber), gallery: [IMG(BOTTLE.amber), IMG(BOTTLE.gold), IMG(BOTTLE.studio)],
    topNotes: ['Tobacco Leaf', 'Spicy Notes'],
    heartNotes: ['Vanilla', 'Cacao', 'Tonka Bean'],
    baseNotes: ['Dried Fruits', 'Woody Notes'],
    longevity: '10+ hours', sillage: 'Strong', season: 'Autumn / Winter', occasion: 'Evening',
    description: 'Opulent tobacco leaves steeped in vanilla and spice — worn like a cashmere coat.',
    mood: ['warm', 'sweet'], intensity: 'strong', occasionTags: ['evening', 'date']
  },
  {
    id: 3, brand: 'Tom Ford', name: 'Ombré Leather', price: 25175,
    category: 'Eau de Parfum', gender: 'Unisex', family: 'Leather',
    size: ['50 ML', '100 ML'], rating: 4.6, reviews: 402,
    image: IMG(BOTTLE.black), gallery: [IMG(BOTTLE.black), IMG(BOTTLE.dark)],
    topNotes: ['Cardamom', 'Amber'],
    heartNotes: ['Suede', 'Jasmine', 'Iris'],
    baseNotes: ['Leather', 'Amber', 'Woody Notes'],
    longevity: '8–10 hours', sillage: 'Strong', season: 'Autumn / Winter', occasion: 'Evening / Formal',
    description: 'A modern leather accord, smoked and floral — assertive without excess.',
    mood: ['dark', 'sophisticated'], intensity: 'strong', occasionTags: ['formal', 'evening']
  },
  {
    id: 4, brand: 'Dior', name: 'Sauvage Elixir', price: 15675,
    category: 'Parfum', gender: 'Men', family: 'Aromatic Spicy',
    size: ['60 ML', '100 ML'], rating: 4.7, reviews: 1204,
    image: IMG(BOTTLE.studio), gallery: [IMG(BOTTLE.studio), IMG(BOTTLE.dark)],
    topNotes: ['Cinnamon', 'Nutmeg', 'Mandarin'],
    heartNotes: ['Lavender', 'Sandalwood'],
    baseNotes: ['Amberwood', 'Vanilla'],
    longevity: '10+ hours', sillage: 'Strong', season: 'Autumn / Winter', occasion: 'Evening',
    description: 'A concentrated, spice-forward elixir built for cold nights and bold entrances.',
    mood: ['dark', 'warm'], intensity: 'strong', occasionTags: ['evening', 'party']
  },
  {
    id: 5, brand: 'Dior', name: 'Homme Intense', price: 13490,
    category: 'Eau de Parfum', gender: 'Men', family: 'Woody Floral',
    size: ['50 ML', '100 ML'], rating: 4.5, reviews: 356,
    image: IMG(BOTTLE.edit1), gallery: [IMG(BOTTLE.edit1), IMG(BOTTLE.studio)],
    topNotes: ['Lavender', 'Bergamot'],
    heartNotes: ['Iris', 'Cocoa'],
    baseNotes: ['Vetiver', 'Cedar'],
    longevity: '6–8 hours', sillage: 'Moderate', season: 'Autumn / Winter', occasion: 'Formal',
    description: 'Powdery iris meets bitter cocoa in an understated, tailored composition.',
    mood: ['sophisticated'], intensity: 'moderate', occasionTags: ['formal', 'everyday']
  },
  {
    id: 6, brand: 'Chanel', name: 'Bleu de Chanel', price: 13110,
    category: 'Eau de Parfum', gender: 'Men', family: 'Woody Aromatic',
    size: ['50 ML', '100 ML'], rating: 4.7, reviews: 1520,
    image: IMG(BOTTLE.clean), gallery: [IMG(BOTTLE.clean), IMG(BOTTLE.glass)],
    topNotes: ['Grapefruit', 'Mint'],
    heartNotes: ['Ginger', 'Nutmeg'],
    baseNotes: ['Sandalwood', 'Cedar', 'Incense'],
    longevity: '6–8 hours', sillage: 'Moderate', season: 'Spring / Summer', occasion: 'Everyday',
    description: 'Crisp citrus and woody warmth in effortless balance — a wardrobe staple.',
    mood: ['fresh', 'clean'], intensity: 'moderate', occasionTags: ['everyday', 'date']
  },
  {
    id: 7, brand: 'Chanel', name: 'Coco Mademoiselle', price: 14060,
    category: 'Eau de Parfum', gender: 'Women', family: 'Oriental Floral',
    size: ['50 ML', '100 ML'], rating: 4.8, reviews: 1876,
    image: IMG(BOTTLE.rose), gallery: [IMG(BOTTLE.rose), IMG(BOTTLE.glass)],
    topNotes: ['Orange', 'Bergamot'],
    heartNotes: ['Jasmine', 'Rose', 'Mimosa'],
    baseNotes: ['Patchouli', 'Vanilla', 'Vetiver'],
    longevity: '8–10 hours', sillage: 'Strong', season: 'All Season', occasion: 'Evening / Formal',
    description: 'A modern chypre of citrus and jasmine, resting on warm patchouli.',
    mood: ['warm', 'sophisticated'], intensity: 'strong', occasionTags: ['formal', 'date']
  },
  {
    id: 8, brand: 'Creed', name: 'Aventus', price: 41325,
    category: 'Eau de Parfum', gender: 'Men', family: 'Fruity Chypre',
    size: ['50 ML', '100 ML'], rating: 4.9, reviews: 2043,
    image: IMG(BOTTLE.gold), gallery: [IMG(BOTTLE.gold), IMG(BOTTLE.studio)],
    topNotes: ['Pineapple', 'Bergamot', 'Black Currant'],
    heartNotes: ['Birch', 'Patchouli', 'Jasmine'],
    baseNotes: ['Musk', 'Oak Moss', 'Ambergris'],
    longevity: '8–10 hours', sillage: 'Strong', season: 'All Season', occasion: 'Everyday / Formal',
    description: 'Smoky pineapple and birch — the fragrance that launched a thousand imitators.',
    mood: ['sophisticated', 'fresh'], intensity: 'strong', occasionTags: ['formal', 'everyday']
  },
  {
    id: 9, brand: 'Creed', name: 'Green Irish Tweed', price: 38950,
    category: 'Eau de Parfum', gender: 'Men', family: 'Aromatic Green',
    size: ['50 ML', '100 ML'], rating: 4.7, reviews: 587,
    image: 'https://images.unsplash.com/photo-1624811742200-69166e7b7bcc?q=80&w=900&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1624811742200-69166e7b7bcc?q=80&w=900&auto=format&fit=crop', IMG(BOTTLE.gold)],
    topNotes: ['Lemon Verbena', 'Iris'],
    heartNotes: ['Violet Leaf', 'Sandalwood'],
    baseNotes: ['Ambergris'],
    longevity: '6–8 hours', sillage: 'Moderate', season: 'Spring / Summer', occasion: 'Everyday',
    description: 'A green, gentlemanly classic — freshly cut grass meets soft violet.',
    mood: ['fresh', 'clean'], intensity: 'moderate', occasionTags: ['everyday']
  },
  {
    id: 10, brand: 'Maison Francis Kurkdjian', name: 'Baccarat Rouge 540', price: 32775,
    category: 'Eau de Parfum', gender: 'Unisex', family: 'Amber Floral',
    size: ['70 ML', '200 ML'], rating: 4.9, reviews: 1654,
    image: IMG(BOTTLE.amber), gallery: [IMG(BOTTLE.amber), IMG(BOTTLE.gold)],
    topNotes: ['Saffron', 'Jasmine'],
    heartNotes: ['Amberwood', 'Ambergris'],
    baseNotes: ['Fir Resin', 'Cedar'],
    longevity: '10+ hours', sillage: 'Strong', season: 'All Season', occasion: 'Evening / Party',
    description: 'A luminous, mineral amber that turns heads across a crowded room.',
    mood: ['sweet', 'sophisticated'], intensity: 'strong', occasionTags: ['party', 'evening']
  },
  {
    id: 11, brand: 'Parfums de Marly', name: 'Layton', price: 27075,
    category: 'Eau de Parfum', gender: 'Men', family: 'Aromatic Fougère',
    size: ['75 ML', '125 ML'], rating: 4.8, reviews: 998,
    image: IMG(BOTTLE.studio), gallery: [IMG(BOTTLE.studio), IMG(BOTTLE.amber)],
    topNotes: ['Apple', 'Bergamot', 'Lavender'],
    heartNotes: ['Jasmine', 'Violet'],
    baseNotes: ['Vanilla', 'Sandalwood'],
    longevity: '8–10 hours', sillage: 'Strong', season: 'Autumn / Winter', occasion: 'Date Night',
    description: 'Fruity-sweet lavender wrapped in vanilla — magnetic and instantly recognisable.',
    mood: ['sweet', 'warm'], intensity: 'strong', occasionTags: ['date', 'evening']
  },
  {
    id: 12, brand: 'Parfums de Marly', name: 'Delina', price: 28025,
    category: 'Eau de Parfum', gender: 'Women', family: 'Floral',
    size: ['75 ML', '125 ML'], rating: 4.8, reviews: 743,
    image: IMG(BOTTLE.rose), gallery: [IMG(BOTTLE.rose), IMG(BOTTLE.studio)],
    topNotes: ['Lychee', 'Rhubarb', 'Bergamot'],
    heartNotes: ['Turkish Rose', 'Peony', 'Lily of the Valley'],
    baseNotes: ['Musk', 'Cedar'],
    longevity: '8–10 hours', sillage: 'Strong', season: 'Spring / Summer', occasion: 'Date Night',
    description: 'A pink-toned rose bouquet, sheer and radiant, built to linger softly.',
    mood: ['sweet', 'fresh'], intensity: 'strong', occasionTags: ['date', 'everyday']
  },
  {
    id: 13, brand: 'Byredo', name: "Bal d'Afrique", price: 21850,
    category: 'Eau de Parfum', gender: 'Unisex', family: 'Woody Citrus',
    size: ['50 ML', '100 ML'], rating: 4.6, reviews: 421,
    image: IMG(BOTTLE.clean), gallery: [IMG(BOTTLE.clean), IMG(BOTTLE.edit3)],
    topNotes: ['African Marigold', 'Bergamot', 'Lemon'],
    heartNotes: ['Violet', 'Neroli'],
    baseNotes: ['Vetiver', 'Cedarwood', 'Musk'],
    longevity: '6–8 hours', sillage: 'Moderate', season: 'Spring / Summer', occasion: 'Everyday',
    description: 'A minimalist, sun-bleached citrus with a dusty violet heart.',
    mood: ['fresh', 'clean'], intensity: 'moderate', occasionTags: ['everyday']
  },
  {
    id: 14, brand: 'Le Labo', name: 'Santal 33', price: 24700,
    category: 'Eau de Parfum', gender: 'Unisex', family: 'Woody',
    size: ['50 ML', '100 ML'], rating: 4.7, reviews: 1298,
    image: IMG(BOTTLE.dark), gallery: [IMG(BOTTLE.dark), IMG(BOTTLE.black)],
    topNotes: ['Violet', 'Cardamom'],
    heartNotes: ['Iris', 'Sandalwood'],
    baseNotes: ['Leather', 'Amber', 'Cedarwood'],
    longevity: '8–10 hours', sillage: 'Moderate', season: 'Autumn / Winter', occasion: 'Everyday',
    description: 'Smoky sandalwood and leather — the cult scent of downtown minimalism.',
    mood: ['woody', 'sophisticated'], intensity: 'moderate', occasionTags: ['everyday', 'date']
  },
  {
    id: 15, brand: 'Jo Malone', name: 'Myrrh & Tonka', price: 16625,
    category: 'Cologne Intense', gender: 'Unisex', family: 'Oriental',
    size: ['50 ML', '100 ML'], rating: 4.5, reviews: 312,
    image: IMG(BOTTLE.amber), gallery: [IMG(BOTTLE.amber), IMG(BOTTLE.studio)],
    topNotes: ['Bitter Orange'],
    heartNotes: ['Lavender', 'Myrrh'],
    baseNotes: ['Tonka Bean', 'Vanilla'],
    longevity: '6–8 hours', sillage: 'Moderate', season: 'Autumn / Winter', occasion: 'Evening',
    description: 'Resinous myrrh softened by tonka bean, worn close to the skin.',
    mood: ['warm', 'sweet'], intensity: 'moderate', occasionTags: ['evening', 'date']
  },
  {
    id: 16, brand: 'Yves Saint Laurent', name: 'Y Eau de Parfum', price: 12160,
    category: 'Eau de Parfum', gender: 'Men', family: 'Aromatic Fougère',
    size: ['60 ML', '100 ML'], rating: 4.5, reviews: 664,
    image: 'https://images.unsplash.com/photo-1593487568720-92097fb460fb?q=80&w=900&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1593487568720-92097fb460fb?q=80&w=900&auto=format&fit=crop', IMG(BOTTLE.clean)],
    topNotes: ['Apple', 'Ginger', 'Bergamot'],
    heartNotes: ['Sage', 'Geranium'],
    baseNotes: ['Cedar', 'Tonka Bean', 'Oakmoss'],
    longevity: '6–8 hours', sillage: 'Moderate', season: 'Spring / Summer', occasion: 'Everyday',
    description: 'A confident, contemporary fougère with a crisp ginger opening.',
    mood: ['fresh', 'clean'], intensity: 'moderate', occasionTags: ['everyday']
  },
  {
    id: 17, brand: 'Acqua di Parma', name: 'Colonia', price: 14725,
    category: 'Eau de Cologne', gender: 'Unisex', family: 'Citrus',
    size: ['50 ML', '100 ML'], rating: 4.6, reviews: 289,
    image: IMG(BOTTLE.clean), gallery: [IMG(BOTTLE.clean), IMG(BOTTLE.glass)],
    topNotes: ['Sicilian Lemon', 'Lavender'],
    heartNotes: ['Rose', 'Verbena'],
    baseNotes: ['Sandalwood', 'Vetiver'],
    longevity: '4–6 hours', sillage: 'Soft', season: 'Spring / Summer', occasion: 'Everyday',
    description: 'A timeless Italian citrus cologne — light, elegant, endlessly wearable.',
    mood: ['fresh', 'clean'], intensity: 'soft', occasionTags: ['everyday']
  },
  {
    id: 18, brand: 'Maison Margiela', name: 'Jazz Club', price: 12540,
    category: 'Eau de Toilette', gender: 'Men', family: 'Woody Spicy',
    size: ['50 ML', '100 ML'], rating: 4.4, reviews: 375,
    image: IMG(BOTTLE.dark), gallery: [IMG(BOTTLE.dark), IMG(BOTTLE.edit1)],
    topNotes: ['Rum', 'Pink Pepper'],
    heartNotes: ['Tobacco Leaf'],
    baseNotes: ['Vetiver', 'Haitian Vetiver'],
    longevity: '6–8 hours', sillage: 'Moderate', season: 'Autumn / Winter', occasion: 'Evening',
    description: 'Smoky rum and tobacco — a speakeasy captured in a bottle.',
    mood: ['dark', 'warm'], intensity: 'moderate', occasionTags: ['evening', 'party']
  },
  {
    id: 19, brand: 'Kilian', name: "Angels' Share", price: 30875,
    category: 'Eau de Parfum', gender: 'Unisex', family: 'Oriental Spicy',
    size: ['50 ML', '100 ML'], rating: 4.8, reviews: 512,
    image: IMG(BOTTLE.amber), gallery: [IMG(BOTTLE.amber), IMG(BOTTLE.gold)],
    topNotes: ['Cognac', 'Cinnamon'],
    heartNotes: ['Oak Wood', 'Tonka Bean'],
    baseNotes: ['Vanilla', 'Sandalwood'],
    longevity: '8–10 hours', sillage: 'Strong', season: 'Autumn / Winter', occasion: 'Evening / Formal',
    description: 'Cognac-soaked oak barrels and vanilla — decadent, warm, unforgettable.',
    mood: ['warm', 'sweet'], intensity: 'strong', occasionTags: ['formal', 'evening']
  },
  {
    id: 20, brand: 'Initio', name: 'Side Effect', price: 33250,
    category: 'Extrait de Parfum', gender: 'Unisex', family: 'Spicy Amber',
    size: ['90 ML'], rating: 4.7, reviews: 448,
    image: IMG(BOTTLE.gold), gallery: [IMG(BOTTLE.gold), IMG(BOTTLE.dark)],
    topNotes: ['Rum', 'Cinnamon', 'Honey'],
    heartNotes: ['Tobacco'],
    baseNotes: ['Yeast', 'Praline'],
    longevity: '10+ hours', sillage: 'Strong', season: 'Autumn / Winter', occasion: 'Party',
    description: 'An addictive gourmand of rum, honey and tobacco — worn to be noticed.',
    mood: ['sweet', 'dark'], intensity: 'strong', occasionTags: ['party', 'evening']
  }
];

const BRANDS = [...new Set(PRODUCTS.map(p => p.brand))].sort();
const FAMILIES = [...new Set(PRODUCTS.map(p => p.family))].sort();

if (typeof module !== 'undefined') module.exports = { PRODUCTS, BRANDS, FAMILIES };

export interface ComboDeal {
  id: string;
  badge: string;
  name: string;
  itemsDescription: string;
  originalPrice: number;
  promoPrice: number;
  savingsLabel: string;
  orderUrl: string;
  variants?: string[];
}

export type MenuCategoryId =
  | 'all'
  | 'hot'
  | 'coffee'
  | 'non-coffee'
  | 'food'
  | 'snack'
  | 'coworking';

export interface MenuCategoryTab {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all' | 'hot'>;
  isHot?: boolean;
  isBestSeller?: boolean;
  price: number;
  priceLabel: string;
  description: string;
  imageUrl: string;
  flavorTag?: string;
  note?: string;
  variants?: string[];
}

export const COMBO_DEALS: ComboDeal[] = [
  {
    id: 'kombo-favorit',
    badge: 'BEST SELLER COMBO',
    name: 'Kombo Favorit Digizens',
    itemsDescription: '1 Butterscotch Legit (#1 Best Seller) + 1 Mix Platter Renyah',
    originalPrice: 42000,
    promoPrice: 35000,
    savingsLabel: 'HEMAT RP 7.000',
    orderUrl: 'https://digidreams.id/products',
  },
  {
    id: 'kombo-kenyang',
    badge: 'LUNCH & DINNER FUEL',
    name: 'Kombo Kenyang Nugas',
    itemsDescription: '1 Nasi Ayam Katsu Renyah + 1 Salted Caramel Signature',
    originalPrice: 45000,
    promoPrice: 35000,
    savingsLabel: 'HEMAT RP 10.000',
    orderUrl: 'https://digidreams.id/products',
  },
  {
    id: 'kombo-begadang',
    badge: '02:00 SUBUH PASS',
    name: 'Kombo Begadang All-In',
    itemsDescription: 'Akses Coworking Umum 8 Jam + 1 Kopi Susu Aren atau Americano',
    originalPrice: 43000,
    promoPrice: 29000,
    savingsLabel: 'HEMAT RP 14.000',
    orderUrl: 'https://digidreams.id/products',
    variants: ['Kopi Susu Aren (Iced)', 'Americano Reserve (Iced)', 'Americano Reserve (Hot)'],
  },
];

export const MENU_TABS: MenuCategoryTab[] = [
  { id: 'all', label: 'Semua Menu' },
  { id: 'hot', label: 'Hot 1 Bulan' },
  { id: 'coffee', label: 'Kopi (Best Seller)' },
  { id: 'non-coffee', label: 'Non-Kopi' },
  { id: 'food', label: 'Makanan' },
  { id: 'snack', label: 'Snack & Camilan' },
  { id: 'coworking', label: 'Paket Coworking' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'butterscotch-legit',
    name: 'Butterscotch Legit',
    category: 'coffee',
    isHot: true,
    isBestSeller: true,
    price: 22000,
    priceLabel: 'Rp 22.000',
    description: 'Espresso house blend dengan sirup butterscotch creamy dan sea salt foam.',
    imageUrl: '/images/menu/butterscotch-legit.webp',
    flavorTag: 'Creamy & Gurih Manis • Aman Pemula',
    note: '#1 Best Seller',
  },
  {
    id: 'salted-caramel',
    name: 'Salted Caramel Signature',
    category: 'coffee',
    isHot: true,
    isBestSeller: true,
    price: 22000,
    priceLabel: 'Rp 22.000',
    description: 'Perpaduan karamel gurih-manis, susu segar, dan double shot espresso.',
    imageUrl: '/images/menu/salted-caramel.webp',
    flavorTag: 'Sweet & Double Shot Balance',
  },
  {
    id: 'kopi-susu-aren',
    name: 'Kopi Susu Aren',
    category: 'coffee',
    isHot: true,
    isBestSeller: true,
    price: 18000,
    priceLabel: 'Rp 18.000',
    description: 'Racikan kopi susu gula aren autentik — teman setia maraton tugas.',
    imageUrl: '/images/menu/kopi-susu-aren.webp',
    flavorTag: 'Manis Aren • Ramah di Lambung',
  },
  {
    id: 'americano-reserve',
    name: 'Americano Reserve Arabika',
    category: 'coffee',
    isBestSeller: true,
    price: 16000,
    priceLabel: 'Rp 16.000',
    description: 'Single origin Arabika bersih, bold, dan menyegarkan mata saat lembur.',
    imageUrl: '/images/menu/americano-reserve.webp',
    flavorTag: 'Zero Sugar • Bold Arabika',
  },
  {
    id: 'midnight-code-blend',
    name: 'Midnight Code Blend',
    category: 'coffee',
    isHot: true,
    price: 20000,
    priceLabel: 'Rp 20.000',
    description: 'House blend berkarakter gelap untuk fokus coding hingga pukul 02:00 WIB.',
    imageUrl: '/images/menu/midnight-code-blend.webp',
    flavorTag: 'Extra Kafein • Dark Chocolate Notes',
  },
  {
    id: 'cafe-latte',
    name: 'Cafe Latte / Cappuccino',
    category: 'coffee',
    price: 20000,
    priceLabel: 'Rp 20.000',
    description: 'Espresso lembut dengan tekstur microfoam susu velvety (Hot / Iced).',
    imageUrl: '/images/menu/cafe-latte.webp',
    flavorTag: 'Smooth Milky • Low Acidity',
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'coffee',
    price: 22000,
    priceLabel: 'Rp 22.000',
    description: 'Layer susu dingin, espresso, dan drizzle karamel aromatik.',
    imageUrl: '/images/menu/caramel-macchiato.webp',
    flavorTag: 'Creamy Caramel Layer',
  },
  {
    id: 'americano-fruit',
    name: 'Americano Fruit',
    category: 'coffee',
    price: 20000,
    priceLabel: 'Rp 20.000',
    description: 'Americano segar dengan sentuhan sari buah tropis yang ringan.',
    imageUrl: '/images/menu/americano-fruit.webp',
    flavorTag: 'Non-Dairy • Segar Asam Buah',
  },
  {
    id: 'matcha-signature',
    name: 'Artisan Matcha Latte',
    category: 'non-coffee',
    isHot: true,
    price: 20000,
    priceLabel: 'Rp 20.000',
    description: 'Pure Japanese-style matcha lembut dengan keseimbangan umami & manis.',
    imageUrl: '/images/menu/matcha-signature.webp',
    flavorTag: 'Non-Kopi • Umami Lembut',
  },
  {
    id: 'peach-splash',
    name: 'Peach Splash',
    category: 'non-coffee',
    price: 16000,
    priceLabel: 'Rp 16.000',
    description: 'Mocktail soda dingin dengan rasa buah persik segar pelepas dahaga.',
    imageUrl: '/images/menu/peach-splash.webp',
    flavorTag: 'Dairy-Free • Soda Segar',
  },
  {
    id: 'ice-tea',
    name: 'Ice Tea / Hot Tea Artisan',
    category: 'non-coffee',
    isHot: true,
    price: 10000,
    priceLabel: 'Rp 10.000',
    description: 'Racikan teh melati klasik seduhan segar — opsi ringan paling ramah kantong.',
    imageUrl: '/images/menu/ice-tea.webp',
    flavorTag: 'Dairy-Free • Mulai Rp 10rb',
  },
  {
    id: 'mango-splash',
    name: 'Mango Splash',
    category: 'non-coffee',
    price: 16000,
    priceLabel: 'Rp 16.000',
    description: 'Mocktail soda dingin dengan kesegaran rasa buah mangga tropis.',
    imageUrl: '/images/menu/mango-splash.webp',
    flavorTag: 'Dairy-Free • Manis Tropis',
  },
  {
    id: 'nasi-ayam-katsu',
    name: 'Nasi Ayam Katsu Renyah',
    category: 'food',
    isHot: true,
    isBestSeller: true,
    price: 23000,
    priceLabel: 'Rp 23.000',
    description: 'Nasi hangat dengan chicken katsu renyah porsi mengenyangkan untuk nugas.',
    imageUrl: '/images/menu/nasi-ayam-katsu.webp',
    flavorTag: 'Porsi Kenyang • Hangat',
  },
  {
    id: 'mix-platter',
    name: 'Mix Platter Renyah',
    category: 'snack',
    isHot: true,
    isBestSeller: true,
    price: 20000,
    priceLabel: 'Rp 20.000',
    description: 'Sajian camilan goreng renyah komplit untuk disantap bareng teman meja.',
    imageUrl: '/images/menu/mix-platter.webp',
    flavorTag: 'Bisa Sharing 2–3 Orang',
  },
  {
    id: 'cafe-pastry',
    name: 'Roti Panggang & Bakery',
    category: 'snack',
    price: 15000,
    priceLabel: 'Rp 15.000',
    description: 'Roti panggang renyah teman ngopi sore maupun sesi malam tanpa bikin mengantuk.',
    imageUrl: '/images/menu/roti-panggang.webp',
    flavorTag: 'Ringan • Teman Kopi',
    variants: ['Cokelat Keju', 'Butter Sugar', 'Srikaya'],
  },
  {
    id: 'paket-pelajar',
    name: 'Paket Pelajar (8 Jam)',
    category: 'coworking',
    isHot: true,
    price: 8000,
    priceLabel: 'Rp 8.000',
    description: 'Akses meja kerja 8 jam + WiFi 100+ Mbps + colokan + free refill air mineral.',
    imageUrl: '/images/spot-afternoon.jpg',
    flavorTag: 'Cuma Rp 1.000/jam • WiFi 100+ Mbps',
    note: 'Khusus Pelajar',
  },
  {
    id: 'paket-starter',
    name: 'Paket Starter (6 Jam)',
    category: 'coworking',
    price: 15000,
    priceLabel: 'Rp 15.000',
    description: 'Akses meja kerja 6 jam penuh lengkap dengan stopkontak pribadi & free water refill.',
    imageUrl: '/images/spot-night.jpg',
    flavorTag: 'Cocok Fokus Kerja & Meeting',
  },
  {
    id: 'paket-seharian',
    name: 'Paket Seharian Full Pass',
    category: 'coworking',
    price: 45000,
    priceLabel: 'Rp 45.000',
    description: 'Akses seharian penuh (09:00 – 02:00 WIB) untuk kerja fokus & diskusi tim kecil.',
    imageUrl: '/images/spot-community.jpg',
    flavorTag: 'Akses 17 Jam Penuh',
  },
];

export interface BrewAddOn {
  id: 'espresso' | 'oat' | 'foam' | 'drizzle' | 'coworking-pass';
  label: string;
  shortLabel: string;
  price: number;
  tag: string;
}

export const BREW_SIZES = [
  { id: 'regular', label: 'Reguler (Std)', priceDelta: 0 },
  { id: 'large', label: 'Large', priceDelta: 4000 },
] as const;

export const BREW_TEMPS = [
  { id: 'iced', label: 'Iced (Dingin)' },
  { id: 'hot', label: 'Hot (Hangat)' },
] as const;

export const BREW_ICE_LEVELS = [
  { id: 'normal-ice', label: 'Es Normal' },
  { id: 'less-ice', label: 'Sedikit Es' },
  { id: 'extra-ice', label: 'Ekstra Es' },
] as const;

export const BREW_SUGAR_LEVELS = [
  { id: 'normal-sugar', label: 'Manis Normal' },
  { id: 'less-sugar', label: 'Kurangi Gula (-30%)' },
  { id: 'no-sugar', label: 'Tanpa Gula Tambahan' },
] as const;

export const BREW_ADDONS: BrewAddOn[] = [
  {
    id: 'espresso',
    label: 'Extra Espresso Shot',
    shortLabel: '+Extra Shot',
    price: 5000,
    tag: 'Tambahan kafein lebih pekat',
  },
  {
    id: 'oat',
    label: 'Upgrade Oat Milk',
    shortLabel: '+Oat Milk',
    price: 6000,
    tag: 'Alternatif susu nabati lembut',
  },
  {
    id: 'foam',
    label: 'Ekstra Sea Salt Cream Foam',
    shortLabel: '+Sea Salt Foam',
    price: 4000,
    tag: 'Lapisan krim gurih di atas',
  },
  {
    id: 'drizzle',
    label: 'Gula Aren / Caramel Drizzle',
    shortLabel: '+Drizzle',
    price: 3000,
    tag: 'Saus aren atau karamel harum',
  },
  {
    id: 'coworking-pass',
    label: 'Bundle Meja Kerja 8 Jam (Pelajar)',
    shortLabel: '+8J Pass',
    price: 8000,
    tag: 'Opsional · Beli kopi saja sudah bisa duduk & pakai WiFi',
  },
];

export interface DrinkVisualPalette {
  baseColor: string;
  topColor: string;
  milkColor: string;
  accentGlow: string;
  moodBadge: string;
}

export function getDrinkVisualPalette(itemId: string): DrinkVisualPalette {
  switch (itemId) {
    case 'matcha-signature':
      return {
        baseColor: '#2E7D32',
        topColor: '#66BB6A',
        milkColor: '#E8F5E9',
        accentGlow: 'rgba(16, 185, 129, 0.22)',
        moodBadge: 'Pure Japanese Matcha',
      };
    case 'peach-splash':
      return {
        baseColor: '#F43F5E',
        topColor: '#FDA4AF',
        milkColor: '#FFE4E6',
        accentGlow: 'rgba(244, 63, 94, 0.22)',
        moodBadge: 'Sparkling Peach',
      };
    case 'mango-splash':
      return {
        baseColor: '#D97706',
        topColor: '#FCD34D',
        milkColor: '#FEF3C7',
        accentGlow: 'rgba(245, 158, 11, 0.22)',
        moodBadge: 'Mango & Artisan Tea',
      };
    case 'americano-reserve':
    case 'midnight-code-blend':
      return {
        baseColor: '#1E110A',
        topColor: '#5C3A21',
        milkColor: '#8B5E3C',
        accentGlow: 'rgba(22, 100, 254, 0.22)',
        moodBadge: 'Dark Roast Espresso',
      };
    case 'americano-fruit':
      return {
        baseColor: '#7C2D12',
        topColor: '#FB923C',
        milkColor: '#FED7AA',
        accentGlow: 'rgba(251, 146, 60, 0.22)',
        moodBadge: 'Fruity Americano',
      };
    case 'kopi-susu-aren':
      return {
        baseColor: '#4A2511',
        topColor: '#C68B59',
        milkColor: '#F5E6D3',
        accentGlow: 'rgba(198, 139, 89, 0.24)',
        moodBadge: 'Gula Aren Asli',
      };
    default:
      return {
        baseColor: '#6E3B1A',
        topColor: '#D49A6A',
        milkColor: '#F7ECE1',
        accentGlow: 'rgba(22, 100, 254, 0.22)',
        moodBadge: 'House Signature',
      };
  }
}

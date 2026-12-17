export type TableZoneId = 'all' | 'meja_utama' | 'sofa_l' | 'lesehan' | 'outdoor';
export type TableStatus = 'available' | 'occupied' | 'booked';
export type Table3DType = 'coworking' | 'sofa' | 'lesehan' | 'camping';

export interface TableMapBox {
  x: number;
  y: number;
  w: number;
  h: number;
  topChairs: number;
  botChairs: number;
  shortLabel: string;
}

export interface Table3DCoord {
  x: number;
  y: number;
  z: number;
  type: Table3DType;
  isDarkCamping?: boolean;
}

export interface CafeTable {
  id: string;
  number: number;
  code: string;
  name: string;
  zone: Exclude<TableZoneId, 'all'>;
  zoneLabel: string;
  capacity: number;
  occupiedSeats: number;
  status: TableStatus;
  features: string[];
  vibe: string;
  description: string;
  mapBox: TableMapBox;
  scene3d: Table3DCoord;
}

export interface TableZoneMeta {
  id: TableZoneId;
  label: string;
  subtitle: string;
  totalTables: number;
}

export const TABLE_ZONES: TableZoneMeta[] = [
  {
    id: 'all',
    label: 'Semua Area',
    subtitle: '17 meja lengkap sesuai denah Digidreams Cafe & Space',
    totalTables: 17,
  },
  {
    id: 'meja_utama',
    label: 'Meja Utama',
    subtitle: 'Coworking AC 24°C • 2 stopkontak/meja • Dinding Neon DIGIDREAMS',
    totalTables: 4,
  },
  {
    id: 'sofa_l',
    label: '3 Meja Sofa L',
    subtitle: 'Sofa L biru-putih • dekat resepsionis & dinding logo awan',
    totalTables: 3,
  },
  {
    id: 'lesehan',
    label: 'Area Lesehan',
    subtitle: 'Panggung vinyl bantal duduk • 3 lukisan gunung • kapasitas 4-6 orang',
    totalTables: 3,
  },
  {
    id: 'outdoor',
    label: 'Semi & Outdoor',
    subtitle: 'Semi-Outdoor (2), Outdoor Depan Paving (2) & Area Trotoar (3)',
    totalTables: 7,
  },
];

export const INITIAL_TABLES: CafeTable[] = [
  {
    id: '1',
    number: 1,
    code: 'Meja 01',
    name: 'Meja 01',
    zone: 'meja_utama',
    zoneLabel: 'Meja Utama (Coworking)',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Indoor AC 24°C', '2 Stopkontak', 'Kursi Ergonomis'],
    vibe: 'Baris depan coworking dekat partisi kaca Semi-Outdoor.',
    description: 'Spot ergonomis favorit solo founder atau pair programming dengan akses cepat ke Pintu Geser & Resepsionis.',
    mapBox: { x: 95, y: 322, w: 150, h: 46, topChairs: 2, botChairs: 2, shortLabel: 'Meja 01' },
    scene3d: { x: -18, y: 0, z: 8, type: 'coworking' },
  },
  {
    id: '2',
    number: 2,
    code: 'Meja 02',
    name: 'Meja 02',
    zone: 'meja_utama',
    zoneLabel: 'Meja Utama (Coworking)',
    capacity: 4,
    occupiedSeats: 2,
    status: 'occupied',
    features: ['Indoor AC 24°C', '2 Stopkontak', 'Sinyal 100Mbps'],
    vibe: 'Baris tengah tepat di bawah neon sign DIGIDREAMS.',
    description: 'Meja luas untuk kerja fokus 2-4 orang dengan aliran AC langsung dan pencahayaan natural.',
    mapBox: { x: 95, y: 242, w: 150, h: 46, topChairs: 2, botChairs: 2, shortLabel: 'Meja 02' },
    scene3d: { x: -18, y: 0, z: -0.5, type: 'coworking' },
  },
  {
    id: '3',
    number: 3,
    code: 'Meja 03',
    name: 'Meja 03',
    zone: 'meja_utama',
    zoneLabel: 'Meja Utama (Coworking)',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Indoor AC 24°C', '2 Stopkontak', 'Area Tenang'],
    vibe: 'Baris ketiga sepanjang dinding neon DIGIDREAMS.',
    description: 'Cocok untuk meeting online atau sesi belajar intensif dengan gangguan suara minimal.',
    mapBox: { x: 95, y: 162, w: 150, h: 46, topChairs: 2, botChairs: 2, shortLabel: 'Meja 03' },
    scene3d: { x: -18, y: 0, z: -9, type: 'coworking' },
  },
  {
    id: '4',
    number: 4,
    code: 'Meja 04',
    name: 'Meja 04',
    zone: 'meja_utama',
    zoneLabel: 'Meja Utama (Coworking)',
    capacity: 4,
    occupiedSeats: 3,
    status: 'occupied',
    features: ['Indoor AC 24°C', 'Dekat Selfie Mirror', 'Deep Work'],
    vibe: 'Sudut paling tenang dekat Selfie Mirror & tanaman hijau.',
    description: 'Privasi ekstra di baris belakang area Coworking untuk deep work berjam-jam.',
    mapBox: { x: 95, y: 82, w: 150, h: 46, topChairs: 2, botChairs: 2, shortLabel: 'Meja 04' },
    scene3d: { x: -18, y: 0, z: -17.5, type: 'coworking' },
  },
  {
    id: '5',
    number: 5,
    code: 'Sofa L-1',
    name: 'Meja 05 (Sofa L-1)',
    zone: 'sofa_l',
    zoneLabel: 'Area Sofa L',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Sofa Booth Empuk', 'Stopkontak Bawah', 'Dekat Rak Buku & Air'],
    vibe: 'Ujung kiri Sofa L dekat tiang tengah, rak buku, & air mineral.',
    description: 'Nyaman untuk baca buku, diskusi santai, atau ngopi sambil akses rak board game & air gratis.',
    mapBox: { x: 520, y: 318, w: 72, h: 52, topChairs: 2, botChairs: 2, shortLabel: 'Sofa L-1' },
    scene3d: { x: 13.8, y: 0, z: 0.4, type: 'sofa' },
  },
  {
    id: '6',
    number: 6,
    code: 'Sofa L-2',
    name: 'Meja 06 (Sofa L-2)',
    zone: 'sofa_l',
    zoneLabel: 'Area Sofa L',
    capacity: 4,
    occupiedSeats: 0,
    status: 'booked',
    features: ['Sofa Booth Biru-Putih', 'Stopkontak Bawah', 'Center View'],
    vibe: 'Bagian tengah Sofa L menghadap hall utama & resepsionis.',
    description: 'Favorit untuk diskusi project, catch up bareng teman, atau WFC santai.',
    mapBox: { x: 642, y: 318, w: 72, h: 52, topChairs: 2, botChairs: 2, shortLabel: 'Sofa L-2' },
    scene3d: { x: 19.6, y: 0, z: 0.4, type: 'sofa' },
  },
  {
    id: '7',
    number: 7,
    code: 'Sofa L-3',
    name: 'Meja 07 (Sofa L-3)',
    zone: 'sofa_l',
    zoneLabel: 'Area Sofa L',
    capacity: 4,
    occupiedSeats: 2,
    status: 'occupied',
    features: ['Sudut L-Corner', 'Dekat Resepsionis', 'Estetik Logo Awan'],
    vibe: 'Sayap kanan Sofa L di bawah dinding logo Digidreams Space.',
    description: 'Spot sofa sudut dengan akses tercepat menuju Meja Resepsionis & Standing Mirror.',
    mapBox: { x: 764, y: 344, w: 72, h: 52, topChairs: 2, botChairs: 2, shortLabel: 'Sofa L-3' },
    scene3d: { x: 24.4, y: 0, z: 4.8, type: 'sofa' },
  },
  {
    id: '8',
    number: 8,
    code: 'Lesehan 1',
    name: 'Meja 08 (Lesehan 1)',
    zone: 'lesehan',
    zoneLabel: 'Area Lesehan',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Panggung Vinyl', 'Bantal Duduk Empuk', 'Dekat Tangga & Rak Buku'],
    vibe: 'Lesehan sisi kiri panggung vinyl dekat tangga naik.',
    description: 'Duduk lesehan santai tanpa sepatu dengan bantal empuk dan view ke ruang tengah.',
    mapBox: { x: 472, y: 112, w: 100, h: 48, topChairs: 2, botChairs: 2, shortLabel: 'Lesehan 1' },
    scene3d: { x: 11, y: 0, z: -15, type: 'lesehan' },
  },
  {
    id: '9',
    number: 9,
    code: 'Lesehan 2',
    name: 'Meja 09 (Lesehan 2)',
    zone: 'lesehan',
    zoneLabel: 'Area Lesehan',
    capacity: 6,
    occupiedSeats: 4,
    status: 'occupied',
    features: ['Meja Besar 6P', '6 Bantal Duduk', 'LED 3 Lukisan Gunung'],
    vibe: 'Baris belakang panggung di bawah 3 lukisan gunung ikonik.',
    description: 'Ideal untuk nugas kelompok besar, diskusi UKM/komunitas, atau mabar malam.',
    mapBox: { x: 695, y: 82, w: 145, h: 46, topChairs: 3, botChairs: 3, shortLabel: 'Lesehan 2' },
    scene3d: { x: 22, y: 0, z: -18, type: 'lesehan' },
  },
  {
    id: '10',
    number: 10,
    code: 'Lesehan 3',
    name: 'Meja 10 (Lesehan 3)',
    zone: 'lesehan',
    zoneLabel: 'Area Lesehan',
    capacity: 6,
    occupiedSeats: 0,
    status: 'available',
    features: ['Meja Besar 6P', 'Stopkontak Dinding', 'Dekat Lukisan'],
    vibe: 'Baris depan sisi kanan panggung vinyl berbatasan Sofa L.',
    description: 'Meja panjang 6 kursi lesehan yang lega untuk laptopan santai bersama tim.',
    mapBox: { x: 695, y: 158, w: 145, h: 46, topChairs: 3, botChairs: 3, shortLabel: 'Lesehan 3' },
    scene3d: { x: 22, y: 0, z: -11, type: 'lesehan' },
  },
  {
    id: 'Semi 01',
    number: 11,
    code: 'Semi 01',
    name: 'Semi-Outdoor 01',
    zone: 'outdoor',
    zoneLabel: 'Semi-Outdoor (Ruang Kaca)',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Smoking-Friendly', 'Set Kursi Camping', 'Teduh Atap'],
    vibe: 'Area ruang kaca semi-outdoor sisi kiri dekat cermin depan.',
    description: 'Terlindung atap namun tetap dapat sirkulasi udara segar—pas untuk ngopi santai.',
    mapBox: { x: 126, y: 460, w: 102, h: 44, topChairs: 2, botChairs: 2, shortLabel: 'Semi 01' },
    scene3d: { x: -18.5, y: 0.14, z: 20.5, type: 'camping', isDarkCamping: false },
  },
  {
    id: 'Semi 02',
    number: 12,
    code: 'Semi 02',
    name: 'Semi-Outdoor 02',
    zone: 'outdoor',
    zoneLabel: 'Semi-Outdoor (Ruang Kaca)',
    capacity: 4,
    occupiedSeats: 2,
    status: 'occupied',
    features: ['Smoking-Friendly', 'Dekat Pintu Geser', 'Colokan Tersedia'],
    vibe: 'Tepat di sebelah Pintu Geser Kaca menuju Indoor AC.',
    description: 'Lokasi strategis di ruang kaca semi-outdoor dengan akses cepat ke meja resepsionis.',
    mapBox: { x: 321, y: 460, w: 102, h: 44, topChairs: 2, botChairs: 2, shortLabel: 'Semi 02' },
    scene3d: { x: -4, y: 0.14, z: 20.5, type: 'camping', isDarkCamping: false },
  },
  {
    id: 'Depan 01',
    number: 13,
    code: 'Depan 01',
    name: 'Outdoor Depan 01',
    zone: 'outdoor',
    zoneLabel: 'Outdoor Depan',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Paving Depan', 'Set Camping Hitam', 'Open Air'],
    vibe: 'Pelataran paving depan sisi kiri dekat anak tangga kayu.',
    description: 'Spot ngopi sore bernuansa urban dengan udara terbuka dan pencahayaan alami.',
    mapBox: { x: 126, y: 598, w: 102, h: 36, topChairs: 2, botChairs: 2, shortLabel: 'Depan 01' },
    scene3d: { x: -18.5, y: 0.06, z: 31.6, type: 'camping', isDarkCamping: true },
  },
  {
    id: 'Depan 02',
    number: 14,
    code: 'Depan 02',
    name: 'Outdoor Depan 02',
    zone: 'outdoor',
    zoneLabel: 'Outdoor Depan',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Paving Depan', 'Set Camping Hitam', 'View Jendela Kaca'],
    vibe: 'Pelataran paving depan sisi kanan dekat jendela resepsionis.',
    description: 'Meja camping outdoor nyaman untuk nongkrong sore hingga tengah malam.',
    mapBox: { x: 321, y: 598, w: 102, h: 36, topChairs: 2, botChairs: 2, shortLabel: 'Depan 02' },
    scene3d: { x: -4, y: 0.06, z: 31.6, type: 'camping', isDarkCamping: true },
  },
  {
    id: 'Trotoar 01',
    number: 15,
    code: 'Trotoar 01',
    name: 'Trotoar 01',
    zone: 'outdoor',
    zoneLabel: 'Area Trotoar',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Street Vibe', 'Set Camping Hitam', 'Smoking-Friendly'],
    vibe: 'Tepi kiri Area Trotoar menghadap Jl. Jend. Sudirman.',
    description: 'Menikmati hiruk-pikuk malam Sukoharjo sambil menyeruput Signature Coffee.',
    mapBox: { x: 145, y: 688, w: 104, h: 36, topChairs: 2, botChairs: 2, shortLabel: 'Trotoar 01' },
    scene3d: { x: -20, y: 0.06, z: 38.2, type: 'camping', isDarkCamping: true },
  },
  {
    id: 'Trotoar 02',
    number: 16,
    code: 'Trotoar 02',
    name: 'Trotoar 02',
    zone: 'outdoor',
    zoneLabel: 'Area Trotoar',
    capacity: 4,
    occupiedSeats: 2,
    status: 'occupied',
    features: ['Center Street View', 'Set Camping Hitam', 'Chill Night'],
    vibe: 'Posisi tengah Area Trotoar sepanjang kanstin hitam-putih.',
    description: 'Favorit anak motor dan nongkrong malam dengan akses parkir langsung di depan.',
    mapBox: { x: 410, y: 688, w: 104, h: 36, topChairs: 2, botChairs: 2, shortLabel: 'Trotoar 02' },
    scene3d: { x: -4, y: 0.06, z: 38.2, type: 'camping', isDarkCamping: true },
  },
  {
    id: 'Trotoar 03',
    number: 17,
    code: 'Trotoar 03',
    name: 'Trotoar 03',
    zone: 'outdoor',
    zoneLabel: 'Area Trotoar',
    capacity: 4,
    occupiedSeats: 0,
    status: 'available',
    features: ['Street Side', 'Set Camping Hitam', 'Smoking-Friendly'],
    vibe: 'Sisi kanan Area Trotoar depan jendela besar resepsionis.',
    description: 'Meja trotoar paling depan kanan dengan pemandangan langsung suasana jalan Sudirman.',
    mapBox: { x: 675, y: 688, w: 104, h: 36, topChairs: 2, botChairs: 2, shortLabel: 'Trotoar 03' },
    scene3d: { x: 12, y: 0.06, z: 38.2, type: 'camping', isDarkCamping: true },
  },
];

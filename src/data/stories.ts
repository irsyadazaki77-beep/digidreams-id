export interface CommunityInstitution {
  id: string;
  code: string;
  name: string;
  category: 'Kampus' | 'Sekolah' | 'Instansi';
  logoUrl: string;
}

export const COMMUNITY_INSTITUTIONS: CommunityInstitution[] = [
  { id: 'uns', code: 'UNS', name: 'Universitas Sebelas Maret', category: 'Kampus', logoUrl: '/images/partners/uns.png' },
  { id: 'ums', code: 'UMS', name: 'Universitas Muhammadiyah Surakarta', category: 'Kampus', logoUrl: '/images/partners/ums.png' },
  { id: 'ugm', code: 'UGM', name: 'Universitas Gadjah Mada', category: 'Kampus', logoUrl: '/images/partners/ugm.png' },
  { id: 'ui', code: 'UI', name: 'Universitas Indonesia', category: 'Kampus', logoUrl: '/images/partners/ui.png' },
  { id: 'unnes', code: 'UNNES', name: 'Universitas Negeri Semarang', category: 'Kampus', logoUrl: '/images/partners/unnes.png' },
  { id: 'udb', code: 'UDB', name: 'Universitas Duta Bangsa', category: 'Kampus', logoUrl: '/images/partners/udb.png' },
  { id: 'bri', code: 'BRI', name: 'Bank Rakyat Indonesia', category: 'Instansi', logoUrl: '/images/partners/bri.png' },
  { id: 'pemkab', code: 'PEMKAB', name: 'Pemerintah Kab. Sukoharjo', category: 'Instansi', logoUrl: '/images/partners/pemkab.png' },
  { id: 'man', code: 'MAN', name: 'MAN Sukoharjo', category: 'Sekolah', logoUrl: '/images/partners/man.png' },
  { id: 'smansa', code: 'SMANSA', name: 'SMA Negeri 1 Sukoharjo', category: 'Sekolah', logoUrl: '/images/partners/smansa.png' },
  { id: 'sma3skh', code: 'SMA 3 SKH', name: 'SMA Negeri 3 Sukoharjo', category: 'Sekolah', logoUrl: '/images/partners/sma3skh.png' },
  { id: 'sma1bulu', code: 'SMA 1 BULU', name: 'SMA Negeri 1 Bulu', category: 'Sekolah', logoUrl: '/images/partners/sma1bulu.png' },
  { id: 'smkmuh1', code: 'SMK MUH 1 SKH', name: 'SMK Muhammadiyah 1 Sukoharjo', category: 'Sekolah', logoUrl: '/images/partners/smkmuh1skh.png' },
];

export type StoryCategory =
  | 'Pilihan Utama'
  | 'Coworking Space'
  | 'Komunitas & Belajar'
  | 'Outdoor & Malam'
  | 'Kopi & Chill';

export interface AtmosphereStory {
  id: string;
  index: string;
  title: string;
  spotLabel: string;
  duration: string;
  category: Exclude<StoryCategory, 'Pilihan Utama'>;
  description: string;
  thumbnailUrl: string;
  moodGradient: string;
}

export const STORY_CATEGORIES: StoryCategory[] = [
  'Pilihan Utama',
  'Coworking Space',
  'Komunitas & Belajar',
  'Outdoor & Malam',
  'Kopi & Chill',
];

export const ATMOSPHERE_SPECS = [
  { label: 'WiFi Speed', value: '100+ Mbps Fiber' },
  { label: 'Stopkontak', value: '2 Port / Meja' },
  { label: 'Jam Buka', value: 's/d 02.00 Subuh' },
  { label: 'Kapasitas', value: '45+ Kursi' },
];

export const ATMOSPHERE_STORIES: AtmosphereStory[] = [
  {
    id: 'malam-produktif',
    index: '01',
    title: 'Malam Produktif Full House',
    spotLabel: 'Main Focus Coworking Hall',
    duration: '0:10',
    category: 'Coworking Space',
    description:
      'Momen nyata di Digidreams saat malam tiba. Suasana produktif terasa dengan mahasiswa dan pekerja remote yang nyaman nugas berjam-jam ditemani WiFi fiber optic kencang, full AC sejuk, dan pencahayaan warm yang nyaman di mata.',
    thumbnailUrl: '/images/spot-night.jpg',
    moodGradient: 'linear-gradient(135deg, #241913 0%, #4E2B1B 50%, #140F0C 100%)',
  },
  {
    id: 'afternoon-focus',
    index: '02',
    title: 'Afternoon Focus Session',
    spotLabel: 'Indoor AC & Meja Utama',
    duration: '0:14',
    category: 'Coworking Space',
    description:
      'Sesi kerja sore hari dengan pencahayaan alami yang tenang, suhu ruangan sejuk, serta kopi arabika segar untuk menjaga konsentrasi hingga petang.',
    thumbnailUrl: '/images/spot-afternoon.jpg',
    moodGradient: 'linear-gradient(135deg, #2D231B 0%, #6D452B 50%, #1B1511 100%)',
  },
  {
    id: 'chill-camping',
    index: '03',
    title: 'Chill Malam di Kursi Camping',
    spotLabel: 'Outdoor Smoking & Garden',
    duration: '0:11',
    category: 'Outdoor & Malam',
    description:
      'Sudut terbuka paling favorit di malam hari: duduk santai di kursi camping di bawah langit Sukoharjo sambil ngobrol ringan atau brainstorming proyek.',
    thumbnailUrl: '/images/spot-camping.jpg',
    moodGradient: 'linear-gradient(135deg, #161F19 0%, #2C4133 55%, #120F0D 100%)',
  },
  {
    id: 'komunitas-belajar',
    index: '04',
    title: 'Komunitas Kreatif & Belajar Bersama',
    spotLabel: 'Sofa L & Area Lesehan',
    duration: '0:07',
    category: 'Komunitas & Belajar',
    description:
      'Kerja kelompok, bedah tugas akhir skripsi, hingga sesi diskusi komunitas kreatif berlangsung kondusif dengan dukungan stopkontak merata di setiap meja.',
    thumbnailUrl: '/images/spot-community.jpg',
    moodGradient: 'linear-gradient(135deg, #2A1D16 0%, #7C3D22 55%, #17120F 100%)',
  },
  {
    id: 'glow-at-night',
    index: '05',
    title: 'Glow of Digidreams at Night',
    spotLabel: 'Fasad & Teras Depan Menara Wijaya',
    duration: '0:08',
    category: 'Outdoor & Malam',
    description:
      'Nuansa hangat lampu amber saat larut malam hingga pukul 02.00 dini hari—tetap terang, aman, dan ramah bagi para pejuang deadline.',
    thumbnailUrl: '/images/spot-glow.jpg',
    moodGradient: 'linear-gradient(135deg, #1D140E 0%, #8E4724 55%, #110D0B 100%)',
  },
  {
    id: 'ngopi-kulineran',
    index: '06',
    title: 'Ngopi & Kulineran Bareng Sahabat',
    spotLabel: 'Bar Espresso & Dining Area',
    duration: '0:22',
    category: 'Kopi & Chill',
    description:
      'Menikmati Butterscotch Legit, Nasi Ayam Katsu, dan Mix Platter Renyah sambil refreshing dengan board game gratis bersama teman.',
    thumbnailUrl: '/images/spot-coffee.jpg',
    moodGradient: 'linear-gradient(135deg, #2B1B12 0%, #9E522B 55%, #16110E 100%)',
  },
];

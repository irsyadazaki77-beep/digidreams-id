export interface FacilityItem {
  number: string;
  title: string;
  tag: string;
  description: string;
  iconKey:
    | 'wifi'
    | 'plug'
    | 'parking'
    | 'moon'
    | 'wind'
    | 'droplet'
    | 'gamepad'
    | 'trees'
    | 'sparkles';
}

export const FACILITIES: FacilityItem[] = [
  {
    number: '01',
    title: 'WiFi 100 Mbps High Speed',
    tag: 'FIBER OPTIC',
    description:
      'Koneksi fiber optic stabil untuk video call, meeting kantor, & download aset berat.',
    iconKey: 'wifi',
  },
  {
    number: '02',
    title: 'Colokan Tiap Meja Anti Rebutan',
    tag: '2 PORT / MEJA',
    description:
      'Stopkontak tepat di samping kursi, anti-rebutan charger laptop & smartphone.',
    iconKey: 'plug',
  },
  {
    number: '03',
    title: 'Parkir Luas & Gratis',
    tag: 'FREE PARKING',
    description:
      'Area parkir lapang khusus motor & mobil, aman, nyaman, dan 100% tanpa tukang parkir.',
    iconKey: 'parking',
  },
  {
    number: '04',
    title: 'Buka s/d 02:00 Subuh',
    tag: 'NIGHT OWLS',
    description:
      'Buka setiap hari 09:00 – 02:00 WIB, leluasa nugas dan begadang kejar deadline.',
    iconKey: 'moon',
  },
  {
    number: '05',
    title: 'AC Dingin & Kursi Pewe',
    tag: 'ERGONOMIS',
    description:
      'Suhu ruangan sejuk dengan kursi ergonomis bikin sesi nugas seharian tetap nyaman.',
    iconKey: 'wind',
  },
  {
    number: '06',
    title: 'Free Refill Air Mineral',
    tag: 'FREE FLOW',
    description:
      'Bebas ambil air minum sepuasnya tanpa biaya tambahan untuk jaga hidrasimu.',
    iconKey: 'droplet',
  },
  {
    number: '07',
    title: 'Games & Board Game',
    tag: 'REFRESHING',
    description:
      'Papan catur, kartu Uno, rubik, buku, & game santai gratis buat refreshing bareng teman.',
    iconKey: 'gamepad',
  },
  {
    number: '08',
    title: 'Outdoor Smoking Area',
    tag: 'OPEN AIR',
    description:
      'Area terbuka asri untuk santai, ngobrol seru, atau merokok tanpa mengganggu indoor.',
    iconKey: 'trees',
  },
  {
    number: '09',
    title: 'Musholla & Toilet Bersih',
    tag: 'LENGKAP',
    description:
      'Fasilitas ibadah dan toilet bersih di dalam kafe, nyaman nugas tanpa perlu keluar lokasi.',
    iconKey: 'sparkles',
  },
];

export interface ComparisonRow {
  criterion: string;
  kos: string;
  regularCafe: string;
  digidreams: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Jam Operasional',
    kos: 'Fleksibel tapi kasur memanggil, sering ketiduran sebelum tugas kelar.',
    regularCafe: 'Tutup jam 22:00 — sering diusir halus saat deadline lagi panas.',
    digidreams: 'Buka setiap hari 09:00 – 02:00 subuh. Bebas lembur tanpa terburu-buru.',
  },
  {
    criterion: 'Internet & Listrik',
    kos: 'WiFi kos sering lemot saat jam sibuk atau kuota mendadak habis.',
    regularCafe: 'Colokan terbatas dan harus rebutan dengan pengunjung lain.',
    digidreams: 'WiFi Fiber 100 Mbps stabil + stopkontak mandiri di setiap meja.',
  },
  {
    criterion: 'Parkir & Keamanan',
    kos: 'Tidak ada ruang tamu/diskusi kelompok yang memadai.',
    regularCafe: 'Lahan parkir sempit dan kena tarif parkir berulang kali.',
    digidreams: 'Parkir motor & mobil luas, aman, dan 100% gratis tanpa tukang parkir.',
  },
  {
    criterion: 'Atmosfer & Distraksi',
    kos: 'Suasana monoton, cepat jenuh & buntu ide karena sendirian.',
    regularCafe: 'Musik terlalu keras dan obrolan bising yang memecah fokus.',
    digidreams: 'Ruang Full AC tenang + musik khas kondusif + area outdoor terpisah.',
  },
  {
    criterion: 'Biaya & Hidrasi',
    kos: 'Fasilitas kerja terbatas, harus keluar lagi kalau butuh minum/print/diskusi.',
    regularCafe: 'Harus sering pesan ulang karena duduk lama & tanpa air gratis.',
    digidreams: 'Terjangkau mulai Rp 5.000 / Paket Pelajar Rp 8.000 + Free Refill Air Mineral.',
  },
];

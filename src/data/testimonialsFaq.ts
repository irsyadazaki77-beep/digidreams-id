export type TestimonialGroup = 'Semua' | 'Mahasiswa' | 'Pelajar' | 'Profesional';

export interface TestimonialItem {
  id: string;
  name: string;
  affiliation: string;
  initials: string;
  group: Exclude<TestimonialGroup, 'Semua'>;
  quote: string;
}

export interface FaqItem {
  code: string;
  question: string;
  answer: string;
}

export const TESTIMONIAL_GROUPS: TestimonialGroup[] = [
  'Semua',
  'Mahasiswa',
  'Pelajar',
  'Profesional',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'syahlan',
    name: 'Syahlan Wigunatmo',
    affiliation: 'Universitas Sebelas Maret',
    initials: 'SW',
    group: 'Mahasiswa',
    quote:
      'Working space terbaik yang pernah saya datangi. Fasilitas lengkap, pelayanan ramah dan pastinya lingkungan yang nyaman untuk bekerja. Sebagai mahasiswa, menurut saya tempat ini merupakan pilihan terbaik di Sukoharjo untuk menjadi pribadi yang produktif.',
  },
  {
    id: 'restu',
    name: 'Restu Defasella Lista',
    affiliation: 'Content Analyst at Shopee',
    initials: 'RD',
    group: 'Profesional',
    quote:
      'Tempatnya nyaman, fasilitas oke, space yang bikin aku bisa kenalan sama banyak orang baru dengan latar belakang dan cerita yang cukup inspiring, sangat ngejaga semangat hidup yang naik turun. Thank you Digidreams.',
  },
  {
    id: 'abdullah',
    name: 'Abdullah Nuril',
    affiliation: 'Universitas Muhammadiyah Karanganyar',
    initials: 'AN',
    group: 'Mahasiswa',
    quote:
      'Tempat ternyaman sih, untuk belajar sendiri maupun berkelompok dengan teman, apalagi ada air minumnya yang gratis.',
  },
  {
    id: 'areta',
    name: 'Areta Tisha',
    affiliation: 'SMA Negeri 1 Tawangsari',
    initials: 'AT',
    group: 'Pelajar',
    quote:
      'Tempatnya nyaman. Ada AC dan WiFi juga. Menu tergolong murah, terus ada paket untuk pelajar juga. Recommended banget sih, kapan-kapan mau kesini lagi.',
  },
  {
    id: 'naila',
    name: 'Naila Ananda',
    affiliation: 'SMK Negeri 2 Sukoharjo',
    initials: 'NA',
    group: 'Pelajar',
    quote:
      'Pertama-tama, of course, aku mau kasih standing appreciate buat pihak yang punya ide untuk membuka usaha Digidreams Space ini, yang dimana satu-satunya study place yang aku tau di Sukoharjo. Fasilitas 1000000000/10 dengan budget mulai Rp5.000 aja, sesuai di kantong pelajar/mahasiswa.',
  },
  {
    id: 'tausiyah',
    name: 'Tausiyah Rohmah Noviyanti',
    affiliation: 'Universitas Airlangga',
    initials: 'TR',
    group: 'Mahasiswa',
    quote:
      'So excited di Sukoharjo ada co-working se murce ini 10k seharian.',
  },
  {
    id: 'ahmad-aziz',
    name: 'Ahmad Aziz Fauzi',
    affiliation: 'Universitas Negeri Semarang',
    initials: 'AA',
    group: 'Mahasiswa',
    quote:
      'Seneng banget di tempat ini, tempat yg nyaman buat belajar, ada lesehan dan kursi tinggal milih, fasilitas lengkap mulai dari monitor, AC, mainan, buku, dan banyak lagi. Merasa lebih produktif dengan suasana tenang diiringi musik khas Digidreams.',
  },
  {
    id: 'astriana',
    name: 'Astriana',
    affiliation: 'Universitas Diponegoro',
    initials: 'AS',
    group: 'Mahasiswa',
    quote:
      'First co-working space di Sukoharjo. Tempatnya nyaman dan worth it buat nugas, fasilitasnya juga komplit, ada WiFi, minum, free refill air mineral, ada jajan juga. Overall oke banget.',
  },
  {
    id: 'dianita',
    name: 'Dianita Siti Lestari',
    affiliation: 'Universitas Bantara Sukoharjo',
    initials: 'DS',
    group: 'Mahasiswa',
    quote:
      'Tempat impianku bisa buat me time. Penjaganya ramah asik.',
  },
  {
    id: 'adika',
    name: 'Adika Kurniawan',
    affiliation: 'Universitas Negeri Semarang',
    initials: 'AK',
    group: 'Mahasiswa',
    quote:
      'Aseli sih, di sini tuh vibes-nya dapet banget buat nugas! Wi-Fi, colokan aman, tempatnya cozy. Auto produktif dan kerjaan kelar lebih cepet.',
  },
  {
    id: 'kabupaten-lyfe',
    name: 'Kabupaten.lyfe',
    affiliation: 'Content Creator',
    initials: 'KL',
    group: 'Profesional',
    quote:
      'Ga nyangka di Kabupaten Sukoharjo ada co-working space yang bisa menampung kreativitas dan pertumbuhan generasi muda Sukoharjo.',
  },
];

export const FAQS: FaqItem[] = [
  {
    code: 'Q.01',
    question: 'Apa saja fasilitas yang tersedia di Digidreams Cafe & Coworking Space Sukoharjo?',
    answer:
      'Digidreams Cafe and Space menyediakan fasilitas lengkap untuk kerja produktif & nongkrong: WiFi Fiber Optic 100+ Mbps, colokan listrik di setiap meja, parkir motor & mobil luas dan 100% gratis tanpa tukang parkir, ruangan Full AC dingin, area indoor nugas tenang, area outdoor smoking luas, musholla, toilet, serta aneka pilihan specialty coffee dan makanan lezat.',
  },
  {
    code: 'Q.02',
    question: 'Dimana rekomendasi tempat ngopi dan kopi enak di Sukoharjo dan Solo?',
    answer:
      'Digidreams Cafe and Space adalah rekomendasi utama bagi penikmat kopi Sukoharjo dan Solo. Kami menyajikan menu kopi berkualitas dari biji pilihan (Americano Reserve Arabika, Midnight Code Blend, Cafe Latte, Cappuccino, Caramel Macchiato, hingga minuman non-kopi segar), dipadukan suasana nyaman, stopkontak mandiri di setiap meja, dan buka hingga pukul 02.00 dini hari.',
  },
  {
    code: 'Q.03',
    question: 'Berapa jam operasional Digidreams dan apakah buka setiap hari?',
    answer:
      'Kami buka setiap hari dari pukul 09.00 pagi hingga 02.00 subuh (dini hari). Kamu bisa maraton nugas, lembur kerja, atau nongkrong santai larut malam tanpa khawatir kafe cepat tutup.',
  },
  {
    code: 'Q.04',
    question: 'Apakah bisa datang langsung tanpa reservasi / booking?',
    answer:
      'Bisa banget! Datang langsung (walk-in) gratis tanpa biaya booking dan bebas pilih spot duduk yang kosong. Denah meja di website hanya ilustrasi dan bukan data ketersediaan langsung. Untuk menanyakan atau memesan meja, hubungi kami via WhatsApp; staf akan mengonfirmasi ketersediaannya (meja yang dikonfirmasi ditahan ± 15 menit dari jam kedatangan, tanpa minimal order).',
  },
  {
    code: 'Q.05',
    question: 'Berapa harga sewa coworking space dan menu makanan/minuman di Digidreams?',
    answer:
      'Harga sangat terjangkau mulai dari Paket Pelajar Rp 8.000 (8 jam), Paket Starter 6 Jam Rp 15.000, hingga Paket Seharian Rp 45.000. Untuk menu minuman & makanan mulai dari Rp 10.000-an. Kamu juga bisa memesan Paket Kombo Hemat mulai Rp 29.000!',
  },
  {
    code: 'Q.06',
    question: 'Berapa jarak Digidreams Sukoharjo dari Solo Baru dan Kota Solo (Surakarta)?',
    answer:
      'Sangat dekat dan mudah dijangkau! Digidreams berlokasi di Jl. Jend. Sudirman No.199, Sukoharjo (tepat di depan Menara Wijaya). Dari Solo Baru (The Park Mall & Pakuwon Mall Solo Baru) hanya sekitar 15 menit, dan dari pusat Kota Solo (Slamet Riyadi / Gladak Surakarta) hanya sekitar 25 menit lewat jalur utama Solo – Sukoharjo yang lebar dan nyaman.',
  },
  {
    code: 'Q.07',
    question: 'Apakah Digidreams cocok untuk tempat nugas (WFC) mahasiswa & pekerja remote di Solo Raya?',
    answer:
      'Sangat cocok! Digidreams dirancang sebagai hybrid coffee shop & coworking space modern bagi mahasiswa (Univet, UMS, UNS) dan profesional remote dari Sukoharjo maupun Solo. Setiap meja dilengkapi stopkontak mandiri, WiFi 100 Mbps, kursi ergonomis, dan suasana tenang kondusif.',
  },
  {
    code: 'Q.08',
    question: 'Apakah Digidreams melayani pesan antar (Delivery)?',
    answer:
      'Layanan pesan antar (Delivery) online saat ini sedang dalam persiapan (Coming Soon). Website ini membantu menyusun permintaan menu dine-in atau takeaway dan membukanya di WhatsApp; pesanan belum dikirim otomatis ke sistem kasir dan perlu dikonfirmasi staf.',
  },
  {
    code: 'Q.09',
    question: 'Apa saja metode pembayaran yang diterima di Digidreams?',
    answer:
      'Pembayaran sangat fleksibel: melayani QRIS instan (BCA, GoPay, ShopeePay, OVO, Dana, Mandiri), transfer Virtual Account, kartu debit, hingga uang tunai (cash) di kasir.',
  },
  {
    code: 'Q.10',
    question: 'Apakah pendaftaran membership Digidreams berbayar dan apa keuntungannya?',
    answer:
      '100% GRATIS seumur hidup! Kamu bisa aktifkan opsi Member Digizens di Keranjang Order atau sebutkan nomor WhatsApp saat konfirmasi ke kasir untuk mendapatkan diskon 10% menu reguler serta mengumpulkan Poin Jam Terbang.',
  },
];

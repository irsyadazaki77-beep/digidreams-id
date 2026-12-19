export interface OperationalBannerConfig {
  mode: 'open' | 'renovation';
  openText: string;
  renovationText: string;
  renovationWaUrl: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Digidreams',
    fullName: 'Digidreams Cafe and Space',
    subTag: 'SPACE & ROASTERY',
    domain: 'https://digidreams.id',
    copyright: '© 2026 Digidreams Cafe and Space. All Rights Reserved.',
  },
  operational: {
    hours: '09:00 – 02:00 WIB',
    hoursDetail: 'Buka Setiap Hari 09:00 – 02:00 WIB (Dini Hari)',
    rating: '4.7',
    reviewCount: '85+',
    digizensCount: '494+',
    wifiSpeed: '100+ Mbps',
    banner: {
      mode: 'renovation' as 'open' | 'renovation',
      openText:
        'BUKA SETIAP HARI 09:00 – 02:00 WIB • JL. JEND. SUDIRMAN NO. 199 SUKOHARJO (DEPAN MENARA WIJAYA) • WIFI 100+ MBPS',
      renovationText:
        'INFO RENOVASI: Tutup sementara untuk renovasi • Estimasi buka kembali Senin, 21 Desember 2026',
      renovationWaUrl:
        'https://wa.me/6287879841058?text=Halo%20kak,%20mau%20tanya%20info%20jadwal%20buka%20lagi%20setelah%20renovasi%20Digidreams%20dong.',
    } satisfies OperationalBannerConfig,
  },
  contact: {
    email: 'digidreams.space@gmail.com',
    whatsappDisplay: '+62 878 7984 1058',
    whatsappNumber: '6287879841058',
    address:
      'Jl. Jend. Sudirman No.199, Gabusan, Jombor, Kec. Bendosari, Kabupaten Sukoharjo, Jawa Tengah 57521',
    landmark: 'Tepat di depan Menara Wijaya Sukoharjo',
    travelTimes: [
      '±15 menit dari Solo Baru (The Park & Pakuwon Mall)',
      '±25 menit dari pusat Kota Solo (Slamet Riyadi / Gladak)',
    ],
    coordinates: {
      lat: -7.681758,
      lng: 110.835136,
      label: '-7.681758, 110.835136',
    },
    mapsUrl: 'https://maps.google.com/?cid=7250809009180214074',
    mapsShortUrl: 'https://maps.app.goo.gl/79DxANC9Jmd8DYNWA',
    instagramUrl: 'https://www.instagram.com/digidreams.space/',
    instagramHandle: '@digidreams.space',
    tiktokUrl: 'https://tiktok.com/@digidreams.space',
  },
  links: {
    products: 'https://digidreams.id/products',
    liveTables: 'https://digidreams.id/live-tables',
    gallery: 'https://digidreams.id/gallery',
    membership: 'https://digidreams.id/membership',
    leaderboard: 'https://digidreams.id/leaderboard',
    promo: 'https://digidreams.id/promo',
    karir: 'https://digidreams.id/karir',
    registerMember: 'https://digidreams.id/login?mode=register',
    officialLinks: 'https://digidreams.id/links',
    privacyPolicy: 'https://digidreams.id/privacy-policy',
    waGeneral:
      'https://api.whatsapp.com/send?phone=6287879841058&text=Hi%20kak,%20mau%20tanya%20tentang%20Digidreams%20dong',
    waReserveTable:
      'https://api.whatsapp.com/send?phone=6287879841058&text=Halo%20Digidreams!%20Saya%20mau%20reservasi%20%2F%20tanya%20ketersediaan%20meja%20di%20area%20Main%20Coworking%20untuk%20nugas%20malam%20ini.',
    waWebConsult:
      'https://wa.me/6287879841058?text=Halo%20Digidreams,%20saya%20tertarik%20konsultasi%20jasa%20pembuatan%20website%20/%20aplikasi.',
    waWebEstimate:
      'https://wa.me/6287879841058?text=Halo%20Digidreams,%20mau%20tanya%20estimasi%20biaya%20pembuatan%20website%20/%20aplikasi%20dong.',
    waOfflineConsult:
      'https://wa.me/6287879841058?text=Halo%20kak,%20saya%20lagi%20nugas%20di%20Digidreams%20Cafe%20mau%20konsultasi%20layanan%20digital/skripsi/CV%20dong.',
    lulusKerjaHome:
      'https://luluskerja.id/?utm_source=digidreams&utm_medium=landing_digital_services&utm_campaign=cross_sell',
    lulusKerjaCvAts:
      'https://luluskerja.id/cv-ats?utm_source=digidreams&utm_medium=landing_digital_services&utm_campaign=cross_sell',
    lulusKerjaCpns:
      'https://luluskerja.id/cpns?utm_source=digidreams&utm_medium=footer_seo&utm_campaign=cross_sell',
  },
} as const;

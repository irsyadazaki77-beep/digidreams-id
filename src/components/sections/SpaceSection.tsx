import { SITE_CONFIG } from '../../data/siteConfig';

const PHOTOS = [
  { src: '/images/spot-night.jpg', alt: 'Suasana ruang kerja Digidreams di malam hari', caption: 'Malam Produktif' },
  { src: '/images/spot-coffee.jpg', alt: 'Suasana ngopi dan diskusi di Digidreams', caption: 'Ngopi & Diskusi' },
  { src: '/images/spot-camping.jpg', alt: 'Area outdoor santai Digidreams', caption: 'Area Outdoor Santai' },
  { src: '/images/spot-community.jpg', alt: 'Ruang komunitas Digidreams', caption: 'Ruang Komunitas' },
];
const FACILITIES = ['WiFi Fiber 100 Mbps', 'Colokan di Setiap Meja', 'Parkir Luas & 100% Gratis', 'Buka Setiap Hari s/d 02:00 Subuh', 'Full AC & Kursi Ergonomis', 'Free Refill Air Mineral', 'Board Game & Kartu Gratis', 'Outdoor Smoking Area Luas', 'Musholla & Toilet Bersih'];
const COMPARISON = [
  ['Fokus & Suasana', 'Mudah terdistraksi kasur', 'Ramai & kurang kondusif', 'Indoor tenang & outdoor santai'],
  ['Internet & Colokan', 'WiFi/kuota terbatas', 'Colokan terbatas / rebutan', 'WiFi fiber 100 Mbps · colokan tiap meja'],
  ['Jam Operasional', 'Sendirian & cepat jenuh', 'Umumnya tutup jam 22:00', 'Setiap hari · 09:00–02:00 WIB'],
  ['Parkir & Biaya', 'Fasilitas kerja terbatas', 'Parkir berbayar', 'Parkir luas 100% gratis · mulai Rp 8.000'],
];

export function SpaceSection() {
  return (
    <section id="ruang" className="bg-white">
      <div className="mx-auto max-w-[1160px] px-5 py-16 md:py-16">
        <div className="max-w-2xl">
          <p className="section-eyebrow">01 — Ruang &amp; Fasilitas</p>
          <h2 className="section-title">Ruang untuk fokus, jeda, dan bertemu.</h2>
          <p className="section-description">Lihat suasana nyata Digidreams—dari sesi kerja malam hingga waktu santai bersama komunitas.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PHOTOS.map((photo) => <figure key={photo.src}>
            <div className="overflow-hidden rounded-xl border border-[#E5E3DC] bg-stone-100"><img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 ease-out hover:scale-[1.03]" /></div>
            <figcaption className="mt-3 text-sm text-stone-700">{photo.caption}</figcaption>
          </figure>)}
        </div>
        <p className="mt-7 text-right"><a href={SITE_CONFIG.links.gallery} target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 underline underline-offset-4 transition-colors hover:text-[#1664FE]">Lihat 20+ foto &amp; video di Galeri ↗</a></p>
        <div className="mt-12">
          <p className="section-eyebrow">Fasilitas</p><h3 className="section-title">Sembilan hal yang sudah siap.</h3>
          <ol className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{FACILITIES.map((facility) => <li key={facility} className="flex items-start gap-3 border-t border-[#E5E3DC] py-4"><span className="text-sm text-stone-700">{facility}</span></li>)}</ol>
        </div>
        <div className="mt-12">
          <p className="section-eyebrow">Kenapa Digidreams?</p><h3 className="section-title">Ruang kerja, tanpa banyak kompromi.</h3>
          <div className="mt-8 overflow-x-auto"><table className="w-full min-w-[640px] border-collapse text-left text-sm"><thead><tr className="border-y border-[#E5E3DC] text-xs uppercase tracking-wide text-stone-500"><th className="py-4 pr-4 font-medium">Kebutuhan</th><th className="px-4 py-4 font-medium">Kamar Kos</th><th className="px-4 py-4 font-medium">Kafe Biasa</th><th className="px-4 py-4 font-medium text-[#111111]">Digidreams</th></tr></thead><tbody>{COMPARISON.map(([label, home, cafe, digi]) => <tr key={label} className="border-b border-[#E5E3DC]"><th className="py-4 pr-4 font-medium text-[#111111]">{label}</th><td className="px-4 py-4 text-stone-500">{home}</td><td className="px-4 py-4 text-stone-500">{cafe}</td><td className="px-4 py-4 font-medium text-stone-800">{digi}</td></tr>)}</tbody></table></div>
        </div>
      </div>
    </section>
  );
}
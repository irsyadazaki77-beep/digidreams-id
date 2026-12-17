import { SITE_CONFIG } from '../../data/siteConfig';

const PHOTOS = [
  { src: '/images/spot-night.jpg', alt: 'Suasana ruang kerja Digidreams di malam hari', caption: 'Malam Produktif' },
  { src: '/images/spot-coffee.jpg', alt: 'Kopi yang disajikan di Digidreams', caption: 'Ngopi & Kuliner' },
  { src: '/images/spot-camping.jpg', alt: 'Area duduk santai Digidreams', caption: 'Chill di Area Santai' },
  { src: '/images/spot-community.jpg', alt: 'Komunitas berkegiatan di Digidreams', caption: 'Komunitas & Belajar' },
  { src: '/images/spot-glow.jpg', alt: 'Suasana hangat Digidreams pada malam hari', caption: 'Glow of Digidreams' },
  { src: '/images/spot-afternoon.jpg', alt: 'Interior Digidreams di siang hari', caption: 'Afternoon Focus' },
];

const FACILITIES = [
  'WiFi Fiber 100 Mbps',
  'Colokan di Setiap Meja',
  'Parkir Luas & 100% Gratis',
  'Buka Setiap Hari s/d 02:00 Subuh',
  'Full AC & Kursi Ergonomis',
  'Free Refill Air Mineral',
  'Board Game & Kartu Gratis',
  'Outdoor Smoking Area Luas',
  'Musholla & Toilet Bersih',
];

const COMPARISON = [
  ['Fokus & Suasana', 'Ruang personal', 'Bervariasi', 'Indoor tenang & area outdoor'],
  ['Internet & Colokan', 'Bergantung fasilitas', 'Tidak selalu tersedia', 'WiFi fiber 100 Mbps · colokan tiap meja'],
  ['Jam Operasional', 'Fleksibel di rumah', 'Beragam', 'Setiap hari · 09:00–02:00 WIB'],
  ['Parkir & Biaya', 'Di rumah', 'Kebijakan beragam', 'Parkir gratis · paket coworking tersedia'],
];

export function SpaceSection() {
  return (
    <section id="ruang" className="bg-white">
      <div className="mx-auto max-w-[1160px] px-5 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="section-eyebrow">01 — Ruang</p>
          <h2 className="section-title">Ruang untuk fokus, jeda, dan bertemu.</h2>
          <p className="section-description">Lihat suasana nyata Digidreams—dari sesi kerja malam hingga waktu santai bersama komunitas.</p>
        </div>

        <div className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((photo) => (
            <figure key={photo.src}>
              <div className="overflow-hidden rounded-xl bg-stone-100">
                <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]" />
              </div>
              <figcaption className="mt-3 text-sm text-stone-700">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-7 text-right">
          <a href={SITE_CONFIG.links.gallery} target="_blank" rel="noreferrer" className="text-sm text-stone-600 underline underline-offset-4 transition-colors hover:text-[#1664FE]">Lihat 20+ foto &amp; video di Galeri ↗</a>
        </p>

        <div className="mt-20">
          <p className="section-eyebrow">02 — Fasilitas</p>
          <h3 className="section-title">Sembilan hal yang sudah siap.</h3>
          <ol className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((facility, index) => (
              <li key={facility} className="border-t border-[#E5E3DC] py-5">
                <span className="text-xs tracking-[0.08em] text-stone-500">{String(index + 1).padStart(2, '0')}</span>
                <h4 className="mt-3 text-sm font-medium leading-6 text-[#111111]">{facility}</h4>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20">
          <p className="section-eyebrow">03 — Kenapa Digidreams?</p>
          <h3 className="section-title">Ruang kerja, tanpa banyak kompromi.</h3>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E3DC] text-xs tracking-[0.06em] text-stone-500">
                  <th scope="col" className="w-[23%] py-4 pr-4 font-medium">ASPEK</th>
                  <th scope="col" className="w-[22%] px-4 py-4 font-medium">KAMAR KOS</th>
                  <th scope="col" className="w-[22%] px-4 py-4 font-medium">KAFE BIASA</th>
                  <th scope="col" className="w-[33%] bg-[#F3F1EC] px-4 py-4 font-semibold text-[#111111]">DIGIDREAMS CAFE &amp; SPACE</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([aspect, home, cafe, digi]) => (
                  <tr key={aspect} className="border-b border-[#E5E3DC]">
                    <th scope="row" className="py-5 pr-4 font-medium text-[#111111]">{aspect}</th>
                    <td className="px-4 py-5 leading-6 text-stone-600">{home}</td>
                    <td className="px-4 py-5 leading-6 text-stone-600">{cafe}</td>
                    <td className="bg-[#F3F1EC] px-4 py-5 font-medium leading-6 text-[#111111]">{digi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
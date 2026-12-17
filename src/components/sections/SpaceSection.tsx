import { Clock3, Plug, Snowflake, Wifi } from 'lucide-react';

const PHOTOS = [
  { src: '/images/spot-night.jpg', alt: 'Suasana Digidreams pada malam hari', caption: 'Sesi Malam s/d 02:00 WIB' },
  { src: '/images/spot-camping.jpg', alt: 'Kursi santai di area outdoor', caption: 'Outdoor Santai' },
  { src: '/images/spot-community.jpg', alt: 'Ruang berkumpul dan berdiskusi di Digidreams', caption: 'Ruang Komunitas' },
];

const FACILITIES = [
  { icon: Wifi, title: 'WiFi Fiber 100+ Mbps', detail: 'Tetap terhubung selama bekerja.' },
  { icon: Plug, title: 'Colokan di Setiap Meja', detail: 'Daya mudah dijangkau di tiap spot.' },
  { icon: Clock3, title: 'Buka Setiap Hari', detail: '09:00 – 02:00 WIB.' },
  { icon: Snowflake, title: 'Indoor AC & Outdoor', detail: 'Pilih ruang tenang atau udara terbuka.' },
];

export function SpaceSection() {
  return (
    <section id="ruang" className="bg-white">
      <div className="mx-auto max-w-[1140px] px-5 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="section-eyebrow">Ruang &amp; Fasilitas</p>
          <h2 className="section-title">Temukan tempat yang pas untuk harimu.</h2>
          <p className="section-description">Sudut nyaman untuk fokus, bertemu, atau beristirahat sejenak.</p>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((photo) => (
            <figure key={photo.src}>
              <div className="overflow-hidden rounded-xl bg-stone-200/60">
                <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]" />
              </div>
              <figcaption className="mt-3 text-sm font-medium text-stone-800">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex gap-3">
              <Icon size={20} strokeWidth={1.6} className="mt-0.5 shrink-0 text-stone-500" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-stone-900">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-stone-600">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
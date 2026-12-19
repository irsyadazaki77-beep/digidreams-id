import { SITE_CONFIG } from '../../data/siteConfig';

const PARTNERS = [
  ['bri.png', 'BRI'],
  ['man.png', 'MAN'],
  ['pemkab.png', 'Pemkab Sukoharjo'],
  ['sma1bulu.png', 'SMA Negeri 1 Bulu'],
  ['sma3skh.png', 'SMA Negeri 3 Sukoharjo'],
  ['smansa.png', 'SMAN 1 Sukoharjo'],
  ['smkmuh1skh.png', 'SMK Muhammadiyah 1 Sukoharjo'],
  ['udb.png', 'Universitas Duta Bangsa'],
  ['ugm.png', 'Universitas Gadjah Mada'],
  ['ui.png', 'Universitas Indonesia'],
  ['ums.png', 'Universitas Muhammadiyah Surakarta'],
  ['unnes.png', 'Universitas Negeri Semarang'],
  ['uns.png', 'Universitas Sebelas Maret'],
] as const;

export function PartnerStrip() {
  return (
    <section aria-label="Komunitas dan partner Digidreams" className="border-y border-obsidian/10 bg-white py-11">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-obsidian/15 bg-cream px-4 py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-obsidian">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span>Dipercaya {SITE_CONFIG.operational.digizensCount} Digizens, Mahasiswa, Freelancer &amp; Komunitas Solo Raya</span>
          </p>
        </div>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          {PARTNERS.map(([image, name]) => (
            <li
              key={image}
              className="flex h-12 w-[118px] items-center justify-center rounded-xl border border-obsidian/10 bg-cream/60 px-3 py-2 transition-colors hover:border-obsidian/30 hover:bg-white sm:w-[136px]"
            >
              <img
                src={`/images/partners/${image}`}
                alt={name}
                loading="lazy"
                className="max-h-9 max-w-full object-contain opacity-90 transition duration-200 hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

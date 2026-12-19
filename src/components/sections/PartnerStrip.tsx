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
    <section aria-label="Komunitas dan partner Digidreams" className="border-y border-slate-200/80 bg-slate-50/60 py-10">
      <div className="mx-auto max-w-[1160px] px-5">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
          Dipercaya {SITE_CONFIG.operational.digizensCount} Digizens, Mahasiswa, Freelancer &amp; Komunitas Solo Raya
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {PARTNERS.map(([image, name]) => (
            <li
              key={image}
              className="flex h-12 w-[calc((100%-2rem)/3)] items-center justify-center rounded-xl border border-slate-200/70 bg-white px-3 py-2 sm:w-[calc((100%-6rem)/5)] lg:w-[calc((100%-12rem)/7)]"
            >
              <img
                src={`/images/partners/${image}`}
                alt={name}
                loading="lazy"
                className="max-h-9 max-w-full object-contain opacity-85 transition duration-200 hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

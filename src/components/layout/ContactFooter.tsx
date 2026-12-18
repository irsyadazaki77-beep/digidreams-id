import { SITE_CONFIG } from '../../data/siteConfig';

const PAGE_LINKS = [
  ['Menu & Paket', '#menu'],
  ['Ruang & Fasilitas', '#ruang'],
  ['Denah 17 Meja', '#meja'],
  ['Layanan & Member', '#layanan'],
  ['Tanya Jawab (FAQ)', '#faq'],
  ['Lokasi & Maps', '#lokasi'],
] as const;

const OFFICIAL_LINKS = [
  ['Katalog 60+ Menu', SITE_CONFIG.links.products],
  ['Live Situasi Meja', SITE_CONFIG.links.liveTables],
  ['Galeri Suasana', SITE_CONFIG.links.gallery],
  ['Promo Terbaru', SITE_CONFIG.links.promo],
  ['Leaderboard Member', SITE_CONFIG.links.leaderboard],
  ['Karir & Lowongan', SITE_CONFIG.links.karir],
  ['LulusKerja.id', SITE_CONFIG.links.lulusKerjaHome],
  ['Official Links', SITE_CONFIG.links.officialLinks],
] as const;

export function ContactFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-24">
      <div className="mx-auto grid max-w-[1160px] gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#top" aria-label="Kembali ke atas">
            <img src="/images/logo-light.png" alt="Digidreams Cafe & Space" className="h-7 w-auto" />
          </a>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Kopi, ruang kerja nyaman, dan tempat ketemu komunitas di Sukoharjo.
          </p>
          <p className="mt-3 text-xs leading-5 text-slate-500">{SITE_CONFIG.contact.address}</p>
          <p className="mt-2 text-xs font-medium text-slate-700">
            Setiap hari · {SITE_CONFIG.operational.hours}
          </p>
        </div>

        <nav aria-label="Navigasi halaman">
          <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-slate-900">Halaman</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {PAGE_LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-brand">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Layanan dan tautan resmi">
          <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-slate-900">Tautan Resmi</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {OFFICIAL_LINKS.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="transition-colors hover:text-brand">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-slate-900">Kontak</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li>
              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-brand"
              >
                WhatsApp · {SITE_CONFIG.contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="transition-colors hover:text-brand">
                {SITE_CONFIG.contact.email}
              </a>
            </li>
            <li>
              <a href={SITE_CONFIG.contact.instagramUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-brand">
                Instagram {SITE_CONFIG.contact.instagramHandle}
              </a>
            </li>
            <li>
              <a href={SITE_CONFIG.contact.tiktokUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-brand">
                TikTok @digidreams.space
              </a>
            </li>
            <li>
              <a href={SITE_CONFIG.contact.mapsUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-brand">
                Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/80">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONFIG.brand.copyright}</p>
          <a href={SITE_CONFIG.links.privacyPolicy} target="_blank" rel="noreferrer" className="hover:text-brand">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}

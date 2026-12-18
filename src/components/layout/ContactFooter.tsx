import { SITE_CONFIG } from '../../data/siteConfig';

const PAGE_LINKS = [
  ['Meja', '#meja'], ['Ruang', '#ruang'], ['Menu', '#menu'],
  ['Ekosistem', '#ekosistem'], ['FAQ', '#faq'], ['Lokasi', '#lokasi'],
];

const OFFICIAL_LINKS = [
  ['Katalog 60+ Menu', SITE_CONFIG.links.products],
  ['Live Situasi Meja', SITE_CONFIG.links.liveTables],
  ['Galeri Suasana', SITE_CONFIG.links.gallery],
  ['Promo Terbaru', SITE_CONFIG.links.promo],
  ['Leaderboard Member', SITE_CONFIG.links.leaderboard],
  ['Karir & Lowongan', SITE_CONFIG.links.karir],
  ['LulusKerja.id', SITE_CONFIG.links.lulusKerjaHome],
  ['Official Links', SITE_CONFIG.links.officialLinks],
];

export function ContactFooter() {
  return (
    <footer className="border-t border-[#E5E3DC] bg-[#FAF9F6]">
      <div className="mx-auto grid max-w-[1160px] gap-9 px-5 py-14 pb-24 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#top" aria-label="Kembali ke atas"><img src="/images/logo-light.png" alt="Digidreams Cafe & Space" className="h-7 w-auto" /></a>
          <p className="mt-5 max-w-xs text-sm leading-6 text-stone-600">Kopi, ruang kerja, dan tempat bertemu di Sukoharjo.</p>
          <p className="mt-4 text-sm leading-6 text-stone-600">{SITE_CONFIG.contact.address}</p>
          <p className="mt-2 text-xs text-stone-500">Setiap hari · {SITE_CONFIG.operational.hours}</p>
        </div>

        <nav aria-label="Navigasi halaman">
          <h2 className="text-xs uppercase tracking-[0.08em] text-stone-500">Halaman</h2>
          <ul className="mt-5 space-y-3 text-sm text-stone-700">
            {PAGE_LINKS.map(([label, href]) => <li key={href}><a href={href} className="transition-colors hover:text-[#1664FE]">{label}</a></li>)}
          </ul>
        </nav>

        <nav aria-label="Layanan dan tautan resmi">
          <h2 className="text-xs uppercase tracking-[0.08em] text-stone-500">Layanan &amp; tautan</h2>
          <ul className="mt-5 space-y-3 text-sm text-stone-700">
            {OFFICIAL_LINKS.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#1664FE]">{label}</a></li>)}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs uppercase tracking-[0.08em] text-stone-500">Kontak</h2>
          <ul className="mt-5 space-y-3 text-sm text-stone-700">
            <li><a href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#1664FE]">WhatsApp · {SITE_CONFIG.contact.whatsappDisplay}</a></li>
            <li><a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-[#1664FE]">{SITE_CONFIG.contact.email}</a></li>
            <li><a href={SITE_CONFIG.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#1664FE]">Instagram {SITE_CONFIG.contact.instagramHandle}</a></li>
            <li><a href={SITE_CONFIG.contact.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#1664FE]">TikTok @digidreams.space</a></li>
            <li><a href={SITE_CONFIG.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#1664FE]">Google Maps</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#E5E3DC]">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-3 px-5 py-5 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONFIG.brand.copyright}</p>
          <a href={SITE_CONFIG.links.privacyPolicy} target="_blank" rel="noopener noreferrer" className="hover:text-[#1664FE]">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
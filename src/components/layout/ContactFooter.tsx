import { SITE_CONFIG } from '../../data/siteConfig';

const FOOTER_LINKS = [
  { label: 'Ruang', href: '#ruang' },
  { label: 'Menu', href: '#menu' },
  { label: 'Ekosistem', href: '#ekosistem' },
  { label: 'Lokasi', href: '#lokasi' },
];

export function ContactFooter() {
  return (
    <footer className="bg-[#FAF9F6]">
      <div className="mx-auto grid max-w-[1140px] gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <a href="#top" aria-label="Kembali ke atas">
            <img src="/images/logo-light.png" alt="Digidreams Cafe & Space" className="h-8 w-auto" />
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-stone-600">Kopi, ruang kerja, dan waktu yang nyaman di Sukoharjo.</p>
          <p className="mt-3 text-sm text-stone-500">Jl. Jend. Sudirman No. 199, Sukoharjo</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-stone-900">Jelajahi</h2>
          <nav aria-label="Navigasi footer" className="mt-4 flex flex-col items-start gap-3 text-sm text-stone-600">
            {FOOTER_LINKS.map((link) => <a key={link.href} href={link.href} className="hover:text-[#1664FE]">{link.label}</a>)}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-stone-900">Kontak</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-600">
            <li><a href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`} target="_blank" rel="noreferrer" className="hover:text-[#1664FE]">WhatsApp · {SITE_CONFIG.contact.whatsappDisplay}</a></li>
            <li><a href={SITE_CONFIG.contact.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-[#1664FE]">Instagram · {SITE_CONFIG.contact.instagramHandle}</a></li>
            <li><a href={SITE_CONFIG.contact.tiktokUrl} target="_blank" rel="noreferrer" className="hover:text-[#1664FE]">TikTok · @digidreams.space</a></li>
            <li><a href={SITE_CONFIG.contact.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-[#1664FE]">Google Maps</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-200">
        <div className="mx-auto max-w-[1140px] px-5 py-5 text-xs text-stone-500">{SITE_CONFIG.brand.copyright}</div>
      </div>
    </footer>
  );
}
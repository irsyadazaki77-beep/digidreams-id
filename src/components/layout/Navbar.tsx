import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const NAV_LINKS = [
  { label: 'Meja', href: '#meja' },
  { label: 'Ruang', href: '#ruang' },
  { label: 'Menu', href: '#menu' },
  { label: 'Ekosistem', href: '#ekosistem' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E5E3DC] bg-[#FAF9F6]/90 backdrop-blur-md">
<div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-6 px-5">
        <a href="#top" aria-label="Digidreams Cafe & Space — beranda" onClick={closeMenu}>
          <img src="/images/logo-light.png" alt="Digidreams Cafe & Space" loading="eager" decoding="sync" width="180" height="36" className="h-7 w-auto" />
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="transition-colors hover:text-[#1664FE]" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a className="hidden text-sm text-stone-600 transition-colors hover:text-[#1664FE] sm:inline-flex" href={SITE_CONFIG.links.registerMember} target="_blank" rel="noopener noreferrer">
            Sign In
          </a>
          <a className="button-primary px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm" href="#menu">Pesan</a>
          <button
            type="button"
            className="rounded-lg p-2 text-stone-700 hover:bg-stone-100 md:hidden"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Navigasi mobile" className="border-b border-stone-200 bg-[#FAF9F6] px-5 pb-5 pt-2 shadow-sm md:hidden">
<div className="mx-auto flex max-w-[1160px] flex-col">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="border-b border-stone-100 py-3 text-sm text-stone-700">
                {link.label}
              </a>
            ))}
            <a href={SITE_CONFIG.links.registerMember} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="py-3 text-sm text-stone-600">Sign In</a>
          </div>
        </nav>
      )}
    </header>
  );
}
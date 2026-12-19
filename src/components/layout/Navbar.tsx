import { useEffect, useState } from 'react';
import { ArrowRight, Menu, ShoppingBag, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Ruang & Fasilitas', href: '#ruang' },
  { label: '17 Meja', href: '#meja' },
  { label: 'Layanan & Member', href: '#layanan' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Lokasi', href: '#lokasi' },
] as const;

export function Navbar() {
  const { totalQty, badgePopKey, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const denom = doc.scrollHeight - doc.clientHeight;
      if (denom <= 0) return;
      setScrollPct(Math.min(100, Math.max(0, (doc.scrollTop / denom) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[3px] bg-volt transition-[width] duration-75 ease-linear"
        style={{ width: `${scrollPct}%` }}
      />

      <header className="pointer-events-none fixed left-0 right-0 top-3 z-50 px-3 sm:px-5">
        <nav
          aria-label="Navigasi Utama"
          className="pointer-events-auto mx-auto flex max-w-[1160px] items-center justify-between gap-3 rounded-full border border-obsidian/15 bg-white/95 px-4 py-2.5 shadow-[0_14px_32px_-12px_rgba(10,15,30,0.24)] backdrop-blur-md sm:px-6"
        >
          <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="Beranda Digidreams">
            <img src="/images/logo-light.png" alt="Digidreams Cafe & Space" className="h-7 w-auto sm:h-8" />
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 lg:flex">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-brand">
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={SITE_CONFIG.links.registerMember}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-brand sm:inline-flex"
            >
              Member
            </a>
            <a
              href="#menu"
              className="hidden items-center gap-1.5 rounded-full border border-obsidian/20 bg-cream px-4 py-2 text-sm font-semibold text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-white sm:inline-flex"
            >
              <span>Pesan Menu</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={openCart}
              aria-label="Buka keranjang pesanan"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 bg-cream text-obsidian transition-colors hover:border-brand hover:bg-brand-light hover:text-brand"
            >
              <ShoppingBag className="h-4 w-4" />
              <span
                key={badgePopKey}
                className={`tabular-nums absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold ${
                  totalQty > 0 ? 'bg-volt text-obsidian ring-2 ring-obsidian' : 'bg-obsidian text-white'
                } ${badgePopKey > 0 ? 'cart-pop' : ''}`}
              >
                {totalQty}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu navigasi"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 bg-cream text-obsidian lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="pointer-events-auto mx-auto mt-2 max-w-[1160px] rounded-2xl border-2 border-obsidian bg-white p-4 shadow-[6px_6px_0_#0A0F1E] lg:hidden">
            <div className="grid gap-1 text-sm font-medium text-slate-700">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 hover:bg-cream hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex gap-2 border-t border-slate-200 pt-3">
              <a
                href={SITE_CONFIG.links.registerMember}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full border border-obsidian/20 bg-cream py-2 text-center text-xs font-semibold text-obsidian"
              >
                Daftar Member
              </a>
              <a
                href={SITE_CONFIG.links.waGeneral}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full bg-brand py-2 text-center text-xs font-semibold text-white"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

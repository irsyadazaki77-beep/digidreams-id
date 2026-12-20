import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useCart } from '../../context/CartContext';
import { OperationalStrip } from './OperationalStrip';

const NAV_LINKS = [
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'ruang', label: 'Ruang', href: '#ruang' },
  { id: 'meja', label: '17 Meja', href: '#meja' },
  { id: 'member', label: 'Member', href: '#member' },
  { id: 'layanan', label: 'Layanan', href: '#layanan' },
  { id: 'lokasi', label: 'Lokasi', href: '#lokasi' },
] as const;

export function Navbar() {
  const { totalQty, badgePopKey, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const top = doc.scrollTop;
      const denom = doc.scrollHeight - doc.clientHeight;
      setScrolled(top > 12);
      if (denom > 0) {
        setScrollPct(Math.min(100, Math.max(0, (top / denom) * 100)));
      }

      // Accurate viewport-relative scrollspy (triggers when section enters upper-middle reading zone)
      const probe = Math.max(160, Math.round(window.innerHeight * 0.36));
      let current = '';
      if (top + window.innerHeight >= doc.scrollHeight - 48) {
        current = NAV_LINKS[NAV_LINKS.length - 1].id;
      } else {
        for (const item of NAV_LINKS) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= probe) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b border-obsidian/10 bg-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <OperationalStrip />
      <nav
        aria-label="Navigasi Utama"
        className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5"
      >
        <a href="#top" className="flex shrink-0 items-center" aria-label="Beranda Digidreams">
          <img
            src="/images/logo-light.png"
            alt="Digidreams Cafe & Space"
            width={136}
            height={32}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="block h-7 w-auto shrink-0 sm:h-8"
          />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-brand-light font-semibold text-brand'
                    : 'font-medium text-slate-600 hover:bg-cream hover:text-obsidian'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_CONFIG.operational.banner.mode === 'renovation' ? SITE_CONFIG.operational.banner.renovationWaUrl : '#meja'}
            target={SITE_CONFIG.operational.banner.mode === 'renovation' ? '_blank' : undefined}
            rel={SITE_CONFIG.operational.banner.mode === 'renovation' ? 'noopener noreferrer' : undefined}
            className="hidden items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-dark sm:inline-flex"
          >
            <span className={`h-2 w-2 rounded-full ${SITE_CONFIG.operational.banner.mode === 'renovation' ? 'bg-amber-300' : 'bg-volt'}`} />
            <span>{SITE_CONFIG.operational.banner.mode === 'renovation' ? 'Info Buka Kembali' : 'Pilih 17 Meja'}</span>
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label={totalQty > 0 ? `Buka keranjang (${totalQty} item)` : 'Buka keranjang pesanan'}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/12 bg-cream text-obsidian transition-colors hover:border-brand hover:bg-brand-light hover:text-brand"
          >
            <ShoppingBag className="h-4 w-4" />
            {totalQty > 0 && (
              <span
                key={badgePopKey}
                className={`tabular-nums absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-volt px-1 text-[11px] font-bold text-obsidian ring-2 ring-white ${
                  badgePopKey > 0 ? 'cart-pop' : ''
                }`}
              >
                {totalQty}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu navigasi"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/12 bg-cream text-obsidian lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Subtle scroll progress bar tucked along the bottom border of the sticky header */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-brand transition-[width] duration-75 ease-linear"
        style={{ width: `${scrollPct}%` }}
      />

      {mobileOpen && (
        <div className="border-t border-obsidian/10 bg-white px-5 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="grid gap-1 text-sm font-medium text-slate-700">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 transition-colors ${
                    isActive ? 'bg-brand-light font-semibold text-brand' : 'hover:bg-cream hover:text-obsidian'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
            <a
              href={SITE_CONFIG.operational.banner.mode === 'renovation' ? SITE_CONFIG.operational.banner.renovationWaUrl : '#meja'}
              target={SITE_CONFIG.operational.banner.mode === 'renovation' ? '_blank' : undefined}
              rel={SITE_CONFIG.operational.banner.mode === 'renovation' ? 'noopener noreferrer' : undefined}
              onClick={() => setMobileOpen(false)}
              className="flex-1 rounded-full bg-brand py-2.5 text-center text-xs font-semibold text-white"
            >
              {SITE_CONFIG.operational.banner.mode === 'renovation' ? 'Info Buka Kembali' : 'Pilih 17 Meja'}
            </a>
            <a
              href={SITE_CONFIG.links.waGeneral}
              target="_blank"
              rel="noreferrer"
              className="flex-1 rounded-full border border-obsidian/15 bg-cream py-2.5 text-center text-xs font-semibold text-obsidian"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

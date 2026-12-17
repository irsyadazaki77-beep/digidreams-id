import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X, ArrowUpRight, MapPin, Volume2, VolumeX } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useCafeAmbience } from '../../hooks/useCafeAmbience';
import { useRoute } from '../../hooks/useRoute';
import { SITE_CONFIG } from '../../data/siteConfig';
import { navigateToHub, resolveHashNavigation } from '../../utils/hubNavigation';
import { EditorialButton } from '../ui/EditorialButton';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isPlaying, toggle: toggleAmbience } = useCafeAmbience();
  const currentRoute = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const val = mobileOpen ? 'hidden' : '';
    document.body.style.overflow = val;
    document.documentElement.style.overflow = val;
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileOpen]);

  const logoSrc = theme === 'day' ? '/images/logo-light.png' : '/images/logo-dark.png';

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 pb-2 pointer-events-none bg-gradient-to-b from-[var(--bg-canvas)] via-[var(--bg-canvas)]/75 to-transparent">
        <div
          className={`pointer-events-auto max-w-[1220px] mx-auto px-4 sm:px-6 h-[62px] rounded-full flex items-center justify-between gap-3 transition-shadow duration-200 ${
            scrolled
              ? 'bg-[var(--bg-elevated)]/82 backdrop-blur-xl border border-[var(--border-strong)] shadow-[0_14px_40px_rgba(11,23,46,0.12)]'
              : 'bg-[var(--bg-elevated)]/70 backdrop-blur-md border border-[var(--border-hairline)] shadow-[0_6px_24px_rgba(11,23,46,0.05)]'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToHub({ route: '/' });
            }}
            className="flex items-center gap-2.5 shrink-0 group pl-1"
          >
            <img
              src={logoSrc}
              alt={SITE_CONFIG.brand.fullName}
              className="h-6 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <span className="hidden lg:inline-block pl-2.5 border-l border-[var(--border-hairline)] font-mono text-[9.5px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
              {SITE_CONFIG.brand.subTag}
            </span>
          </a>

          {/* Desktop Navigation — Clean Top-Level Page Links */}
          <nav
            aria-label="Navigasi halaman utama"
            className="hidden md:flex items-center gap-1 lg:gap-1.5 text-[12.5px] lg:text-[13px] font-medium text-[var(--ink-secondary)]"
          >
            {SITE_CONFIG.navPrimary.map((item) => {
              const isActive = currentRoute === item.href;
              const target = resolveHashNavigation(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    if (target) {
                      e.preventDefault();
                      navigateToHub(target);
                    }
                  }}
                  className={`relative px-3 py-1.5 rounded-full whitespace-nowrap ${
                    isActive
                      ? 'text-[var(--accent-primary)] font-semibold'
                      : 'hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[var(--accent-soft)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Cafe Ambience Rain Sound Toggle */}
            <motion.button
              type="button"
              onClick={toggleAmbience}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              title={isPlaying ? 'Matikan suara suasana hujan kafe' : 'Nyalakan suara suasana hujan kafe'}
              aria-label="Toggle suara suasana kafe"
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 border rounded-full transition-colors cursor-pointer ${
                isPlaying
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {isPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-wider">
                {isPlaying ? 'Suara On' : 'Suara'}
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              aria-label="Toggle tema siang atau malam"
              title={theme === 'day' ? 'Mode 02:00 Navy' : 'Mode Daylight'}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border-hairline)] rounded-full bg-[var(--bg-surface)]/70 hover:border-[var(--accent-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="inline-flex"
              >
                {theme === 'day' ? (
                  <Moon className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                )}
              </motion.span>
              <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-wider">
                {theme === 'day' ? '02:00' : 'Day'}
              </span>
            </motion.button>

            <EditorialButton
              variant="brand"
              href="/menu"
              onClick={(e) => {
                e.preventDefault();
                navigateToHub({ route: '/menu' });
              }}
              className="!px-4 !py-2 !text-[12.5px]"
            >
              Pesan Menu
            </EditorialButton>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Buka menu navigasi"
              className="md:hidden inline-flex items-center justify-center p-2 border border-[var(--border-hairline)] rounded-full bg-[var(--bg-surface)] text-[var(--ink-primary)] cursor-pointer"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="fixed inset-0 z-50 bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex flex-col overflow-y-auto"
          >
            <div className="px-5 h-[68px] flex items-center justify-between border-b border-[var(--border-hairline)]">
              <img src={logoSrc} alt={SITE_CONFIG.brand.fullName} className="h-7 w-auto" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleAmbience}
                  className="p-2 border border-[var(--border-hairline)] rounded-full"
                  aria-label="Toggle ambience"
                >
                  {isPlaying ? <Volume2 className="w-4 h-4 text-[var(--accent-primary)]" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Tutup menu"
                  className="p-2 border border-[var(--border-hairline)] rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-6 flex-1">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--accent-primary)] mb-3">
                  NAVIGASI UTAMA
                </div>
                <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {SITE_CONFIG.navPrimary.map((item, idx) => {
                    const isActive = currentRoute === item.href;
                    const target = resolveHashNavigation(item.href);
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (target) {
                            e.preventDefault();
                            navigateToHub(target);
                          }
                        }}
                        className={`flex items-center justify-between py-3.5 font-serif text-2xl ${
                          isActive ? 'text-[var(--accent-primary)]' : ''
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-[var(--ink-muted)]">0{idx + 1}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)] mb-3">
                  EKSPLORASI &amp; EKOSISTEM
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SITE_CONFIG.navExplore.map((sub) => {
                    const isExternal = 'external' in sub && sub.external;
                    const target = !isExternal ? resolveHashNavigation(sub.href) : null;
                    return (
                      <a
                        key={sub.label}
                        href={sub.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (target) {
                            e.preventDefault();
                            navigateToHub(target);
                          }
                        }}
                        className="px-3.5 py-2.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-elevated)] rounded-2xl flex items-center justify-between"
                      >
                        <span>{sub.label}</span>
                        {isExternal && <ArrowUpRight className="w-3 h-3" />}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 space-y-2.5">
                <EditorialButton
                  variant="brand"
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigateToHub({ route: '/menu' });
                  }}
                  className="w-full"
                >
                  Pesan Menu &amp; Racik
                </EditorialButton>
                <EditorialButton
                  variant="outline"
                  href={SITE_CONFIG.links.waReserveTable}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  Reservasi via WhatsApp
                </EditorialButton>
                <a
                  href={SITE_CONFIG.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-mono text-[var(--ink-secondary)]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  Buka Google Maps Digidreams
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

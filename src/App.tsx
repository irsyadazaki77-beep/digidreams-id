import { useEffect } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useRoute } from './hooks/useRoute';
import { navigateToHub, type PageRoute } from './utils/hubNavigation';
import { RevealImmediateContext } from './context/revealStore';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { StatusBar } from './components/layout/StatusBar';
import { Navbar } from './components/layout/Navbar';
import { ContactFooter } from './components/layout/ContactFooter';
import { HeroSection } from './components/sections/HeroSection';
import { IntentRouter } from './components/sections/IntentRouter';
import { SpaceExperienceHub } from './components/sections/SpaceExperienceHub';
import { MenuBoard } from './components/sections/MenuBoard';
import { EcosystemHub } from './components/sections/EcosystemHub';
import { TestimonialsWall } from './components/sections/TestimonialsWall';
import { FaqAccordion } from './components/sections/FaqAccordion';
import { ClosingCta } from './components/sections/ClosingCta';

const ROUTE_BREADCRUMBS: Record<Exclude<PageRoute, '/'>, string> = {
  '/meja': 'Meja & Ruang (Denah Demo)',
  '/menu': 'Menu Lengkap & Racik',
  '/ekosistem': 'Ekosistem & Membership',
  '/info': 'Ulasan, FAQ & Lokasi',
};

export default function App() {
  const route = useRoute();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <ScrollProgressBar />
      <StatusBar />
      <Navbar />

      <main className="flex-1">
        <motion.div
          key={route}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {route !== '/' && (
            <div className="bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-2.5">
              <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => navigateToHub({ route: '/' })}
                  className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] font-medium cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Kembali ke Beranda</span>
                </button>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Beranda / <strong className="text-[var(--ink-primary)]">{ROUTE_BREADCRUMBS[route]}</strong>
                </span>
              </div>
            </div>
          )}

          {route === '/' && (
            <>
              <HeroSection />
              <IntentRouter />
              <ClosingCta />
            </>
          )}

          {route !== '/' && (
            <RevealImmediateContext.Provider value={true}>
              {route === '/meja' && <SpaceExperienceHub />}

              {route === '/menu' && <MenuBoard />}

              {route === '/ekosistem' && <EcosystemHub />}

              {route === '/info' && (
                <>
                  <TestimonialsWall />
                  <FaqAccordion />
                </>
              )}
            </RevealImmediateContext.Provider>
          )}
        </motion.div>
      </main>

      <ContactFooter />
    </div>
  );
}

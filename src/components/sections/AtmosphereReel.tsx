import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react';
import {
  ATMOSPHERE_SPECS,
  ATMOSPHERE_STORIES,
  STORY_CATEGORIES,
  type StoryCategory,
} from '../../data/stories';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { EditorialButton } from '../ui/EditorialButton';
import { Reveal } from '../ui/Reveal';

export function AtmosphereReel() {
  const [category, setCategory] = useState<StoryCategory>('Pilihan Utama');
  const [activeId, setActiveId] = useState<string>(ATMOSPHERE_STORIES[0].id);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPausedHover, setIsPausedHover] = useState(false);

  const visibleStories = useMemo(() => {
    if (category === 'Pilihan Utama') return ATMOSPHERE_STORIES;
    return ATMOSPHERE_STORIES.filter((s) => s.category === category);
  }, [category]);

  const activeIndex = Math.max(
    0,
    visibleStories.findIndex((s) => s.id === activeId)
  );
  const activeStory = visibleStories[activeIndex] ?? visibleStories[0] ?? ATMOSPHERE_STORIES[0];

  const handlePrevStory = () => {
    const prevIdx = (activeIndex - 1 + visibleStories.length) % visibleStories.length;
    setActiveId(visibleStories[prevIdx].id);
  };

  const handleNextStory = () => {
    const nextIdx = (activeIndex + 1) % visibleStories.length;
    setActiveId(visibleStories[nextIdx].id);
  };

  useEffect(() => {
    if (!autoPlay || isPausedHover || visibleStories.length <= 1) return;
    const timer = window.setInterval(() => {
      const idx = visibleStories.findIndex((s) => s.id === activeId);
      const nextIdx = (Math.max(0, idx) + 1) % visibleStories.length;
      setActiveId(visibleStories[nextIdx].id);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoPlay, isPausedHover, visibleStories, activeId]);

  return (
    <section
      id="atmosphere"
      className="bg-[#060E1E] text-[#F4F7FB] border-b border-white/10 py-16 md:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <SectionHeader
            dark
            kicker="VIDEO & FOTO SUASANA ASLI"
            title={
              <>
                Eksplor Suasana &amp; <em className="text-[#3B82FF]">Sudut Favoritmu.</em>
              </>
            }
            description="Rasakan langsung atmosfer kerja dan nongkrong di Digidreams — dari vibes nugas malam penuh fokus hingga outdoor syahdu di bawah langit Sukoharjo."
            rightSlot={
              <EditorialButton
                variant="outline"
                href={SITE_CONFIG.links.gallery}
                target="_blank"
                rel="noopener noreferrer"
                className="!border-white/25 !text-[#F4F7FB] hover:!bg-white/10 !text-xs"
              >
                Eksplor 20+ Galeri Foto &amp; Video <ArrowUpRight className="w-3.5 h-3.5" />
              </EditorialButton>
            }
          />
        </Reveal>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {STORY_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  const first =
                    cat === 'Pilihan Utama'
                      ? ATMOSPHERE_STORIES[0]
                      : ATMOSPHERE_STORIES.find((s) => s.category === cat);
                  if (first) setActiveId(first.id);
                }}
                className={`px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1664FE] border-[#1664FE] text-white shadow-lg'
                    : 'bg-white/5 border-white/15 text-[#9FB3D4] hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Spotlight Stage */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch mb-6">
          {/* Main Media Stage */}
          <div
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') handlePrevStory();
              if (e.key === 'ArrowRight') handleNextStory();
            }}
            onMouseEnter={() => setIsPausedHover(true)}
            onMouseLeave={() => setIsPausedHover(false)}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-white/15 bg-[#0B172E] min-h-[300px] sm:min-h-[380px] shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82FF]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.id}
                initial={{
                  opacity: 0.35,
                  scale: 1.04,
                  clipPath: 'inset(6% 0% 6% 0% round 24px)',
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  clipPath: 'inset(0% 0% 0% 0% round 24px)',
                }}
                exit={{ opacity: 0.3, scale: 0.98 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={activeStory.thumbnailUrl}
                  alt={activeStory.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060E1E] via-[#060E1E]/25 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 h-full p-5 flex flex-col justify-between">
              <div className="space-y-3">
                {/* Reel Story Progress Bar Segments */}
                <div className="flex items-center gap-1.5" aria-label="Progres story suasana">
                  {visibleStories.map((story, idx) => {
                    const isPast = idx < activeIndex;
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => setActiveId(story.id)}
                        aria-label={`Putar story ${story.title}`}
                        className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden cursor-pointer"
                      >
                        {isPast ? (
                          <span className="block h-full w-full bg-[#3B82FF]" />
                        ) : isCurrent ? (
                          autoPlay && !isPausedHover ? (
                            <motion.span
                              key={`progress-${activeStory.id}-playing`}
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 5.5, ease: 'linear' }}
                              className="block h-full bg-[#3B82FF]"
                            />
                          ) : (
                            <span className="block h-full w-1/2 bg-[#3B82FF]/65" />
                          )
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#060E1E]/80 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-wider text-[#34D399]">
                    ● {activeStory.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAutoPlay((v) => !v)}
                      aria-label={autoPlay ? 'Jeda putar otomatis' : 'Putar otomatis'}
                      className="p-1.5 rounded-full bg-[#060E1E]/80 border border-white/15 text-white/85 hover:text-white cursor-pointer"
                    >
                      {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={handlePrevStory}
                      aria-label="Story sebelumnya"
                      className="p-1.5 rounded-full bg-[#060E1E]/80 border border-white/15 text-white/85 hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextStory}
                      aria-label="Story berikutnya"
                      className="p-1.5 rounded-full bg-[#060E1E]/80 border border-white/15 text-white/85 hover:text-white cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#3B82FF] mb-1">
                  {activeStory.spotLabel}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-white">
                  {activeStory.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Right Editorial Info & Specs */}
          <div className="lg:col-span-5 border border-white/15 bg-[#0B172E]/85 backdrop-blur-xl rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#3B82FF] mb-2">
                STORY {activeStory.index} / 06
              </div>
              <h3 className="text-xl font-bold text-[#F4F7FB] mb-3">{activeStory.title}</h3>
              <p className="text-sm leading-relaxed text-[#C5D3EB] mb-6">
                {activeStory.description}
              </p>

              {/* 4 Monospace Specs */}
              <div className="grid grid-cols-2 gap-3 border-y border-white/10 py-4 mb-6">
                {ATMOSPHERE_SPECS.map((spec) => (
                  <div key={spec.label}>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4]">
                      {spec.label}
                    </div>
                    <div className="font-mono text-xs sm:text-sm font-semibold text-[#F4F7FB] mt-0.5">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <EditorialButton
                variant="brand"
                href={SITE_CONFIG.links.waReserveTable}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 !text-xs"
              >
                <MessageCircle className="w-4 h-4" /> Reservasi via WA
              </EditorialButton>
              <EditorialButton
                variant="outline"
                href={SITE_CONFIG.links.gallery}
                target="_blank"
                rel="noopener noreferrer"
                className="!border-white/25 !text-[#F4F7FB] hover:!bg-white/10 !text-xs"
              >
                <Play className="w-3.5 h-3.5" /> Tonton Penuh
              </EditorialButton>
            </div>
          </div>
        </div>

        {/* 6 Filmstrip Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {visibleStories.map((story) => {
            const isSelected = story.id === activeStory.id;
            return (
              <motion.button
                key={story.id}
                type="button"
                onClick={() => setActiveId(story.id)}
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className={`group text-left border rounded-2xl overflow-hidden transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#1664FE] ring-2 ring-[#1664FE]/50 bg-[#112242]'
                    : 'border-white/15 bg-[#0B172E] hover:border-white/35'
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={story.thumbnailUrl}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 bg-[#060E1E]/85 font-mono text-[9.5px] rounded-full">
                    {story.duration}
                  </span>
                </div>
                <div className="p-2.5">
                  <div className="font-mono text-[9.5px] text-[#3B82FF]">{story.index}</div>
                  <div className="text-xs font-medium text-[#F4F7FB] line-clamp-2 mt-0.5 leading-snug">
                    {story.title}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

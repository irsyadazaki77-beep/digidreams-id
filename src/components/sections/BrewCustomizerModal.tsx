import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Flame,
  Plus,
  RotateCcw,
  Snowflake,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BREW_ADDONS,
  BREW_ICE_LEVELS,
  BREW_SIZES,
  BREW_SUGAR_LEVELS,
  BREW_TEMPS,
  getDrinkVisualPalette,
  type BrewAddOn,
  type MenuItem,
} from '../../data/menu';
import { RollingNumber } from '../ui/RollingNumber';
import { AnimatedHeight } from '../ui/AnimatedHeight';
import { CraftCupVisualizer } from './CraftCupVisualizer';

export interface BrewCustomConfig {
  size: 'regular' | 'large';
  temp: 'iced' | 'hot';
  iceLevel: 'normal-ice' | 'less-ice' | 'extra-ice';
  sugarLevel: 'normal-sugar' | 'less-sugar' | 'no-sugar';
  addOns: BrewAddOn['id'][];
  note: string;
}

export interface CustomizedCartItemPayload {
  cartKey: string;
  replaceCartKey?: string;
  baseId: string;
  displayName: string;
  customSummary: string;
  unitPrice: number;
  customConfig: BrewCustomConfig;
}

interface BrewCustomizerModalProps {
  item: MenuItem | null;
  initialEdit?: { cartKey: string; config: BrewCustomConfig } | null;
  onClose: () => void;
  onConfirm: (payload: CustomizedCartItemPayload) => void;
}

function formatIdr(val: number) {
  return `Rp ${val.toLocaleString('id-ID')}`;
}

export function BrewCustomizerModal({
  item,
  initialEdit,
  onClose,
  onConfirm,
}: BrewCustomizerModalProps) {
  return (
    <AnimatePresence>
      {item && (
        <BrewCustomizerBody
          key={`${item.id}::${initialEdit?.cartKey ?? 'new'}`}
          item={item}
          initialEdit={initialEdit}
          onClose={onClose}
          onConfirm={onConfirm}
        />
      )}
    </AnimatePresence>
  );
}

interface BrewCustomizerBodyProps {
  item: MenuItem;
  initialEdit?: { cartKey: string; config: BrewCustomConfig } | null;
  onClose: () => void;
  onConfirm: (payload: CustomizedCartItemPayload) => void;
}

function BrewCustomizerBody({
  item,
  initialEdit,
  onClose,
  onConfirm,
}: BrewCustomizerBodyProps) {
  const isFruitSoda = item.id === 'peach-splash' || item.id === 'mango-splash';
  const [size, setSize] = useState<'regular' | 'large'>(initialEdit?.config.size ?? 'regular');
  const [temp, setTemp] = useState<'iced' | 'hot'>(initialEdit?.config.temp ?? 'iced');
  const [iceLevel, setIceLevel] = useState<'normal-ice' | 'less-ice' | 'extra-ice'>(
    initialEdit?.config.iceLevel ?? 'normal-ice'
  );
  const [sugarLevel, setSugarLevel] = useState<'normal-sugar' | 'less-sugar' | 'no-sugar'>(
    initialEdit?.config.sugarLevel ?? 'normal-sugar'
  );
  const [selectedAddOns, setSelectedAddOns] = useState<BrewAddOn['id'][]>(
    initialEdit?.config.addOns ?? []
  );
  const [brewStage, setBrewStage] = useState<'idle' | 'brewing' | 'ready'>('idle');
  const [swirlTick, setSwirlTick] = useState(0);
  const [baristaNote, setBaristaNote] = useState(initialEdit?.config.note ?? '');
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const brewTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && brewStage === 'idle') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [brewStage, onClose]);

  useEffect(() => {
    return () => {
      brewTimersRef.current.forEach((id) => window.clearTimeout(id));
      brewTimersRef.current = [];
    };
  }, []);

  const handleResetRecipe = () => {
    if (brewStage !== 'idle') return;
    setSize('regular');
    setTemp('iced');
    setIceLevel('normal-ice');
    setSugarLevel('normal-sugar');
    setSelectedAddOns([]);
    setBaristaNote('');
    setSwirlTick((t) => t + 1);
  };

  const toggleAddOn = (id: BrewAddOn['id']) => {
    if (brewStage !== 'idle') return;
    setSwirlTick((t) => t + 1);
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addOnObjects = useMemo(
    () => BREW_ADDONS.filter((a) => selectedAddOns.includes(a.id)),
    [selectedAddOns]
  );

  const sizeObj = useMemo(
    () => BREW_SIZES.find((s) => s.id === size) ?? BREW_SIZES[0],
    [size]
  );

  const addOnTotal = useMemo(
    () => addOnObjects.reduce((sum, a) => sum + a.price, 0),
    [addOnObjects]
  );

  const sizeDelta = sizeObj.priceDelta;
  const unitPrice = (item?.price ?? 0) + sizeDelta + addOnTotal;
  const palette = useMemo(
    () => getDrinkVisualPalette(item?.id ?? 'butterscotch-legit'),
    [item?.id]
  );

  const hasEspresso = selectedAddOns.includes('espresso');
  const hasOat = selectedAddOns.includes('oat');
  const hasFoam = selectedAddOns.includes('foam') || item?.id === 'butterscotch-legit';
  const hasDrizzle = selectedAddOns.includes('drizzle') || item?.id === 'caramel-macchiato';
  const hasCoworking = selectedAddOns.includes('coworking-pass');
  const recipeTags = useMemo(() => {
    const sizeLabel = size === 'large' ? 'Large' : 'Reguler';
    const tLabel = temp === 'iced' ? 'Iced' : 'Hot';
    const iLabel =
      temp === 'iced'
        ? BREW_ICE_LEVELS.find((x) => x.id === iceLevel)?.label ?? 'Es Normal'
        : null;
    const sLabel = BREW_SUGAR_LEVELS.find((x) => x.id === sugarLevel)?.label ?? 'Manis Normal';
    const noteTrim = baristaNote.trim();
    return [
      sizeLabel,
      tLabel,
      iLabel,
      sLabel,
      ...addOnObjects.map((a) => a.shortLabel),
      noteTrim ? `Catatan: ${noteTrim}` : null,
    ].filter((x): x is string => Boolean(x));
  }, [size, temp, iceLevel, sugarLevel, addOnObjects, baristaNote]);

  const iceCubeCount = temp === 'hot' ? 0 : iceLevel === 'less-ice' ? 2 : iceLevel === 'normal-ice' ? 4 : 6;

  const handleStartBrew = () => {
    if (!item || brewStage !== 'idle') return;
    setBrewStage('brewing');

    const t1 = window.setTimeout(() => {
      setBrewStage('ready');
      const sizeLabel = size === 'large' ? 'Large' : 'Reguler';
      const tempLabel = temp === 'iced' ? 'Iced' : 'Hot';
      const iceShort =
        temp === 'hot'
          ? null
          : BREW_ICE_LEVELS.find((x) => x.id === iceLevel)?.label ?? 'Es Normal';
      const sugarShort =
        BREW_SUGAR_LEVELS.find((x) => x.id === sugarLevel)?.label ?? 'Manis Normal';
      const addOnText = addOnObjects.map((a) => a.shortLabel);
      const noteTrim = baristaNote.trim();
      const summaryParts = [
        sizeLabel,
        tempLabel,
        iceShort,
        sugarShort,
        ...addOnText,
        noteTrim ? `Catatan: ${noteTrim}` : null,
      ].filter((x): x is string => Boolean(x));

      const sortedAddOnIds = [...selectedAddOns].sort().join(',');
      const cartKey = `${item.id}::${size}::${temp}::${temp === 'hot' ? 'none' : iceLevel}::${sugarLevel}::${sortedAddOnIds}::${noteTrim.toLowerCase()}`;

      const t2 = window.setTimeout(() => {
        onConfirm({
          cartKey,
          replaceCartKey: initialEdit?.cartKey,
          baseId: item.id,
          displayName: `${item.name} (${tempLabel}${size === 'large' ? ' • Large' : ''})`,
          customSummary: summaryParts.join(' • '),
          unitPrice,
          customConfig: {
            size,
            temp,
            iceLevel,
            sugarLevel,
            addOns: [...selectedAddOns],
            note: noteTrim,
          },
        });
        onClose();
      }, 360);
      brewTimersRef.current.push(t2);
    }, 850);
    brewTimersRef.current.push(t1);
  };

  return (
        <motion.div
          key="brew-customizer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#060E1E]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => {
            if (brewStage === 'idle') onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="brew-customizer-title"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0B172E] text-[#F4F7FB] shadow-[0_32px_90px_rgba(0,0,0,0.65)] focus:outline-none"
          >
            {/* Top Bar */}
            <div className="shrink-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-[#0B172E]/95 backdrop-blur-xl border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl overflow-hidden bg-[#071124] border border-[#3B82FF]/40 shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#3B82FF] font-semibold">
                    {initialEdit ? 'EDIT RACIKAN MINUMAN' : 'RACIK MINUMANMU'}
                  </div>
                  <h3 id="brew-customizer-title" className="font-serif text-lg sm:text-xl leading-tight text-white">
                    {item.name}
                  </h3>
                  {item.flavorTag && (
                    <div className="text-[11px] text-[#9FB3D4] mt-0.5">{item.flavorTag}</div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetRecipe}
                  disabled={brewStage !== 'idle'}
                  title="Reset racikan ke bawaan"
                  aria-label="Reset racikan"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-[11px] text-[#C5D3EB] hover:text-white transition-colors cursor-pointer disabled:opacity-40"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={brewStage !== 'idle'}
                  aria-label="Tutup racik kopi"
                  className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main 2-Column Scrollable Body */}
            <div className="flex-1 overflow-y-auto flex flex-col md:grid md:grid-cols-12 gap-5 sm:gap-6 p-4 sm:p-7">
              {/* LEFT: Studio Drink Stage & Recipe */}
              <div className="shrink-0 md:col-span-5 flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-[#071124] to-[#050C1A] p-4 sm:p-5 relative overflow-hidden">
                {/* Subtle Editorial Lighting Behind Cup */}
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at 50% 42%, ${palette.accentGlow}, transparent 68%)`,
                  }}
                  className="pointer-events-none absolute inset-0"
                />

                <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 font-mono text-[10px] uppercase tracking-wider text-[#E2ECFF]">
                    {palette.moodBadge}
                  </span>
                  {hasCoworking && (
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="px-2.5 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 font-mono text-[10px] font-bold text-[#34D399]"
                    >
                      +8J PASS
                    </motion.span>
                  )}
                </div>

                <div className="relative z-10 my-1">
                  <CraftCupVisualizer
                    itemId={item.id}
                    size={size}
                    temp={temp}
                    sugarLevel={sugarLevel}
                    iceCubeCount={iceCubeCount}
                    hasEspresso={hasEspresso}
                    hasOat={hasOat}
                    hasFoam={hasFoam}
                    hasDrizzle={hasDrizzle}
                    brewStage={brewStage}
                    swirlTick={swirlTick}
                    palette={palette}
                  />
                </div>

                {/* Live Recipe Summary */}
                <div className="relative z-10 pt-4 border-t border-white/10">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#3B82FF] mb-2">
                    RINCIAN RACIKANMU
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {recipeTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 font-mono text-[10px] text-[#E2ECFF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#9FB3D4] leading-relaxed">
                    {brewStage === 'brewing'
                      ? 'Menyiapkan komposisi pesananmu...'
                      : brewStage === 'ready'
                        ? 'Selesai diracik dan siap masuk pesanan.'
                        : 'Atur suhu, es, gula, atau tambahan sesuai seleramu.'}
                  </p>
                </div>
              </div>

              {/* RIGHT: Customizer Controls & Add-Ons */}
              <div className="shrink-0 md:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {/* 1. Ukuran Cup */}
                  <div>
                    <div className="text-xs font-semibold text-[#C5D3EB] mb-2">
                      1. Ukuran Cup
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {BREW_SIZES.map((opt) => {
                        const active = size === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setSize(opt.id);
                              setSwirlTick((t) => t + 1);
                            }}
                            className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? 'border-[#3B82FF] bg-[#1664FE] text-white shadow-md'
                                : 'border-white/12 bg-white/5 text-[#C5D3EB] hover:bg-white/10'
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span className={`font-mono text-[11px] ${active ? 'text-white/90' : 'text-[#34D399]'}`}>
                              {opt.priceDelta > 0 ? `+${formatIdr(opt.priceDelta).replace('Rp ', '')}` : 'Std'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Suhu */}
                  <div>
                    <div className="text-xs font-semibold text-[#C5D3EB] mb-2">
                      2. Pilih Penyajian
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {BREW_TEMPS.map((opt) => {
                        const active = temp === opt.id;
                        const disabledHot = isFruitSoda && opt.id === 'hot';
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={disabledHot}
                            title={disabledHot ? 'Menu Fruit Soda disajikan khusus dingin' : undefined}
                            onClick={() => {
                              if (disabledHot) return;
                              setTemp(opt.id);
                              setSwirlTick((t) => t + 1);
                            }}
                            className={`flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                              disabledHot
                                ? 'border-white/5 bg-white/[0.02] text-white/30 cursor-not-allowed'
                                : active
                                  ? 'border-[#3B82FF] bg-[#1664FE] text-white shadow-md cursor-pointer'
                                  : 'border-white/12 bg-white/5 text-[#C5D3EB] hover:bg-white/10 cursor-pointer'
                            }`}
                          >
                            {opt.id === 'iced' ? (
                              <Snowflake className="w-3.5 h-3.5" />
                            ) : (
                              <Flame className="w-3.5 h-3.5" />
                            )}
                            <span>{disabledHot ? 'Khusus Dingin' : opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Family-Style Height-Animated Ice & Sugar Controls */}
                  <AnimatedHeight>
                    <div className={`grid gap-4 ${temp === 'iced' ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
                      <AnimatePresence initial={false}>
                        {temp === 'iced' && (
                          <motion.div
                            key="ice-controls"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className="text-xs font-semibold text-[#C5D3EB] mb-2">
                              3. Takaran Es
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {BREW_ICE_LEVELS.map((opt) => {
                                const active = iceLevel === opt.id;
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => {
                                      setIceLevel(opt.id);
                                      setSwirlTick((t) => t + 1);
                                    }}
                                    className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-all active:scale-[0.96] cursor-pointer ${
                                      active
                                        ? 'border-[#3B82FF] bg-[#3B82FF]/20 text-white'
                                        : 'border-white/12 bg-white/5 text-[#9FB3D4] hover:text-white'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div>
                        <div className="text-xs font-semibold text-[#C5D3EB] mb-2">
                          {temp === 'iced' ? '4. Takaran Gula' : '3. Takaran Gula'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {BREW_SUGAR_LEVELS.map((opt) => {
                            const active = sugarLevel === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setSugarLevel(opt.id);
                                  setSwirlTick((t) => t + 1);
                                }}
                                className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-all active:scale-[0.96] cursor-pointer ${
                                  active
                                    ? 'border-[#3B82FF] bg-[#3B82FF]/20 text-white'
                                    : 'border-white/12 bg-white/5 text-[#9FB3D4] hover:text-white'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </AnimatedHeight>

                  {/* 4. Add-Ons Multi Select */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#C5D3EB]">
                        {temp === 'iced' ? '5. Tambah Add-on (Opsional)' : '4. Tambah Add-on (Opsional)'}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#34D399]">
                        {selectedAddOns.length} dipilih
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2">
                      {BREW_ADDONS.map((addon) => {
                        const checked = selectedAddOns.includes(addon.id);
                        return (
                          <motion.button
                            key={addon.id}
                            type="button"
                            whileHover={{ scale: 1.015 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => toggleAddOn(addon.id)}
                            className={`flex items-center justify-between gap-2 p-3 rounded-2xl border text-left transition-colors cursor-pointer ${
                              checked
                                ? 'border-[#34D399]/70 bg-[#10B981]/15 text-white'
                                : 'border-white/10 bg-white/5 text-[#C5D3EB] hover:border-white/25'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold leading-snug">{addon.label}</div>
                              <div className="text-[11px] text-[#9FB3D4] mt-0.5">
                                {addon.tag}
                              </div>
                            </div>
                            <div className="shrink-0 flex items-center gap-2">
                              <span className="font-mono text-[11px] font-bold text-[#34D399]">
                                +{formatIdr(addon.price).replace('Rp ', '')}
                              </span>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                                  checked
                                    ? 'bg-[#10B981] border-[#10B981] text-[#060E1E]'
                                    : 'border-white/25 text-white/60'
                                }`}
                              >
                                {checked ? (
                                  <Check className="w-3 h-3 stroke-[3]" />
                                ) : (
                                  <Plus className="w-3 h-3" />
                                )}
                              </span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Quick Barista Notes */}
                  <div className="pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="barista-note-input"
                        className="text-xs font-semibold text-[#C5D3EB]"
                      >
                        Catatan Barista (Opsional)
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {['Gula dipisah', 'Es sedikit', 'Tanpa sedotan'].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setBaristaNote(preset)}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] border transition-colors cursor-pointer ${
                              baristaNote === preset
                                ? 'border-[#3B82FF] bg-[#3B82FF]/20 text-white'
                                : 'border-white/12 bg-white/5 text-[#9FB3D4] hover:text-white'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>
                    <input
                      id="barista-note-input"
                      type="text"
                      maxLength={60}
                      value={baristaNote}
                      onChange={(e) => setBaristaNote(e.target.value)}
                      placeholder="Contoh: kopi agak bold, sedotan terpisah..."
                      className="w-full px-3.5 py-2 rounded-xl border border-white/15 bg-[#071022] text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#3B82FF] transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Confirm / Brew CTA Footer (Always visible without scrolling) */}
            <div className="shrink-0 z-20 px-5 sm:px-7 py-3.5 bg-[#091326]/95 backdrop-blur-xl border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-[#9FB3D4]">
                  Total Harga Racikan
                </div>
                <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
                  <RollingNumber
                    value={unitPrice}
                    className="font-mono text-xl sm:text-2xl font-bold text-white"
                  />
                  {sizeDelta > 0 && (
                    <span className="font-mono text-[11px] text-[#9FB3D4] whitespace-nowrap">
                      (Large +{formatIdr(sizeDelta)})
                    </span>
                  )}
                  {addOnTotal > 0 && (
                    <span className="font-mono text-[11px] text-[#34D399] whitespace-nowrap">
                      (add-on +{formatIdr(addOnTotal)})
                    </span>
                  )}
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={brewStage === 'idle' ? { scale: 1.03, y: -1 } : undefined}
                whileTap={brewStage === 'idle' ? { scale: 0.96 } : undefined}
                onClick={handleStartBrew}
                disabled={brewStage !== 'idle'}
                className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1664FE] hover:bg-[#3B82FF] text-white text-sm font-semibold shadow-lg shadow-[#1664FE]/30 transition-colors cursor-pointer disabled:cursor-wait"
              >
                {brewStage === 'brewing' && (
                  <motion.span
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.85, ease: 'easeInOut' }}
                    className="absolute inset-y-0 left-0 bg-[#10B981]/50"
                  />
                )}
                <Sparkles className="relative z-10 w-4 h-4" />
                <span className="relative z-10">
                  {brewStage === 'idle'
                    ? initialEdit
                      ? 'Simpan Perubahan Racikan'
                      : 'Racik & Masukkan Paket'
                    : brewStage === 'brewing'
                      ? 'Sedang Diracik Barista...'
                      : 'Masuk Paket! ✓'}
                </span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
  );
}

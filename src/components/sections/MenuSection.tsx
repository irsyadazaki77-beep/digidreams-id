import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Coffee, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { COMBO_DEALS, MENU_ITEMS, type ComboDeal, type MenuItem } from '../../data/menu';
import { SITE_CONFIG } from '../../data/siteConfig';
import { formatRp, useCart } from '../../context/CartContext';
import { ArchBackdrop } from '../ui/ArchBackdrop';
import { StickmanBarista, StickmanConfused } from '../ui/StickmanPoses';

type MenuMode = 'items' | 'combos' | 'coworking';
type SubFilter = 'all' | 'bestseller' | 'coffee' | 'non-coffee' | 'food-snack';

/** Split-photo dual thumbnails showing BOTH items inside each combo (Baymard F&B standard) */
const COMBO_DUAL_IMAGES: Record<string, [string, string]> = {
  'kombo-favorit': ['/images/menu/butterscotch-legit.webp', '/images/menu/mix-platter.webp'],
  'kombo-kenyang': ['/images/menu/nasi-ayam-katsu.webp', '/images/menu/salted-caramel.webp'],
  'kombo-begadang': ['/images/spot-glow.jpg', '/images/menu/kopi-susu-aren.webp'],
};

const SUB_FILTERS: { id: SubFilter; label: string }[] = [
  { id: 'all', label: 'Semua (15)' },
  { id: 'bestseller', label: 'Best Seller' },
  { id: 'coffee', label: 'Kopi' },
  { id: 'non-coffee', label: 'Non-Kopi' },
  { id: 'food-snack', label: 'Makanan & Camilan' },
];

export function MenuSection() {
  const { items: cartItems, addItem, openVariantPrompt, openDrinkPrompt } = useCart();
  const [mode, setMode] = useState<MenuMode>('items');
  const [subFilter, setSubFilter] = useState<SubFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Allow Opsi A segment cards to jump straight to 'combos' or 'coworking' tab
  useEffect(() => {
    const handler = (e: Event) => {
      const nextMode = (e as CustomEvent<MenuMode>).detail;
      if (nextMode === 'items' || nextMode === 'combos' || nextMode === 'coworking') {
        setMode(nextMode);
      }
    };
    window.addEventListener('digidreams:switch-menu-tab', handler);
    return () => window.removeEventListener('digidreams:switch-menu-tab', handler);
  }, []);

  const regularItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category !== 'coworking'),
    [],
  );

  const coworkingPackages = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === 'coworking'),
    [],
  );

  const cartQtyById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of cartItems) {
      map[c.id] = (map[c.id] ?? 0) + c.qty;
    }
    return map;
  }, [cartItems]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return regularItems.filter((item) => {
      const matchCategory =
        subFilter === 'all'
          ? true
          : subFilter === 'bestseller'
            ? Boolean(item.isBestSeller || item.isHot)
            : subFilter === 'food-snack'
              ? item.category === 'food' || item.category === 'snack'
              : item.category === subFilter;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.flavorTag?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [regularItems, subFilter, searchQuery]);

  const handleAddMenu = (item: MenuItem) => {
    if (item.category === 'coffee' || item.category === 'non-coffee') {
      openDrinkPrompt({
        id: item.id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
        flavorTag: item.flavorTag,
        category: item.category,
      });
      return;
    }
    if (item.variants && item.variants.length > 0) {
      openVariantPrompt({ id: item.id, name: item.name, price: item.price, variants: item.variants });
    } else {
      addItem(item.id, item.name, item.price);
    }
  };

  const handleAddCombo = (combo: ComboDeal) => {
    if (combo.variants && combo.variants.length > 0) {
      openVariantPrompt({
        id: combo.id,
        name: combo.name,
        price: combo.promoPrice,
        variants: combo.variants,
      });
    } else {
      addItem(combo.id, combo.name, combo.promoPrice);
    }
  };

  return (
    <section id="menu" className="digidreams-canvas canvas-glow-blue-tr py-11 sm:py-14">
      <ArchBackdrop numeral="01" stamp="BREW SPEC · 09:00–02:00 WIB" crosshairs={false} doodle="coffee-ring" />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5">
        <div data-reveal="" className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
              01 — Menu &amp; Paket
            </span>
            <h2 className="font-display mt-2.5 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
              Menu Pilihan Teman Lembur
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-slate-700">
              Dari kopi favorit Digizens sampai paket meja kerja mulai Rp 8.000. Atur suhu, gula, atau add-on langsung sebelum kirim pesanan via WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-7 lg:flex lg:flex-col lg:items-end lg:justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-obsidian/10 bg-white px-4 py-2.5 text-xs shadow-xs sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="font-bold text-obsidian">17 Meja · 4 Zona</span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-700">WiFi {SITE_CONFIG.operational.wifiSpeed}</span>
                <span className="hidden text-slate-300 sm:inline">|</span>
                <span className="hidden text-slate-700 sm:inline">QRIS · VA · Debit · Cash</span>
              </div>
              <a
                href={SITE_CONFIG.links.liveTables}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-brand hover:underline"
              >
                <span>Cek Live Meja</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Unified 3-Mode Bar */}
        <div className="mt-6 flex flex-col gap-3 border-b border-obsidian/12 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="inline-flex rounded-full border border-obsidian/12 bg-sand p-1"
            role="tablist"
            aria-label="Kategori utama menu"
          >
            {(
              [
                ['items', 'Menu Kopi & Makanan'],
                ['combos', `Kombo Hemat (${COMBO_DEALS.length})`],
                ['coworking', `Paket Meja Kerja (${coworkingPackages.length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={mode === id}
                onClick={() => setMode(id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:px-5 sm:text-sm ${
                  mode === id
                    ? 'bg-obsidian text-white shadow-xs'
                    : 'text-slate-700 hover:text-obsidian'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
              Susun Pesanan → Kirim ke WA Kasir
            </span>
            <a
              href={SITE_CONFIG.links.products}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian transition-colors hover:text-brand"
            >
              <span>Lihat 60+ Menu</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* TAB 1: Menu Kopi & Makanan (Keep-Alive CSS hidden/block prevents gray image flash) */}
        <div className={mode === 'items' ? 'tab-fade-in block' : 'hidden'}>
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {SUB_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSubFilter(f.id)}
                  className={`btn-press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                    subFilter === f.id
                      ? 'border-brand bg-brand text-white shadow-xs'
                      : 'border-obsidian/12 bg-white text-slate-700 hover:border-brand/50 hover:text-obsidian'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kopi, matcha, katsu..."
                aria-label="Cari menu Digidreams"
                className="w-full rounded-full border border-obsidian/12 bg-white py-1.5 pl-9 pr-8 text-xs font-medium text-obsidian placeholder:text-slate-400 shadow-2xs transition-colors focus:border-brand focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-cream hover:text-obsidian"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredItems.length === 0 && (
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-obsidian/10 bg-white px-5 py-8 text-center">
              <StickmanConfused className="h-20 w-20" />
              <p className="mt-2 text-sm font-semibold text-obsidian">Menu "{searchQuery}" tidak ditemukan di kategori ini.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSubFilter('all');
                }}
                className="btn-press mt-3 inline-flex items-center rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-dark"
              >
                Tampilkan Semua Menu
              </button>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {filteredItems.map((item) => {
              const isDrink = item.category === 'coffee' || item.category === 'non-coffee';
              const hasVariants = Boolean(item.variants && item.variants.length > 0);
              const isHighlighted = Boolean(item.isBestSeller || item.isHot);
              return (
                <article
                  key={item.id}
                  className="card-clean group flex flex-col justify-between overflow-hidden rounded-2xl bg-white"
                >
                  <div>
                    <div className="relative aspect-square overflow-hidden border-b border-obsidian/8 bg-sand/60">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="eager"
                        decoding="async"
                        className="coffee-card-img h-full w-full object-cover"
                      onError={(e) => { e.currentTarget.src = '/images/spot-coffee.jpg'; }}
                      />
                      {/* Subtle contrast edge for bright-background drinks like Peach Splash */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-obsidian/15 to-transparent"
                      />
                      {(item.note || item.isBestSeller) && (
                        <span
                          className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-xs ${
                            isHighlighted ? 'bg-volt text-obsidian' : 'bg-obsidian/90 text-white'
                          }`}
                        >
                          {item.note || 'Best Seller'}
                        </span>
                      )}
                      {(cartQtyById[item.id] ?? 0) > 0 && (
                        <span className="tabular-nums absolute right-2.5 top-2.5 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                          {cartQtyById[item.id]}× di keranjang
                        </span>
                      )}
                    </div>
                    <div className="p-3.5">
                      <div className="flex items-start justify-between gap-1.5">
                        <h3 className="text-sm font-bold leading-snug text-obsidian">{item.name}</h3>
                        {hasVariants && (
                          <span className="shrink-0 rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand">
                            {item.variants!.length} varian
                          </span>
                        )}
                      </div>
                      {item.flavorTag && (
                        <p className="mt-1 text-[11px] font-semibold text-brand">{item.flavorTag}</p>
                      )}
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-obsidian/8 bg-cream/35 px-3.5 py-2.5">
                    <span className="tabular-nums text-sm font-extrabold text-obsidian">{item.priceLabel}</span>
                    {isDrink ? (
                      <button
                        type="button"
                        onClick={() => handleAddMenu(item)}
                        aria-label={`Atur rasa dan tambah ${item.name} ke keranjang`}
                        className="btn-press relative z-10 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-brand-dark"
                      >
                        <SlidersHorizontal className="h-3 w-3" />
                        <span>Atur</span>
                      </button>
                    ) : hasVariants ? (
                      <button
                        type="button"
                        onClick={() => handleAddMenu(item)}
                        aria-label={`Pilih varian ${item.name}`}
                        className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-brand-dark"
                      >
                        <span>Pilih</span>
                        <Plus className="h-3 w-3" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddMenu(item)}
                        aria-label={`Tambah ${item.name} ke keranjang`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}

            {/* 16th Card: Fills orphan slot on 4-col grid when showing all 15 items */}
            {subFilter === 'all' && !searchQuery.trim() && (
              <a
                href={SITE_CONFIG.links.products}
                target="_blank"
                rel="noreferrer"
                className="card-clean group flex flex-col justify-between rounded-2xl bg-obsidian p-5 text-white"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/30 text-volt">
                      <Coffee className="h-5 w-5" />
                    </span>
                    <StickmanBarista className="-mr-1 -mt-1 h-14 w-14 shrink-0" />
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-volt">
                    Katalog Lengkap
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-extrabold uppercase leading-tight text-white">
                    Masih Ada 45+ Menu Lainnya
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    Cek semua pilihan kopi manual brew, non-kopi, makanan berat, sampai camilan di katalog resmi Digidreams.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-volt group-hover:underline">
                  <span>Buka Katalog 60+ Menu</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            )}
          </div>
        </div>

        {/* TAB 2: Combo Deals Grid (Keep-Alive CSS hidden/block) */}
        <div className={mode === 'combos' ? 'tab-fade-in mt-5 grid gap-4 md:grid-cols-3' : 'hidden'}>
          {COMBO_DEALS.map((combo) => {
            const [imgA, imgB] = COMBO_DUAL_IMAGES[combo.id] ?? [
              '/images/menu/butterscotch-legit.webp',
              '/images/menu/mix-platter.webp',
            ];
            return (
              <article
                key={combo.id}
                className="card-clean flex flex-col justify-between overflow-hidden rounded-2xl bg-white"
              >
                <div>
                  <div className="relative grid aspect-[16/10] grid-cols-2 gap-0.5 overflow-hidden border-b border-obsidian/8 bg-obsidian">
                    <img
                      src={imgA}
                      alt={`${combo.name} - item 1`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                      onError={(e) => { e.currentTarget.src = '/images/spot-community.jpg'; }}
                    />
                    <img
                      src={imgB}
                      alt={`${combo.name} - item 2`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-obsidian text-xs font-extrabold text-volt shadow-md"
                    >
                      +
                    </span>
                    <span className="absolute left-3 top-3 rounded-full bg-volt px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-obsidian shadow-xs">
                      {combo.savingsLabel}
                    </span>
                    {(cartQtyById[combo.id] ?? 0) > 0 && (
                      <span className="tabular-nums absolute right-3 top-3 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                        {cartQtyById[combo.id]}× di keranjang
                      </span>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand">{combo.badge}</p>
                    <h3 className="mt-1 text-base font-bold text-obsidian">{combo.name}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">{combo.itemsDescription}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-obsidian/8 bg-cream/45 px-4 py-3.5 sm:px-5">
                  <div>
                    <span className="tabular-nums text-xs text-slate-500 line-through">
                      {formatRp(combo.originalPrice)}
                    </span>
                    <p className="tabular-nums text-base font-extrabold text-obsidian">
                      {formatRp(combo.promoPrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddCombo(combo)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* TAB 3: Coworking Packages Grid (Keep-Alive CSS hidden/block) */}
        <div className={mode === 'coworking' ? 'tab-fade-in mt-5 space-y-4' : 'hidden'}>
          <div className="rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-xs leading-5 text-slate-700 shadow-xs">
            <strong className="font-bold text-obsidian">Bedanya dengan beli kopi biasa:</strong> Beli kopi/makanan saja sudah bisa duduk &amp; pakai WiFi/colokan. Paket Meja Kerja cocok kalau kamu ingin duduk lebih lama tanpa wajib pesan menu tambahan (Paket Pelajar berlaku untuk pelajar &amp; mahasiswa).
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {coworkingPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="card-clean flex flex-col justify-between overflow-hidden rounded-2xl bg-white"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-obsidian/8 bg-sand/60">
                    <img
                      src={pkg.imageUrl}
                      alt={pkg.name}
                      loading="eager"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-300 hover:scale-105 ${
                        pkg.id === 'paket-starter' ? 'object-right' : 'object-center'
                      }`}
                    />
                    {pkg.note && (
                      <span className="absolute left-3 top-3 rounded-full bg-volt px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-obsidian shadow-xs">
                        {pkg.note}
                      </span>
                    )}
                    {(cartQtyById[pkg.id] ?? 0) > 0 && (
                      <span className="tabular-nums absolute right-3 top-3 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                        {cartQtyById[pkg.id]}× di keranjang
                      </span>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="text-base font-bold text-obsidian">{pkg.name}</h3>
                    {pkg.flavorTag && (
                      <p className="mt-1 text-[11px] font-bold text-brand">{pkg.flavorTag}</p>
                    )}
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">{pkg.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-obsidian/8 bg-cream/45 px-4 py-3.5 sm:px-5">
                  <span className="tabular-nums text-lg font-extrabold text-obsidian">{pkg.priceLabel}</span>
                  <button
                    type="button"
                    onClick={() => handleAddMenu(pkg)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Pilih Paket</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

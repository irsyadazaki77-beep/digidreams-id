import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Plus, SlidersHorizontal } from 'lucide-react';
import { COMBO_DEALS, MENU_ITEMS, type ComboDeal, type MenuItem } from '../../data/menu';
import { SITE_CONFIG } from '../../data/siteConfig';
import { formatRp, useCart } from '../../context/CartContext';

type MenuMode = 'items' | 'combos' | 'coworking';
type SubFilter = 'all' | 'bestseller' | 'coffee' | 'non-coffee' | 'food-snack';

/** Split-photo dual thumbnails showing BOTH items inside each combo (Baymard F&B standard) */
const COMBO_DUAL_IMAGES: Record<string, [string, string]> = {
  'kombo-favorit': ['/images/menu/butterscotch-legit.webp', '/images/menu/mix-platter.webp'],
  'kombo-kenyang': ['/images/menu/nasi-ayam-katsu.webp', '/images/menu/salted-caramel.webp'],
  'kombo-begadang': ['/images/spot-night.jpg', '/images/menu/kopi-susu-aren.jpg'],
};

const SUB_FILTERS: { id: SubFilter; label: string }[] = [
  { id: 'all', label: 'Semua (15)' },
  { id: 'bestseller', label: 'Best Seller' },
  { id: 'coffee', label: 'Kopi' },
  { id: 'non-coffee', label: 'Non-Kopi' },
  { id: 'food-snack', label: 'Makanan & Camilan' },
];

export function MenuSection() {
  const { addItem, openVariantPrompt, openDrinkPrompt } = useCart();
  const [mode, setMode] = useState<MenuMode>('items');
  const [subFilter, setSubFilter] = useState<SubFilter>('all');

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

  const filteredItems = useMemo(() => {
    return regularItems.filter((item) => {
      if (subFilter === 'all') return true;
      if (subFilter === 'bestseller') return Boolean(item.isBestSeller || item.isHot);
      if (subFilter === 'food-snack') return item.category === 'food' || item.category === 'snack';
      return item.category === subFilter;
    });
  }, [regularItems, subFilter]);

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
    <section id="menu" className="bg-cream py-16 sm:py-22">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-volt px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-obsidian">
              01 — Menu &amp; Paket
            </span>
            <h2 className="font-display mt-3 text-4xl font-extrabold uppercase leading-[0.95] text-obsidian sm:text-5xl">
              Menu Pilihan Teman Lembur
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              Dari kopi favorit Digizens sampai paket meja kerja mulai Rp 8.000. Atur suhu, gula, atau add-on langsung sebelum kirim pesanan via WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-7 lg:flex lg:flex-col lg:items-end lg:justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-obsidian/15 bg-white px-4 py-3 text-xs shadow-[3px_3px_0_rgba(10,15,30,0.08)] sm:px-5">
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
        <div className="mt-8 flex flex-col gap-4 border-b border-obsidian/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="inline-flex rounded-full border border-obsidian/20 bg-sand p-1"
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
                    ? 'bg-obsidian text-white shadow-sm'
                    : 'text-slate-700 hover:text-obsidian'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <a
            href={SITE_CONFIG.links.products}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian transition-colors hover:text-brand"
          >
            <span>Lihat 60+ Menu Lengkap</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Sub-filters for Menu Kopi & Makanan */}
        {mode === 'items' && (
          <div className="mt-5 flex flex-wrap gap-2">
            {SUB_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSubFilter(f.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-all ${
                  subFilter === f.id
                    ? 'border-obsidian bg-brand text-white shadow-[2px_2px_0_#0A0F1E]'
                    : 'border-obsidian/15 bg-white text-slate-700 hover:border-obsidian hover:text-obsidian'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {/* Menu Items Grid */}
        {mode === 'items' && (
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {filteredItems.map((item) => {
              const isDrink = item.category === 'coffee' || item.category === 'non-coffee';
              const isHighlighted = Boolean(item.isBestSeller || item.isHot);
              return (
                <article
                  key={item.id}
                  className="card-tactile group flex flex-col justify-between overflow-hidden rounded-2xl bg-white"
                >
                  <div>
                    <div className="relative aspect-square overflow-hidden border-b border-obsidian/10 bg-sand/50">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {(item.note || item.isBestSeller) && (
                        <span
                          className={`absolute left-2.5 top-2.5 rounded-full border border-obsidian px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#0A0F1E] ${
                            isHighlighted ? 'bg-volt text-obsidian' : 'bg-obsidian text-white'
                          }`}
                        >
                          {item.note || 'Best Seller'}
                        </span>
                      )}
                    </div>
                    <div className="p-3.5 sm:p-4">
                      <div className="flex items-start justify-between gap-1.5">
                        <h3 className="text-sm font-bold leading-snug text-obsidian">{item.name}</h3>
                        {item.variants && item.variants.length > 0 && (
                          <span className="shrink-0 rounded-full border border-brand/25 bg-brand-light px-2 py-0.5 text-[10px] font-bold text-brand">
                            {item.variants.length} varian
                          </span>
                        )}
                      </div>
                      {item.flavorTag && (
                        <p className="mt-1 text-[11px] font-semibold text-brand">{item.flavorTag}</p>
                      )}
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-obsidian/10 bg-cream/40 px-3.5 py-3 sm:px-4">
                    <span className="tabular-nums text-sm font-extrabold text-obsidian">{item.priceLabel}</span>
                    {isDrink ? (
                      <button
                        type="button"
                        onClick={() => handleAddMenu(item)}
                        aria-label={`Atur rasa dan tambah ${item.name} ke keranjang`}
                        className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors hover:bg-obsidian"
                      >
                        <SlidersHorizontal className="h-3 w-3" />
                        <span>Atur</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddMenu(item)}
                        aria-label={`Tambah ${item.name} ke keranjang`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white shadow-xs transition-all hover:scale-105 hover:bg-obsidian"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Combo Deals Grid (Dual Split-Photo Thumbnails showing BOTH items) */}
        {mode === 'combos' && (
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {COMBO_DEALS.map((combo) => {
              const [imgA, imgB] = COMBO_DUAL_IMAGES[combo.id] ?? [
                '/images/menu/butterscotch-legit.webp',
                '/images/menu/mix-platter.webp',
              ];
              return (
                <article
                  key={combo.id}
                  className="card-tactile flex flex-col justify-between overflow-hidden rounded-2xl bg-white"
                >
                  <div>
                    <div className="relative grid aspect-[16/10] grid-cols-2 gap-0.5 overflow-hidden border-b border-obsidian/10 bg-obsidian">
                      <img
                        src={imgA}
                        alt={`${combo.name} - item 1`}
                        loading="eager"
                        decoding="async"
                        className={`h-full w-full object-cover transition-transform duration-300 hover:scale-105 ${combo.id === 'kombo-begadang' ? 'object-right' : 'object-center'}`}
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
                      <span className="absolute left-3 top-3 rounded-full border border-obsidian bg-volt px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-obsidian shadow-[2px_2px_0_#0A0F1E]">
                        {combo.savingsLabel}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand">{combo.badge}</p>
                      <h3 className="mt-1 text-base font-bold text-obsidian">{combo.name}</h3>
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">{combo.itemsDescription}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-obsidian/10 bg-cream/50 px-5 py-4">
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
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-obsidian"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Tambah</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Coworking Packages Grid */}
        {mode === 'coworking' && (
          <div className="mt-7 space-y-5">
            <div className="rounded-2xl border border-obsidian/15 bg-white px-4 py-3.5 text-xs leading-5 text-slate-700 shadow-[3px_3px_0_rgba(10,15,30,0.08)]">
              <strong className="font-bold text-obsidian">Bedanya dengan beli kopi biasa:</strong> Beli kopi/makanan saja sudah bisa duduk &amp; pakai WiFi/colokan. Paket Meja Kerja cocok kalau kamu ingin duduk lebih lama tanpa wajib pesan menu tambahan (Paket Pelajar berlaku untuk pelajar &amp; mahasiswa).
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {coworkingPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="card-tactile flex flex-col justify-between overflow-hidden rounded-2xl bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-obsidian/10 bg-sand/50">
                      <img
                        src={pkg.imageUrl}
                        alt={pkg.name}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      {pkg.note && (
                        <span className="absolute left-3 top-3 rounded-full border border-obsidian bg-volt px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-obsidian shadow-[2px_2px_0_#0A0F1E]">
                          {pkg.note}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-obsidian">{pkg.name}</h3>
                      {pkg.flavorTag && (
                        <p className="mt-1 text-[11px] font-bold text-brand">{pkg.flavorTag}</p>
                      )}
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">{pkg.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-obsidian/10 bg-cream/50 px-5 py-4">
                    <span className="tabular-nums text-lg font-extrabold text-obsidian">{pkg.priceLabel}</span>
                    <button
                      type="button"
                      onClick={() => handleAddMenu(pkg)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Pilih Paket</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

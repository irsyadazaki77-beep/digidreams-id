import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Check, MessageCircle, X } from 'lucide-react';
import {
  BREW_ADDONS,
  BREW_ICE_LEVELS,
  BREW_SIZES,
  BREW_SUGAR_LEVELS,
  BREW_TEMPS,
  type BrewAddOn,
} from '../../data/menu';
import { formatRp, useCart } from '../../context/CartContext';

const ACTIVE_PILL = 'border-brand bg-brand text-white shadow-xs';
const INACTIVE_PILL = 'border-slate-200 bg-white text-slate-700 hover:border-brand/50 hover:text-obsidian';

export function CartOverlay() {
  const {
    items,
    totalQty,
    totalAmount,
    isCartOpen,
    variantPrompt,
    drinkPrompt,
    toastMessage,
    orderNote,
    setOrderNote,
    waCheckoutUrl,
    addItem,
    increment,
    decrement,
    clearCart,
    openCart,
    closeCart,
    closeVariantPrompt,
    closeDrinkPrompt,
  } = useCart();

  // Drink Customizer local state (Fore Coffee / Baymard standard)
  const [sizeId, setSizeId] = useState<(typeof BREW_SIZES)[number]['id']>('regular');
  const [tempId, setTempId] = useState<(typeof BREW_TEMPS)[number]['id']>('iced');
  const [iceId, setIceId] = useState<(typeof BREW_ICE_LEVELS)[number]['id']>('normal-ice');
  const [sugarId, setSugarId] = useState<(typeof BREW_SUGAR_LEVELS)[number]['id']>('normal-sugar');
  const [addonIds, setAddonIds] = useState<BrewAddOn['id'][]>([]);

  const hasOpenModal = isCartOpen || Boolean(drinkPrompt) || Boolean(variantPrompt);

  // Lock background scroll & support Escape key to close any open modal
  useEffect(() => {
    if (!hasOpenModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (drinkPrompt) closeDrinkPrompt();
      else if (variantPrompt) closeVariantPrompt();
      else if (isCartOpen) closeCart();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [hasOpenModal, drinkPrompt, variantPrompt, isCartOpen, closeDrinkPrompt, closeVariantPrompt, closeCart]);

  useEffect(() => {
    if (drinkPrompt) {
      setSizeId('regular');
      setTempId('iced');
      setIceId('normal-ice');
      setSugarId('normal-sugar');
      setAddonIds([]);
    }
  }, [drinkPrompt]);

  const toggleAddon = (id: BrewAddOn['id']) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const availableAddons = useMemo(() => {
    if (!drinkPrompt) return [];
    return drinkPrompt.category === 'non-coffee'
      ? BREW_ADDONS.filter((a) => a.id !== 'espresso')
      : BREW_ADDONS;
  }, [drinkPrompt]);

  const customDrinkPrice = useMemo(() => {
    if (!drinkPrompt) return 0;
    const sizeDelta = BREW_SIZES.find((s) => s.id === sizeId)?.priceDelta ?? 0;
    const addonsDelta = addonIds.reduce((sum, id) => {
      const found = BREW_ADDONS.find((a) => a.id === id);
      return sum + (found?.price ?? 0);
    }, 0);
    return drinkPrompt.price + sizeDelta + addonsDelta;
  }, [drinkPrompt, sizeId, addonIds]);

  const handleConfirmDrink = () => {
    if (!drinkPrompt) return;
    const sizeLabel = sizeId === 'large' ? 'Large' : 'Reguler';
    const tempLabel = tempId === 'iced' ? 'Iced' : 'Hot';
    const iceLabel = tempId === 'iced' ? BREW_ICE_LEVELS.find((i) => i.id === iceId)?.label : null;
    const sugarLabel = BREW_SUGAR_LEVELS.find((sg) => sg.id === sugarId)?.label ?? 'Manis Normal';
    const addonLabels = addonIds
      .map((id) => BREW_ADDONS.find((a) => a.id === id)?.shortLabel)
      .filter((x): x is string => Boolean(x));

    const parts = [
      tempLabel,
      sizeLabel,
      iceLabel,
      sugarLabel,
      ...addonLabels,
    ].filter((x): x is string => Boolean(x));

    addItem(drinkPrompt.id, drinkPrompt.name, customDrinkPrice, parts.join(' · '));
    closeDrinkPrompt();
  };

  const isEmpty = items.length === 0;
  const [isBarMinimized, setIsBarMinimized] = useState(false);

  return (
    <>
      {/* Floating Bottom WhatsApp Cart Bar (with Minimize toggle so footer is never blocked) */}
      {totalQty > 0 && (
        <div className="pointer-events-none fixed bottom-3 left-0 right-0 z-40 px-4">
          {isBarMinimized ? (
            <div className="mx-auto flex max-w-[1160px] justify-end">
              <button
                type="button"
                onClick={() => setIsBarMinimized(false)}
                aria-label="Tampilkan bar keranjang"
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-obsidian/95 px-4 py-2 text-xs font-bold text-white shadow-2xl backdrop-blur-md transition-transform hover:-translate-y-0.5"
              >
                <span className="tabular-nums flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[11px] font-bold">
                  {totalQty}
                </span>
                <span className="tabular-nums">{formatRp(totalAmount)}</span>
                <ChevronUp className="h-3.5 w-3.5 text-volt" />
              </button>
            </div>
          ) : (
            <div className="pointer-events-auto mx-auto flex max-w-[760px] items-center justify-between gap-3 rounded-full border border-white/15 bg-obsidian/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md">
              <button type="button" onClick={openCart} className="flex items-center gap-3 text-left">
                <span className="tabular-nums flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                  {totalQty}
                </span>
                <div>
                  <p className="text-[11px] text-slate-400">Pre-order · Kirim WA Kasir</p>
                  <p className="tabular-nums text-sm font-bold text-white">{formatRp(totalAmount)}</p>
                </div>
              </button>
              <div className="relative z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsBarMinimized(true)}
                  aria-label="Lipat bar keranjang"
                  title="Lipat bar"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={openCart}
                  className="hidden rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 sm:inline-flex"
                >
                  Rincian
                </button>
                <a
                  href={waCheckoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-xs font-bold text-obsidian transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  <span>Pesan via WA</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div
          className="modal-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-obsidian/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCart();
          }}
        >
          <div className="modal-sheet-in w-full max-w-lg rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 id="cart-modal-title" className="font-display text-2xl font-extrabold uppercase text-obsidian">
                Keranjang Pesanan
              </h3>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Tutup keranjang"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="modal-scroll mt-4 max-h-[46vh] space-y-3 overflow-y-auto pr-1">
              {isEmpty ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  Keranjang masih kosong. Yuk pilih kopi atau paket meja dulu.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-obsidian">{item.name}</p>
                      {item.variant && <p className="mt-0.5 text-xs leading-4 text-slate-500">{item.variant}</p>}
                      <p className="tabular-nums mt-1 text-xs font-semibold text-brand">{formatRp(item.price)}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decrement(item.key)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 text-slate-700 hover:border-brand"
                      >
                        -
                      </button>
                      <span className="tabular-nums w-5 text-center text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => increment(item.key)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-dark"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-5 border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">Total Pesanan</span>
                <span className="tabular-nums text-lg font-extrabold text-obsidian">{formatRp(totalAmount)}</span>
              </div>
              {!isEmpty && (
                <div className="mt-3">
                  <label htmlFor="cart-order-note" className="block text-[11px] font-semibold text-slate-700">
                    Catatan Tambahan (Opsional)
                  </label>
                  <input
                    id="cart-order-note"
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Contoh: Atas nama Budi, datang jam 19.00, atau catatan khusus"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-brand focus:outline-none"
                  />
                </div>
              )}
              <p className="mt-2 text-[11px] leading-4 text-slate-500">
                Khusus dine-in &amp; takeaway. Pesanan dikirim ke WhatsApp untuk konfirmasi staf, lalu bayar langsung di kasir (QRIS · VA · Debit · Cash).
              </p>
              <div className="mt-4 flex gap-2.5">
                <button
                  type="button"
                  disabled={isEmpty}
                  onClick={clearCart}
                  className="rounded-full border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-300 hover:text-rose-600 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Kosongkan
                </button>
                <a
                  href={isEmpty ? undefined : waCheckoutUrl}
                  target={isEmpty ? undefined : '_blank'}
                  rel={isEmpty ? undefined : 'noreferrer'}
                  aria-disabled={isEmpty}
                  tabIndex={isEmpty ? -1 : undefined}
                  onClick={(e) => {
                    if (isEmpty) e.preventDefault();
                  }}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors ${
                    isEmpty ? 'pointer-events-none cursor-not-allowed opacity-45' : 'hover:bg-brand-dark'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Kirim Pesanan via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Drink Customizer Modal — Unified Active State System */}
      {drinkPrompt && (
        <div
          className="modal-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-obsidian/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drink-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrinkPrompt();
          }}
        >
          <div className="modal-sheet-in flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-5 pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={drinkPrompt.imageUrl}
                  alt={drinkPrompt.name}
                  className="h-14 w-14 rounded-2xl object-cover ring-1 ring-slate-200"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand">Atur Minuman</p>
                  <h3 id="drink-modal-title" className="font-display text-2xl font-extrabold uppercase leading-tight text-obsidian">
                    {drinkPrompt.name}
                  </h3>
                  {drinkPrompt.flavorTag && (
                    <p className="mt-0.5 text-[11px] text-slate-500">{drinkPrompt.flavorTag}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrinkPrompt}
                aria-label="Tutup pengaturan minuman"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="modal-scroll flex-1 space-y-4 overflow-y-auto p-5">
              {/* Suhu */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Pilih Suhu</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {BREW_TEMPS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTempId(t.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                        tempId === t.id ? ACTIVE_PILL : INACTIVE_PILL
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ukuran */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Ukuran Gelas</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {BREW_SIZES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSizeId(s.id)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                        sizeId === s.id ? ACTIVE_PILL : INACTIVE_PILL
                      }`}
                    >
                      <span>{s.label}</span>
                      <span className="tabular-nums opacity-85">
                        {s.priceDelta > 0 ? `+${formatRp(s.priceDelta)}` : 'Standar'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Es (hanya jika Iced) */}
              {tempId === 'iced' && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Takaran Es</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {BREW_ICE_LEVELS.map((ice) => (
                      <button
                        key={ice.id}
                        type="button"
                        onClick={() => setIceId(ice.id)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          iceId === ice.id ? ACTIVE_PILL : INACTIVE_PILL
                        }`}
                      >
                        {ice.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Level Gula */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Tingkat Manis</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {BREW_SUGAR_LEVELS.map((sg) => (
                    <button
                      key={sg.id}
                      type="button"
                      onClick={() => setSugarId(sg.id)}
                      className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${
                        sugarId === sg.id ? ACTIVE_PILL : INACTIVE_PILL
                      }`}
                    >
                      {sg.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons Opsional */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Tambahan (Opsional)</p>
                <div className="mt-2 space-y-2">
                  {availableAddons.map((addon) => {
                    const checked = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                          checked
                            ? 'border-brand bg-brand-light/50'
                            : 'border-slate-200 bg-white hover:border-brand/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-obsidian">{addon.label}</p>
                            <p className="text-[11px] text-slate-500">{addon.tag}</p>
                          </div>
                        </div>
                        <span className="tabular-nums shrink-0 text-xs font-bold text-brand">
                          +{formatRp(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 bg-cream/60 p-4">
              <button
                type="button"
                onClick={handleConfirmDrink}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark"
              >
                <span>Tambah ke Keranjang</span>
                <span>·</span>
                <span className="tabular-nums">{formatRp(customDrinkPrice)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Variant Picker Modal */}
      {variantPrompt && (
        <div
          className="modal-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-obsidian/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="variant-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeVariantPrompt();
          }}
        >
          <div className="modal-sheet-in w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Pilih Varian</p>
                <h3 id="variant-modal-title" className="font-display mt-1 text-2xl font-extrabold uppercase text-obsidian">
                  {variantPrompt.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeVariantPrompt}
                aria-label="Tutup pilihan varian"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2.5">
              {variantPrompt.variants.map((variant) => (
                <button
                  key={variant}
                  type="button"
                  onClick={() => {
                    addItem(variantPrompt.id, variantPrompt.name, variantPrompt.price, variant);
                    closeVariantPrompt();
                  }}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-obsidian transition-colors hover:border-brand hover:bg-brand-light/40"
                >
                  <span>{variant}</span>
                  <span className="tabular-nums text-xs font-bold text-brand">{formatRp(variantPrompt.price)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification (raised above floating cart bar to prevent overlap) */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-28 left-1/2 z-50 -translate-x-1/2 rounded-full bg-obsidian px-4 py-2 text-xs font-semibold text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}

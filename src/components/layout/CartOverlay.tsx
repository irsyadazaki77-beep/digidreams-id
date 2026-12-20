import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import {
  BREW_ADDONS,
  BREW_ICE_LEVELS,
  BREW_SIZES,
  BREW_SUGAR_LEVELS,
  BREW_TEMPS,
  type BrewAddOn,
} from '../../data/menu';
import { formatRp, useCart, type DrinkPromptItem } from '../../context/CartContext';
import { SITE_CONFIG } from '../../data/siteConfig';

const ACTIVE_PILL = 'border-brand bg-brand text-white shadow-xs';
const INACTIVE_PILL = 'border-slate-200 bg-white text-slate-700 hover:border-brand/50 hover:text-obsidian';
const MAX_NOTE_LENGTH = 240;

interface DrinkCustomizerContentProps {
  drinkPrompt: DrinkPromptItem;
  onAdd: (id: string, name: string, price: number, variant: string) => void;
  onClose: () => void;
}

function DrinkCustomizerContent({ drinkPrompt, onAdd, onClose }: DrinkCustomizerContentProps) {
  const [sizeId, setSizeId] = useState<(typeof BREW_SIZES)[number]['id']>('regular');
  const [tempId, setTempId] = useState<(typeof BREW_TEMPS)[number]['id']>('iced');
  const [iceId, setIceId] = useState<(typeof BREW_ICE_LEVELS)[number]['id']>('normal-ice');
  const [sugarId, setSugarId] = useState<(typeof BREW_SUGAR_LEVELS)[number]['id']>('normal-sugar');
  const [addonIds, setAddonIds] = useState<BrewAddOn['id'][]>([]);

  const toggleAddon = (id: BrewAddOn['id']) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const availableAddons = useMemo(
    () => (drinkPrompt.category === 'non-coffee' ? BREW_ADDONS.filter((a) => a.id !== 'espresso') : BREW_ADDONS),
    [drinkPrompt.category],
  );

  const customDrinkPrice = useMemo(() => {
    const sizeDelta = BREW_SIZES.find((s) => s.id === sizeId)?.priceDelta ?? 0;
    const addonsDelta = addonIds.reduce((sum, id) => {
      const found = BREW_ADDONS.find((a) => a.id === id);
      return sum + (found?.price ?? 0);
    }, 0);
    return drinkPrompt.price + sizeDelta + addonsDelta;
  }, [drinkPrompt.price, sizeId, addonIds]);

  const handleConfirmDrink = () => {
    const sizeLabel = sizeId === 'large' ? 'Large' : 'Reguler';
    const tempLabel = tempId === 'iced' ? 'Iced' : 'Hot';
    const iceLabel = tempId === 'iced' ? BREW_ICE_LEVELS.find((i) => i.id === iceId)?.label : null;
    const sugarLabel = BREW_SUGAR_LEVELS.find((sg) => sg.id === sugarId)?.label ?? 'Manis Normal';
    const addonLabels = addonIds
      .map((id) => BREW_ADDONS.find((a) => a.id === id)?.shortLabel)
      .filter((x): x is string => Boolean(x));

    const parts = [tempLabel, sizeLabel, iceLabel, sugarLabel, ...addonLabels].filter(
      (x): x is string => Boolean(x),
    );

    onAdd(drinkPrompt.id, drinkPrompt.name, customDrinkPrice, parts.join(' · '));
    onClose();
  };

  return (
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
          onClick={onClose}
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
                    checked ? 'border-brand bg-brand-light/50' : 'border-slate-200 bg-white hover:border-brand/40'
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
                  <span className="tabular-nums shrink-0 text-xs font-bold text-brand">+{formatRp(addon.price)}</span>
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
  );
}

export function CartOverlay() {
  const isRenovating = SITE_CONFIG.operational.banner.mode === 'renovation';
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

  const activeModalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const hasOpenModal = isCartOpen || Boolean(drinkPrompt) || Boolean(variantPrompt);

  // Lock background scroll, trap Tab focus, support Escape, and restore focus on close
  useEffect(() => {
    if (!hasOpenModal) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFirst = () => {
      const modal = activeModalRef.current;
      if (!modal) return;
      const focusables = modal.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      focusables[0]?.focus();
    };
    const raf = window.requestAnimationFrame(focusFirst);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (drinkPrompt) closeDrinkPrompt();
        else if (variantPrompt) closeVariantPrompt();
        else if (isCartOpen) closeCart();
        return;
      }

      if (e.key === 'Tab' && activeModalRef.current) {
        const focusables = Array.from(
          activeModalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [hasOpenModal, drinkPrompt, variantPrompt, isCartOpen, closeDrinkPrompt, closeVariantPrompt, closeCart]);

  const isEmpty = items.length === 0;

  return (
    <>
      {/* Floating Bottom WhatsApp Cart Bar */}
      {totalQty > 0 && (
        <div className="pointer-events-none fixed bottom-3 left-0 right-0 z-40 px-4">
          <div className="pointer-events-auto mx-auto flex max-w-[760px] items-center justify-between gap-2.5 rounded-full border border-white/15 bg-obsidian/95 px-3.5 py-2 text-white shadow-2xl backdrop-blur-md sm:gap-4 sm:px-4 sm:py-2.5">
            <button type="button" onClick={openCart} className="flex min-w-0 items-center gap-2.5 text-left sm:gap-3">
              <span className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                {totalQty}
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-slate-400">Total Pesanan</p>
                <p className="tabular-nums whitespace-nowrap text-xs font-bold text-white sm:text-sm">{formatRp(totalAmount)}</p>
              </div>
            </button>
            <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={openCart}
                className="rounded-full border border-white/25 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-white/15 sm:px-4 sm:py-2 sm:text-xs"
              >
                Rincian
              </button>
              <a
                href={isRenovating ? SITE_CONFIG.operational.banner.renovationWaUrl : waCheckoutUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-volt px-3.5 py-2 text-[11px] font-bold text-obsidian transition-transform hover:-translate-y-0.5 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <span>{isRenovating ? 'Info Buka' : 'Pesan WA'}</span>
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div
          ref={activeModalRef}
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
                        aria-label={`Kurangi jumlah ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 text-slate-700 hover:border-brand"
                      >
                        -
                      </button>
                      <span className="tabular-nums w-5 text-center text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => increment(item.key)}
                        aria-label={`Tambah jumlah ${item.name}`}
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
                  <div className="flex items-center justify-between">
                    <label htmlFor="cart-order-note" className="block text-[11px] font-semibold text-slate-700">
                      Catatan Tambahan (Opsional)
                    </label>
                    <span className="tabular-nums text-[10px] text-slate-400">
                      {orderNote.length}/{MAX_NOTE_LENGTH}
                    </span>
                  </div>
                  <input
                    id="cart-order-note"
                    type="text"
                    maxLength={MAX_NOTE_LENGTH}
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Contoh: Atas nama Budi, datang jam 19.00, atau catatan khusus"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-brand focus:outline-none"
                  />
                </div>
              )}
              <p className="mt-2 text-[11px] leading-4 text-slate-500">
                {isRenovating
                  ? 'Kafe sedang tutup sementara untuk renovasi. Simpan pilihan menu ini untuk nanti atau hubungi kami untuk info jadwal buka kembali.'
                  : 'Khusus dine-in dan takeaway. Pesanan dikirim ke WhatsApp untuk konfirmasi staf, lalu bayar langsung di kasir (QRIS · VA · Debit · Cash).'}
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
                  href={isEmpty ? undefined : isRenovating ? SITE_CONFIG.operational.banner.renovationWaUrl : waCheckoutUrl}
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
                  <span>{isRenovating ? 'Tanya Jadwal Buka via WhatsApp' : 'Kirim Pesanan via WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Drink Customizer Modal — keyed by drink ID to reset state cleanly without useEffect */}
      {drinkPrompt && (
        <div
          ref={activeModalRef}
          className="modal-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-obsidian/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drink-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrinkPrompt();
          }}
        >
          <DrinkCustomizerContent
            key={drinkPrompt.id}
            drinkPrompt={drinkPrompt}
            onAdd={addItem}
            onClose={closeDrinkPrompt}
          />
        </div>
      )}

      {/* Variant Picker Modal */}
      {variantPrompt && (
        <div
          ref={activeModalRef}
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
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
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

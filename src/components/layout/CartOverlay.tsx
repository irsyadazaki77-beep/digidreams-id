import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { formatRp, useCart } from '../../context/CartContext';

export function CartOverlay() {
  const {
    items,
    totalQty,
    totalAmount,
    isCartOpen,
    variantPrompt,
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
  } = useCart();

  const isEmpty = items.length === 0;

  return (
    <>
      {/* Floating Bottom WhatsApp Cart Bar */}
      {totalQty > 0 && (
        <div className="pointer-events-none fixed bottom-4 left-0 right-0 z-40 px-4">
          <div className="pointer-events-auto mx-auto flex max-w-[760px] items-center justify-between gap-4 rounded-full border border-white/15 bg-obsidian px-5 py-3 text-white shadow-2xl">
            <button type="button" onClick={openCart} className="flex items-center gap-3 text-left">
              <span className="tabular-nums flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                {totalQty}
              </span>
              <div>
                <p className="text-xs text-slate-400">Total Pesanan</p>
                <p className="tabular-nums text-sm font-bold text-white">{formatRp(totalAmount)}</p>
              </div>
            </button>
            <div className="relative z-10 flex items-center gap-2">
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
        </div>
      )}

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCart();
          }}
        >
          <div className="w-full max-w-lg rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 id="cart-modal-title" className="font-display text-2xl font-extrabold uppercase text-slate-900">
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

            <div className="mt-4 max-h-[50vh] space-y-3 overflow-y-auto pr-1">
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
                      <p className="truncate text-sm font-bold text-slate-900">{item.name}</p>
                      {item.variant && <p className="text-xs text-slate-500">{item.variant}</p>}
                      <p className="tabular-nums mt-0.5 text-xs font-semibold text-brand">{formatRp(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-2">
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
                <span className="tabular-nums text-lg font-extrabold text-slate-900">{formatRp(totalAmount)}</span>
              </div>
              {!isEmpty && (
                <div className="mt-3">
                  <label htmlFor="cart-order-note" className="block text-[11px] font-semibold text-slate-700">
                    Catatan Pesanan (Opsional)
                  </label>
                  <input
                    id="cart-order-note"
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Contoh: Iced / Hot, less sugar, es sedikit, atau jam datang"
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

      {/* Variant Picker Modal */}
      {variantPrompt && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="variant-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeVariantPrompt();
          }}
        >
          <div className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Pilih Varian</p>
                <h3 id="variant-modal-title" className="font-display mt-1 text-2xl font-extrabold uppercase text-slate-900">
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
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-brand hover:bg-brand-light/40"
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

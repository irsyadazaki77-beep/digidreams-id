import { useMemo, useState } from 'react';
import { ArrowRight, Minus, Plus, X } from 'lucide-react';
import { COMBO_DEALS, MENU_ITEMS, type MenuCategoryId, type MenuItem } from '../../data/menu';
import { SITE_CONFIG } from '../../data/siteConfig';

const FILTERS: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'coffee', label: 'Kopi' },
  { id: 'non-coffee', label: 'Non-kopi' },
  { id: 'food', label: 'Makanan' },
  { id: 'snack', label: 'Camilan' },
];

const FEATURED_IDS = [
  'butterscotch-legit', 'salted-caramel', 'kopi-susu-aren', 'americano-reserve',
  'matcha-signature', 'peach-splash', 'nasi-ayam-katsu', 'mix-platter',
];

function formatPrice(price: number) {
  return `Rp ${price.toLocaleString('id-ID')}`;
}

export function MenuSection() {
  const [category, setCategory] = useState<MenuCategoryId>('all');
  const [showAll, setShowAll] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const featured = useMemo(() => FEATURED_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter((item): item is MenuItem => Boolean(item)), []);
  const visibleItems = category === 'all'
    ? (showAll ? MENU_ITEMS : featured)
    : MENU_ITEMS.filter((item) => item.category === category);
  const quantity = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const comboItems = COMBO_DEALS.map((combo) => ({ id: combo.id, name: combo.name, price: combo.promoPrice }));
  const total = MENU_ITEMS.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0)
    + comboItems.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);
  const orderMessage = [
    'Halo Digidreams! Saya ingin mengajukan pesanan:',
    ...MENU_ITEMS.filter((item) => cart[item.id]).map((item) => `- ${cart[item.id]}x ${item.name} (${formatPrice(item.price * cart[item.id])})`),
    ...comboItems.filter((item) => cart[item.id]).map((item) => `- ${cart[item.id]}x ${item.name} (${formatPrice(item.price * cart[item.id])})`),
    '',
    `Perkiraan total: ${formatPrice(total)}`,
    'Mohon konfirmasi ketersediaan dan pesanan saya. Terima kasih.',
  ].join('\n');
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

  const addItem = (id: string) => setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  const removeItem = (id: string) => setCart((current) => {
    const nextQuantity = (current[id] ?? 0) - 1;
    if (nextQuantity <= 0) {
      const { [id]: _removed, ...remaining } = current;
      return remaining;
    }
    return { ...current, [id]: nextQuantity };
  });

  return (
    <section id="menu" className="bg-[#F3F1EC]">
      <div className="mx-auto max-w-[1160px] px-5 py-16 md:py-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="section-eyebrow">02 — Menu &amp; Harga</p>
            <h2 className="section-title">Pilihan untuk menemani fokusmu.</h2>
            <p className="section-description">Pilih kombo, menu, atau paket coworking. Kirim permintaan melalui WhatsApp untuk konfirmasi.</p>
          </div>
        </div>

        <div className="mt-10">
          <p className="text-xs uppercase tracking-[0.08em] text-stone-500">Tiga Kombo Hemat</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {COMBO_DEALS.map((combo) => (
              <article key={combo.id} className="flex flex-col rounded-2xl border border-[#E5E3DC] bg-white p-6">
                <h3 className="text-base font-semibold text-[#111111]">{combo.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-stone-600">{combo.itemsDescription}</p>
                <div className="mt-5 flex items-baseline gap-2">
                  <del className="text-sm text-stone-500">{formatPrice(combo.originalPrice)}</del>
                  <span className="text-lg font-semibold text-[#111111]">{formatPrice(combo.promoPrice)}</span>
                </div>
                {cart[combo.id] ? (
                  <div className="mt-5 flex h-9 w-fit items-center gap-3 rounded-full border border-[#E5E3DC] px-2">
                    <button type="button" onClick={() => removeItem(combo.id)} aria-label={`Kurangi ${combo.name}`} className="flex h-6 w-6 items-center justify-center rounded-full text-stone-600 hover:bg-stone-100"><Minus size={14} /></button>
                    <span className="min-w-4 text-center text-sm font-medium text-[#111111]">{cart[combo.id]}</span>
                    <button type="button" onClick={() => addItem(combo.id)} aria-label={`Tambah ${combo.name}`} className="flex h-6 w-6 items-center justify-center rounded-full text-stone-600 hover:bg-stone-100"><Plus size={14} /></button>
                  </div>
                ) : (
                  <button type="button" onClick={() => addItem(combo.id)} className="mt-5 inline-flex items-center justify-center gap-2 self-start rounded-lg border border-[#111111] px-4 py-2 text-sm font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"><Plus size={15} /> Tambah</button>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 border-y border-[#E5E3DC] py-5">
          <p className="text-xs uppercase tracking-[0.08em] text-stone-500">Paket Coworking</p>
          <div className="mt-4 grid items-start gap-4 text-sm sm:grid-cols-3">
            {MENU_ITEMS.filter((item) => item.category === 'coworking').map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-3 text-left">
                <span><span className="font-medium text-[#111111]">{item.name}</span><span className="mt-1 block text-xs leading-5 text-stone-500">{item.id === 'paket-pelajar' ? '8 jam coworking + WiFi 100 Mbps. Khusus pelajar/mahasiswa (tunjukkan kartu pelajar/KTM).' : item.description.split('+').slice(0, 2).join('+').trim()}</span></span>
                <span className="flex shrink-0 items-center gap-2 font-medium text-[#111111]">{item.priceLabel}{cart[item.id] ? <span className="flex items-center gap-1"><button type="button" aria-label={`Kurangi ${item.name}`} onClick={() => removeItem(item.id)} className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E3DC]"><Minus size={13} /></button><span className="min-w-3 text-center text-xs">{cart[item.id]}</span><button type="button" aria-label={`Tambah ${item.name}`} onClick={() => addItem(item.id)} className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E3DC]"><Plus size={13} /></button></span> : <button type="button" aria-label={`Tambah ${item.name}`} onClick={() => addItem(item.id)} className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E3DC]"><Plus size={13} /></button>}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-stone-500">Katalog</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold tracking-[-0.035em] text-[#111111]">Menu pilihan</h3>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Filter kategori menu">
              {FILTERS.map((filter) => (
                <button key={filter.id} type="button" onClick={() => setCategory(filter.id)} aria-pressed={category === filter.id}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${category === filter.id ? 'border-[#111111] bg-[#111111] text-white' : 'border-[#E5E3DC] bg-white text-stone-600 hover:text-[#111111]'}`}>
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <article key={item.id} className="min-w-0">
              <div className="overflow-hidden rounded-xl border border-[#E5E3DC] bg-stone-200/60">
                <img src={item.imageUrl} alt={item.name} decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]" />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-stone-900 sm:text-base">{item.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-stone-500">{item.description}{item.id === 'paket-pelajar' ? ' Khusus pelajar / mahasiswa (tunjukkan kartu pelajar/KTM).' : ''}</p>
                  <p className="mt-2 text-sm font-medium text-stone-900">{item.priceLabel}</p>
                </div>
                {cart[item.id] ? (
                  <div className="flex h-8 shrink-0 items-center gap-2 rounded-full border border-stone-200 bg-white px-1">
                    <button type="button" onClick={() => removeItem(item.id)} aria-label={`Kurangi ${item.name}`} className="flex h-6 w-6 items-center justify-center rounded-full text-stone-600 hover:bg-stone-100 hover:text-stone-900"><Minus size={14} /></button>
                    <span className="min-w-3 text-center text-xs font-semibold text-stone-900" aria-label={`${cart[item.id]} item`}>{cart[item.id]}</span>
                    <button type="button" onClick={() => addItem(item.id)} aria-label={`Tambah ${item.name}`} className="flex h-6 w-6 items-center justify-center rounded-full text-stone-600 hover:bg-stone-100 hover:text-stone-900"><Plus size={14} /></button>
                  </div>
                ) : (
                  <button type="button" onClick={() => addItem(item.id)} aria-label={`Tambah ${item.name} ke pesanan`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 hover:border-stone-900 hover:text-stone-950">
                    <Plus size={16} />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {(category === 'all' && !showAll) && <div className="mt-12 text-center"><button type="button" onClick={() => setShowAll(true)} className="text-sm font-medium text-stone-700 underline underline-offset-4 hover:text-stone-950">Lihat Semua Menu</button></div>}
        <div className="mt-5 text-center"><a href={SITE_CONFIG.links.products} target="_blank" rel="noopener noreferrer" className="text-xs text-stone-500 underline underline-offset-4 transition-colors hover:text-[#1664FE]">Lihat katalog lengkap 60+ menu &amp; bayar QRIS di digidreams.id/products ↗</a></div>
      </div>

      {quantity > 0 && (
        <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white px-5 py-3 shadow-[0_-4px_20px_rgba(28,25,23,0.08)]" aria-label="Ringkasan pesanan">
          {cartOpen && <div className="mx-auto mb-3 max-h-[55vh] max-w-[1160px] overflow-y-auto rounded-xl border border-[#E5E3DC] bg-white p-4 shadow-lg">{[...MENU_ITEMS.map((item) => ({ id: item.id, name: item.name, price: item.price })), ...comboItems].filter((item) => cart[item.id]).map((item) => <div key={item.id} className="flex items-center justify-between gap-4 border-b border-[#E5E3DC] py-3 last:border-0"><div><p className="text-sm font-medium">{item.name}</p><p className="mt-1 text-xs text-stone-500">{formatPrice(item.price * cart[item.id])} subtotal</p></div><div className="flex items-center gap-2"><button type="button" aria-label={`Kurangi ${item.name}`} onClick={() => removeItem(item.id)} className="rounded-full border p-1"><Minus size={14} /></button><span>{cart[item.id]}</span><button type="button" aria-label={`Tambah ${item.name}`} onClick={() => addItem(item.id)} className="rounded-full border p-1"><Plus size={14} /></button></div></div>)}</div>}
          <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4">
            <button type="button" onClick={() => setCartOpen((open) => !open)} aria-expanded={cartOpen} className="text-left text-sm text-stone-700"><span className="font-semibold">{quantity} item</span><span className="mx-2 text-stone-300">·</span>{formatPrice(total)}</button>
            <div className="flex items-center gap-3">
              <a className="button-primary px-4 py-2 text-sm" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <span className="hidden sm:inline">Kirim Pesanan via WA</span><span className="sm:hidden">Pesan via WA</span><ArrowRight size={15} />
              </a>
              <button type="button" aria-label="Kosongkan pesanan" onClick={() => { setCart({}); setCartOpen(false); }} className="rounded-full p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-900"><X size={17} /></button>
            </div>
          </div>
        </aside>
      )}
    </section>
  );
}
import { useMemo, useState } from 'react';
import { ArrowRight, Plus, X } from 'lucide-react';
import { MENU_ITEMS, type MenuCategoryId, type MenuItem } from '../../data/menu';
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
  const featured = useMemo(() => FEATURED_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter((item): item is MenuItem => Boolean(item)), []);
  const catalog = showAll ? MENU_ITEMS : featured;
  const visibleItems = catalog.filter((item) => category === 'all' || item.category === category);
  const quantity = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const total = MENU_ITEMS.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);
  const orderMessage = [
    'Halo Digidreams! Saya ingin mengajukan pesanan:',
    ...MENU_ITEMS.filter((item) => cart[item.id]).map((item) => `- ${cart[item.id]}x ${item.name} (${formatPrice(item.price * cart[item.id])})`),
    '',
    `Perkiraan total: ${formatPrice(total)}`,
    'Mohon konfirmasi ketersediaan dan pesanan saya. Terima kasih.',
  ].join('\n');
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

  const addItem = (id: string) => setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));

  return (
    <section id="menu" className="bg-[#F3F4F6]">
      <div className="mx-auto max-w-[1140px] px-5 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="section-eyebrow">Menu &amp; Harga</p>
            <h2 className="section-title">Favorit untuk menemani waktumu.</h2>
            <p className="section-description">Pilih menu, lalu kirim permintaan melalui WhatsApp.</p>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter kategori menu">
            {FILTERS.map((filter) => (
              <button key={filter.id} type="button" onClick={() => setCategory(filter.id)} aria-pressed={category === filter.id}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${category === filter.id ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:text-slate-950'}`}>
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <article key={item.id} className="min-w-0">
              <img src={item.imageUrl} alt={item.name} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-slate-900 sm:text-base">{item.name}</h3>
                  <p className="mt-1 truncate text-xs text-slate-500">{item.description}</p>
                  <p className="mt-2 text-sm font-medium text-slate-900">{item.priceLabel}</p>
                </div>
                <button type="button" onClick={() => addItem(item.id)} aria-label={`Tambah ${item.name} ke pesanan`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-slate-900 hover:text-slate-950">
                  <Plus size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {!showAll && (
          <div className="mt-12 text-center">
            <button type="button" onClick={() => setShowAll(true)} className="text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-slate-950">
              Lihat Semua Menu
            </button>
          </div>
        )}
      </div>

      {quantity > 0 && (
        <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-5 py-3 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]" aria-label="Ringkasan pesanan">
          <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-4">
            <div className="text-sm text-slate-700"><span className="font-semibold">{quantity} item</span><span className="mx-2 text-slate-300">·</span>{formatPrice(total)}</div>
            <div className="flex items-center gap-3">
              <a className="button-primary px-4 py-2 text-sm" href={whatsappUrl} target="_blank" rel="noreferrer">
                <span className="hidden sm:inline">Kirim Pesanan via WA</span><span className="sm:hidden">Pesan via WA</span><ArrowRight size={15} />
              </a>
              <button type="button" aria-label="Kosongkan pesanan" onClick={() => setCart({})} className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"><X size={17} /></button>
            </div>
          </div>
        </aside>
      )}
    </section>
  );
}
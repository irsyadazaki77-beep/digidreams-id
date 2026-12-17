import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Compass,
  Flame,
  History,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import { COMBO_DEALS, MENU_ITEMS, MENU_TABS, type MenuCategoryId, type MenuItem } from '../../data/menu';
import { SITE_CONFIG } from '../../data/siteConfig';
import { navigateToHub } from '../../utils/hubNavigation';
import {
  loadSelectedTable,
  saveSelectedTable,
  TABLE_SELECTION_EVENT,
  type SelectedTableSnapshot,
} from '../../utils/tableSelection';
import { SectionHeader } from '../ui/SectionHeader';
import { EditorialButton } from '../ui/EditorialButton';
import { Reveal } from '../ui/Reveal';
import { RollingNumber } from '../ui/RollingNumber';
import type { BrewCustomConfig, CustomizedCartItemPayload } from './BrewCustomizerModal';

const BrewCustomizerModal = lazy(() =>
  import('./BrewCustomizerModal').then((m) => ({ default: m.BrewCustomizerModal }))
);

interface CartEntry {
  id: string;
  baseId?: string;
  name: string;
  customSummary?: string;
  customConfig?: BrewCustomConfig;
  price: number;
  qty: number;
}

const COMBO_PHOTOS: Record<string, string> = {
  'kombo-favorit': '/images/menu/butterscotch-legit.webp',
  'kombo-kenyang': '/images/menu/nasi-ayam-katsu.webp',
  'kombo-begadang': '/images/menu/kopi-susu-aren.jpg',
};

const COMBO_ALT_PHOTOS: Record<string, string> = {
  'kombo-favorit': '/images/menu/mix-platter.webp',
  'kombo-kenyang': '/images/menu/salted-caramel.webp',
  'kombo-begadang': '/images/spot-night.jpg',
};

interface BrewToastEntry {
  id: number;
  message: string;
}

const MOOD_PRESETS: { id: string; label: string; tab: MenuCategoryId; hint: string }[] = [
  { id: 'begadang', label: 'Butuh Kafein', tab: 'coffee', hint: 'Espresso & signature kopi untuk menemani lembur' },
  { id: 'lapar', label: 'Makan Berat', tab: 'food', hint: 'Hidangan hangat & porsi mengenyangkan' },
  { id: 'creamy', label: 'Segar & Manis', tab: 'non-coffee', hint: 'Matcha latte, artisan tea & mocktail dingin' },
  { id: 'hemat', label: 'Coworking Rp 8rb', tab: 'coworking', hint: 'Paket coworking mulai Rp 8.000 (8 jam)' },
];

type OrderType = 'dine-in' | 'take-away';
type PaymentMethod = 'QRIS Kasir' | 'Tunai / Cash' | 'Debit / VA';

const ARRIVAL_PRESETS = ['Sekarang', '+15 mnt', '+30 mnt'] as const;

function formatIdr(val: number) {
  return `Rp ${val.toLocaleString('id-ID')}`;
}

const LAST_ORDER_STORAGE_KEY = 'digidreams-last-order-v1';
const ACTIVE_CART_STORAGE_KEY = 'digidreams-active-cart-v1';

export function MenuBoard() {
  const [activeTab, setActiveTab] = useState<MenuCategoryId>('all');
  const [activeMood, setActiveMood] = useState<string>('all');
  const [showMoodBar, setShowMoodBar] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc'>('popular');
  const [cart, setCart] = useState<Record<string, CartEntry>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.sessionStorage.getItem(ACTIVE_CART_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });
  const [selectedComboVariants, setSelectedComboVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const c of COMBO_DEALS) {
      if (c.variants && c.variants.length > 0) initial[c.id] = c.variants[0];
    }
    return initial;
  });
  const [selectedItemVariants, setSelectedItemVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const m of MENU_ITEMS) {
      if (m.variants && m.variants.length > 0) initial[m.id] = m.variants[0];
    }
    return initial;
  });
  const [lastOrder, setLastOrder] = useState<CartEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(LAST_ORDER_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [dismissedLastOrder, setDismissedLastOrder] = useState(false);
  const [isMemberDiscount, setIsMemberDiscount] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [editingCartKey, setEditingCartKey] = useState<string | null>(null);
  const [editingConfig, setEditingConfig] = useState<BrewCustomConfig | null>(null);
  const [selectedTable, setSelectedTable] = useState<SelectedTableSnapshot | null>(() =>
    loadSelectedTable()
  );
  const [toasts, setToasts] = useState<BrewToastEntry[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [arrivalTime, setArrivalTime] = useState<string>('Sekarang');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QRIS Kasir');
  const [isCartTrayVisible, setIsCartTrayVisible] = useState(false);
  const cartTrayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onTableSelected = (e: Event) => {
      const detail = (e as CustomEvent<SelectedTableSnapshot | null>).detail;
      setSelectedTable(detail ?? null);
    };
    window.addEventListener(TABLE_SELECTION_EVENT, onTableSelected);
    return () => window.removeEventListener(TABLE_SELECTION_EVENT, onTableSelected);
  }, []);

  const persistOrder = (nextCart: Record<string, CartEntry>) => {
    try {
      window.sessionStorage.setItem(ACTIVE_CART_STORAGE_KEY, JSON.stringify(nextCart));
    } catch {
      // ignore storage quota issues
    }
    const entries = Object.values(nextCart);
    if (entries.length === 0) return;
    setLastOrder(entries);
    try {
      window.localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore storage quota issues
    }
  };

  const reorderLastOrder = () => {
    if (lastOrder.length === 0) return;
    const restored: Record<string, CartEntry> = {};
    for (const entry of lastOrder) {
      restored[entry.id] = entry;
    }
    setCart(restored);
    triggerToast(`Pesanan terakhirmu (${lastOrder.length} menu) dipasang ulang!`);
  };

  const triggerToast = (message: string) => {
    const toastId = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [{ id: toastId, message }, ...prev].slice(0, 3));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toastId));
    }, 2600);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const byTab =
      activeTab === 'all'
        ? MENU_ITEMS
        : activeTab === 'hot'
          ? MENU_ITEMS.filter((i) => i.isHot)
          : MENU_ITEMS.filter((i) => i.category === activeTab);

    const bySearch = q
      ? byTab.filter(
          (i) =>
            i.name.toLowerCase().includes(q) ||
            i.description.toLowerCase().includes(q) ||
            (i.flavorTag?.toLowerCase().includes(q) ?? false)
        )
      : byTab;

    if (sortBy === 'price-asc') {
      return [...bySearch].sort((a, b) => a.price - b.price);
    }
    return bySearch;
  }, [activeTab, searchQuery, sortBy]);

  const visibleItems = filteredItems;

  const addItem = (
    id: string,
    name: string,
    price: number,
    customSummary?: string,
    baseId?: string,
    customConfig?: BrewCustomConfig
  ) => {
    const existing = cart[id];
    const nextCart: Record<string, CartEntry> = {
      ...cart,
      [id]: {
        id,
        baseId: baseId ?? id,
        name,
        customSummary: customSummary ?? existing?.customSummary,
        customConfig: customConfig ?? existing?.customConfig,
        price,
        qty: (existing?.qty ?? 0) + 1,
      },
    };
    setCart(nextCart);
    persistOrder(nextCart);
    triggerToast(
      customSummary ? `Racikan ${name} masuk paketmu!` : `${name} ditambahkan ke paket!`
    );
  };

  const handleConfirmCustomBrew = (payload: CustomizedCartItemPayload) => {
    if (payload.replaceCartKey && cart[payload.replaceCartKey]) {
      const prevEntry = cart[payload.replaceCartKey];
      const nextCart = { ...cart };
      delete nextCart[payload.replaceCartKey];
      const mergeTarget = nextCart[payload.cartKey];
      nextCart[payload.cartKey] = {
        id: payload.cartKey,
        baseId: payload.baseId,
        name: payload.displayName,
        customSummary: payload.customSummary,
        customConfig: payload.customConfig,
        price: payload.unitPrice,
        qty: (mergeTarget?.qty ?? 0) + prevEntry.qty,
      };
      setCart(nextCart);
      persistOrder(nextCart);
      triggerToast(`Perubahan racikan ${payload.displayName} disimpan!`);
      return;
    }

    addItem(
      payload.cartKey,
      payload.displayName,
      payload.unitPrice,
      payload.customSummary,
      payload.baseId,
      payload.customConfig
    );
  };

  const openNewCustomizer = (item: MenuItem) => {
    setEditingCartKey(null);
    setEditingConfig(null);
    setCustomizingItem(item);
  };

  const openEditCustomizer = (entry: CartEntry) => {
    const baseItem = MENU_ITEMS.find((m) => m.id === (entry.baseId ?? entry.id));
    if (!baseItem || !entry.customConfig) return;
    setEditingCartKey(entry.id);
    setEditingConfig(entry.customConfig);
    setCustomizingItem(baseItem);
  };

  const decrementItem = (id: string) => {
    const existing = cart[id];
    if (!existing) return;
    const nextCart = { ...cart };
    if (existing.qty <= 1) {
      delete nextCart[id];
    } else {
      nextCart[id] = { ...existing, qty: existing.qty - 1 };
    }
    setCart(nextCart);
    persistOrder(nextCart);
  };

  const cartEntries = useMemo(() => Object.values(cart), [cart]);
  const totalQty = useMemo(
    () => cartEntries.reduce((sum, item) => sum + item.qty, 0),
    [cartEntries]
  );

  useEffect(() => {
    const target = cartTrayRef.current;
    if (!target || totalQty === 0) {
      setIsCartTrayVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsCartTrayVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [totalQty]);

  const subtotal = useMemo(
    () => cartEntries.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartEntries]
  );
  const discountAmount = isMemberDiscount ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - discountAmount;

  const estimatedMinutes = useMemo(() => {
    const hasFood = cartEntries.some((entry) => {
      const match = MENU_ITEMS.find((m) => m.id === (entry.baseId ?? entry.id));
      return match?.category === 'food' || entry.baseId === 'kombo-kenyang';
    });
    const base = totalQty <= 2 ? 3 : Math.min(9, 2 + totalQty);
    return hasFood ? base + 3 : base;
  }, [cartEntries, totalQty]);

  const whatsappOrderUrl = useMemo(() => {
    const lines = cartEntries.map((item) => {
      const customNote = item.customSummary ? ` [${item.customSummary}]` : '';
      return `- ${item.qty}x ${item.name}${customNote} (${formatIdr(item.price * item.qty)})`;
    });
    const cleanName = customerName.trim();
    const tableLine =
      orderType === 'dine-in' && selectedTable
        ? selectedTable.code !== selectedTable.name
          ? `${selectedTable.code} (${selectedTable.name} - ${selectedTable.zoneLabel})`
          : `${selectedTable.name} (${selectedTable.zoneLabel})`
        : null;
    const body = [
      'Halo Digidreams! Saya mau pesan menu & paket berikut:',
      `Tipe Pesanan: ${orderType === 'dine-in' ? 'Makan / Nugas di Tempat (Dine-In)' : 'Bawa Pulang (Take Away)'}`,
      arrivalTime.trim() ? `Jam Datang: ${arrivalTime.trim()}` : null,
      `Metode Pembayaran: ${paymentMethod}`,
      cleanName ? `Atas Nama: ${cleanName}` : null,
      tableLine ? `Meja: ${tableLine}` : null,
      '',
      'Daftar Pesanan:',
      ...lines,
      '',
      `Subtotal: ${formatIdr(subtotal)}`,
      isMemberDiscount ? `Diskon Member Digizens (10%): -${formatIdr(discountAmount)}` : null,
      `Estimasi Total: ${formatIdr(finalTotal)}`,
    ]
      .filter((line) => line !== null)
      .join('\n');
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(body)}`;
  }, [
    cartEntries,
    customerName,
    selectedTable,
    orderType,
    arrivalTime,
    paymentMethod,
    subtotal,
    isMemberDiscount,
    discountAmount,
    finalTotal,
  ]);

  const currentMoodHint = MOOD_PRESETS.find((m) => m.id === activeMood)?.hint;

  return (
    <section
      id="menu"
      className="scroll-mt-24 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-8 md:py-12"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal>
          <SectionHeader
            kicker="MENU & PAKET HEMAT"
            title={
              <>
                Kopi Segar &amp;{' '}
                <em className="text-[var(--accent-primary)]">Paket Nugas Hemat.</em>
              </>
            }
            description="Dari racikan espresso bold untuk melek kejar deadline hingga paket coworking seharian. Filter sesuai mood-mu, atur takaran di Racik Minuman, lalu kirim permintaan pesanan melalui WhatsApp untuk dikonfirmasi staf."
            rightSlot={
              <EditorialButton
                variant="brand"
                href={SITE_CONFIG.links.products}
                target="_blank"
                rel="noopener noreferrer"
                className="!text-xs"
              >
                Buka 60+ Menu &amp; Order QRIS <ArrowUpRight className="w-3.5 h-3.5" />
              </EditorialButton>
            }
          />
        </Reveal>

        {/* Active Table Synchronization Banner (visible whenever user picked a table in Live Meja) */}
        <AnimatePresence>
          {selectedTable && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-7 px-4 py-3 rounded-2xl border border-[#1664FE]/35 bg-[#1664FE]/8 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <span className="w-7 h-7 rounded-xl bg-[#1664FE] text-white flex items-center justify-center shrink-0">
                  <Compass className="w-3.5 h-3.5" />
                </span>
                <div>
                  <span className="font-semibold text-[var(--ink-primary)]">
                    Memesan untuk {selectedTable.code}
                  </span>{' '}
                  <span className="text-[var(--ink-secondary)]">
                    ({selectedTable.code !== selectedTable.name ? `${selectedTable.name} • ` : ''}
                    {selectedTable.zoneLabel})
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => navigateToHub({ targetId: 'space-hub', spaceTab: 'seating' })}
                  className="px-3 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] font-medium cursor-pointer transition-colors"
                >
                  Ganti Meja
                </button>
                <button
                  type="button"
                  onClick={() => saveSelectedTable(null)}
                  aria-label="Hapus meja aktif"
                  className="p-1.5 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] cursor-pointer transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3 Visual Kombo Hemat Cards */}
        <div className="mb-9">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-primary)] font-semibold mb-4">
            <Flame className="w-3.5 h-3.5" /> KOMBO PALING HEMAT — KLIK UNTUK RAKIT PESANAN
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {COMBO_DEALS.map((combo, idx) => {
              const hasVariants = Boolean(combo.variants && combo.variants.length > 0);
              const activeVariant = hasVariants
                ? selectedComboVariants[combo.id] ?? combo.variants![0]
                : undefined;
              const comboCartKey = activeVariant ? `${combo.id}::${activeVariant}` : combo.id;
              const comboDisplayName = activeVariant ? `${combo.name} — ${activeVariant}` : combo.name;
              const qty = cart[comboCartKey]?.qty ?? 0;
              const totalComboQty = cartEntries
                .filter((e) => (e.baseId ?? e.id) === combo.id)
                .reduce((sum, e) => sum + e.qty, 0);
              const photo = COMBO_PHOTOS[combo.id] ?? '/images/spot-coffee.jpg';
              const altPhoto = COMBO_ALT_PHOTOS[combo.id] ?? '/images/spot-glow.jpg';
              return (
                <Reveal key={combo.id} delay={idx * 0.05}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="group h-full flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-elevated)] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[var(--accent-primary)]/50 transition-shadow"
                  >
                    <div>
                      {/* Visual Photo Header — clean single savings badge */}
                      <div className="relative h-40 overflow-hidden bg-[#0B172E]">
                        <img
                          src={photo}
                          alt={combo.name}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <img
                          src={altPhoto}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 z-[1] w-full h-full object-cover opacity-0 scale-105 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0B172E]/75 via-transparent to-transparent" />
                        <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#1664FE] font-mono text-[10px] font-bold text-white shadow">
                          {combo.savingsLabel}
                        </span>
                      </div>

                      <div className="p-6 pb-3">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                            {combo.badge}
                          </span>
                          {hasVariants && totalComboQty > 0 && (
                            <span className="font-mono text-[10px] font-semibold text-emerald-600">
                              {totalComboQty}× di paket
                            </span>
                          )}
                        </div>
                        <h3 className="font-serif text-2xl sm:text-[26px] leading-tight text-[var(--ink-primary)] mb-2">
                          {combo.name}
                        </h3>
                        <p className="text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                          {combo.itemsDescription}
                        </p>

                        {hasVariants && combo.variants && (
                          <div className="mt-3 pt-2.5 border-t border-[var(--border-hairline)]">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                              Pilih Kopi:
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {combo.variants.map((variant) => {
                                const selected = activeVariant === variant;
                                return (
                                  <button
                                    key={variant}
                                    type="button"
                                    onClick={() =>
                                      setSelectedComboVariants((prev) => ({
                                        ...prev,
                                        [combo.id]: variant,
                                      }))
                                    }
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                                      selected
                                        ? 'border-[#1664FE] bg-[#1664FE]/12 text-[#1664FE] font-semibold'
                                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                                    }`}
                                  >
                                    {variant}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mx-6 mb-6 pt-4 border-t border-dashed border-[var(--border-strong)] flex items-center justify-between gap-3">
                      <div>
                        <div className="font-mono text-xs line-through text-[var(--ink-muted)]">
                          {formatIdr(combo.originalPrice)}
                        </div>
                        <div className="font-mono text-xl font-bold text-[var(--accent-primary)]">
                          {formatIdr(combo.promoPrice)}
                        </div>
                      </div>

                      {qty === 0 ? (
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={() =>
                            addItem(
                              comboCartKey,
                              comboDisplayName,
                              combo.promoPrice,
                              activeVariant ? `Pilihan kopi: ${activeVariant}` : undefined,
                              combo.id
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-primary)] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Tambah
                        </motion.button>
                      ) : (
                        <div className="inline-flex items-center gap-2 border border-[var(--accent-primary)] rounded-full px-3 py-1.5 bg-[var(--accent-soft)]">
                          <button
                            type="button"
                            onClick={() => decrementItem(comboCartKey)}
                            aria-label="Kurangi"
                            className="p-0.5 text-[var(--accent-primary)] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-xs font-bold min-w-[16px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              addItem(
                                comboCartKey,
                                comboDisplayName,
                                combo.promoPrice,
                                activeVariant ? `Pilihan kopi: ${activeVariant}` : undefined,
                                combo.id
                              )
                            }
                            aria-label="Tambah"
                            className="p-0.5 text-[var(--accent-primary)] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Unified Filter, Search, Sort & Category Toolbar */}
        <div className="pb-5 mb-6 border-b border-[var(--border-hairline)] space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Scrollable category tabs with visible right-edge fade hint on mobile */}
            <div className="relative min-w-0 flex-1">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pr-6 sm:pr-0 sm:pb-0 sm:flex-wrap sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {MENU_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setActiveMood('all');
                      }}
                      className={`relative px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider cursor-pointer shrink-0 whitespace-nowrap ${
                        isActive
                          ? 'text-white'
                          : 'text-[var(--ink-secondary)] bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="menu-cat-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#1664FE] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none sm:hidden absolute right-0 top-0 bottom-1 w-8 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent"
              />
            </div>

            {/* Search, Price Sort, and Mood Finder */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="relative flex-1 sm:flex-none sm:w-48">
                <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari menu..."
                  aria-label="Cari menu Digidreams"
                  className="w-full pl-8 pr-7 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div
                className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
                role="group"
                aria-label="Urutkan menu"
              >
                <button
                  type="button"
                  onClick={() => setSortBy('popular')}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10.5px] transition-colors cursor-pointer ${
                    sortBy === 'popular'
                      ? 'bg-[#0B172E] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Populer
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('price-asc')}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10.5px] transition-colors cursor-pointer ${
                    sortBy === 'price-asc'
                      ? 'bg-[#0B172E] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Termurah
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowMoodBar((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                  showMoodBar || activeMood !== 'all'
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mood</span>
              </button>
            </div>
          </div>

          {/* Returning User 1-Tap Quick Reorder Banner (Growth.Design pattern) */}
          {totalQty === 0 && lastOrder.length > 0 && !dismissedLastOrder && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs px-3.5 py-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
              <div className="flex items-center gap-2 min-w-0 text-[var(--ink-secondary)]">
                <History className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                <span className="truncate">
                  Terakhir kamu merakit{' '}
                  <strong className="text-[var(--ink-primary)] font-semibold">
                    {lastOrder[0].name}
                    {lastOrder.length > 1 ? ` + ${lastOrder.length - 1} menu lain` : ''}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={reorderLastOrder}
                  className="px-3 py-1 rounded-full bg-[#1664FE] hover:bg-[#3B82FF] text-white font-semibold text-[11px] transition-colors cursor-pointer active:scale-[0.96]"
                >
                  Pesan Ulang Cepat
                </button>
                <button
                  type="button"
                  onClick={() => setDismissedLastOrder(true)}
                  aria-label="Tutup rekomendasi pesan ulang"
                  className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Expandable Brew Mood Finder Strip */}
          <AnimatePresence>
            {showMoodBar && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {MOOD_PRESETS.map((m) => {
                      const selected = activeMood === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            if (activeMood === m.id) {
                              setActiveMood('all');
                              setActiveTab('all');
                            } else {
                              setActiveMood(m.id);
                              setActiveTab(m.tab);
                            }
                          }}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#1664FE] text-white shadow-sm'
                              : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border border-[var(--border-hairline)] hover:border-[var(--accent-primary)]'
                          }`}
                        >
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                  {currentMoodHint && (
                    <span className="font-mono text-[10.5px] text-[var(--ink-muted)]">
                      {currentMoodHint}
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Roastery Menu Board — clean zero-stall grid on all screens */}
        {visibleItems.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-8 text-center space-y-3">
            <p className="text-sm font-medium text-[var(--ink-primary)]">
              Menu &ldquo;{searchQuery}&rdquo; tidak ditemukan pada kategori ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
                setActiveMood('all');
              }}
              className="px-4 py-2 rounded-full bg-[#1664FE] text-white text-xs font-semibold cursor-pointer"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <div key={activeTab} className="grid md:grid-cols-2 gap-4 sm:gap-5">
            {visibleItems.map((item) => {
              const hasVariants = Boolean(item.variants && item.variants.length > 0);
              const activeVariant = hasVariants
                ? selectedItemVariants[item.id] ?? item.variants![0]
                : undefined;
              const directCartKey = activeVariant ? `${item.id}::${activeVariant}` : item.id;
              const directDisplayName = activeVariant ? `${item.name} — ${activeVariant}` : item.name;
              const directQty = cart[directCartKey]?.qty ?? 0;
              const customCount = cartEntries
                .filter((e) => (e.baseId ?? e.id) === item.id && e.id !== item.id)
                .reduce((sum, e) => sum + e.qty, 0);
              const isDrink = item.category === 'coffee' || item.category === 'non-coffee';

              return (
                <div
                  key={item.id}
                  className="group p-3.5 sm:p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/75 hover:bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)]/45 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3 shadow-[0_2px_10px_rgba(11,23,46,0.03)]"
                >
                  {/* Top Info Row: Thumbnail + Title/Desc */}
                  <div className="flex items-start gap-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        isDrink
                          ? openNewCustomizer(item)
                          : addItem(
                              directCartKey,
                              directDisplayName,
                              item.price,
                              activeVariant ? `Varian: ${activeVariant}` : undefined,
                              item.id
                            )
                      }
                      aria-label={isDrink ? `Racik ${item.name}` : `Tambah ${item.name}`}
                      className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-[#0B172E] ring-1 ring-inset ring-black/10 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-108"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B172E]/25 via-transparent to-black/5"
                      />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-[15px] sm:text-[15.5px] font-bold text-[var(--ink-primary)] leading-snug">
                          {item.name}
                        </h4>
                        {item.note && (
                          <span className="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] font-mono text-[9.5px] font-semibold uppercase">
                            {item.note}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] mt-1 leading-relaxed">
                        {item.description}
                      </p>
                      {item.flavorTag && (
                        <div className="text-[11px] font-medium text-[var(--accent-primary)] mt-1">
                          {item.flavorTag}
                        </div>
                      )}

                      {hasVariants && item.variants && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {item.variants.map((variant) => {
                            const selected = activeVariant === variant;
                            return (
                              <button
                                key={variant}
                                type="button"
                                onClick={() =>
                                  setSelectedItemVariants((prev) => ({
                                    ...prev,
                                    [item.id]: variant,
                                  }))
                                }
                                className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium border transition-colors cursor-pointer ${
                                  selected
                                    ? 'border-[#1664FE] bg-[#1664FE]/12 text-[#1664FE] font-semibold'
                                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                                }`}
                              >
                                {variant}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Clean Dedicated Bottom Footer Row (Zero Mobile Overlap) */}
                  <div className="pt-2.5 border-t border-dashed border-[var(--border-hairline)] flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-mono text-sm sm:text-[15px] font-bold text-[var(--accent-primary)] whitespace-nowrap">
                      {item.priceLabel}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {isDrink ? (
                        <>
                          {directQty === 0 ? (
                            <button
                              type="button"
                              onClick={() => addItem(item.id, item.name, item.price)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[11px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Cepat</span>
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 border border-[var(--accent-primary)] rounded-full px-2.5 py-1 bg-[var(--accent-soft)]">
                              <button
                                type="button"
                                onClick={() => decrementItem(directCartKey)}
                                aria-label="Kurangi"
                                className="text-[var(--accent-primary)] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono text-xs font-bold min-w-[14px] text-center">
                                {directQty}
                              </span>
                              <button
                                type="button"
                                onClick={() => addItem(item.id, item.name, item.price)}
                                aria-label="Tambah"
                                className="text-[var(--accent-primary)] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => openNewCustomizer(item)}
                            title="Racik ukuran cup, suhu, es, gula & tambah add-on"
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border font-mono text-[10.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                              customCount > 0
                                ? 'border-[#10B981]/60 bg-[#10B981]/15 text-emerald-700 dark:text-[#34D399]'
                                : 'border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:text-white text-[var(--ink-primary)]'
                            }`}
                          >
                            <Wand2 className="w-3 h-3" />
                            <span>{customCount > 0 ? `${customCount}× Diracik` : 'Racik'}</span>
                          </button>
                        </>
                      ) : directQty === 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            addItem(
                              directCartKey,
                              directDisplayName,
                              item.price,
                              activeVariant ? `Varian: ${activeVariant}` : undefined,
                              item.id
                            )
                          }
                          aria-label={`Tambah ${directDisplayName}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:text-white text-xs font-semibold text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Tambah</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 border border-[var(--accent-primary)] rounded-full px-2.5 py-1 bg-[var(--accent-soft)]">
                          <button
                            type="button"
                            onClick={() => decrementItem(directCartKey)}
                            aria-label="Kurangi"
                            className="text-[var(--accent-primary)] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs font-bold min-w-[14px] text-center">
                            {directQty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              addItem(
                                directCartKey,
                                directDisplayName,
                                item.price,
                                activeVariant ? `Varian: ${activeVariant}` : undefined,
                                item.id
                              )
                            }
                            aria-label="Tambah"
                            className="text-[var(--accent-primary)] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* All items stay visible seamlessly on the dedicated Menu page */}

        {/* Interactive Order Builder Summary Tray */}
        <AnimatePresence>
          {totalQty > 0 && (
            <motion.div
              ref={cartTrayRef}
              id="menu-cart-tray"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="mt-8 border border-[#3B82FF]/50 bg-[#0B172E]/95 backdrop-blur-xl text-[#F4F7FB] rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#3B82FF]">
                      <ShoppingBag className="w-4 h-4" />
                      RAKIT PAKET NUGASMU ({totalQty} ITEM TERPILIH)
                    </div>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-white lg:hidden">
                      <RollingNumber value={finalTotal} />
                    </div>
                  </div>
                  {orderType === 'dine-in' && selectedTable && (
                    <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-2 rounded-2xl bg-[#1664FE]/20 border border-[#3B82FF]/45 font-mono text-[11px] text-[#E2ECFF]">
                      <Compass className="w-3.5 h-3.5 text-[#3B82FF] shrink-0" />
                      <span>
                        Meja: <strong className="text-white">{selectedTable.code}</strong>{' '}
                        {selectedTable.code !== selectedTable.name
                          ? `(${selectedTable.name})`
                          : `(${selectedTable.zoneLabel})`}
                      </span>
                      <div className="inline-flex items-center gap-2 ml-auto sm:ml-0">
                        <button
                          type="button"
                          onClick={() => navigateToHub({ targetId: 'space-hub', spaceTab: 'seating' })}
                          className="underline text-[#3B82FF] hover:text-white cursor-pointer"
                        >
                          Ubah
                        </button>
                        <button
                          type="button"
                          onClick={() => saveSelectedTable(null)}
                          aria-label="Hapus pilihan meja"
                          className="text-white/60 hover:text-white cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {cartEntries.map((entry) => (
                      <motion.div
                        key={entry.id}
                        layout
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full sm:w-auto flex flex-col gap-1 px-3.5 py-2 rounded-2xl bg-white/10 border border-white/10 font-mono text-[11px]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-bold text-white">
                            {entry.qty}× {entry.name}
                          </span>
                          <div className="inline-flex items-center gap-1.5 pl-2 border-l border-white/15 shrink-0">
                            {entry.customConfig && (
                              <button
                                type="button"
                                onClick={() => openEditCustomizer(entry)}
                                aria-label={`Edit racikan ${entry.name}`}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/10 hover:bg-[#3B82FF]/40 text-[10px] text-[#9FB3D4] hover:text-white cursor-pointer transition-colors"
                              >
                                <Pencil className="w-2.5 h-2.5" />
                                <span>Edit</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => decrementItem(entry.id)}
                              aria-label={`Kurangi 1 ${entry.name}`}
                              className="p-0.5 text-white/75 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                addItem(
                                  entry.id,
                                  entry.name,
                                  entry.price,
                                  entry.customSummary,
                                  entry.baseId,
                                  entry.customConfig
                                )
                              }
                              aria-label={`Tambah 1 ${entry.name}`}
                              className="p-0.5 text-[#34D399] hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        {entry.customSummary && (
                          <span className="text-[10px] text-[#34D399] leading-relaxed">
                            ({entry.customSummary})
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* WhatsApp order request details; not an integrated POS checkout */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4] mb-1.5">
                        Tipe Pesanan
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(
                          [
                            { id: 'dine-in', label: 'Dine-In' },
                            { id: 'take-away', label: 'Take Away' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setOrderType(opt.id)}
                            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                              orderType === opt.id
                                ? 'border-[#3B82FF] bg-[#1664FE] text-white'
                                : 'border-white/15 bg-white/5 text-[#C5D3EB] hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4] mb-1.5">
                        Metode Bayar
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(['QRIS Kasir', 'Tunai / Cash', 'Debit / VA'] as const).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium border transition-colors cursor-pointer ${
                              paymentMethod === method
                                ? 'border-[#34D399] bg-[#10B981]/20 text-white font-semibold'
                                : 'border-white/15 bg-white/5 text-[#C5D3EB] hover:text-white'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#9FB3D4] mb-1.5">
                        Jam Datang
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {ARRIVAL_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setArrivalTime(preset)}
                            className={`px-2 py-1 rounded-lg text-[10.5px] border transition-colors cursor-pointer ${
                              arrivalTime === preset
                                ? 'border-[#3B82FF] bg-[#3B82FF]/20 text-white font-semibold'
                                : 'border-white/12 bg-white/5 text-[#9FB3D4] hover:text-white'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <input
                      type="text"
                      maxLength={40}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Atas nama (opsional, untuk kasir)"
                      aria-label="Atas nama pemesan"
                      className="w-full sm:w-56 px-3 py-1.5 rounded-xl bg-white/8 border border-white/15 text-xs text-white placeholder:text-[#9FB3D4]/60 focus:outline-none focus:border-[#3B82FF]"
                    />
                    <input
                      type="text"
                      maxLength={32}
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      placeholder="Jam datang (misal 19:30)"
                      aria-label="Jam kedatangan"
                      className="w-full sm:w-44 px-3 py-1.5 rounded-xl bg-white/8 border border-white/15 text-xs text-white placeholder:text-[#9FB3D4]/60 focus:outline-none focus:border-[#3B82FF]"
                    />
                    <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#C5D3EB]">
                      <input
                        type="checkbox"
                        checked={isMemberDiscount}
                        onChange={(e) => setIsMemberDiscount(e.target.checked)}
                        className="accent-[#1664FE] w-4 h-4 rounded"
                      />
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#34D399]" />
                        Punya Member Digizens? Diskon (-10%)
                      </span>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-4 border-t lg:border-t-0 pt-4 lg:pt-0 border-white/10 shrink-0">
                  <div className="hidden lg:block text-right">
                    {isMemberDiscount && (
                      <div className="font-mono text-xs text-[#34D399] flex items-center justify-end gap-1">
                        <span>Hemat Member 10%: -</span>
                        <RollingNumber value={discountAmount} />
                      </div>
                    )}
                    <div className="font-mono text-2xl font-bold text-white">
                      <RollingNumber value={finalTotal} />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCart({});
                        try {
                          window.sessionStorage.removeItem(ACTIVE_CART_STORAGE_KEY);
                        } catch {
                          // ignore storage restrictions
                        }
                      }}
                      title="Kosongkan paket"
                      className="p-2.5 rounded-full border border-white/20 text-[#9FB3D4] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <EditorialButton
                      variant="brand"
                      href={whatsappOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!text-xs"
                    >
                      <MessageCircle className="w-4 h-4" /> Lanjutkan Permintaan via WhatsApp
                    </EditorialButton>
                  </div>

                  <p className="text-[10.5px] text-[#9FB3D4] text-right max-w-sm">
                    Ini belum memproses pembayaran atau mengirim order ke POS. WhatsApp akan terbuka dengan ringkasan untuk dikirim dan dikonfirmasi staf.
                  </p>

                  <div className="font-mono text-[10.5px] text-[#9FB3D4] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#34D399]" />
                    <span>Estimasi ± {estimatedMinutes} menit • Buka 09:00–02:00 WIB</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Full Catalog Strip */}
        <div className="mt-8 p-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[var(--ink-primary)]">
              Ingin lihat seluruh 60+ menu kopi, makanan, &amp; keranjang order QRIS?
            </div>
            <div className="text-xs text-[var(--ink-secondary)] mt-0.5">
              Pembayaran mendukung QRIS instan (BCA, GoPay, ShopeePay, OVO, Dana, Mandiri), VA,
              Debit, &amp; Cash.
            </div>
          </div>
          <EditorialButton
            variant="brand"
            href={SITE_CONFIG.links.products}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 !text-xs"
          >
            Buka Katalog Lengkap <ArrowUpRight className="w-3.5 h-3.5" />
          </EditorialButton>
        </div>
      </div>

      {/* Sonner-Style Stacked Notification Tray */}
      <div
        aria-live="polite"
        className="fixed top-20 right-4 sm:right-8 z-50 flex flex-col items-end gap-2 pointer-events-none"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast, idx) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: -14, scale: 0.95 }}
              animate={{
                opacity: 1 - idx * 0.18,
                y: 0,
                scale: 1 - idx * 0.04,
              }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B172E]/95 backdrop-blur-xl border border-[#34D399]/50 text-[#F4F7FB] shadow-2xl font-mono text-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Compact Floating "Lihat Keranjang" Pill when cart tray is scrolled offscreen */}
      <AnimatePresence>
        {totalQty > 0 && !isCartTrayVisible && !customizingItem && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => cartTrayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-40 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1664FE] hover:bg-[#0A53E0] text-white shadow-[0_12px_32px_rgba(22,100,254,0.45)] border border-white/25 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" />
            <motion.span
              key={totalQty}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            >
              Lihat Keranjang ({totalQty} item • {formatIdr(finalTotal)})
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Lazy-loaded Drink Customizer Modal */}
      <Suspense fallback={null}>
        <BrewCustomizerModal
          item={customizingItem}
          initialEdit={
            editingCartKey && editingConfig
              ? { cartKey: editingCartKey, config: editingConfig }
              : null
          }
          onClose={() => {
            setCustomizingItem(null);
            setEditingCartKey(null);
            setEditingConfig(null);
          }}
          onConfirm={handleConfirmCustomBrew}
        />
      </Suspense>
    </section>
  );
}

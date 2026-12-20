import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface CartEntry {
  key: string;
  id: string;
  name: string;
  variant?: string;
  price: number;
  qty: number;
}

export interface VariantPromptItem {
  id: string;
  name: string;
  price: number;
  variants: string[];
}

export interface DrinkPromptItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  flavorTag?: string;
  category: 'coffee' | 'non-coffee';
}

interface CartContextValue {
  items: CartEntry[];
  totalQty: number;
  totalAmount: number;
  isCartOpen: boolean;
  variantPrompt: VariantPromptItem | null;
  drinkPrompt: DrinkPromptItem | null;
  toastMessage: string | null;
  orderNote: string;
  setOrderNote: (note: string) => void;
  badgePopKey: number;
  waCheckoutUrl: string;
  addItem: (id: string, name: string, price: number, variant?: string) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  openVariantPrompt: (item: VariantPromptItem) => void;
  closeVariantPrompt: () => void;
  openDrinkPrompt: (item: DrinkPromptItem) => void;
  closeDrinkPrompt: () => void;
}

const STORAGE_KEY = 'digidreams_cart_v1';

interface PersistedCart {
  items: CartEntry[];
  orderNote: string;
}

function loadPersistedCart(): PersistedCart {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], orderNote: '' };
    const parsed = JSON.parse(raw) as Partial<PersistedCart>;
    const validItems = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (i): i is CartEntry =>
            Boolean(i) &&
            typeof i.key === 'string' &&
            typeof i.id === 'string' &&
            typeof i.name === 'string' &&
            typeof i.price === 'number' &&
            typeof i.qty === 'number' &&
            i.qty > 0,
        )
      : [];
    const validNote = typeof parsed.orderNote === 'string' ? parsed.orderNote : '';
    return { items: validItems, orderNote: validNote };
  } catch {
    return { items: [], orderNote: '' };
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function formatRp(value: number): string {
  return `Rp ${value.toLocaleString('id-ID')}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [initial] = useState<PersistedCart>(() => loadPersistedCart());
  const [items, setItems] = useState<CartEntry[]>(initial.items);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [variantPrompt, setVariantPrompt] = useState<VariantPromptItem | null>(null);
  const [drinkPrompt, setDrinkPrompt] = useState<DrinkPromptItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [orderNote, setOrderNote] = useState(initial.orderNote);
  const [badgePopKey, setBadgePopKey] = useState(0);
  const toastTimer = useRef<number | null>(null);

  // Persist cart items & orderNote safely to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, orderNote }));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [items, orderNote]);

  // Clear pending toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMessage(null), 2200);
  }, []);

  const addItem = useCallback(
    (id: string, name: string, price: number, variant?: string) => {
      const key = variant ? `${id}__${variant}` : id;
      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + 1 } : item));
        }
        return [...prev, { key, id, name, variant, price, qty: 1 }];
      });
      setBadgePopKey((k) => k + 1);
      showToast(`${name} ditambahkan ke keranjang`);
    },
    [showToast],
  );

  const increment = useCallback((key: string) => {
    setItems((prev) => prev.map((item) => (item.key === key ? { ...item, qty: item.qty + 1 } : item)));
  }, []);

  const decrement = useCallback((key: string) => {
    setItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setOrderNote('');
    showToast('Keranjang dikosongkan');
  }, [showToast]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openVariantPrompt = useCallback((item: VariantPromptItem) => setVariantPrompt(item), []);
  const closeVariantPrompt = useCallback(() => setVariantPrompt(null), []);
  const openDrinkPrompt = useCallback((item: DrinkPromptItem) => setDrinkPrompt(item), []);
  const closeDrinkPrompt = useCallback(() => setDrinkPrompt(null), []);

  const totalQty = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);
  const totalAmount = useMemo(() => items.reduce((sum, item) => sum + item.price * item.qty, 0), [items]);

  const waCheckoutUrl = useMemo(() => {
    const trimmedNote = orderNote.trim();
    const lines = [
      'Halo Digidreams! Saya mau pesan menu berikut (dine-in / takeaway):',
      '',
      ...items.map(
        (item) => `- ${item.name}${item.variant ? ` (${item.variant})` : ''} x${item.qty} = ${formatRp(item.price * item.qty)}`,
      ),
      '',
      `Total pesanan: ${formatRp(totalAmount)}`,
      ...(trimmedNote ? [`Catatan: ${trimmedNote}`] : []),
      'Mohon konfirmasi ya, terima kasih!',
    ];
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [items, totalAmount, orderNote]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalQty,
      totalAmount,
      isCartOpen,
      variantPrompt,
      drinkPrompt,
      toastMessage,
      orderNote,
      setOrderNote,
      badgePopKey,
      waCheckoutUrl,
      addItem,
      increment,
      decrement,
      clearCart,
      openCart,
      closeCart,
      openVariantPrompt,
      closeVariantPrompt,
      openDrinkPrompt,
      closeDrinkPrompt,
    }),
    [
      items,
      totalQty,
      totalAmount,
      isCartOpen,
      variantPrompt,
      drinkPrompt,
      toastMessage,
      orderNote,
      badgePopKey,
      waCheckoutUrl,
      addItem,
      increment,
      decrement,
      clearCart,
      openCart,
      closeCart,
      openVariantPrompt,
      closeVariantPrompt,
      openDrinkPrompt,
      closeDrinkPrompt,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

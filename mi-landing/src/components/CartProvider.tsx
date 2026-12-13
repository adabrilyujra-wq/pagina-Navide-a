"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, Order } from "@/lib/types";

type AddInput = Omit<CartItem, "qty">;

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: AddInput) => void;
  setQty: (id: number, qty: number) => void;
  removeItem: (id: number) => void;
  clear: () => void;
  checkout: (userEmail: string) => Order | null;
};

const CartContext = createContext<CartContextValue | null>(null);
const CART_KEY = "agroclick:cart";
export const ordersKey = (email: string) => `agroclick:orders:${email.toLowerCase()}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      /* almacenamiento no disponible */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      /* ignorar */
    }
  }, [items, hydrated]);

  const addItem = useCallback((item: AddInput) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i)),
    );
  }, []);

  const removeItem = useCallback((id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const checkout = useCallback(
    (userEmail: string): Order | null => {
      if (items.length === 0) return null;
      const order: Order = {
        id: `AC-${Date.now().toString(36).toUpperCase()}`,
        date: new Date().toISOString(),
        items,
        total: items.reduce((s, i) => s + i.price * i.qty, 0),
      };
      try {
        const key = ordersKey(userEmail);
        const prev = JSON.parse(localStorage.getItem(key) ?? "[]") as Order[];
        localStorage.setItem(key, JSON.stringify([order, ...prev]));
      } catch {
        return null;
      }
      setItems([]);
      return order;
    },
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.price * i.qty, 0),
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      setQty,
      removeItem,
      clear,
      checkout,
    }),
    [items, isOpen, addItem, setQty, removeItem, clear, checkout],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}

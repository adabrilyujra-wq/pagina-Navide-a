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
  checkout: (
    customer: { name: string; email: string },
  ) => Promise<{ order: Order | null; emailStatus: "sent" | "failed" }>;
};

const CartContext = createContext<CartContextValue | null>(null);
const CART_KEY = "agroclick:cart";
export const ordersKey = (email: string) => `agroclick:orders:${email.toLowerCase()}`;
export const ALL_ORDERS_KEY = "agroclick:all-orders";

function readOrders(key: string): Order[] {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]") as Order[];
  } catch {
    return [];
  }
}
function writeOrders(key: string, orders: Order[]) {
  try {
    localStorage.setItem(key, JSON.stringify(orders));
  } catch {
    /* ignorar */
  }
}
export function readAllOrders(): Order[] {
  return readOrders(ALL_ORDERS_KEY);
}
export function writeAllOrders(orders: Order[]) {
  writeOrders(ALL_ORDERS_KEY, orders);
}
function replaceById(orders: Order[], updated: Order): Order[] {
  return orders.map((o) => (o.id === updated.id ? updated : o));
}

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
    async (customer: { name: string; email: string }) => {
      if (items.length === 0) return { order: null, emailStatus: "failed" as const };

      const order: Order = {
        id: `AC-${Date.now().toString(36).toUpperCase()}`,
        date: new Date().toISOString(),
        customer,
        items,
        total: items.reduce((s, i) => s + i.price * i.qty, 0),
        emailStatus: "pending",
      };

      // 1) Guardar la orden por cliente y en el histórico global
      const cKey = ordersKey(customer.email);
      const prevByCustomer = readOrders(cKey);
      const allPrev = readAllOrders();
      writeOrders(cKey, [order, ...prevByCustomer]);
      writeAllOrders([order, ...allPrev]);

      // 2) Enviar la factura por correo (con respaldo local si no hay RESEND_API_KEY)
      let emailStatus: "sent" | "failed" = "failed";
      try {
        const res = await fetch("/api/send-invoice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order, customer }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          sent?: boolean;
          fallback?: boolean;
        };
        if (data.fallback === true) {
          // Modo local: factura generada y guardada, sin servidor de correo real
          emailStatus = "sent";
          order.local = true;
        } else {
          emailStatus = data.sent === true ? "sent" : "failed";
        }
      } catch {
        emailStatus = "failed";
      }

      const finalOrder = { ...order, emailStatus };

      // 3) Persistir el estado definitivo del correo en ambos almacenes
      writeOrders(cKey, replaceById(readOrders(cKey), finalOrder));
      writeAllOrders(replaceById(readAllOrders(), finalOrder));

      setItems([]);
      return { order: finalOrder, emailStatus };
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

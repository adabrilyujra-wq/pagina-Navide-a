"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/components/AuthProvider";
import { useCart, ordersKey } from "@/components/CartProvider";
import { formatPrice, prettyCategory } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function DashboardPage() {
  const { user, ready, logout } = useAuth();
  const { items, total, count, openCart } = useCart();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  useEffect(() => {
    if (!user) return;
    try {
      setOrders(JSON.parse(localStorage.getItem(ordersKey(user.email)) ?? "[]") as Order[]);
    } catch {
      setOrders([]);
    }
  }, [user, items]);

  const stats = useMemo(() => {
    const spent = orders.reduce((s, o) => s + o.total, 0);
    const units = orders.reduce((s, o) => s + o.items.reduce((n, i) => n + i.qty, 0), 0);
    const byCat = new Map<string, number>();
    orders.forEach((o) => o.items.forEach((i) => byCat.set(i.category, (byCat.get(i.category) ?? 0) + i.price * i.qty)));
    const cats = Array.from(byCat.entries()).sort((a, b) => b[1] - a[1]);
    return { spent, units, cats, max: cats[0]?.[1] ?? 0 };
  }, [orders]);

  if (!ready || !user) {
    return (
      <div className="min-h-screen bg-[#F8F3EA] text-[#173D2B]">
        <Navbar />
        <p className="px-6 py-24 text-center text-sm text-[#173D2B]/60">Cargando tu panel…</p>
      </div>
    );
  }

  const card = "rounded-2xl border border-[#173D2B]/10 bg-white/60 p-6";

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#173D2B]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">Mi panel</p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl">Hola, {user.name.split(" ")[0]}</h1>
            <p className="mt-1 text-sm text-[#173D2B]/70">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.replace("/");
            }}
            className="w-fit rounded-full border border-[#173D2B] px-5 py-2 text-sm tracking-wide transition hover:bg-[#173D2B] hover:text-[#F8F3EA]"
          >
            Cerrar sesión
          </button>
        </div>

        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Pedidos", value: String(orders.length) },
            { label: "Total gastado", value: formatPrice(stats.spent) },
            { label: "Productos comprados", value: String(stats.units) },
            { label: "En tu carrito", value: `${count} · ${formatPrice(total)}` },
          ].map((s) => (
            <div key={s.label} className={card}>
              <p className="text-xs uppercase tracking-[0.2em] text-[#173D2B]/60">{s.label}</p>
              <p className="mt-3 font-serif text-3xl">{s.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className={card}>
            <h2 className="font-serif text-2xl">Pedidos recientes</h2>
            {orders.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-[#173D2B]/25 px-6 py-12 text-center">
                <p className="font-serif text-xl">Aún no tienes pedidos</p>
                <p className="mt-1 text-sm text-[#173D2B]/70">Cuando finalices una compra aparecerá aquí.</p>
                <Link href="/#catalogo" className="mt-6 inline-block rounded-full bg-[#173D2B] px-6 py-2.5 text-sm text-[#F8F3EA]">
                  Ir al catálogo
                </Link>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-[#173D2B]/10">
                {orders.map((o) => (
                  <li key={o.id} className="py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{o.id}</p>
                        <p className="text-xs text-[#173D2B]/60">{new Date(o.date).toLocaleDateString("es", { dateStyle: "long" })}</p>
                      </div>
                      <p className="font-serif text-lg">{formatPrice(o.total)}</p>
                    </div>
                    <p className="mt-2 text-sm text-[#173D2B]/70">
                      {o.items.map((i) => `${i.qty}× ${i.title}`).join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-6">
            <div className={card}>
              <h2 className="font-serif text-2xl">Gasto por categoría</h2>
              {stats.cats.length === 0 ? (
                <p className="mt-4 text-sm text-[#173D2B]/60">Sin datos todavía.</p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {stats.cats.map(([cat, value]) => (
                    <li key={cat}>
                      <div className="flex justify-between text-sm">
                        <span className="capitalize">{prettyCategory(cat)}</span>
                        <span>{formatPrice(value)}</span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-[#173D2B]/10">
                        <div className="h-2 rounded-full bg-[#E5ABBC]" style={{ width: `${(value / stats.max) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={card}>
              <h2 className="font-serif text-2xl">Carrito actual</h2>
              {items.length === 0 ? (
                <p className="mt-4 text-sm text-[#173D2B]/60">Está vacío.</p>
              ) : (
                <>
                  <ul className="mt-4 space-y-2 text-sm">
                    {items.map((i) => (
                      <li key={i.id} className="flex justify-between gap-3">
                        <span className="truncate">{i.qty}× {i.title}</span>
                        <span>{formatPrice(i.price * i.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <button type="button" onClick={openCart} className="mt-5 w-full rounded-full border border-[#173D2B] px-5 py-2 text-sm transition hover:bg-[#173D2B] hover:text-[#F8F3EA]">
                    Abrir carrito
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

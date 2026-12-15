"use client";

import type { Order } from "@/lib/types";
import type { CartItem } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/components/AuthProvider";
import { readAllOrders } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";

export default function AdminDashboard() {
  const { user, ready, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  if (!ready || !user) {
    return (
      <div className="min-h-screen bg-[#F8F3EA] text-[#173D2B]">
        <Navbar />
        <p className="px-6 py-24 text-center text-sm text-[#173D2B]/60">Cargando panel…</p>
      </div>
    );
  }

  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setOrders(readAllOrders());
  }, []);

  const card = "rounded-2xl border border-[#173D2B]/10 bg-white/60 p-6";

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#173D2B]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">Panel de Administración</p>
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
          {[orders.length, orders.reduce((s, o) => s + o.total, 0).toString()]}
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl">Historial de compras</h2>
          {orders.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#173D2B]/25 px-6 py-12 text-center">
              <p className="font-serif text-xl">No hay compras registradas</p>
              <p className="mt-1 text-sm text-[#173D2B]/70">Las facturas aparecen aquí cuando los clientes completan una compra.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[#173D2B]/10">
                <thead>
                  <tr className="border-[#173D2B]/20">
                    <th className="text-left p-4 text-xs uppercase tracking-wide text-[#173D2B]/60">Cliente</th>
                    <th className="text-left p-4 text-xs uppercase tracking-wide text-[#173D2B]/60">Correo</th>
                    <th className="text-left p-4 text-xs uppercase tracking-wide text-[#173D2B]/60">Productos</th>
                    <th className="text-right p-4 text-xs uppercase tracking-wide text-[#173D2B]/60">Total</th>
                    <th className="text-left p-4 text-xs uppercase tracking-wide text-[#173D2B]/60">Fecha</th>
                    <th className="text-left p-4 text-xs uppercase tracking-wide text-[#173D2B]/60">Estado email</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-[#173D2B]/10">
                      <td className="p-4 font-medium">{o.customer.name}</td>
                      <td className="p-4">{o.customer.email}</td>
                      <td className="p-4">
                        {o.items.map((i: CartItem) => `${i.qty}× ${i.title}`).join(", ")}
                      </td>
                      <td className="text-right p-4 font-serif text-lg">{formatPrice(o.total)}</td>
                      <td className="p-4 text-sm text-[#173D2B]/70">
                        {new Date(o.date).toLocaleDateString("es-MX", { dateStyle: "long" })}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-1 text-xs rounded ${o.emailStatus === "sent" ? "bg-[#E5ABBC] text-[#173D2B]" : o.emailStatus === "failed" ? "bg-red-100 text-red-800" : "bg-[#173D2B]/20 text-[#173D2B]"}`}>
                          {o.emailStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}